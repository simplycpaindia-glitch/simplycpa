// Fails if British spellings appear in site text. The site uses US spelling throughout, to match
// the AICPA, NASBA and FASB terms candidates see on the exam.
//
//   npm run content:spelling
//
// URLs, slugs, file paths and bare lowercase string values ("licence" as an option value) are
// skipped, so changing one of those is a deliberate edit, never a spelling fix. Proper names
// that keep their own spelling are listed in KEEP.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

/** -ise / -isation stems that are always -ize in US English. Whole stems, so "rise", "advise" and "exercise" never match. */
const ISE_STEMS = `organ recogn derecogn real capital amort categor summar util minim maxim priorit standard special final
author apolog critic custom character memor harmon central decentral normal optim personal visual familiar item
monet securit privat legal rational stabil synchron mobil modern popular global local general internation hospital
neutral sanit subsid token jeopard scrutin symbol sympath comput digit legitim penal colon democrat econom formal
annual capsul crystall equal fertil fossil immun industrial liberal magnet material natural steril terror vandal
euphem agon fantas idol ideal individual marginal mechan metabol mesmer motor oxid patron polar polymer revital
romantic satir scandal sensit social stigmat strateg tantal tender theor tranquil trivial union urban westerni
operational institutional commercial conceptual contextual contractual dramat incentiv commodit`.split(/\s+/);

const ISE_ENDINGS: [string, string][] = [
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

/** Proper names that keep their own spelling. */
const KEEP = [
  /Organisation for Economic Co-operation/g, /Ministry of Labour/g, /Labour and Employment/g, /International Labour/g,
  /Labour Party/g, /Labour Code/g, /Development Programme/g, /Food Programme/g, /Centres? for [A-Z]/g, /National Defence/g,
];

const US: Record<string, string> = {};
for (const stem of ISE_STEMS) for (const [b, a] of ISE_ENDINGS) US[stem + b] = stem + a;
for (const pair of WORDS) {
  const [b, a] = pair.split(":");
  US[b] = a;
}

const WORD_RE = new RegExp(`\\b(${Object.keys(US).sort((a, b) => b.length - a.length).join("|")})\\b`, "gi");
const TOKEN_CH = /[A-Za-z0-9\-_/.#:?=&%@]/;

function skipped(text: string, start: number, end: number): boolean {
  let a = start;
  let b = end;
  while (a > 0 && TOKEN_CH.test(text[a - 1])) a--;
  while (b < text.length && TOKEN_CH.test(text[b])) b++;
  const tok = text.slice(a, b).replace(/[.,:;?]+$/, "");
  if (/[/_#@=]/.test(tok) || tok.includes("http")) return true; // URLs, paths, anchors
  if (tok.replace(/^\.+|\.+$/g, "").includes(".")) return true; // file names, property paths
  const quote = text[a - 1];
  if (tok.includes("-") && tok === tok.toLowerCase() && /["'`]/.test(quote ?? "")) return true; // slugs and ids
  if (/["']/.test(quote ?? "") && text[b] === quote && tok === tok.toLowerCase()) return true; // bare string values
  return KEEP.some((re) => [...text.matchAll(re)].some((m) => m.index! <= start && start < m.index! + m[0].length));
}

function* files(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name === "generated" || name === "node_modules") continue;
      yield* files(p);
    }
    else if (/\.tsx?$/.test(name)) yield p;
  }
}

const problems: string[] = [];
for (const root of ["src", "prisma/seed-data"]) {
  for (const file of files(root)) {
    const text = readFileSync(file, "utf8");
    for (const m of text.matchAll(WORD_RE)) {
      if (skipped(text, m.index!, m.index! + m[0].length)) continue;
      const line = text.slice(0, m.index!).split("\n").length;
      problems.push(`${file}:${line}  ${m[0]} → ${US[m[0].toLowerCase()]}`);
    }
  }
}

if (problems.length) {
  console.error(`${problems.length} British spelling(s). Use US spelling, or add a proper name to KEEP in scripts/check-spelling.ts:`);
  for (const p of problems.slice(0, 50)) console.error(`  ${p}`);
  process.exit(1);
}
console.log("Spelling: US forms only.");
