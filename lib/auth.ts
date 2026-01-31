import {betterAuth} from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import {prisma} from "@/lib/db";
import {nextCookies} from 'better-auth/next-js'
import {env} from "@/env";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    emailAndPassword: {
        enabled: true,
        minPasswordLength: 6,
    },
    socialProviders: {
        google: {
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
        }
    },
    session: {
        expiresIn: 7 * 24 * 60 * 60, // 7 days
        updateAge: 24 * 60 * 60, // 24 hours
    },
    plugins: [nextCookies()]
});

export type ErrorCode = keyof typeof auth.$ERROR_CODES | 'UNKNOWN_ERROR';