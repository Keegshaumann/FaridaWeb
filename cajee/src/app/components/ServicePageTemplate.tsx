import { ReactNode } from "react";
import { Link } from "react-router";
import { Button } from "./ui/button";
import { Check } from "lucide-react";
import { SEO } from "./SEO";
import { ServiceProductsSection } from "./products/ServiceProductsSection";
import type { ServiceSlug } from "../data/device-types";
import { FaqSection, faqPageSchema, type Faq } from "./FaqSection";
import { getPostBySlug } from "../data/blog-posts";
import { RichText } from "./blog/RichText";

interface ServicePageTemplateProps {
  title: string;
  subtitle: string;
  whatIsIt: string;
  benefits: string[];
  availableServices: string[];
  clinicalApproach: string;
  /** When set, renders the filterable device catalogue for this service. */
  serviceSlug?: ServiceSlug;
  additionalSections?: ReactNode;
  /** A problem-first section shown straight after "What is it?" / "How can it help?",
   *  before the device catalogue (e.g. heel pain on the custom orthotics page). */
  problemSection?: ReactNode;
  seoTitle?: string;
  seoFullTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  /** Rendered as a crawlable <details> list and mirrored into FAQPage schema. */
  faqs?: Faq[];
  /** One line under the FAQ heading, e.g. when the answers' sources were last checked. */
  faqIntro?: string;
  /** Blog slugs to link down to. Service pages previously linked to no articles at all. */
  relatedSlugs?: string[];
}

// The service this page describes, provided by the practice, plus its FAQ.
// Every field repeats what the page shows: the H1, the "What is it?" text and
// the areas the home and hospital visits cover (the same list as the site-wide
// MedicalBusiness block in SEO.tsx). Provider is named exactly as there.
function serviceSchema(title: string, whatIsIt: string, faqs?: Faq[]) {
  const graph: object[] = [
    {
      "@type": "Service",
      name: title,
      description: whatIsIt,
      provider: {
        "@type": "MedicalBusiness",
        name: "Farida Cajee-Botes Orthotist & Prosthetist",
        url: "https://www.cajeebotes.com",
      },
      areaServed: ["Sandton", "Johannesburg", "Midrand", "Centurion", "Pretoria", "Gauteng"],
    },
  ];
  if (faqs && faqs.length > 0) graph.push(faqPageSchema(faqs));
  return { "@context": "https://schema.org", "@graph": graph };
}

export function ServicePageTemplate({
  title,
  subtitle,
  whatIsIt,
  benefits,
  availableServices,
  clinicalApproach,
  serviceSlug,
  additionalSections,
  problemSection,
  seoTitle,
  seoFullTitle,
  seoDescription,
  seoKeywords,
  faqs,
  faqIntro,
  relatedSlugs,
}: ServicePageTemplateProps) {
  const related = (relatedSlugs ?? []).map(getPostBySlug).filter(Boolean);
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-[var(--purple-light)] to-[var(--purple-soft)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-dark)] mb-4">
              {title}
            </h1>
            {subtitle && (
              <p className="text-lg md:text-xl text-[var(--text-muted)] leading-relaxed">
                {subtitle}
              </p>
            )}
            {/* The page's booking action on the first screen. Before this, the
                first "Book Assessment" on a phone was thousands of pixels down,
                in the CTA at the end. Same link and label as that CTA; h-11 for
                a 44px tap target. */}
            <div className="mt-8 flex justify-center">
              <Link to="/contact#book">
                <Button size="lg" className="h-11 bg-[var(--text-dark)] hover:bg-[var(--text-dark)]/90 text-white rounded-full px-8">
                  Book Assessment
                </Button>
              </Link>
            </div>
          </div>
        </div>
        {/* Blur transition to next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#E9F4FB]/90 backdrop-blur-md pointer-events-none z-0"></div>
      </section>

      {/* Main Content */}
      <div className="relative py-16 md:py-24 bg-[#E9F4FB]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto space-y-16">
            {/* What is it? + How can it help? side by side so the devices appear sooner */}
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12">
              <section>
                <h2 className="text-2xl md:text-3xl font-semibold text-[var(--text-dark)] mb-6">
                  What is it?
                </h2>
                <p className="text-lg text-[var(--text-muted)] leading-relaxed">
                  {whatIsIt}
                </p>
              </section>

              <section>
                <h2 className="text-2xl md:text-3xl font-semibold text-[var(--text-dark)] mb-6">
                  How can it help?
                </h2>
                <ul className="space-y-3">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-6 w-6 text-[var(--accent-purple)] flex-shrink-0 mt-0.5" />
                      <span className="text-[var(--text-muted)] leading-relaxed">
                        <RichText text={benefit} />
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {problemSection}

            {/* Devices catalogue (filterable) or fallback Available Services list */}
            {serviceSlug ? (
              <ServiceProductsSection service={serviceSlug} />
            ) : (
              <section>
                <h2 className="text-2xl md:text-3xl font-semibold text-[var(--text-dark)] mb-6">
                  Available Services
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {availableServices.map((service, index) => (
                    <div
                      key={index}
                      className="bg-[var(--purple-soft)] rounded-xl p-5 border border-[var(--purple-medium)]"
                    >
                      <p className="text-[var(--text-dark)]">{service}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Additional Sections */}
            {additionalSections}

            {/* Clinical Approach */}
            <section className="relative bg-gradient-to-br from-[var(--purple-light)] to-[var(--purple-soft)] rounded-2xl p-8 md:p-10">
              <h2 className="text-2xl md:text-3xl font-semibold text-[var(--text-dark)] mb-6">
                Our Clinical Approach
              </h2>
              <p className="text-lg text-[var(--text-muted)] leading-relaxed">
                {clinicalApproach}
              </p>
            </section>

            {/* Related reading. Service pages previously linked to no blog article at
                all, so the long-tail content the blog earns had nowhere to flow. */}
            {related.length > 0 && (
              <section className="pt-8">
                <h2 className="text-2xl font-semibold text-[var(--text-dark)] mb-4">
                  Related reading
                </h2>
                <ul className="space-y-3">
                  {related.map((r) => (
                    <li key={r!.slug}>
                      <Link
                        to={`/blog/${r!.slug}`}
                        className="text-[var(--accent-purple)] underline underline-offset-4 hover:opacity-80"
                      >
                        {r!.title}
                      </Link>
                      <p className="mt-1 text-base md:text-sm text-[var(--text-muted)]">{r!.excerpt}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* CTA */}
            <section className="text-center pt-8">
              <h3 className="text-2xl font-semibold text-[var(--text-dark)] mb-4">
                Ready to get started?
              </h3>
              <p className="text-[var(--text-muted)] mb-6">
                Contact us to book an assessment or discuss your needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact#book">
                  <Button size="lg" className="h-11 md:h-10 bg-[var(--text-dark)] hover:bg-[var(--text-dark)]/90 text-white rounded-full px-8">
                    Book Assessment
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="h-11 md:h-10 rounded-full border-2 px-8">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>

      {faqs && faqs.length > 0 && (
        <FaqSection
          faqs={faqs}
          eyebrow="Common questions"
          heading={`${title}: your questions answered`}
          intro={faqIntro}
        />
      )}

      {/* SEO */}
      {seoTitle && seoDescription && (
        <SEO
          title={seoTitle}
          fullTitle={seoFullTitle}
          description={seoDescription}
          keywords={seoKeywords}
          schema={serviceSchema(title, whatIsIt, faqs)}
        />
      )}
    </>
  );
}