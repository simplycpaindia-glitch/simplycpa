import type { PublicSimulation } from "@/lib/tbs/types";
import type { SimMode, SimSection } from "@/lib/exam-simulator";

export type SimMcq = {
  id: string;
  question: string;
  options: { id: string; label: string; text: string }[];
  topic: { slug: string; title: string };
  area: string | null;
};

export type SimTestlet = { kind: "mcq"; mcqs: SimMcq[] } | { kind: "tbs"; sims: PublicSimulation[] };

export type ExamForm = {
  subject: { id: string; slug: SimSection; shortName: string; name: string };
  mode: SimMode;
  seed: string;
  mcqWeight: number;
  testlets: SimTestlet[];
  complete: boolean;
  availableMcq: number;
  availableTbs: number;
};
