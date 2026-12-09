import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";
import { formatIsoDate } from "@/lib/utils";
import { CITY_INFO } from "@/lib/guides/data";
import { INDIA_TEST_CITIES, INDIA_TEST_CITIES_SOURCE, PROMETRIC_LOCATOR, USD_INR, formatInr, formatUsd, toInr } from "@/lib/india";
import { RichContent } from "@/components/content/RichContent";
import { absoluteTitle, faqJsonLd, omitSection, seoPage } from "@/lib/seo-package";

const PATH = "/cpa-exam-centres-india";
const seo = seoPage(PATH)!;

export const metadata: Metadata = {
  title: absoluteTitle(seo.title),
  description: seo.description,
  alternates: { canonical: PATH },
};

export const revalidate = 3600;

export default async function ExamCentresIndiaPage() {
  const intl = await prisma.fee.findFirst({ where: { feeType: "INTERNATIONAL_ADMIN" }, select: { amount: true, sourceUrl: true } });
  const fee = Number(intl?.amount ?? 0);

  const faqLd = faqJsonLd(seo.faqs);
  const jsonLd = [faqLd, {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "CPA for Indians", item: `${SITE_URL}/indian-candidates` },
      { "@type": "ListItem", position: 3, name: "CPA exam centers in India", item: `${SITE_URL}${PATH}` },
    ],
  }].filter(Boolean);

  return (
    <>
      <JsonLd data={jsonLd} />
      <div className="border-b border-ink-950/10 bg-paper-100 py-12">
        <Container className="max-w-4xl">
          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-ink-400">
            <Link href="/indian-candidates" className="hover:text-ink-950">CPA for Indians</Link>
            <span>/</span>
            <span className="text-ink-950">Exam centers in India</span>
          </div>
          <h1 className="font-display text-4xl font-medium text-balance text-ink-950">{seo.h1}</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-400">
            Where you can sit the US CPA Exam without traveling abroad, how booking works, and what it costs in rupees.
          </p>
        </Container>
      </div>

      <Container className="max-w-4xl py-10">
        <div className="rounded-lg border-l-4 border-gold-500 bg-paper-100 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">In short</p>
          <p className="mt-2 leading-relaxed text-ink-950">
            You can take every section of the US CPA Exam at Prometric centers in {INDIA_TEST_CITIES.length} Indian cities. You pay an
            extra international testing fee of {formatUsd(fee)} (about {formatInr(toInr(fee))}) for each section you sit in India.
          </p>
        </div>

        <section aria-labelledby="cities" className="mt-10">
          <h2 id="cities" className="font-display text-2xl font-medium text-ink-950">The {INDIA_TEST_CITIES.length} cities</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {INDIA_TEST_CITIES.map((city) => {
              const guide = CITY_INFO.find((c) => city.startsWith(c.name));
              return (
                <li key={city} className="rounded-lg border border-ink-950/10 bg-paper-50 px-4 py-3 font-medium text-ink-950">
                  {guide ? (
                    <Link href={`/us-cpa-in/${guide.slug}`} className="underline underline-offset-2">
                      {city}
                    </Link>
                  ) : (
                    city
                  )}
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-sm text-ink-400">
            As listed by{" "}
            <a href={INDIA_TEST_CITIES_SOURCE} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">NASBA</a>.
            Center addresses and seat availability are on{" "}
            <a href={PROMETRIC_LOCATOR} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Prometric&apos;s CPA page</a>
            ; check them when you book, because centers can change.
          </p>
        </section>

        <div className="mt-10">
          <RichContent html={omitSection(seo.html, "The 8 test center cities")} />
        </div>

        <p className="mt-10 rounded-lg border border-ink-950/10 bg-paper-100/60 p-5 text-sm leading-relaxed text-ink-800">
          Rupee amounts use the {USD_INR.source}: ₹{USD_INR.rate} per US dollar on {formatIsoDate(USD_INR.asOf)}. Your bank will apply
          its own rate and charges.{" "}
          {intl?.sourceUrl && (
            <>
              <a href={intl.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Fee source</a>.
            </>
          )}
        </p>

        <nav aria-label="More for Indian candidates" className="mt-10 border-t border-ink-950/10 pt-6 text-sm">
          <p className="font-medium text-ink-950">More for Indian candidates</p>
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
            <li><Link href="/us-cpa-fees-in-inr" className="underline underline-offset-2">US CPA fees in INR</Link></li>
            <li><Link href="/indian-candidates" className="underline underline-offset-2">The CPA process for Indian candidates</Link></li>
            <li><Link href="/fees" className="underline underline-offset-2">Fee estimator</Link></li>
          </ul>
        </nav>
      </Container>
    </>
  );
}
