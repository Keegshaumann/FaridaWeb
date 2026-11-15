import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { SEO } from "../components/SEO";
import { BodyMap } from "../components/body-map/BodyMap";

const COMMON_CONDITIONS = [
  "Sports Injuries",
  "Arthritis & Joint Pain",
  "Sprains & Strains",
  "Post-Surgical Recovery",
  "Lymphoedema & Swelling",
  "Diabetic Foot Care",
  "Back & Posture Pain",
  "Limb Loss",
];

// Guides to common problems: the two condition pages (W60) and the existing
// heel-pain section and articles that already answer a problem search.
const CONDITION_LINKS = [
  { to: "/conditions/drop-foot", title: "Drop foot", line: "Your foot drags or catches as you walk" },
  { to: "/conditions/flat-head-baby", title: "Flat head in babies", line: "A flat spot on your baby's head, and whether helmets work" },
  { to: "/services/custom-orthotics#heel-pain", title: "Heel pain", line: "Pain under your heel on the first steps of the day" },
  { to: "/blog/diabetic-shoes-and-insoles", title: "Diabetic feet", line: "Do I need diabetic shoes or insoles?" },
  { to: "/blog/child-walking-on-toes-when-to-worry", title: "Toe walking", line: "Your child walks on their toes: when to worry" },
  { to: "/blog/can-orthotics-fix-flat-feet", title: "Flat feet", line: "Can orthotics fix flat feet permanently?" },
  { to: "/blog/does-my-child-need-orthotics", title: "Flat feet in children", line: "Does my child need orthotics for flat feet?" },
];

export function ConditionsPage() {
  return (
    <>
      <SEO
        fullTitle="Conditions We Treat | Farida Cajee-Botes"
        title="Conditions We Treat"
        description="Find your pain on our interactive body map and see the orthotic or prosthetic solution (braces, insoles, compression or prosthetics) that can help."
        keywords="orthotic solutions for pain, knee brace, ankle brace, back support, cervical collar, plantar fasciitis insole, hernia support belt, lymphoedema compression, prosthetic limb South Africa"
      />

      {/* Hero */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-[var(--purple-light)] to-[var(--purple-soft)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-dark)]">
              Conditions <span className="text-[var(--accent-purple)]">We Treat</span>
            </h1>
            <p className="mt-4 text-lg text-[var(--text-muted)] leading-relaxed">
              Whether you're recovering from an operation, managing a sports injury, or living with
              chronic pain, our clinician-led assessments match you to the right orthotic or prosthetic
              solution for your individual needs.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-2.5">
              {/* These look like buttons, so a tap takes you down to the body map
                  (they were plain spans and a tap did nothing). min-h-11: now that
                  they are tap targets, 44px tall rather than 36px. */}
              {COMMON_CONDITIONS.map((c) => (
                <a
                  key={c}
                  href="#body-map"
                  className="inline-flex min-h-11 items-center rounded-full bg-[var(--text-dark)] px-4 py-2 text-sm font-medium text-white/95 shadow-sm"
                >
                  {c}
                </a>
              ))}
            </div>
          </div>
        </div>
        {/* Blur transition to next section */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#E9F4FB]/90 backdrop-blur-md pointer-events-none z-0"></div>
      </section>

      {/* Interactive body map */}
      <section id="body-map" className="relative scroll-mt-16 py-16 md:py-24 bg-[#E9F4FB]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">
              Where does it hurt?
            </h2>
            <p className="mt-3 text-[var(--text-muted)] leading-relaxed">
              Select a point on the body, or a condition, to see the device we'd recommend and the
              service that provides it.
            </p>
            <p className="mt-3 text-sm text-[var(--text-muted)]/80">
              This is a guide, not a diagnosis. Every recommendation is confirmed by an individual
              clinical assessment.
            </p>
          </div>

          <div className="mx-auto max-w-5xl">
            <BodyMap />
          </div>
        </div>
      </section>

      {/* W60 (15 Nov 2026): guides to the problems people search for before they
          look for an orthotist, as plain crawlable links (the body map's own links
          only exist after a tap). Each guide says when to see a doctor first. */}
      <section id="guides" className="relative scroll-mt-16 pt-2 pb-16 md:pb-24 bg-[#E9F4FB]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-3xl md:text-4xl font-bold text-[var(--text-dark)]">
              Read about a problem first
            </h2>
            <p className="mt-3 text-center text-lg leading-relaxed text-[var(--text-muted)]">
              What it is, what to try first, and when to see a doctor before you see us.
            </p>
            <ul className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
              {CONDITION_LINKS.map((c) => (
                <li key={c.to}>
                  <Link
                    to={c.to}
                    className="flex h-full min-h-[44px] flex-col rounded-2xl bg-white px-5 py-4 shadow-sm transition-colors hover:bg-[var(--purple-light)]"
                  >
                    <span className="text-lg font-semibold text-[var(--text-dark)] underline decoration-[var(--accent-purple)]/50 underline-offset-2">
                      {c.title}
                    </span>{" "}
                    <span className="mt-1 text-base leading-relaxed text-[var(--text-muted)]">{c.line}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Reassurance / CTA */}
      <section className="relative py-16 md:py-24 bg-gradient-to-br from-[var(--pink-light)] to-[var(--pink-soft)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl md:text-3xl font-semibold text-[var(--text-dark)]">
              Don't see your condition?
            </h2>
            <p className="mt-3 text-[var(--text-muted)] leading-relaxed">
              This is a guide, not a diagnosis. If your pain isn't listed, or you're not sure which
              solution is right for you, get in touch. Every treatment plan begins with a thorough,
              individual assessment in your home or hospital room.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact#book">
                <Button size="lg" className="rounded-full bg-[var(--text-dark)] px-8 text-white hover:bg-[var(--text-dark)]/90">
                  Book an Assessment
                </Button>
              </Link>
              <Link to="/services">
                <Button size="lg" variant="outline" className="rounded-full border-2 px-8">
                  View All Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
