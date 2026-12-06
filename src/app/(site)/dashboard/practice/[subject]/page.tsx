import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, SectionHeading } from "@/components/ui/Container";
import { WeakAreaPractice } from "@/components/my-study/WeakAreaPractice";
import { getTopicIndex } from "@/lib/my-study/topics";

export async function generateStaticParams() {
  return (await getTopicIndex()).map((s) => ({ subject: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/dashboard/practice/[subject]">): Promise<Metadata> {
  const { subject } = await params;
  const s = (await getTopicIndex()).find((x) => x.slug === subject);
  return {
    title: s ? `Practice My Weak Areas: ${s.shortName}` : "Practice My Weak Areas",
    alternates: { canonical: `/dashboard/practice/${subject}` },
    robots: { index: false, follow: true },
  };
}

export default async function WeakAreaPage({ params }: PageProps<"/dashboard/practice/[subject]">) {
  const { subject: slug } = await params;
  const subject = (await getTopicIndex()).find((s) => s.slug === slug);
  if (!subject) notFound();
  return (
    <Container className="max-w-3xl py-14">
      <Link href="/dashboard" className="text-xs text-ink-400 hover:text-ink-950">← Your progress</Link>
      <SectionHeading
        as="h1"
        eyebrow="Your CPA Journey"
        title={`Practice my weak areas: ${subject.shortName}`}
        className="mt-3"
        description="Twenty questions picked from what you've answered so far in this browser: your weakest topics, questions due in your mistake book, and a few from the rest of the section."
      />
      <WeakAreaPractice subject={subject} />
    </Container>
  );
}
