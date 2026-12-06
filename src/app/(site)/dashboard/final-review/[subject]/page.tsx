import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, SectionHeading } from "@/components/ui/Container";
import { FinalReview } from "@/components/my-study/FinalReview";
import { getTopicIndex } from "@/lib/my-study/topics";

export async function generateStaticParams() {
  return (await getTopicIndex()).map((s) => ({ subject: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/dashboard/final-review/[subject]">): Promise<Metadata> {
  const { subject } = await params;
  const s = (await getTopicIndex()).find((x) => x.slug === subject);
  return {
    title: s ? `Final Review: ${s.shortName}` : "Final Review",
    alternates: { canonical: `/dashboard/final-review/${subject}` },
    robots: { index: false, follow: true },
  };
}

export default async function FinalReviewPage({ params }: PageProps<"/dashboard/final-review/[subject]">) {
  const { subject: slug } = await params;
  const subject = (await getTopicIndex()).find((s) => s.slug === slug);
  if (!subject) notFound();
  return (
    <Container className="max-w-3xl py-14">
      <Link href="/dashboard" className="text-xs text-ink-400 hover:text-ink-950">← Your progress</Link>
      <SectionHeading
        as="h1"
        eyebrow="Your CPA Journey"
        title={`Final review: ${subject.shortName}`}
        className="mt-3"
        description="For the last week or two before your exam: clear your mistakes, drill your weakest topics, take a mock, and read the quick sheets, weakest topics first."
      />
      <FinalReview subject={subject} />
    </Container>
  );
}
