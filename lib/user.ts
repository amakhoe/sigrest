import "server-only";
import { currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

/**
 * Ensures the signed-in Clerk user has a row in the database and returns it.
 * Returns null when nobody is signed in.
 */
export async function syncCurrentUser() {
  const clerkUser = await currentUser();
  if (!clerkUser) return null;

  const email =
    clerkUser.primaryEmailAddress?.emailAddress ??
    clerkUser.emailAddresses[0]?.emailAddress;
  if (!email) throw new Error("Clerk user has no email address");

  const profile = {
    email,
    firstName: clerkUser.firstName,
    lastName: clerkUser.lastName,
    imageUrl: clerkUser.imageUrl,
    lastLoginAt: clerkUser.lastSignInAt ? new Date(clerkUser.lastSignInAt) : null,
  };

  const user = await prisma.user.upsert({
    where: { clerkId: clerkUser.id },
    create: { clerkId: clerkUser.id, ...profile },
    update: profile,
  });

  const emailVerified =
    clerkUser.primaryEmailAddress?.verification?.status === "verified";

  return { ...user, emailVerified };
}

/**
 * Everything the dashboard overview needs, in one round trip.
 * Only aggregate counts about other members — never their personal data.
 */
export async function getDashboardData() {
  const user = await syncCurrentUser();
  if (!user) return null;

  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const [totalMembers, newThisWeek] = await Promise.all([
    prisma.user.count(),
    prisma.user.count({ where: { createdAt: { gte: weekAgo } } }),
  ]);

  return { user, stats: { totalMembers, newThisWeek } };
}
