import type { TopicExtras } from "./types";
import { FAR_EXTRAS } from "./far";
import { AUD_EXTRAS } from "./aud";
import { REG_EXTRAS } from "./reg";
import { BAR_EXTRAS } from "./bar";
import { ISC_EXTRAS } from "./isc";
import { TCP_EXTRAS } from "./tcp";

export type { JournalEntry, TopicExtras } from "./types";

const BY_SECTION: Record<string, Record<string, TopicExtras>> = {
  far: FAR_EXTRAS,
  aud: AUD_EXTRAS,
  reg: REG_EXTRAS,
  bar: BAR_EXTRAS,
  isc: ISC_EXTRAS,
  tcp: TCP_EXTRAS,
};

export function topicExtras(subject: string, topic: string): TopicExtras | undefined {
  return BY_SECTION[subject]?.[topic];
}

/** Every section's extras, for the content tests. */
export function allTopicExtras(): { subject: string; topic: string; extras: TopicExtras }[] {
  return Object.entries(BY_SECTION).flatMap(([subject, map]) => Object.entries(map).map(([topic, extras]) => ({ subject, topic, extras })));
}
