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
      console.debug('[Inngest][sync-user-creation] event:', { id: event.id, name: event.name })
      console.debug('[Inngest][sync-user-creation] data:', JSON.stringify(data))

      try {
        const id = data?.id
        if (!id) throw new Error('Missing user id in event data')

        const email = data?.email_addresses?.[0]?.email_address ?? ''
        const name = [data?.first_name, data?.last_name].filter(Boolean).join(' ').trim() || ''
        const image = data?.profile_image_url ?? ''

        const user = await prisma.user.findUnique({ where: { id } })

        if (user) {
          const updated = await prisma.user.update({
            where: { id },
            data: { email, name, image },
          })
          console.info('[Inngest][sync-user-creation] updated user', updated.id)
          return
        }

        const created = await prisma.user.create({
          data: { id, email, name, image },
        })
        console.info('[Inngest][sync-user-creation] created user', created.id)
      } catch (err) {
        console.error('[Inngest][sync-user-creation] error processing event', event.id, err)
        throw err
      }
    }
  );

  const syncUserDeletion = cache.inngest.createFunction(
    { id: "sync-user-deletion", triggers: [{ event: "clerk/user.deleted" }] },
    async ({ event }) => {
      const { data } = event
      console.debug('[Inngest][sync-user-deletion] event:', { id: event.id, name: event.name })
      console.debug('[Inngest][sync-user-deletion] data:', JSON.stringify(data))
      try {
        const id = data?.id
        if (!id) throw new Error('Missing user id in event data')

        const listings = await prisma.listing.findMany({ where: { ownerId: id } })
        const chats = await prisma.chat.findMany({ where: { OR: [{ ownerId: id }, { chatUserId: id }] } })
        const transactions = await prisma.transaction.findMany({ where: { userId: id } })

        if (listings.length === 0 && chats.length === 0 && transactions.length === 0) {
          await prisma.user.delete({ where: { id } })
          console.info('[Inngest][sync-user-deletion] deleted user', id)
        } else {
          await prisma.listing.updateMany({ where: { ownerId: id }, data: { status: 'inactive' } })
          console.info('[Inngest][sync-user-deletion] marked listings inactive for', id)
        }
      } catch (err) {
        console.error('[Inngest][sync-user-deletion] error processing event', event.id, err)
        throw err
      }
    }
  );

  const syncUserUpdation = cache.inngest.createFunction(
    { id: "sync-user-update-from-clerk", triggers: [{ event: "clerk/user.updated" }] },
    async ({ event }) => {
      const { data } = event
      console.debug('[Inngest][sync-user-update] event:', { id: event.id, name: event.name })
      console.debug('[Inngest][sync-user-update] data:', JSON.stringify(data))
      try {
        const id = data?.id
        if (!id) throw new Error('Missing user id in event data')

        const email = data?.email_addresses?.[0]?.email_address ?? undefined
        const name = [data?.first_name, data?.last_name].filter(Boolean).join(' ').trim() || undefined
        const image = data?.profile_image_url ?? undefined

        const updated = await prisma.user.update({ where: { id }, data: { email, name, image } })
        console.info('[Inngest][sync-user-update] updated user', updated.id)
      } catch (err) {
        console.error('[Inngest][sync-user-update] error processing event', event.id, err)
        throw err
      }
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
