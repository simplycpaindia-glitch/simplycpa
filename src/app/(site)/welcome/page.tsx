import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { WelcomeForm } from "@/components/community/WelcomeForm";
import { CommunityNotice } from "@/components/community/CommunityNotice";
import { COMMUNITY_READY, currentMember, type CommunityUser } from "@/lib/community/server";
import { safeCallbackPath } from "@/lib/community/config";

export const metadata: Metadata = { title: "Set up your profile", robots: { index: false } };

export default async function WelcomePage({ searchParams }: PageProps<"/welcome">) {
  const { callbackUrl: rawCallback } = await searchParams;
  const callbackUrl = safeCallbackPath(rawCallback, "/what-i-studied");
  if (!COMMUNITY_READY) {
    return (
      <Container className="max-w-md py-16">
        <CommunityNotice kind="off" />
      </Container>
    );
  }

  let user: CommunityUser | null = null;
  let failed = false;
  try {
    user = await currentMember();
  } catch {
    failed = true;
  }
  if (failed) {
    return (
      <Container className="max-w-md py-16">
        <CommunityNotice kind="error" />
      </Container>
    );
  }
  if (!user) redirect(`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  if (user.isProfileComplete) redirect(callbackUrl);

  return (
    <Container className="max-w-md py-16">
      <h1 className="font-display text-3xl font-medium text-ink-950">
        {user.needsGuidelinesReaccept ? "Updated community guidelines" : "Welcome to the study wall"}
      </h1>
      <p className="mb-8 mt-2 text-sm text-ink-400">
        {user.needsGuidelinesReaccept
          ? "We've updated our community guidelines. Please review and accept them to keep posting."
          : "Choose how you'll appear on the study wall and in topic discussions. Your email address is never shown to other members."}
      </p>
      <WelcomeForm existingUsername={user.username} callbackUrl={callbackUrl} />
    </Container>
  );
}
