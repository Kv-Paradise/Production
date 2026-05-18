import { Inngest } from "inngest";
import { prisma } from "../db.js";

const cacheKey = "__profile_marketplace_inngest__";
const cache = globalThis[cacheKey] ?? {};

if (!cache.inngest) {
  cache.inngest = new Inngest({ id: "profile-marketplace" });

  const syncUserCreation = cache.inngest.createFunction(
    { id: "sync-user-creation-from-clerk", triggers: [{ event: "clerk/user.created" }] },
    async ({ event }) => {
      const { data } = event;

      const user = await prisma.user.findUnique({
        where: { id: data.id }
      });

      if (user) {
        await prisma.user.update({
          where: { id: data.id },
          data: {
            email: data?.email_addresses[0]?.email_address,
            name: data?.first_name + " " + data?.last_name || undefined,
            image: data?.profile_image_url || undefined,
          }
        });
        return;
      }

      await prisma.user.create({
        data: {
          id: data.id,
          email: data?.email_addresses[0]?.email_address,
          name: data?.first_name + " " + data?.last_name || undefined,
          image: data?.profile_image_url || undefined,
        }
      });
    }
  );

  const syncUserDeletion = cache.inngest.createFunction(
    { id: "sync-user-deletion", triggers: [{ event: "clerk/user.deleted" }] },
    async ({ event }) => {
      const { data } = event;

      const listings = await prisma.listing.findMany({
        where: { ownerid: data.id },
      });
      const chats = await prisma.chat.findMany({
        where: { OR: [{ ownerid: data.id }, { chatUserid: data.id }] },
      });
      const transactions = await prisma.transaction.findMany({
        where: { userid: data.id },
      });

      if (listings.length === 0 && chats.length === 0 && transactions.length === 0) {
        await prisma.user.delete({
          where: { id: data.id }
        });
      } else {
        await prisma.listing.updateMany({
          where: { ownerid: data.id },
          data: { status: "Inactive" }
        });
      }
    }
  );

  const syncUserUpdation = cache.inngest.createFunction(
    { id: "sync-user-update-from-clerk", triggers: [{ event: "clerk/user.updated" }] },
    async ({ event }) => {
      const { data } = event;

      await prisma.user.update({
        where: { id: data.id },
        data: {
          email: data?.email_addresses[0]?.email_address,
          name: data?.first_name + " " + data?.last_name || undefined,
          image: data?.profile_image_url || undefined,
        }
      });
    }
  );

  const functions = [syncUserCreation, syncUserDeletion, syncUserUpdation];
  const ids = new Set();
  for (const fn of functions) {
    const functionId = typeof fn?.id === "function" ? fn.id() : fn?.id;
    if (!functionId) continue;
    if (ids.has(functionId)) {
      throw new Error(`Duplicate Inngest function id detected: ${functionId}`);
    }
    ids.add(functionId);
  }

  cache.functions = functions;
  globalThis[cacheKey] = cache;
}

export const inngest = cache.inngest;
export const functions = cache.functions;
