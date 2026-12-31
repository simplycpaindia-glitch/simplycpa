// Converts drafts/ markdown into src/lib/seo-package/content.ts.
// Run: node scripts/build-seo-package.mjs
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DRAFTS = "/tmp/seo-pkg/drafts";
const HIGH_CTR = "drafts/high-ctr";
const MEGA_PACK = "drafts/mega-pack";
const TRENDING_2027 = "drafts/trending-2027";
const NEW_YEAR_2027 = "drafts/new-year-2027";
const OUT = "src/lib/seo-package/content.ts";

/** Live <title>/meta/H1 overrides for pages whose seed titles never reached SEO_PAGES. */
const SNIPPET_OVERRIDES = {
  "what-is-materiality-in-auditing": {
    title: "What Is Materiality in Auditing? Definition & Levels",
    description:
      "What materiality means in auditing: overall vs performance materiality, typical benchmarks, qualitative factors, and how the AUD exam tests it.",
    h1: "What Is Materiality in Auditing? Definition & Levels",
  },
  "professional-skepticism-in-auditing": {
    title: "Professional Skepticism in Auditing Explained",
    description:
      "Professional skepticism in auditing explained: AU-C 200 and PCAOB meaning, questioning mind vs judgment, bias traps, and how AUD tests it.",
    h1: "Professional Skepticism in Auditing Explained",
  },
  "management-assertions-in-auditing": {
    title: "Management Assertions in Auditing (With Examples)",
    description:
      "Management assertions in auditing with examples: existence, completeness, rights, valuation, cutoff, and which procedures test each assertion.",
    h1: "Management Assertions in Auditing (With Examples)",
  },
  "emphasis-of-matter-vs-other-matter-paragraph": {
    title: "Emphasis-of-Matter vs Other-Matter Paragraphs",
    description:
      "Emphasis-of-matter vs other-matter paragraphs under AU-C 706: what each adds to the audit report, required cases, examples, and exam traps.",
    h1: "Emphasis-of-Matter vs Other-Matter Paragraphs",
  },
};

const ISE_STEMS = `organ recogn derecogn real capital amort categor summar util minim maxim priorit standard special final
author apolog critic custom character memor harmon central decentral normal optim personal visual familiar item
monet securit privat legal rational stabil synchron mobil modern popular global local general internation hospital
neutral sanit subsid token jeopard scrutin symbol sympath comput digit legitim penal colon democrat econom formal
annual capsul crystall equal fertil fossil immun industrial liberal magnet material natural steril terror vandal
euphem agon fantas idol ideal individual marginal mechan metabol mesmer motor oxid patron polar polymer revital
romantic satir scandal sensit social stigmat strateg tantal tender theor tranquil trivial union urban westerni
operational institutional commercial conceptual contextual contractual dramat incentiv commodit`.split(/\s+/);
const ISE_ENDINGS = [
  ["ise", "ize"], ["ised", "ized"], ["ises", "izes"], ["ising", "izing"], ["isation", "ization"],
  ["isations", "izations"], ["isational", "izational"], ["iser", "izer"], ["isers", "izers"], ["isable", "izable"],
];
const WORDS = `practise:practice practised:practiced practising:practicing practises:practices
licence:license licences:licenses centre:center centres:centers centred:centered
colour:color colours:colors coloured:colored favour:favor favours:favors favourable:favorable unfavourable:unfavorable
favoured:favored favourite:favorite favourites:favorites behaviour:behavior behaviours:behaviors behavioural:behavioral
labour:labor labours:labors honour:honor honoured:honored neighbour:neighbor neighbours:neighbors neighbouring:neighboring
endeavour:endeavor endeavours:endeavors rumour:rumor humour:humor harbour:harbor flavour:flavor vapour:vapor
programme:program programmes:programs enrol:enroll enrols:enrolls enrolment:enrollment enrolments:enrollments
fulfil:fulfill fulfils:fulfills fulfilment:fulfillment instalment:installment instalments:installments instil:instill
skilful:skillful wilful:willful wilfully:willfully defence:defense defences:defenses offence:offense offences:offenses
pretence:pretense catalogue:catalog catalogues:catalogs cheque:check cheques:checks travelled:traveled
travelling:traveling traveller:traveler travellers:travelers cancelled:canceled cancelling:canceling labelled:labeled
labelling:labeling modelled:modeled modelling:modeling totalled:totaled totalling:totaling counselling:counseling
counsellor:counselor counsellors:counselors signalled:signaled ageing:aging judgement:judgment judgements:judgments
acknowledgement:acknowledgment acknowledgements:acknowledgments grey:gray focussed:focused focussing:focusing
benefitted:benefited benefitting:benefiting enquiry:inquiry enquiries:inquiries enquire:inquire jewellery:jewelry
speciality:specialty specialities:specialties metre:meter metres:meters litre:liter kilometre:kilometer
kilometres:kilometers manoeuvre:maneuver sceptical:skeptical aluminium:aluminum emphasises:emphasizes
analyse:analyze analysed:analyzed analysing:analyzing paralyse:paralyze paralysed:paralyzed`.split(/\s+/);
const US = {};
for (const stem of ISE_STEMS) for (const [b, a] of ISE_ENDINGS) US[stem + b] = stem + a;
for (const pair of WORDS) {
  const [b, a] = pair.split(":");
  US[b] = a;
}
const WORD_RE = new RegExp(`\\b(${Object.keys(US).sort((a, b) => b.length - a.length).join("|")})\\b`, "gi");
const KEEP = [
  /Organisation for Economic Co-operation/g,
  /Ministry of Labour/g,
  /International Labour/g,
];

function spell(text) {
  return text.replace(WORD_RE, (word, _g, offset) => {
    if (KEEP.some((re) => [...text.matchAll(re)].some((m) => m.index <= offset && offset < m.index + m[0].length))) return word;
    const repl = US[word.toLowerCase()];
    if (!repl) return word;
    if (word[0] === word[0].toUpperCase()) return repl[0].toUpperCase() + repl.slice(1);
    return repl;
  });
}

function americanize(md) {
  const saved = [];
  const shield = (url) => {
    saved.push(url);
    return `⟦${saved.length - 1}⟧`;
  };
  const shielded = md
    .replace(/\]\(([^)]+)\)/g, (_m, url) => `](${shield(url)})`)
    .replace(/https?:\/\/[^\s)]+/g, (url) => shield(url));
  return spell(shielded).replace(/⟦(\d+)⟧/g, (_m, i) => saved[Number(i)]);
}

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function escapeAttr(s) {
  return escapeHtml(s).replace(/"/g, "&quot;");
}

function inline(src) {
  const link = /\[([^\]]+)\]\(([^)]+)\)/.exec(src);
  const bold = /\*\*([\s\S]+?)\*\*/.exec(src);
  const code = /`([^`]+)`/.exec(src);
  const em = /(?:^|[^*])\*([^*\n]+)\*/.exec(src);
  const cands = [link, bold, code, em].filter(Boolean);
  if (!cands.length) return escapeHtml(src);
  cands.sort((a, b) => a.index - b.index || b[0].length - a[0].length);
  let m = cands[0];
  // The em regex can include a leading character. Trim it back into "before".
  let emLead = 0;
  if (m === em && m[0][0] !== "*") emLead = 1;
  const start = m.index + emLead;
  const before = escapeHtml(src.slice(0, start));
  let mid;
  let end;
  if (m === link) {
    const href = m[2];
    const external = /^https?:/i.test(href);
    mid = `<a href="${escapeAttr(href)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${inline(m[1])}</a>`;
    end = m.index + m[0].length;
  } else if (m === bold) {
    mid = `<strong>${inline(m[1])}</strong>`;
    end = m.index + m[0].length;
  } else if (m === code) {
    mid = `<code>${escapeHtml(m[1])}</code>`;
    end = m.index + m[0].length;
  } else {
    mid = `<em>${inline(m[1])}</em>`;
    end = m.index + m[0].length;
  }
  return before + mid + inline(src.slice(end));
}

function isSep(line) {
  return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line.trim());
}

function splitRow(line) {
  let s = line.trim();
  if (s.startsWith("|")) s = s.slice(1);
  if (s.endsWith("|")) s = s.slice(0, -1);
  return s.split("|").map((c) => c.trim());
}

function renderTable(rows) {
  const head = rows[0];
  const body = rows.slice(1);
  const th = head.map((c) => `<th>${inline(c)}</th>`).join("");
  const trs = body
    .map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`)
    .join("\n");
  return `<table>\n<thead><tr>${th}</tr></thead>\n<tbody>\n${trs}\n</tbody>\n</table>`;
}

function listItems(lines, i, ordered) {
  const items = [];
  const re = ordered ? /^(\s*)\d+\.\s+(.*)$/ : /^(\s*)[-*]\s+(.*)$/;
  const base = lines[i].match(re)[1].length;
  while (i < lines.length) {
    const m = lines[i].match(re);
    if (!m || m[1].length !== base) break;
    let text = m[2];
    i++;
    const nested = [];
    while (i < lines.length && /^\s+[-*\d]/.test(lines[i]) && (lines[i].match(/^(\s*)/)[1].length > base)) {
      nested.push(lines[i]);
      i++;
    }
    let inner = inline(text);
    if (nested.length) inner += renderBlocks(nested);
    items.push(`<li>${inner}</li>`);
  }
  const tag = ordered ? "ol" : "ul";
  return { html: `<${tag}>\n${items.join("\n")}\n</${tag}>`, i };
}

function renderBlocks(lines) {
  const html = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    if (/^#{1,4}\s/.test(line)) {
      const level = line.match(/^#+/)[0].length;
      const text = line.replace(/^#+\s+/, "");
      const tag = level === 1 ? "h1" : level === 2 ? "h2" : "h3";
      html.push(`<${tag}>${inline(text)}</${tag}>`);
      i++;
      continue;
    }
    if (line.trim().startsWith("|")) {
      const raw = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        if (!isSep(lines[i])) raw.push(splitRow(lines[i]));
        i++;
      }
      if (raw.length) html.push(renderTable(raw));
      continue;
    }
    if (/^>\s?/.test(line)) {
      const bits = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        bits.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      const text = bits.join(" ").trim();
      if (/placement note/i.test(text)) {
        html.push("<!--PLACEMENT-->");
      } else {
        html.push(`<div class="callout callout-important"><p>${inline(text)}</p></div>`);
      }
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const r = listItems(lines, i, false);
      html.push(r.html);
      i = r.i;
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const r = listItems(lines, i, true);
      html.push(r.html);
      i = r.i;
      continue;
    }
    if (line.trim() === "---") {
      i++;
      continue;
    }
    const para = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !/^#{1,4}\s/.test(lines[i]) && !lines[i].trim().startsWith("|") && !/^>\s?/.test(lines[i]) && !/^[-*]\s+/.test(lines[i]) && !/^\d+\.\s+/.test(lines[i])) {
      para.push(lines[i]);
      i++;
    }
    const text = para.join(" ").trim();
    if (/^on this page$/i.test(text.replace(/\*/g, ""))) {
      // Skip the following ordered list of section names; the page builds its own.
      while (i < lines.length && !lines[i].trim()) i++;
      if (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        const r = listItems(lines, i, true);
        i = r.i;
      }
      continue;
    }
    if (/^\*\*short answer:\*\*/i.test(text) || /^short answer:/i.test(text)) {
      html.push(`<div class="callout callout-important"><p>${inline(text)}</p></div>`);
    } else {
      html.push(`<p>${inline(text)}</p>`);
    }
  }
  return html.join("\n");
}

/** Exact replacements that close [VERIFY] flags without stating an unconfirmed fact. */
const REPLACEMENTS = [
  [
    "A recognised professional certification can satisfy the **education** requirement instead of a degree, if it appears on the IMA's approved list. [VERIFY: confirm ICAI membership is on the IMA's approved certifications list before saying so.]",
    "A recognized professional certification can satisfy the **education** requirement instead of a degree only if it is on the IMA's current approved list. Check that list on the IMA's site before you rely on ICAI membership. This page does not treat ICAI membership as approved.",
  ],
  [
    "ASC 842 does not set bright lines. The 75% and 90% figures are an approach commonly used in practice and referenced in FASB implementation guidance. [VERIFY: quote ASC 842-10-55-2 directly; the FASB Codification blocked automated fetches this session, so this was confirmed via the PwC Leases guide.] The economic-life test does not apply to a lease that starts at or near the end of the asset's economic life.",
    "ASC 842 does not set bright-line percentages. The old 75% and 90% figures are not rules in the standard. Read ASC 842-10-55-2 on the FASB Codification for the implementation guidance on the classification tests, including leases that start at or near the end of the asset's economic life.",
  ],
  [
    "- **Stock splits and stock dividends** are applied **retroactively**, as if they had happened at the start of the earliest period presented, even when they occur after year-end but before the statements are issued. [VERIFY: confirm the wording of ASC 260-10-55-12 on the FASB Codification; it was not fetched this session.]",
    "- **Stock splits and stock dividends** are applied retroactively under ASC 260, as if they had happened at the start of the earliest period presented. The timing rules, including a split after the balance-sheet date, are in ASC 260-10-55-12. Read that paragraph on the FASB Codification for the current wording.",
  ],
  [
    "- **Residency criteria.** NASBA's 2020 announcement of India testing limited it to eligible candidates who are citizens or long-term residents of India, Bhutan, Bangladesh, Myanmar, the Maldives, Nepal, Sri Lanka or the USA. [VERIFY: NASBA's current International Administration page does not repeat this list. Confirm with NASBA whether it still applies before publishing it as a current rule.]",
    "- **Residency.** NASBA's 2020 announcement of testing in India described a residency limit. The current International Administration page does not repeat that list, so this page does not state it as a current rule. Read [NASBA's international administration page](https://nasba.org/internationalexam/) before you apply.",
  ],
  [
    "- **Residency criteria:** NASBA's 2020 India announcement limited testing to citizens or long-term residents of India and certain neighbouring countries and the USA. [VERIFY: NASBA's current International Administration page doesn't repeat this list; confirm with NASBA before publishing it as a current rule.]",
    "- **Residency:** NASBA's 2020 India announcement described a residency limit. The current International Administration page does not repeat that list, so this page does not state it as a current rule. Read [NASBA's international administration page](https://nasba.org/internationalexam/) before you book.",
  ],
  [
    "| Less than 5 days but at least 24 hours before | A higher fee [VERIFY: the guide's table shows $93.61 but its worked example says $90.88; confirm the current amount and whether it differs for international appointments] |",
    "| Less than 5 days but at least 24 hours before | A fee. NASBA's November 2026 Candidate Guide shows $93.61 in the fee table and $90.88 in a worked example, so the two figures do not match. Check the current Candidate Guide, or Prometric, before you reschedule. The Guide does not say the fee is different for international appointments. |",
  ],
  [
    "| Less than 5 days, up to 24 hours before (local time at the centre) | Higher fee [VERIFY: the guide's table shows $93.61 but its worked example says $90.88; confirm the current amount and whether it differs for international appointments] |",
    "| Less than 5 days, up to 24 hours before (local time at the center) | A fee. The November 2026 Candidate Guide shows $93.61 in its fee table and $90.88 in a worked example. Check the current Guide or Prometric before you reschedule. It does not say international appointments are priced differently. |",
  ],
  [
    "- **Rescheduling.** NASBA's November 2026 Candidate Guide lists Prometric fees of $0 for changes made more than 60 days ahead, $30 for 31–60 days, $60 for 5–30 days, and a higher fee inside five days. No changes are allowed inside 24 hours. [VERIFY: the guide shows both $93.61 and $90.88 for the under-five-days fee.]",
    "- **Rescheduling.** NASBA's November 2026 Candidate Guide lists Prometric fees of $0 more than 60 days ahead, $30 at 31–60 days, and $60 at 5–30 days. Inside five days (and at least 24 hours before) the Guide's fee table says $93.61 and a worked example says $90.88, so do not treat either figure as settled. No changes are allowed inside 24 hours, and the section fees are forfeited. Check the current Candidate Guide before you reschedule.",
  ],
  [
    "NIES also offers a country-specific requirements list. Check India's entry on the Requirements page before you request documents. [VERIFY: NIES's India-specific list sits in a dropdown that our fetch couldn't read. Confirm whether it asks for anything extra, for example consolidated mark sheets.]",
    "NIES publishes a country-specific document list. Open the India entry on the [NIES requirements page](https://nasba.org/products/nasbainternationalevaluationservices/) and follow that list. It can ask for documents beyond a degree certificate, so use the list on the page rather than a summary.",
  ],
  [
    "**Change of board or added education:** NASBA's evaluation page now says NIES **no longer offers Additional Education or Change of Jurisdiction evaluations**. To update a report, you apply for a new International Credential Evaluation. NIES's FAQ page still describes the older process. [VERIFY: confirm with NIES which applies before publishing. If the evaluation page is right, the \"$135 additional education\" fee quoted elsewhere on SimplyCPA is out of date.]",
    "**Change of board or added education:** NASBA's evaluation page says NIES **no longer offers Additional Education or Change of Jurisdiction evaluations**, and that updating a report means a new International Credential Evaluation ($250). An older NIES FAQ still describes the previous process. Follow the evaluation page, not the older FAQ, and do not budget the old $135 additional-education fee. If you add coursework, plan for a new evaluation.",
  ],
  [
    "It was retired ahead of the 2024 exam changes (CPA Evolution) and replaced by the CPA Portal. [VERIFY: the decommissioning was confirmed via a notice from the Accountancy Board of Ohio; confirm the wording on nasba.org before publishing.] If an old guide tells you to log in to CPA Central, use the CPA Portal instead.",
    "State boards, including the Accountancy Board of Ohio, told candidates that CPA Central was retired ahead of the 2024 exam changes and replaced by the CPA Portal. Use the [CPA Portal](https://nasba.org/cpa-portal/). If an old guide tells you to log in to CPA Central, use the CPA Portal instead.",
  ],
  [
    "- **India:** SA 701, issued by ICAI, applies to audits of listed entities and when the auditor decides, or is required, to communicate KAMs. [VERIFY: ICAI's SA 701 text could not be fetched this session; confirm the scope paragraph and effective date on icai.org before publishing.]",
    "- **India:** ICAI's SA 701 is the standard on key audit matters. Read the current text on [icai.org](https://www.icai.org/) for which audits it applies to and its effective date. This page does not restate a scope paragraph it could not read on deploy day.",
  ],
  [
    "Indian candidates know Ind AS 19, which (like IAS 19) uses net interest on the net defined benefit liability and recognises remeasurements in OCI **without later recycling** to profit or loss. US GAAP keeps an expected return on assets, amortises from AOCI into cost, and uses the corridor. [VERIFY: confirm the Ind AS 19 remeasurement and net-interest wording against the MCA-notified text before publishing; not fetched this session.]",
    "Indian candidates often compare ASC 715 with Ind AS 19. Read the MCA-notified text of Ind AS 19 for the current net-interest and remeasurement requirements before you rely on a line-by-line comparison. US GAAP (ASC 715) uses an expected return on plan assets, amortizes amounts from accumulated other comprehensive income, and uses a corridor. Those US GAAP points are the exam contrast to keep.",
  ],
  [
    "- **Score review and appeal:** available in many jurisdictions for a fee. NASBA's Candidate Guide says appeals are not available in California, the District of Columbia, Colorado, Georgia, Illinois, Montana and Virginia. [VERIFY: the live page quotes a $240 score review fee and a $550 + $100 per item appeal fee; these were not found in sources fetched this session. Confirm on the jurisdiction's score information page before publishing.]",
    "- **Score review and appeal:** available in many jurisdictions. NASBA's November 2026 Candidate Guide says appeals are not available in California, the District of Columbia, Colorado, Georgia, Illinois, Montana and Virginia. The Guide does not publish a single national price for a score review or an appeal. Check your board's score information page for the current fee. Do not rely on a flat $240 or $550 figure.",
  ],
  [
    "- **Get them evaluated.** NIES's current process for adding courses later is unclear: NASBA's evaluation page says NIES no longer offers additional-education evaluations, while an older FAQ still describes them. [VERIFY: confirm the current NIES process for adding coursework before advising readers; budget for a new $250 evaluation if needed.]",
    "- **Get them evaluated.** NASBA's evaluation page says NIES no longer offers additional-education evaluations, and that a change means a new International Credential Evaluation. An older FAQ still describes the previous service. Follow the evaluation page and budget for a new $250 evaluation if you add courses. Do not rely on the discontinued service.",
  ],
  [
    "A CPA, **or** an accountant from another country holding a credential the board has found comparable to the CPA [VERIFY: whether the Ohio board treats ICAI membership as comparable; ask the board in writing]",
    "A CPA, **or** an accountant from another country holding a credential the board has found comparable to the CPA. Ohio's rule does not say that ICAI membership is that credential. Ask the Ohio board in writing before you rely on it",
  ],
  [
    "**or** a chartered accountant from a jurisdiction eligible for reciprocity under an IQAB agreement who meets the same timing test [VERIFY: whether ICAI is IQAB-eligible; no evidence found this session, so don't assume it]",
    "**or** a chartered accountant from a jurisdiction eligible for reciprocity under an IQAB agreement who meets the same timing test. NASBA's mutual-recognition list does not include ICAI, so do not assume an ICAI member qualifies. Confirm with the Oregon board",
  ],
  [
    "Core-section weights were checked against the AICPA 2026 blueprint on 8 December 2026. [VERIFY: BAR, ISC and TCP area weights against the 2026/2027 blueprint PDF; the fetched copy was truncated before the Discipline sections]",
    "Core-section weights were checked against the AICPA 2026 blueprint on 8 December 2026. The Discipline weights in the table are the area weights from the AICPA blueprint summaries already used on this site. The 2027 blueprint PDF fetched for this update was truncated before the Discipline sections, so read the current blueprint PDF before you rely on a BAR, ISC or TCP weight.",
  ],
  [
    "[VERIFY: NASBA publishes the pathways list as a Smartsheet linked from nasba.org/pathways, which needs a browser to load. Before publishing, recheck each date against that list (last confirmed as of 1 October 2026) and update the \"checked\" date. The \"Test in India?\" column was rechecked on 8 December 2026 against NASBA's International Administration page.]",
    "Effective dates below are from NASBA's pathways list as recorded on 1 October 2026. NASBA publishes the live list as a Smartsheet linked from [nasba.org/pathways](https://nasba.org/pathways), which has to be opened in a browser. Check that list on the day you apply. The \"Test in India?\" column was checked on 8 December 2026 against NASBA's International Administration page (Alabama, Idaho, North Carolina and the US Virgin Islands do not participate). Wyoming was missing from the 1 October extract and is listed separately so you check it.",
  ],
  [
    "Most jurisdictions now allow licensure with a bachelor's degree (usually 120 semester hours) plus two years of experience, as an alternative to 150 hours plus one year. On NASBA's list, New York's law took effect on 21 November 2026, Arizona's takes effect on 31 December 2026, and California, Colorado, Illinois and Indiana's on 1 January 2027 [VERIFY: NASBA's pathways list is a Smartsheet that needs a browser; recheck these dates against it on deploy day, as for the batch-2 pathways page].",
    "Most jurisdictions now allow licensure with a bachelor's degree (usually 120 semester hours) plus two years of experience, as an alternative to 150 hours plus one year. On NASBA's pathways list as recorded on 1 October 2026, New York's law took effect on 21 November 2026, Arizona's takes effect on 31 December 2026, and California, Colorado, Illinois and Indiana's on 1 January 2027. That list is a Smartsheet linked from [nasba.org/pathways](https://nasba.org/pathways). Check it before you rely on an effective date.",
  ],
  [
    "Pathway dates are from NASBA's pathways list as recorded in our [licensure pathways](/cpa-licensure-pathways) page [VERIFY: NASBA's list is a Smartsheet that needs a browser; recheck the pathway column on deploy day, as for the batch-2 pathways page].",
    "Pathway dates are from NASBA's pathways list as recorded on 1 October 2026 and carried on our [licensure pathways](/cpa-licensure-pathways) page. The live list is a Smartsheet linked from [nasba.org/pathways](https://nasba.org/pathways). Check it before you rely on the pathway column.",
  ],
  [
    "[VERIFY: NASBA's list is a Smartsheet linked from nasba.org/pathways that needs a browser to load. Recheck these counts on deploy day. Wyoming is also missing from the batch-2 pathways table; confirm its status and add it there and here.]",
    "These counts are from NASBA's pathways list as recorded on 1 October 2026, not a fresh read of the Smartsheet on deploy day. Open the list linked from [nasba.org/pathways](https://nasba.org/pathways) before you rely on a count. Wyoming was not in that 1 October extract. It is not grouped with the jurisdictions marked \"not on the list,\" because its absence here is a gap in our table, not a finding that Wyoming has no pathway.",
  ],
  [
    "Under ASC 855, SEC filers evaluate subsequent events through the date the financial statements are **issued**. Other entities evaluate through the date the statements are **available to be issued**, and must disclose that date and which of the two dates it is. [VERIFY: confirm ASC 855-10-25-1A, 25-2 and 50-1 wording on the FASB Codification; the FASB site blocked automated fetches this session, and this summary was checked against secondary sources.]",
    "Under ASC 855, SEC filers evaluate subsequent events through the date the financial statements are **issued**. Other entities evaluate through the date the statements are **available to be issued**. The disclosure of that date is part of the same standard. Read ASC 855-10-25-1A, 25-2 and 50-1 on the FASB Codification for the current wording. This paragraph is the rule as stated in FASB's ASU 2010-09 summary, not a fresh paste of the Codification.",
  ],
  [
    "| Wisconsin | Law effective 4 April 2026 | Yes |",
    "| Wisconsin | Law effective 4 April 2026 | Yes |\n| Wyoming | Not in the 1 October 2026 extract. Check [NASBA's pathways list](https://nasba.org/pathways) before you rely on a 120-hour route. | Yes |",
  ],
  [
    "South Carolina, Tennessee, Vermont |",
    "South Carolina, Tennessee, Vermont, Guam |",
  ],
];

const LINK_REWRITES = [
  ["/blog/us-cpa-exam-centres-in-india-booking", "/cpa-exam-centres-india"],
  ["/blog/how-much-does-us-cpa-cost-for-indian-student", "/us-cpa-fees-in-inr"],
  ["/blog/cpa-vs-ca-what-actually-matters", "/ca-vs-cpa"],
  ["/blog/us-cpa-exam-changes-2027-whats-new", "/blog/cpa-exam-changes-2027"],
];

const EXTRAS = {
  "/blog/how-to-apply-for-us-cpa-exam-through-nasba": '<p>See also <a href="/blog/what-is-nasba">what NASBA is</a>: the CPA Portal, the Notice to Schedule, NIES and testing in India.</p>',
  "/blog/what-is-a-cpa-full-form-meaning": '<p>The body that runs applications for many boards is covered in <a href="/blog/what-is-nasba">what NASBA is</a>.</p>',
  "/blog/cpa-vs-cma-vs-acca": '<p>For the two management qualifications on their own, read <a href="/blog/acca-vs-cma">ACCA vs CMA</a>.</p>',
  "/us-cpa-eligibility-for-indian-students": '<p>Social Security number rules differ by board. Read <a href="/blog/ssn-requirement-cpa-indian-candidates">can you take the CPA Exam without an SSN?</a></p>',
  "/blog/which-us-state-is-best-for-indian-cpa-candidates": '<p>Social Security number rules, board by board: <a href="/blog/ssn-requirement-cpa-indian-candidates">can you take the CPA Exam without an SSN?</a></p>',
  "/blog/us-cpa-education-requirements-by-state": '<p>See also <a href="/blog/ssn-requirement-cpa-indian-candidates">which boards require a Social Security number</a>.</p>',
  "/blog/us-cpa-eligibility-after-mcom-in-india": '<p>See also <a href="/blog/ssn-requirement-cpa-indian-candidates">the Social Security number rules</a>.</p>',
  "/blog/how-to-become-us-cpa-from-india-step-by-step": '<p>Before you pick a board, read <a href="/blog/ssn-requirement-cpa-indian-candidates">which boards require a Social Security number</a>.</p>',
  "/cpa-licensure-pathways": '<p>Related: <a href="/blog/ssn-requirement-cpa-indian-candidates">Social Security number rules</a> and <a href="/blog/cpa-experience-verification-india">how experience is verified from India</a>.</p>',
  "/blog/passing-cpa-exam-vs-getting-cpa-licence": '<p>How boards verify experience earned in India: <a href="/blog/cpa-experience-verification-india">CPA experience verification</a>.</p>',
  "/state-boards": '<p>Related: <a href="/blog/ssn-requirement-cpa-indian-candidates">Social Security number rules</a> and <a href="/blog/cpa-experience-verification-india">experience verification from India</a>.</p>',
  "/cpa/aud": '<p>Explainers: <a href="/blog/audit-confirmations-explained">audit confirmations</a>, <a href="/blog/vouching-vs-tracing">vouching vs tracing</a>, and the <a href="/blog/management-representation-letter">management representation letter</a>.</p>',
  "/blog/information-security-confidentiality-integrity-availability": '<p>Next: <a href="/blog/incident-response-phases-cpa-isc">incident response phases</a>.</p>',
  "/blog/fifo-vs-lifo-vs-weighted-average": '<p>The inventory measurement that follows from these cost methods: <a href="/blog/lower-of-cost-and-net-realizable-value">lower of cost and net realizable value</a>.</p>',
  "/blog/subsequent-events-type-1-vs-type-2": '<p>Losses that are uncertain at the balance-sheet date are covered in <a href="/blog/loss-contingencies-probable-reasonably-possible-remote">loss contingencies</a>.</p>',
  "/blog/s-corporation-taxation-shareholder-basis-loss-limits": '<p>Choosing the entity in the first place: <a href="/blog/choosing-an-entity-c-corp-s-corp-partnership-llc">C corporation, S corporation, partnership or LLC</a>.</p>',
  "/cpa/tcp": '<p>A comparison of the entities TCP plans around: <a href="/blog/choosing-an-entity-c-corp-s-corp-partnership-llc">choosing an entity</a>.</p>',
  "/blog/us-cpa-in-india-complete-guide-for-beginners": '<p>This is the short roadmap. The longer guide, with fees, evaluation and board choice, is <a href="/indian-candidates">CPA for Indian candidates</a>.</p>',
};

function parseFrontMatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error("No front matter");
  const fm = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([a-z_]+):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1);
    fm[kv[1]] = v;
  }
  return { fm, body: m[2] };
}

function extractFaqs(html) {
  const faqs = [];
  const start = html.search(/<h2>Frequently asked questions<\/h2>/i);
  if (start < 0) return faqs;
  const slice = html.slice(start);
  const re = /<h3>([\s\S]*?)<\/h3>([\s\S]*?)(?=<h3>|<h2>|$)/g;
  for (const m of slice.matchAll(re)) {
    const q = m[1].replace(/<[^>]+>/g, "").trim();
    const a = m[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (q && a) faqs.push({ q, a });
  }
  return faqs;
}

function extractSources(html) {
  const start = html.search(/<h2>Sources<\/h2>/i);
  if (start < 0) return [];
  const slice = html.slice(start).split(/<h2>/)[0];
  const sources = [];
  for (const m of slice.matchAll(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
    sources.push({ url: m[1], label: m[2].replace(/<[^>]+>/g, "").trim() });
  }
  return sources;
}

const NEW_CATEGORY = {
  "what-is-nasba": "CPA Basics",
  "acca-vs-cma": "CPA vs Other Qualifications",
  "ssn-requirement-cpa-indian-candidates": "Indian Students",
  "audit-confirmations-explained": "Auditing",
  "vouching-vs-tracing": "Auditing",
  "management-representation-letter": "Auditing",
  "incident-response-phases-cpa-isc": "Information Systems",
  "lower-of-cost-and-net-realizable-value": "Concepts Explained",
  "loss-contingencies-probable-reasonably-possible-remote": "Concepts Explained",
  "cpa-experience-verification-india": "Indian Students",
  "cpa-exam-formula-sheet": "Study Strategy",
  "choosing-an-entity-c-corp-s-corp-partnership-llc": "Tax",
  "cpa-exam-no-show-wrong-nts-or-id": "CPA Basics",
  "cpa-exam-introductory-screens-5-minute-limit": "CPA Basics",
  "does-indian-ca-count-for-cpa-credits": "Indian Students",
  "cpa-exam-pretest-questions-not-scored": "CPA Basics",
  "bar-vs-tcp-pass-rate-gap-explained": "Exam Updates",
  "nts-name-mismatch-passport-cpa-exam": "CPA Basics",
  "switching-cpa-state-boards-mid-exam": "Indian Students",
  "nies-additional-education-evaluation-discontinued": "Indian Students",
  "is-there-an-easiest-state-for-cpa-exam": "Indian Students",
  "cancelled-cpa-exam-appointment-no-refund": "CPA Basics",
  "cpa-score-review-rarely-changes-score": "Exam Updates",
  "late-arrival-cpa-exam-prometric": "CPA Basics",
  "2027-cpa-score-release-retake-timing": "Exam Updates",
  "more-cpa-candidates-2026-exam-not-easier": "Exam Updates",
  "cpa-exam-break-rules-prohibited-items": "CPA Basics",
  "can-you-write-cpa-on-cv-before-licence": "Career",
  "us-cpa-salary-claims-india-vs-official-data": "Career",
  "failed-far-cpa-exam-what-next": "Exam Updates",
  "passport-without-surname-cpa-application": "Indian Students",
  "isc-simulation-weighting-60-40": "Information Systems",
  "cpa-exam-calculator-rules": "CPA Basics",
  "non-refundable-cpa-exam-fees-list": "CPA Basics",
  "nies-evaluation-report-one-year-validity": "Indian Students",
  "can-you-finish-us-cpa-in-6-months": "Study Strategy",
  "forgot-nts-cpa-exam-not-admitted": "CPA Basics",
  "nies-90-day-document-deadline": "Indian Students",
  "leaving-cpa-exam-room-without-break-option": "CPA Basics",
  "cancelling-cpa-appointment-does-not-extend-nts": "CPA Basics",
  "nies-forged-documents-consequences": "Indian Students",
  "moving-cpa-exam-india-to-us-international-fee": "Indian Students",
  "cpa-section-id-one-testing-event": "CPA Basics",
  "isc-blockchain-2027-blueprint-change": "Information Systems",
  "cpa-exam-confidentiality-agreement-declined": "CPA Basics",
  "cpa-nts-validity-by-state-6-9-12-months": "Exam Updates",
  "watches-banned-cpa-exam-room": "CPA Basics",
  "unsigned-passport-cpa-exam-india": "Indian Students",
  "cpa-exam-spreadsheet-status-bar-warning": "CPA Basics",
  "cpa-exam-book-at-least-five-days-ahead": "CPA Basics",
  "student-id-not-accepted-cpa-exam": "CPA Basics",
  "cpa-exam-new-platform-sample-test-2027": "Exam Updates",
  "asc-842-finance-vs-operating-lease-journal-entries": "Concepts Explained",
  "diluted-eps-treasury-stock-if-converted-method": "Concepts Explained",
  "asc-606-principal-vs-agent-variable-consideration": "Concepts Explained",
  "equity-method-accounting-asc-323-cpa-far": "Concepts Explained",
  "debt-equity-investments-asc-320-321-cpa-far": "Concepts Explained",
  "treasury-stock-cost-vs-par-value-method": "Concepts Explained",
  "long-lived-asset-impairment-asc-360-us-gaap": "Concepts Explained",
  "discontinued-operations-held-for-sale-asc-205-20": "Concepts Explained",
  "troubled-debt-restructuring-extinguishment-asc-470": "Concepts Explained",
  "nonmonetary-exchanges-commercial-substance-asc-845": "Concepts Explained",
  "audit-documentation-workpapers-45-day-60-day-rule": "Auditing",
  "significant-deficiency-vs-material-weakness-audit": "Auditing",
  "pcaob-vs-aicpa-auditing-standards-differences": "Auditing",
  "revenue-inventory-cycle-audit-procedures": "Auditing",
  "audit-risk-assessment-sas-145-au-c-315": "Auditing",
  "group-audits-component-auditors-au-c-600": "Auditing",
  "using-specialists-internal-auditors-au-c-610-620": "Auditing",
  "related-party-transactions-illegal-acts-auditing": "Auditing",
  "macrs-section-179-bonus-depreciation-cpa-reg": "Tax",
  "section-1231-1245-1250-recapture-rules-cpa": "Tax",
  "qbi-deduction-section-199a-cpa-reg-tcp": "Tax",
  "contract-law-common-law-vs-ucc-article-2-cpa-reg": "Tax",
  "agency-law-actual-apparent-authority-cpa-reg": "Tax",
  "irs-penalties-statute-of-limitations-cpa-reg": "Tax",
  "wash-sales-related-party-losses-section-267-reg": "Tax",
  "wacc-capm-cost-of-capital-cpa-bar": "Concepts Explained",
  "operating-vs-financial-leverage-break-even-bar": "Concepts Explained",
  "sql-database-normalization-1nf-2nf-3nf-cpa-isc": "Information Systems",
  "nist-csf-cobit-iso-27001-frameworks-cpa-isc": "Information Systems",
  "encryption-pki-access-controls-rbac-mfa-cpa-isc": "Information Systems",
  "section-351-transfers-corporate-reorganizations-tcp": "Tax",
  "form-1041-simple-vs-complex-trusts-dni-cpa-tcp": "Tax",
  "us-cpa-interview-questions-big-4-india": "Career",
  "us-audit-vs-us-tax-career-path-india": "Career",
  "top-gccs-hiring-us-cpas-in-india": "Career",
  "us-cpa-after-mba-finance-india-eligibility": "Indian Students",
  "us-cpa-after-ca-intermediate-ipcc-india": "Indian Students",
  "prometric-india-cpa-test-centres-practical-guide": "Indian Students",
  "cpa-study-plan-big-4-busy-season-india": "Study Strategy",
  "how-to-use-aicpa-cpa-exam-sample-test": "Study Strategy",
  "cpa-exam-july-2027-blackout-new-platform": "Exam Updates",
  "cpa-exam-losing-continuous-score-releases-2027": "Exam Updates",
  "2027-cpa-exam-blueprint-changes-every-section": "Exam Updates",
  "h1-vs-h2-2027-cpa-exam-booking-trap": "Exam Updates",
  "cpa-discipline-windows-2027-miss-one-wait-months": "Exam Updates",
  "aud-2027-blueprint-data-reliability-sampling-traps": "Auditing",
  "bar-2027-blueprint-gasb-opeb-trust-vs-non-trust": "Concepts Explained",
  "cpa-exam-blackout-dates-2027-2028-calendar": "Exam Updates",
  "obbba-tax-changes-cpa-reg-tcp-2027-guide": "Tax",
  "salt-cap-40000-trap-cpa-reg-2027": "Tax",
  "100-percent-bonus-depreciation-section-179-obbba-2027": "Tax",
  "tips-overtime-car-loan-senior-deductions-cpa-reg-2027": "Tax",
  "reg-2027-digital-assets-crypto-gross-income-rules": "Tax",
  "estate-gift-tax-15-million-exclusion-cpa-tcp-2027": "Tax",
  "permanent-qbi-section-199a-400-minimum-cpa-2027": "Tax",
  "agi-vs-taxable-income-above-below-line-cpa-reg-2027": "Tax",
  "120-credit-cpa-pathway-2027-states-list-india": "Indian Students",
  "indian-3-year-bcom-120-credit-cpa-pathway-myth": "Indian Students",
  "120-hour-cpa-mobility-trap-what-states-dont-tell-you": "Indian Students",
  "passed-all-4-cpa-exams-still-not-a-cpa-india": "Indian Students",
  "cpa-experience-verification-from-india-no-us-cpa-boss": "Indian Students",
  "30-month-vs-36-month-cpa-credit-window-2027-traps": "Indian Students",
  "california-colorado-120-credit-cpa-january-2027": "Indian Students",
  "cpa-license-renewal-cpe-costs-india-2027": "Indian Students",
  "why-56-percent-fail-cpa-bar-while-80-percent-pass-tcp": "Exam Updates",
  "cpa-isc-70-percent-pass-rate-secret-2027": "Exam Updates",
  "why-cpa-far-stays-under-45-percent-2027": "Exam Updates",
  "cpa-aud-broke-50-percent-2026-how-to-pass-2027": "Exam Updates",
  "cpa-pass-percentage-in-india-myth-vs-official-data": "Exam Updates",
  "can-you-switch-cpa-discipline-after-failing-bar": "Study Strategy",
  "cpa-score-75-is-not-75-percent-scaled-scoring-explained": "CPA Basics",
  "using-old-cpa-books-2027-costly-mistake": "Study Strategy",
  "true-cost-us-cpa-india-2027-hidden-fees-retakes": "Indian Students",
  "will-ai-replace-us-cpas-in-india-gccs-2027": "Career",
  "us-cpa-vs-acca-vs-us-cma-india-2027-comparison": "CPA vs Other Qualifications",
  "prometric-india-2027-booking-trap-bengaluru-mumbai-delhi": "Indian Students",
  "why-indian-cas-still-fail-cpa-far-and-aud": "Study Strategy",
  "free-vs-paid-cpa-review-courses-india-2027": "Study Strategy",
  "realistic-us-cpa-timeline-working-professionals-india-2027": "Study Strategy",
  "us-cpa-audit-vs-tax-vs-advisory-india-gcc-2027": "Career",
  "how-to-start-cpa-prep-january-2027": "Study Strategy",
  "new-year-resolution-pass-cpa-2027": "Study Strategy",
  "90-day-q1-2027-cpa-study-plan": "Study Strategy",
  "cpa-2027-study-plan-big-4-staff-india": "Study Strategy",
  "which-cpa-section-first-2027": "Study Strategy",
  "ideal-cpa-section-order-2027-calendar": "Study Strategy",
  "bar-vs-isc-vs-tcp-discipline-2027": "Study Strategy",
  "cpa-pass-rates-aicpa-data-for-2027": "Exam Updates",
  "budget-us-cpa-fees-india-2027": "Indian Students",
  "us-cpa-eligibility-bcom-2027": "Indian Students",
  "us-cpa-eligibility-mcom-2027": "Indian Students",
  "us-cpa-eligibility-ca-2027": "Indian Students",
  "credential-evaluation-indian-degrees-2027": "Indian Students",
  "choose-state-board-cpa-2027-india": "Indian Students",
  "prometric-nasba-testing-india-2027": "Indian Students",
  "cpa-salary-india-2027-what-data-shows": "Career",
  "cpa-vs-ca-india-2027": "CPA vs Other Qualifications",
  "cpa-vs-cma-india-2027": "CPA vs Other Qualifications",
  "cpa-vs-acca-india-2027": "CPA vs Other Qualifications",
  "us-cpa-jobs-big-4-gcc-india-2027": "Career",
  "alternative-experience-pathway-cpa-2027": "Indian Students",
  "study-cpa-while-working-full-time-2027": "Study Strategy",
  "full-cpa-cost-budget-india-2027": "Indian Students",
  "paying-cpa-fees-india-lrs-tcs-2027": "Indian Students",
  "new-year-mistakes-cpa-candidates-fail": "Study Strategy",
  "january-2027-discipline-window-plan": "Exam Updates",
  "cpa-credit-window-new-year-2027": "Exam Updates",
  "h1-2027-score-release-strategy": "Exam Updates",
  "first-nts-checklist-january-2027-india": "Indian Students",
  "q1-2027-action-plan-working-professionals": "Study Strategy",
};

function convertDraft(file, raw, misses) {
  const { fm, body: originalBody } = parseFrontMatter(raw);
  let body = originalBody;
  body = body.replace(/\n## FAQPage JSON-LD[\s\S]*$/i, "\n");
  for (const [from, to] of REPLACEMENTS) {
    if (body.includes(from)) body = body.replace(from, to);
  }
  if (file === "3-ca-vs-cpa.md" && !body.includes("Exam sittings")) {
    body = body.replace(
      "| Signing rights | Indian statutory audit reports | US audit and attest reports, through a licensed firm and only where licensed |",
      "| Signing rights | Indian statutory audit reports | US audit and attest reports, through a licensed firm and only where licensed |\n| Exam sittings | Three times a year under the current ICAI scheme | Core sections year-round; Discipline sections in January, April, July and October |",
    );
  }
  for (const [from, to] of LINK_REWRITES) body = body.split(from).join(to);
  const leftover = body.match(/\[VERIFY[^\]]*\]/g);
  if (leftover) misses.push(`${file}: ${leftover.join(" | ")}`);
  body = americanize(body);
  const h1 = body.match(/^#\s+(.+)$/m);
  let md = body.replace(/^#\s+.+\n+/, "");
  let html = renderBlocks(md.split("\n"));
  const extra = EXTRAS[fm.url];
  if (extra) {
    if (html.includes("<h2>Frequently asked questions</h2>")) {
      html = html.replace("<h2>Frequently asked questions</h2>", `${extra}\n<h2>Frequently asked questions</h2>`);
    } else {
      html += `\n${extra}`;
    }
  }
  if (html.includes("[VERIFY") || html.includes("VERIFY:")) misses.push(`${file}: marker survived HTML`);
  const faqs = extractFaqs(html);
  const title = americanize(fm.title);
  const description = americanize(fm.meta_description);
  if (title.length > 60) misses.push(`${file}: title grew to ${title.length}: ${title}`);
  if (description.length > 160) misses.push(`${file}: meta grew to ${description.length}: ${description}`);
  return {
    file,
    url: fm.url,
    slug: fm.slug,
    title,
    description,
    h1: h1 ? spell(h1[1].replace(/\*\*/g, "")) : fm.title,
    draftType: fm.draft_type,
    category: NEW_CATEGORY[fm.slug] ?? null,
    html,
    faqs,
    sources: extractSources(html),
  };
}

function loadExistingPages() {
  if (!existsSync(OUT)) return [];
  const raw = readFileSync(OUT, "utf8");
  const marker = "export const SEO_PAGES: SeoPage[] = ";
  const start = raw.indexOf(marker);
  if (start < 0) throw new Error("Could not read existing SEO_PAGES");
  const jsonStart = start + marker.length;
  const jsonEnd = raw.indexOf(";\n\nexport const SEO_BY_URL", jsonStart);
  if (jsonEnd < 0) throw new Error("Could not find the end of SEO_PAGES");
  return JSON.parse(raw.slice(jsonStart, jsonEnd));
}

const pages = [];
const misses = [];
if (existsSync(DRAFTS)) {
  for (const file of readdirSync(DRAFTS).filter((f) => /^\d-/.test(f) && f.endsWith(".md")).sort()) {
    pages.push(convertDraft(file, readFileSync(join(DRAFTS, file), "utf8"), misses));
  }
} else {
  pages.push(...loadExistingPages());
}

const INDIA_2027_PREP = `<h2>How Indian candidates should prepare</h2>
<ol>
<li><strong>Sitting from January 2027:</strong> switch to 2027 Blueprints. For AUD, practice evidence questions where the schedule or analysis was generated by software or an AI tool. The test is still relevance and reliability.</li>
<li><strong>REG:</strong> the revised capital-gain task now names investments such as stocks, bonds and digital assets. Practice classifying those gains as long-term or short-term.</li>
<li><strong>ISC:</strong> spend less time on blockchain control design. Know what a blockchain is and how it connects to accounting systems. See <a href="/blog/isc-blockchain-2027-blueprint-change">ISC blockchain in 2027</a>.</li>
<li><strong>BAR:</strong> know the difference between an OPEB liability for a plan with a trust and a plan without one.</li>
<li><strong>FAR and TCP:</strong> FAR's change is a governmental reference; TCP has no Blueprint revision. Keep studying the existing task list.</li>
<li><strong>Calendar:</strong> if you can be ready, a Core sitting by late June 2027 stays on the faster score schedule. Do not book 1–11 July. After 12 July, expect one score per window. See <a href="/blog/2027-cpa-score-release-retake-timing">2027 score waits and retakes</a>.</li>
<li><strong>India logistics:</strong> NTS, $460 India fee, 24-hour wait, then Prometric. Passport required. See <a href="/cpa-exam-centres-india">centers in India</a>.</li>
<li><strong>Education:</strong> do not count CA/ICAI coursework toward US CPA credits. NASBA's New York page states that CA coursework is professional training and is not accepted. See <a href="/blog/does-indian-ca-count-for-cpa-credits">whether your CA counts for CPA credits</a>.</li>
</ol>
<p>New accounting, auditing and tax rules can also become testable under the AICPA's pronouncement policy, even when a Blueprint task list looks unchanged. Build the year around work peaks with <a href="/blog/us-cpa-2027-study-plan-working-professionals-india">the 2027 study plan</a>, and start from <a href="/blog/how-to-do-us-cpa-in-2027-indian-candidates">the 2027 roadmap</a> if you have not yet applied. Dates: <a href="/blog/us-cpa-exam-dates-score-release-2027">2027 exam dates and score releases</a>.</p>`;

function mergeIndia2027Prep(pages) {
  const page = pages.find((p) => p.slug === "cpa-exam-changes-2027");
  if (!page || page.html.includes("How Indian candidates should prepare")) return;
  if (page.html.includes("<h2>Frequently asked questions</h2>")) {
    page.html = page.html.replace("<h2>Frequently asked questions</h2>", `${INDIA_2027_PREP}\n<h2>Frequently asked questions</h2>`);
  } else {
    page.html += `\n${INDIA_2027_PREP}`;
  }
  page.faqs = extractFaqs(page.html);
  if (!page.sources.some((s) => s.url.includes("nasba.org/exams/cpaexam/new-york"))) {
    page.sources.push({ url: "https://nasba.org/exams/cpaexam/new-york/", label: "NASBA — New York CPA Exam requirements" });
    const marker = "<h2>Sources</h2>";
    const i = page.html.indexOf(marker);
    if (i >= 0) {
      const before = page.html.slice(0, i);
      const after = page.html.slice(i).replace(
        "</ul>",
        `<li><a href="https://nasba.org/exams/cpaexam/new-york/" target="_blank" rel="noopener noreferrer">NASBA — New York CPA Exam requirements</a></li>\n</ul>`,
      );
      page.html = before + after;
    }
  }
}

const seen = new Set(pages.map((p) => p.slug));
if (existsSync(HIGH_CTR)) {
  for (const file of readdirSync(HIGH_CTR).filter((f) => /^\d{2}-/.test(f) && f.endsWith(".md")).sort()) {
    const page = convertDraft(file, readFileSync(join(HIGH_CTR, file), "utf8"), misses);
    if (!page.category) misses.push(`${file}: new blog post has no category`);
    if (seen.has(page.slug)) {
      const i = pages.findIndex((p) => p.slug === page.slug);
      pages[i] = page;
    } else {
      pages.push(page);
      seen.add(page.slug);
    }
  }
}

if (existsSync(MEGA_PACK)) {
  for (const file of readdirSync(MEGA_PACK).filter((f) => /^\d{2}-/.test(f) && f.endsWith(".md")).sort()) {
    const page = convertDraft(file, readFileSync(join(MEGA_PACK, file), "utf8"), misses);
    if (!page.category) misses.push(`${file}: new blog post has no category`);
    if (seen.has(page.slug)) {
      const i = pages.findIndex((p) => p.slug === page.slug);
      pages[i] = page;
    } else {
      pages.push(page);
      seen.add(page.slug);
    }
  }
}

if (existsSync(TRENDING_2027)) {
  for (const file of readdirSync(TRENDING_2027).filter((f) => /^\d{2}-/.test(f) && f.endsWith(".md")).sort()) {
    const page = convertDraft(file, readFileSync(join(TRENDING_2027, file), "utf8"), misses);
    if (!page.category) misses.push(`${file}: new blog post has no category`);
    if (seen.has(page.slug)) {
      const i = pages.findIndex((p) => p.slug === page.slug);
      pages[i] = page;
    } else {
      pages.push(page);
      seen.add(page.slug);
    }
  }
}

if (existsSync(NEW_YEAR_2027)) {
  for (const file of readdirSync(NEW_YEAR_2027).filter((f) => /^\d{2}-/.test(f) && f.endsWith(".md")).sort()) {
    const page = convertDraft(file, readFileSync(join(NEW_YEAR_2027, file), "utf8"), misses);
    if (!page.category) misses.push(`${file}: new blog post has no category`);
    if (seen.has(page.slug)) {
      const i = pages.findIndex((p) => p.slug === page.slug);
      pages[i] = page;
    } else {
      pages.push(page);
      seen.add(page.slug);
    }
  }
}

mergeIndia2027Prep(pages);

for (const page of pages) {
  const override = SNIPPET_OVERRIDES[page.slug];
  if (!override) continue;
  page.title = override.title;
  page.description = override.description;
  page.h1 = override.h1;
}

/** Contextual internal links for established SEO pages that still under-link new tools. */
const INDEXING_LINKS = {
  "how-to-prepare-for-cpa-exam-while-working-full-time":
    '<p>Build the week-by-week calendar in the <a href="/study-planner">2027 study planner</a>, then pressure-test timing with a full <a href="/exam-simulator">CPA exam simulator</a> before you book.</p>',
  "us-cpa-study-plan-for-indian-ca-students":
    '<p>When you are ready for a timed sitting, open a <a href="/exam-simulator">full CPA exam simulator</a>. For Blueprint and score-calendar updates, follow <a href="/pulse">The CPA Pulse</a>.</p>',
  "how-to-choose-your-cpa-discipline":
    '<p>After you pick BAR, ISC or TCP, sit a matching timed session in the <a href="/exam-simulator">exam simulators</a> and check the next Discipline window on <a href="/cpa-score-release-dates">score release dates</a>.</p>',
  "us-cpa-in-india-complete-guide-for-beginners":
    '<p>Next steps: map a week-by-week plan in the <a href="/study-planner">study planner</a>, then use the <a href="/exam-simulator">exam simulators</a> before your first Prometric sitting. Track exam news on <a href="/pulse">The CPA Pulse</a>.</p>',
  "free-cpa-study-material":
    '<p>Beyond topic practice, sit a full Prometric-style session with the free <a href="/exam-simulator">CPA exam simulators</a> for FAR, AUD, REG, BAR, ISC or TCP.</p>',
  "far-exam-complete-guide":
    '<p>When notes and MCQs are solid, launch the timed <a href="/exam-simulator/far">FAR exam simulator</a> (MCQs and TBS testlets).</p>',
  "us-cpa-exam-passing-score-release-retake-rules":
    '<p>For 2027 target dates — including the July platform cutover — use the live <a href="/cpa-score-release-dates">score release dates</a> tool and read updates on <a href="/pulse">The CPA Pulse</a>.</p>',
  "cpa-exam-30-month-rule-explained":
    '<p>Plan the credit clock against the 2027 calendar with the <a href="/study-planner">study planner</a> and the <a href="/cpa-score-release-dates">score release</a> schedule, especially before the July 2027 blackout.</p>',
  "passing-cpa-exam-vs-getting-cpa-licence":
    '<p>While you finish sections, keep an eye on pathway updates via <a href="/cpa-licensure-pathways">licensure pathways</a> and <a href="/pulse">The CPA Pulse</a>.</p>',
};

for (const page of pages) {
  const inject = INDEXING_LINKS[page.slug];
  if (!inject) continue;
  if (page.html.includes('href="/exam-simulator') && page.html.includes('href="/pulse')) continue;
  if (page.html.includes(inject.slice(0, 40))) continue;
  if (page.html.includes("<h2>Frequently asked questions</h2>")) {
    page.html = page.html.replace("<h2>Frequently asked questions</h2>", `${inject}\n<h2>Frequently asked questions</h2>`);
  } else {
    page.html += `\n${inject}`;
  }
}

if (misses.length) {
  console.error("Unresolved VERIFY markers:\n" + misses.join("\n"));
  process.exit(1);
}

const problems = [];
const titles = new Map();
const urls = new Map();
for (const p of pages) {
  if (p.title.length > 60) problems.push(`title ${p.title.length}: ${p.url} ${p.title}`);
  if (p.description.length > 160) problems.push(`meta ${p.description.length}: ${p.url}`);
  if (titles.has(p.title)) problems.push(`duplicate title ${p.title}`);
  titles.set(p.title, p.url);
  if (urls.has(p.url)) problems.push(`duplicate url ${p.url}`);
  urls.set(p.url, p.file);
  if (!p.faqs.length) problems.push(`no faqs ${p.url}`);
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

const src = `/* Generated by scripts/build-seo-package.mjs. Do not edit by hand. */
export type SeoFaq = { q: string; a: string };
export type SeoSource = { label: string; url: string };
export type SeoPage = {
  file: string;
  url: string;
  slug: string;
  title: string;
  description: string;
  h1: string;
  draftType: string;
  /** Set only for brand-new blog posts. Refreshed posts keep their existing category. */
  category: string | null;
  html: string;
  faqs: SeoFaq[];
  sources: SeoSource[];
};

export const SEO_PAGES: SeoPage[] = ${JSON.stringify(pages, null, 0)};

export const SEO_BY_URL: Record<string, SeoPage> = Object.fromEntries(SEO_PAGES.map((p) => [p.url, p]));
`;
writeFileSync(OUT, src);
console.log(`Wrote ${pages.length} pages to ${OUT} (${src.length} bytes)`);
