import type { SectionSlug } from "@/lib/glossary/types";

/** Flashcard decks, one per exam section, in exam order. */
export const DECKS: { slug: SectionSlug; short: string; name: string }[] = [
  { slug: "far", short: "FAR", name: "Financial Accounting and Reporting" },
  { slug: "aud", short: "AUD", name: "Auditing and Attestation" },
  { slug: "reg", short: "REG", name: "Taxation and Regulation" },
  { slug: "bar", short: "BAR", name: "Business Analysis and Reporting" },
  { slug: "isc", short: "ISC", name: "Information Systems and Controls" },
  { slug: "tcp", short: "TCP", name: "Tax Compliance and Planning" },
];
