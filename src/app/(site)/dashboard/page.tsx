import type { Metadata } from "next";
import { Container, SectionHeading } from "@/components/ui/Container";
import { Dashboard } from "@/components/my-study/Dashboard";
import { getTopicIndex } from "@/lib/my-study/topics";

export const metadata: Metadata = {
  title: "Your Progress",
  alternates: { canonical: "/dashboard" },
  robots: { index: false, follow: true },
};

export default async function DashboardPage() {
  const subjects = await getTopicIndex();
  return (
    <Container className="py-16">
      <SectionHeading
        as="h1"
        eyebrow="Your CPA Journey"
        title="Your progress"
        description="Topics studied and mastered, questions to review and your daily streak. Saved in this browser, with no sign-up."
      />
      <Dashboard subjects={subjects} />
    </Container>
  );
}
