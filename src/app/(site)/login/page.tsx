import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SignInOptions } from "@/components/community/SignInOptions";
import { CommunityNotice } from "@/components/community/CommunityNotice";
import { COMMUNITY_ENABLED, safeCallbackPath } from "@/lib/community/config";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to post on the SimplyCPA study wall and join topic discussions.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { callbackUrl: raw, error } = await searchParams;
  const callbackUrl = safeCallbackPath(raw, "/what-i-studied");
  return (
    <Container className="max-w-md py-20">
      <h1 className="mb-2 font-display text-3xl font-medium">Sign in or join</h1>
      <p className="mb-8 text-sm text-ink-400">
        Only needed for the study wall and topic discussions. Everything else on SimplyCPA, including your progress,
        works without an account. No password needed.
      </p>
      {error === "signin" && (
        <p role="alert" className="mb-6 rounded-lg bg-signal-red/10 px-3 py-2 text-sm text-signal-red">
          That sign-in didn&apos;t complete. Please try again.
        </p>
      )}
      {COMMUNITY_ENABLED ? <SignInOptions callbackUrl={callbackUrl} /> : <CommunityNotice kind="off" />}
    </Container>
  );
}
