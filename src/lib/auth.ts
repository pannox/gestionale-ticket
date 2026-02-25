import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

declare module "next-auth" {
  interface User {
    id: string;
    email: string;
    role: string;
    locationId?: string | null;
  }
  interface Session {
    user: {
      id: string;
      email: string;
      role: string;
      locationId?: string | null;
    };
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  secret: process.env.AUTH_SECRET,
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email" },
        password: { label: "Password" },
      },
      async authorize(credentials) {
        if (!credentials?.password) return null;
        const emailRaw = credentials.email ? String(credentials.email).trim() : "";
        const password = String(credentials.password);

        // Accesso per sede: email nel formato "__sede__:locationId"
        if (emailRaw.startsWith("__sede__:")) {
          const locationId = emailRaw.slice("__sede__:".length);
          if (!locationId) return null;
          const user = await prisma.user.findFirst({
            where: { locationId, role: "sede" },
          });
          if (!user) return null;
          const ok = await bcrypt.compare(password, user.passwordHash);
          if (!ok) return null;
          return {
            id: user.id,
            email: user.email,
            role: user.role,
            locationId: user.locationId,
          };
        }

        // Accesso per email (utente)
        if (!emailRaw) return null;
        const user = await prisma.user.findUnique({
          where: { email: emailRaw.toLowerCase() },
        });
        if (!user) return null;
        const ok = await bcrypt.compare(password, user.passwordHash);
        if (!ok) return null;
        return {
          id: user.id,
          email: user.email,
          role: user.role,
          locationId: user.locationId,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.locationId = user.locationId;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        const t = token as { id?: string; role?: string; locationId?: string | null };
        session.user.id = t.id ?? "";
        session.user.role = t.role ?? "";
        session.user.locationId = t.locationId ?? null;
      }
      return session;
    },
  },
  pages: { signIn: "/login" },
  session: { strategy: "jwt" },
});

/** Profilo dalla session (id, role, locationId). Per compatibilità con il codice esistente. */
export async function getProfile() {
  const session = await auth();
  if (!session?.user?.id) return null;
  return {
    id: session.user.id,
    role: session.user.role as "admin" | "sede",
    location_id: session.user.locationId ?? null,
  };
}

export async function requireProfile() {
  const profile = await getProfile();
  if (!profile) throw new Error("Non autorizzato");
  return profile;
}

export async function requireAdmin() {
  const profile = await requireProfile();
  if (profile.role !== "admin")
    throw new Error("Accesso negato. Solo per Admin IT.");
  return profile;
}
