/**
 * Optional structured blocks for a topic page, shown under the study notes:
 * worked journal entries, common exam traps, related topics and references.
 * Original SimplyCPA writing; references point to the free official source,
 * never copied text.
 */
export type JournalEntry = {
  title: string;
  /** Account, debit, credit. Leave the unused side empty. */
  lines: [account: string, debit: string, credit: string][];
  note?: string;
};

export type TopicExtras = {
  journalEntries?: JournalEntry[];
  traps?: string[];
  /** Topic slugs in the same section. */
  related?: string[];
  citations?: { label: string; href?: string }[];
};

export const CODIFICATION = "https://asc.fasb.org/";
export const PCAOB_STANDARDS = "https://pcaobus.org/oversight/standards/auditing-standards";
export const GASB = "https://gasb.org/";
export const SEC = "https://www.sec.gov/";
export const NIST_CSF = "https://www.nist.gov/cyberframework";
/** A section of the Internal Revenue Code (Title 26) on Cornell's free Legal Information Institute site. */
export const irc = (section: string) => ({ label: `IRC §${section}`, href: `https://www.law.cornell.edu/uscode/text/26/${section}` });
