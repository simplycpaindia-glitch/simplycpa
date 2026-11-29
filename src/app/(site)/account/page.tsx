import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { CommunityNotice } from "@/components/community/CommunityNotice";
import { DeleteAccountForm, MarketingToggle } from "@/components/community/AccountForms";
import { formatDate } from "@/lib/utils";
import { COMMUNITY_READY, currentMember, type CommunityUser } from "@/lib/community/server";
import { signOut } from "@/lib/actions/wall";

export const metadata: Metadata = { title: "Your account", robots: { index: false } };

export default async function AccountPage() {
  if (!COMMUNITY_READY) {
    return (
      <Container className="max-w-2xl py-16">
        <CommunityNotice kind="off" />
      </Container>
    );
  }
  let user: CommunityUser | null = null;
  try {
    user = await currentMember();
  } catch {
    return (
      <Container className="max-w-2xl py-16">
        <CommunityNotice kind="error" />
      </Container>
    );
  }
  if (!user) redirect("/login?callbackUrl=/account");

  return (
    <Container className="max-w-2xl py-16">
      <h1 className="font-display text-3xl font-medium text-ink-950">Your account</h1>
      <p className="mt-2 text-sm text-ink-400">
        Your account is only for the study wall and topic discussions. Your study progress is saved in your browser,
        on <Link href="/dashboard" className="underline">your progress page</Link>.
      </p>

      <section className="mt-8 rounded-xl border border-ink-950/10 bg-paper-50 p-5">
        <h2 className="font-semibold text-ink-950">Profile</h2>
        <dl className="mt-3 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2 text-sm">
          <dt className="text-ink-400">Username</dt>
          <dd>
            {user.username ? (
              <Link href={`/what-i-studied/u/${user.username}`} className="underline">@{user.username}</Link>
            ) : (
              <Link href="/welcome?callbackUrl=/account" className="underline">Choose a username</Link>
            )}
          </dd>
          <dt className="text-ink-400">Email (private)</dt>
          <dd>{user.email}</dd>
          <dt className="text-ink-400">Member since</dt>
          <dd>{formatDate(user.createdAt)}</dd>
          {user.isBanned && (
            <>
              <dt className="text-ink-400">Status</dt>
              <dd className="text-signal-red">Suspended from posting</dd>
            </>
          )}
        </dl>
        <form action={signOut} className="mt-4">
          <button type="submit" className="text-sm font-medium text-ink-800 underline hover:text-ink-950">
            Sign out
          </button>
        </form>
      </section>

      <section className="mt-6 rounded-xl border border-ink-950/10 bg-paper-50 p-5">
        <h2 className="font-semibold text-ink-950">Email preferences</h2>
        <div className="mt-3">
          <MarketingToggle initial={user.marketingOptIn} />
        </div>
        <p className="mt-2 text-xs text-ink-400">Sign-in codes are always sent when you ask for one, whatever this setting.</p>
      </section>

      <section className="mt-6 rounded-xl border border-signal-red/20 bg-paper-50 p-5">
        <h2 className="font-semibold text-signal-red">Delete account</h2>
        <div className="mt-3">
          {user.isStaff ? (
            <p className="text-sm text-ink-400">Staff accounts must be removed by another administrator.</p>
          ) : (
            <DeleteAccountForm />
          )}
        </div>
      </section>
    </Container>
  );
}
