import { Link, useParams } from "react-router";
import { ArrowLeft, TriangleAlert } from "lucide-react";
import { Button } from "../components/ui/button";
import { SEO } from "../components/SEO";
import { RichText } from "../components/blog/RichText";
import { FaqSection, faqPageSchema } from "../components/FaqSection";
import { getGuideBySlug, type ConditionGuide, type GuideBlock } from "../data/conditions";
import { getPostBySlug } from "../data/blog-posts";
import { imageSize } from "../data/image-sizes";
import { NotFoundPage } from "./NotFoundPage";

// W60 (15 Nov 2026): one page per condition people search for before they look
// for an orthotist (/conditions/<slug>). Content lives in data/conditions.ts.
// Mobile first: the H1, the answer and the Book button sit on the first phone
// screen; body text is 18px (16px minimum everywhere, sources included).

const BASE = "https://www.cajeebotes.com";
const telClass =
  "font-medium text-[var(--purple-medium)] underline decoration-[var(--accent-purple)]/50 underline-offset-2 hover:text-[var(--text-dark)] whitespace-nowrap";
const body = "text-lg leading-relaxed text-[var(--text-muted)]";

function guideSchema(g: ConditionGuide) {
  const url = `${BASE}/conditions/${g.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        name: g.h1,
        description: g.description,
        url,
        inLanguage: "en-ZA",
        dateModified: g.dateModified,
        image: `${BASE}${g.lead.share}`,
        about: { "@type": "MedicalCondition", name: g.condition.name, alternateName: g.condition.alternateName },
        publisher: {
          "@type": "MedicalBusiness",
          name: "Farida Cajee-Botes Orthotist & Prosthetist",
          url: BASE,
        },
        citation: g.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
          { "@type": "ListItem", position: 2, name: "Conditions We Treat", item: `${BASE}/conditions` },
          { "@type": "ListItem", position: 3, name: g.h1.split(":")[0], item: url },
        ],
      },
      faqPageSchema(g.faqs),
    ],
  };
}

function Contact() {
  return (
    <p className={body}>
      Assessments are at the Orthocast Morningside rooms in Sandton by appointment (
      <a href="tel:+27118839100" className={telClass}>011&nbsp;883&nbsp;9100</a>), or at your home or
      hospital bedside across Johannesburg, Sandton, Midrand, Centurion and Pretoria (
      <a href="tel:+27799982203" className={telClass}>079&nbsp;998&nbsp;2203</a>).{" "}
      <RichText text="[Book an assessment](/contact#book)." />
    </p>
  );
}

function Block({ block }: { block: GuideBlock }) {
  if ("p" in block) {
    return (
      <p className={body}>
        <RichText text={block.p} />
      </p>
    );
  }
  if ("ul" in block) {
    return (
      <ul className="list-disc space-y-2 pl-6">
        {block.ul.map((li) => (
          <li key={li} className={body}>
            <RichText text={li} />
          </li>
        ))}
      </ul>
    );
  }
  if ("img" in block) {
    return (
      <figure>
        <img
          src={block.img.src}
          alt={block.img.alt}
          {...imageSize(block.img.src)}
          loading="lazy"
          decoding="async"
          className="mx-auto h-auto w-full max-w-[480px] rounded-xl"
        />
      </figure>
    );
  }
  if ("alert" in block) {
    return (
      <div className="rounded-xl border-l-4 border-[var(--text-dark)] bg-[var(--pink-light)] p-5">
        <p className="flex items-start gap-2 text-lg font-semibold text-[var(--text-dark)]">
          <TriangleAlert aria-hidden="true" className="mt-1 h-5 w-5 flex-shrink-0" />
          <span>{block.alert.title}</span>
        </p>
        {block.alert.intro && (
          <p className={`${body} mt-2`}>
            <RichText text={block.alert.intro} />
          </p>
        )}
        {block.alert.items.length === 1 ? (
          <p className="mt-2 text-lg leading-relaxed text-[var(--text-dark)]">
            <RichText text={block.alert.items[0]} />
          </p>
        ) : (
          <ul className="mt-2 list-disc space-y-2 pl-6">
            {block.alert.items.map((li) => (
              <li key={li} className="text-lg leading-relaxed text-[var(--text-dark)]">
                <RichText text={li} />
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
  return <Contact />;
}

export function ConditionGuidePage() {
  const { slug } = useParams();
  const g = getGuideBySlug(slug);
  if (!g) return <NotFoundPage />;
  const related = g.relatedSlugs.map(getPostBySlug).filter(Boolean);

  return (
    <>
      <SEO
        fullTitle={g.fullTitle}
        title={g.h1}
        description={g.description}
        ogImage={`${BASE}${g.lead.share}`}
        schema={guideSchema(g)}
      />

      {/* Hero: the answer and the booking action on the first phone screen */}
      <section className="relative bg-[#E9F4FB] pt-[90px] pb-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <Link
              to="/conditions"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-medium text-[var(--purple-medium)] hover:text-[var(--text-dark)]"
            >
              <ArrowLeft className="h-4 w-4" /> Conditions we treat
            </Link>
            <h1 className="mt-2 text-3xl md:text-4xl font-bold leading-tight text-[var(--text-dark)]">{g.h1}</h1>
            <p className="mt-4 text-lg leading-relaxed text-[var(--text-dark)]/80">
              <RichText text={g.intro} />
            </p>
            <div className="mt-6">
              <Link to="/contact#book">
                <Button size="lg" className="h-11 rounded-full bg-[var(--text-dark)] px-8 text-white hover:bg-[var(--text-dark)]/90">
                  Book Assessment
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative pb-16 bg-[#E9F4FB]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <figure className="max-w-3xl mx-auto mb-6">
            <img
              src={g.lead.src}
              alt={g.lead.alt}
              {...imageSize(g.lead.src)}
              {...{ fetchpriority: "high" }}
              className="aspect-[16/9] w-full rounded-2xl object-cover shadow-sm"
            />
            <figcaption className="mt-2 text-base text-[var(--text-muted)]">{g.lead.caption}</figcaption>
          </figure>

          <article className="max-w-3xl mx-auto rounded-2xl bg-white p-6 md:p-12 shadow-sm">
            {/* Jump links: the sections are long on a phone */}
            <nav aria-label="On this page" className="mb-8 rounded-xl bg-[var(--pink-light)] p-5">
              <p className="text-base font-semibold text-[var(--text-dark)]">On this page</p>
              <ul className="mt-2 space-y-1">
                {g.sections
                  .filter((s) => s.id)
                  .map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="inline-flex min-h-[44px] items-center text-base text-[var(--purple-medium)] underline decoration-[var(--accent-purple)]/50 underline-offset-2"
                      >
                        {s.heading}
                      </a>
                    </li>
                  ))}
              </ul>
            </nav>

            {g.sections.map((s, i) => (
              <section key={s.heading} id={s.id} className={`scroll-mt-24 ${i === 0 ? "" : "mt-10"}`}>
                <h2 className="mb-4 text-2xl font-semibold text-[var(--text-dark)]">{s.heading}</h2>
                <div className="space-y-4">
                  {s.blocks.map((b, bi) => (
                    <Block key={bi} block={b} />
                  ))}
                </div>
              </section>
            ))}

            {/* Sources: 16px on phones, like the rest of the page */}
            <div className="mt-12 border-t border-[var(--purple-soft)]/40 pt-6">
              <h2 className="text-lg font-semibold text-[var(--text-dark)]">Sources</h2>
              <p className="mt-1 text-base text-[var(--text-muted)]">Last checked on {g.checked}.</p>
              {/* Each source is one whole-row link, about 46px tall, so it's an easy tap on phones */}
              <ol className="mt-2 list-decimal pl-5">
                {g.sources.map((s) => (
                  <li key={s.url} className="text-base leading-relaxed text-[var(--text-muted)]">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener"
                      className="block py-2.5 hover:text-[var(--text-dark)]"
                    >
                      <span className="underline decoration-[var(--accent-purple)]/50 underline-offset-2">{s.title}</span>{" "}
                      ({s.publisher})
                    </a>
                  </li>
                ))}
              </ol>
            </div>

            {related.length > 0 && (
              <div className="mt-10">
                <h2 className="text-lg font-semibold text-[var(--text-dark)]">Related reading</h2>
                <ul className="mt-3 space-y-3">
                  {related.map((r) => (
                    <li key={r!.slug}>
                      <Link
                        to={`/blog/${r!.slug}`}
                        className="text-lg text-[var(--purple-medium)] underline decoration-[var(--accent-purple)]/50 underline-offset-2 hover:text-[var(--text-dark)]"
                      >
                        {r!.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-10 rounded-xl border border-[var(--purple-soft)]/60 p-6 text-center">
              <p className="text-lg font-semibold text-[var(--text-dark)]">Have a question about your own situation?</p>
              <p className="mt-1 text-base text-[var(--text-muted)]">
                Every device starts with an individual assessment: at home, in hospital or at the rooms.
              </p>
              <Link to="/contact#book" className="mt-4 inline-block">
                <Button className="h-11 rounded-full bg-[var(--text-dark)] px-6 text-white hover:bg-[var(--text-dark)]/90">
                  Book an assessment
                </Button>
              </Link>
            </div>
          </article>
        </div>
      </section>

      <FaqSection
        faqs={g.faqs}
        eyebrow="Common questions"
        heading={`${g.h1.split(":")[0]}: your questions answered`}
        intro={`Sources are linked in the answers and were last checked on ${g.checked}.`}
      />
    </>
  );
}

