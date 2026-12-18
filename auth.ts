import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Resend from "next-auth/providers/resend";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { getDb } from "@/lib/db";
import { accounts, sessions, users, verificationTokens } from "@/lib/db/schema";

// Sign-in for the personality colours test and /account.
// Google reads AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET; the email link reads
// AUTH_RESEND_KEY. Signing in with a new email creates the account.
// The config is built per request so `next build` works without DATABASE_URL.
export const { handlers, auth, signIn, signOut } = NextAuth(() => ({
  adapter: DrizzleAdapter(getDb(), {
    usersTable: users,
    accountsTable: accounts,
    sessionsTable: sessions,
    verificationTokensTable: verificationTokens,
  }),
  providers: [
    // Lets someone who first used the email link later continue with Google on
    // the same address. Safe here: Google only signs in verified addresses, and
    // the email link proves ownership too.
    Google({ allowDangerousEmailAccountLinking: true }),
    Resend({ from: process.env.EMAIL_FROM ?? "Sokwe-b <hello@sokwe-b.com>" }),
  ],
  pages: {
    signIn: "/account",
    verifyRequest: "/account?check=email",
    error: "/account",
  },
  callbacks: {
    // The default session leaves out the user id, which test results are saved against.
    session({ session, user }) {
      session.user.id = user.id;
      return session;
    },
  },
  trustHost: true,
}));
