import { PageHero } from "../components/PageHero";
import { SEO } from "../components/SEO";
import { ServiceCardPremium } from "../components/ServiceCardPremium";
import { Link } from "react-router";
import { Button } from "../components/ui/button";

// Import product images
import customOrthoticsImg from "@/assets/9aabea5badc8e319a69eaad9da1dd23b1c7e6481.webp";
import offTheShelfImg from "@/assets/477f91a9c7ebdc01e1a75b8cdd3b21ddad197960.webp";
import mobilityAidsImg from "@/assets/424428bc84af628c229a68e5a8e17f73eb46101c.webp";
import compressionGarmentsImg from "@/assets/93d9306dca2d06ebc10714a568c9f5598f582439.webp";
import breastProstheticsImg from "@/assets/538a1e8e3cf714b78cdc63eff3781dc6a8484b41.webp";
import limbProstheticsImg from "@/assets/3425be9966550c5581635147cd454de36d66ca07.webp";

export function ServicesPage() {
  const productCategories = [
    {
      title: "Custom Orthotics",
      description: "For a foot that drags, a spine curving during growth, painful feet or a weak, unstable joint: braces, splints and insoles made for your body.",
      image: offTheShelfImg,
      link: "/services/custom-orthotics",
      features: [
        "Custom-fit arm and leg braces, including AFO braces",
        "Spinal and neurological support devices",
        "Paediatric orthotic solutions",
        "Precision-crafted insoles and supports"
      ],
    },
    {
      title: "Off-the-Shelf Orthotics",
      description: "For a sprained ankle, an unstable knee, a hand that goes numb at night, or support after an operation: ready-made braces and supports, fitted after an assessment.",
      image: mobilityAidsImg,
      link: "/services/off-the-shelf-orthotics",
      features: [
        "Joint braces and post-operative supports",
        "Injury management and soft support",
        "Sports bracing and protection",
        "Ready-to-use mobility solutions"
      ],
    },
    {
      title: "Mobility Aids",
      description: "For anyone unsteady on their feet, at risk of a fall or coming home from hospital: walking aids and wheelchairs chosen for how you move.",
      image: customOrthoticsImg,
      link: "/services/mobility-aids",
      features: [
        "Crutches, walking sticks, and frames",
        "Wheelchairs and transfer aids",
        "Toilet seat raisers and bathroom support",
        "Expert guidance on proper use"
      ],
    },
    {
      title: "Medical Compression",
      description: "For swollen or aching legs, varicose veins and lymphoedema: graduated compression stockings, compression pantyhose and made-to-measure compression garments.",
      image: compressionGarmentsImg,
      link: "/services/compression",
      features: [
        "Below-knee (BK) and thigh-high (AK) compression stockings",
        "Compression pantyhose, tights and maternity compression",
        "Compression class A, 1, 2 and 3: measured and fitted",
        "Flat-knit compression for lymphoedema and lipoedema"
      ],
    },
    {
      title: "Breast & Silicone Prosthetics",
      description: "Breast forms and silicone prostheses after mastectomy or lumpectomy, fitted with privacy and dignity in Sandton or at home.",
      image: breastProstheticsImg,
      link: "/services/breast-prosthetics",
      features: [
        "Breast prostheses and nipple solutions",
        "Finger and toe prosthetics",
        "Facial and cosmetic prostheses",
        "Private, respectful fittings"
      ],
    },
    {
      title: "Upper & Lower Limb Prosthetics",
      description: "After an amputation or a limb difference: legs and arms made for you, fitted at the Sandton rooms or at your home or hospital bed.",
      image: limbProstheticsImg,
      link: "/services/prosthetics",
      features: [
        "Upper and lower limb prostheses",
        "Paediatric prosthetic care",
        "Functional and cosmetic designs",
        "Ongoing support and adjustments"
      ],
    },
  ];

  return (
    <>
      <SEO
        fullTitle="Orthotic & Prosthetic Services Sandton | Farida Cajee-Botes"
        title="Orthotic, Prosthetic & Compression Services"
        description="For an injury, limb loss or swollen legs: orthotic and prosthetic services in Sandton or at home, from braces and insoles to prosthetics and compression."
        keywords="orthotist prosthetist South Africa, orthotic services, prosthetic services, medical compression services, compression stockings, compression garments, compression therapy South Africa, custom orthotics, off-the-shelf orthotics, mobility aids, breast prosthetics"
      />
      {/* Hero Section */}
      

      {/* Services Grid Section. overflow-x-clip: see the same section on the
          homepage (stops the floating card pictures scrolling the page sideways). */}
      <section className="relative py-16 md:py-32 pt-32 bg-[#E9F4FB] overflow-x-clip">
        {/* Blur transition from previous section */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-t from-transparent to-[var(--purple-soft)]/60 backdrop-blur-md pointer-events-none z-0"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto mb-16 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-dark)] mb-4">
              Orthotic and Prosthetic Services in Sandton
            </h1>
            <p className="text-lg text-[var(--text-muted)] leading-relaxed">
              For an injury, an illness, limb loss or swollen legs, we offer a full range of orthotic, prosthetic and medical compression services, from custom-made devices and made-to-measure compression garments to off-the-shelf solutions. Each one starts with an assessment and is planned around you.
            </p>
            {/* Final check 12 Nov 2026: the first Book link on a phone sat at
                y 4,285. This puts it on the first phone screen. */}
            <div className="mt-6 flex justify-center">
              <Link to="/contact#book">
                <Button size="lg" className="h-11 bg-[var(--text-dark)] hover:bg-[var(--text-dark)]/90 text-white rounded-full px-8">
                  Book Assessment
                </Button>
              </Link>
            </div>
            {/* T-29: the hub's link to the home and hospital visits page. The
                wording restates what the site already says (assessment and
                fitting at home or at the hospital bedside). */}
            <p className="mt-4 text-lg text-[var(--text-muted)] leading-relaxed">
              Can't easily get to the rooms? Assessment and fitting can also happen at your home or hospital bedside:{" "}
              <Link to="/services/home-visits" className="text-[var(--accent-purple)] underline underline-offset-4 hover:opacity-80">
                home and hospital visits
              </Link>
              .
            </p>
          </div>

          {/* Premium Cards Grid - Same as HomePage */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-14 pt-20 pb-12">
            {productCategories.map((service, index) => (
              <div key={service.title} className="flex">
                <ServiceCardPremium
                  headingLevel={2}
                  index={index + 1}
                  title={service.title}
                  description={service.description}
                  image={service.image}
                  features={service.features}
                  link={service.link}
                  lazy={index >= 3}
                />
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <h2 className="text-2xl font-semibold text-[var(--text-dark)] mb-4">
              Ready to get started?
            </h2>
            <p className="text-[var(--text-muted)] mb-6">
              Contact us to book an assessment or discuss which service is right for you
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact#book">
                <Button size="lg" className="h-11 bg-[var(--text-dark)] hover:bg-[var(--text-dark)]/90 text-white rounded-full px-8">
                  Book Assessment
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="h-11 rounded-full border-2 px-8">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}