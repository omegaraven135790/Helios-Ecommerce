import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import "server-only";
import { db } from "../server/db/db";
import type { Prisma } from "@/lib/generated/prisma/client";

export const auth = betterAuth({
    database: prismaAdapter(db, {
        provider: "postgresql",
    }),
    emailAndPassword: { 
    enabled: true, 
  }, 
    
});