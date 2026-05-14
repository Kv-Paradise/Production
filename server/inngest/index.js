import { Inngest } from "inngest";
import { prisma } from "../db.js";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "profile-marketplace" });

// Your new function:
const syncUserCreation = inngest.createFunction(
    { id: "sync-user-creation-from-clerk", triggers: [{ event: "clerk/user.created" }] },
    async ({ event }) => {
        const { data } = event;

        // check the user already exists in your database
        const user = await prisma.user.findUnique({
            where: { id: data.id }
        })
        if (user) {
            // user updated, do something
            await prisma.user.update({
                where: { id: data.id },
                data: { 
                    email: data?.email_addresses[0]?.email_address,
                    name: data?.first_name + " " + data?.last_name || undefined,
                    image: data?.profile_image_url || undefined,
                    
                 }
            })
            return;
        }
        await prisma.user.create({
            data: {
                id: data.id,
                email: data?.email_addresses[0]?.email_address,
                name: data?.first_name + " " + data?.last_name || undefined,
                image: data?.profile_image_url || undefined,
             }
        })
    },
);

// Inngest function to delete user from database when deleted in Clerk
const syncUserDeletion = inngest.createFunction(
    { id: "sync-user-deletion", triggers: [{ event: "clerk/user.deleted" }] },
    async ({ event }) => {
        const { data } = event;

     
       
        const listings = await prisma.listing.findMany({
            where: {ownerid: data.id},
         })
         const chats = await prisma.chat.findMany({
            where: {OR: [{ownerid: data.id }, {chatUserid: data.id }]},
         })
         const transactions = await prisma.transaction.findMany({
            where: {userid: data.id},
         })
         if(listings.length === 0 && chats.length === 0 && transactions.length === 0) {
            await prisma.user.delete({
                where: { id: data.id }
            })
        } else {
            await prisma.listing.updateMany({
                where: {ownerid: data.id},
                data: {status: "Inactive"}
             })
        }
    },
);

// Your new function:
const syncUserUpdation = inngest.createFunction(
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
        })
    },
);

// Create an empty array where we'll export future Inngest functions
export const functions = [
    syncUserCreation,
    syncUserDeletion,
    syncUserUpdation
];