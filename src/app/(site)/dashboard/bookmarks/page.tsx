import type { Metadata } from "next";
import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui/Container";
import { SavedTopicsView } from "@/components/my-study/SavedTopicsView";
import { getTopicIndex } from "@/lib/my-study/topics";

export const metadata: Metadata = {
  title: "Saved for Later",
  alternates: { canonical: "/dashboard/bookmarks" },
  robots: { index: false, follow: true },
};

export default async function BookmarksPage() {
  const subjects = await getTopicIndex();
  return (
    <Container className="py-16">
      <Link href="/dashboard" className="text-xs text-ink-400 hover:text-ink-950">← Your progress</Link>
      <SectionHeading as="h1" eyebrow="Your CPA Journey" title="Saved for later" className="mt-3" />
      <SavedTopicsView subjects={subjects} />
    </Container>
  );
}
