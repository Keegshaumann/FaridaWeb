// Condition guides: one page per problem people search for before they look for
// an orthotist (W60, 15 Nov 2026). Each guide answers the search first, says
// when to see a doctor before anyone else, and only then says where an
// orthotist fits in.
//
// Rules for this file (medical content on a health practice's site):
// - Every medical line carries its source link, in RichText's [text](url) form.
//   Sources are listed again at the end of each guide.
// - No figure without a source beside it. No prices (T-47/48/78 wait on Farida).
// - No outcome promises. Devices "support" or "hold"; they don't cure.
// - Practice lines restate what the site already says: devices.ts (the device
//   cards), the home visits page, the referral article and the clinical approach.
// - Pages are prerendered from this list (scripts/prerender.mjs reads the
//   slug lines below) and listed in the sitemap (scripts/sitemap.mjs).

import type { Faq } from "../components/FaqSection";

export type GuideBlock =
  | { p: string }
  | { ul: string[] }
  | { img: { src: string; alt: string } }
  | { alert: { title: string; intro?: string; items: string[] } }
  /** Where assessments happen, with tap-to-call numbers and the booking link. */
  | { contact: true };

export interface GuideSection {
  id?: string;
  heading: string;
  blocks: GuideBlock[];
}

export interface GuideSource {
  title: string;
  publisher: string;
  url: string;
}

export interface ConditionGuide {
  slug: string;
  h1: string;
  /** The <title>; kept to about 60 characters. */
  fullTitle: string;
  description: string;
  /** Answer-first opening, shown under the H1. */
  intro: string;
  lead: { src: string; share: string; alt: string; caption: string };
  sections: GuideSection[];
  faqs: Faq[];
  sources: GuideSource[];
  /** Shown as "Sources last checked on ..." */
  checked: string;
  /** ISO date of the last change to the guide's text. */
  dateModified: string;
  /** For the MedicalWebPage schema. */
  condition: { name: string; alternateName: string[] };
  relatedSlugs: string[];
}

const NHS_FD = "https://www.nhs.uk/conditions/foot-drop/";
const MLP_FD = "https://medlineplus.gov/ency/article/007761.htm";
const NHS_STROKE = "https://www.nhs.uk/conditions/stroke/symptoms/";
const NHS_SCIATICA = "https://www.nhs.uk/conditions/sciatica/";
const NICE_STROKE = "https://www.nice.org.uk/guidance/ng236/chapter/Recommendations";
const AFO_REVIEW = "https://pmc.ncbi.nlm.nih.gov/articles/PMC8342539/";

const NHS_FH = "https://www.nhs.uk/conditions/flat-head-syndrome-plagiocephaly-brachycephaly/";
const NHS_CS = "https://www.nhs.uk/conditions/craniosynostosis/";
const AAP_2011 = "https://pubmed.ncbi.nlm.nih.gov/22123884/";
const HEADS_BMJ = "https://pmc.ncbi.nlm.nih.gov/articles/PMC4006966/";
const CNS_HELMET = "https://portal.cns.org/Assets/16ca1501-e637-41a5-be54-287209bfba87/636985440887230000/plagiocephalygl-ch-5-orthotic-tx-pdf";

export const CONDITION_GUIDES: ConditionGuide[] = [
  {
    slug: "drop-foot",
    h1: "Drop Foot: When Your Foot Drags or Catches as You Walk",
    fullTitle: "Drop Foot (Foot Drop): Causes, What Helps & AFOs | Sandton",
    description:
      "Foot dragging or catching when you walk? What drop foot is, its common causes, when to see a doctor first, and how an AFO brace is assessed and fitted in Sandton.",
    intro: `Drop foot, also called foot drop, is when it's hard to lift the front of your foot and your toes. It usually affects one foot and can affect the way you walk ([NHS](${NHS_FD})). It is a sign of another problem, for example in a nerve, a muscle, the spine or the brain, so finding the cause comes first ([MedlinePlus](${MLP_FD})). This page is a guide, not a diagnosis.`,
    lead: {
      src: "/blog/drop-foot-afo-swing-diagram.webp",
      share: "/blog/drop-foot-afo-swing-diagram.jpg",
      alt: "Drawing of a lower leg swinging forward. On the left the toes drop and catch the ground. On the right an ankle-foot orthosis behind the calf and under the foot holds the foot up, so the toes clear the ground.",
      caption: "A simplified drawing. An ankle-foot orthosis (AFO) helps hold the foot up as the leg swings through.",
    },
    sections: [
      {
        id: "signs",
        heading: "Signs you may notice",
        blocks: [
          { p: "You may find that:" },
          {
            ul: [
              `your toes drag or scuff on the floor, or you trip more often ([MedlinePlus](${MLP_FD}); [NHS](${NHS_FD}))`,
              `you lift your leg higher than usual with each step to keep your toes clear ([MedlinePlus](${MLP_FD}))`,
              `your foot slaps down on the ground as you walk ([MedlinePlus](${MLP_FD}))`,
              `the top of your foot or your shin feels numb or tingly, depending on the cause ([MedlinePlus](${MLP_FD}))`,
            ],
          },
          { p: `It usually affects one foot ([NHS](${NHS_FD})), though some causes affect both ([MedlinePlus](${MLP_FD})).` },
        ],
      },
      {
        id: "causes",
        heading: "What causes it",
        blocks: [
          {
            p: `The most common cause is an injury to a nerve that runs down your leg and controls the muscles that lift your foot ([NHS](${NHS_FD})). Most often this is the peroneal (or fibular) nerve, though a nerve injured in the lower back is also a common cause ([MedlinePlus](${MLP_FD})). The NHS lists these causes ([NHS](${NHS_FD})):`,
          },
          {
            ul: [
              "a sports injury",
              "a slipped disc in the spine",
              "crossing your legs, kneeling or squatting for long periods",
              "nerve damage from diabetes (peripheral neuropathy)",
              "a hip or knee replacement",
              "not moving for a long time, for example during a hospital stay",
            ],
          },
          {
            p: `Less often it comes from a stroke, multiple sclerosis, Parkinson's disease, cerebral palsy, motor neurone disease, muscular dystrophy or an inherited nerve condition such as Charcot-Marie-Tooth disease ([NHS](${NHS_FD})).`,
          },
          {
            p: `Drop foot can get better on its own and with treatment, but sometimes it is permanent. How it is treated depends on the cause and how long you have had it ([NHS](${NHS_FD})).`,
          },
        ],
      },
      {
        id: "see-a-doctor",
        heading: "See a doctor first",
        blocks: [
          {
            p: `See your GP if you find it difficult to lift the front of your foot and toes. The GP will examine your leg and foot, watch how you walk, and may refer you to a specialist for tests such as an X-ray, ultrasound or CT scan to find the cause ([NHS](${NHS_FD})). Nerve and muscle tests or an MRI are sometimes used too ([MedlinePlus](${MLP_FD})).`,
          },
          {
            alert: {
              title: "Get emergency help straight away if",
              items: [
                `the weakness came on suddenly with a drooping face, a weak arm, slurred speech, or weakness or numbness down one side of your body, even if these signs have since stopped: they can be signs of a stroke ([NHS](${NHS_STROKE}))`,
              ],
            },
          },
          {
            alert: {
              title: "Also get emergency help straight away if you have any of these",
              intro: `They can be signs of a serious back problem that needs treating in hospital ([NHS](${NHS_SCIATICA})):`,
              items: [
                "sciatica (pain down the back of the leg) on both sides",
                "weakness or numbness in both legs that is severe or getting worse",
                "numbness around or under your genitals or around your bottom",
                "trouble starting to pee, not being able to pee, or not being able to control when you pee, when that isn't normal for you",
                "not noticing when you need to poo, or not being able to control when you poo, when that isn't normal for you",
              ],
            },
          },
        ],
      },
      {
        id: "what-you-can-do",
        heading: "What you can do in the meantime",
        blocks: [
          { p: `Drop foot raises your risk of tripping and falling. The NHS suggests ([NHS](${NHS_FD})):` },
          {
            ul: [
              "shoes that fit well and support your feet",
              "a walking aid, such as a stick, if you need one ([walking aids we fit](/services/mobility-aids))",
              "clear floors, with loose rugs and electrical cables out of the way",
              "good lighting at home",
              "handrails on the stairs, with glow-in-the-dark tape on the top and bottom steps",
            ],
          },
        ],
      },
      {
        id: "treatment",
        heading: "How drop foot is treated",
        blocks: [
          { p: `Treatment depends on the cause ([NHS](${NHS_FD})). The common options are:` },
          {
            ul: [
              "physiotherapy to strengthen or stretch the muscles in your leg and foot",
              "a brace, splint or shoe insert to help hold the foot in position",
              "a small device that uses electrical signals to help the nerves work, especially after a stroke or with multiple sclerosis",
            ],
          },
          {
            p: `If the loss of movement is permanent, surgery to fuse the ankle and foot joints, or to repair or graft the nerve, may be an option ([NHS](${NHS_FD})).`,
          },
        ],
      },
      {
        id: "afo",
        heading: "Where an AFO brace comes in",
        blocks: [
          {
            p: `One brace used for drop foot is an ankle-foot orthosis (AFO): a brace for the lower leg and foot that helps hold the foot up, so the toes can clear the ground as the leg swings through. Braces like this help support the foot and keep it in a more normal position ([MedlinePlus](${MLP_FD})). Treating the cause is a separate job, which is why the doctor's visit comes first.`,
          },
          {
            p: `After a stroke, the UK's guideline from NICE (the National Institute for Health and Care Excellence) says to consider an AFO for people who have trouble clearing the foot as they walk, for example those who trip and fall. It says this should only be done as part of a stroke rehabilitation programme, with the assessment and fitting done by qualified professionals. It also says to check that the person can put the AFO on, or has the help to do it, and to judge it on comfort and on the speed and ease of walking ([NICE](${NICE_STROKE})).`,
          },
          {
            p: `A pooled analysis of 19 studies of people after a stroke found that they walked faster, with longer steps, while wearing an AFO. The studies measured the effect straight away or over a short time ([Scientific Reports, 2021](${AFO_REVIEW})).`,
          },
          { p: "Farida Cajee-Botes fits two kinds:" },
          {
            ul: [
              "A ready-made AFO, or a dynamic strap that helps lift the foot, chosen and sized for you without moulding. They are low-profile and made to fit inside ordinary shoes ([braces and supports](/services/off-the-shelf-orthotics)).",
              "A custom AFO, moulded from a cast or scan of your leg, in a rigid, semi-rigid or flexible design to match the support you need ([custom orthotics](/services/custom-orthotics)).",
            ],
          },
        ],
      },
      {
        id: "assessment",
        heading: "What happens at an assessment",
        blocks: [
          {
            p: "You can book an orthotist directly. If you want your medical aid to pay, though, it usually needs a doctor's prescription ([do I need a referral?](/blog/referral-orthotist-prosthetist-first-visit)). Bring any letters from your doctor or physiotherapist, and the shoes you usually walk in.",
          },
          {
            p: "Before anything is prescribed, Farida Cajee-Botes takes your history and examines your leg and foot. She also asks what you want to be able to do, what your home is like and how much moving around your day involves. A custom AFO means at least two visits: assessment and casting or scanning first, then the fitting once it has been made ([home and hospital visits](/services/home-visits)). If the assessment turns up something a doctor should see first, she will tell you so.",
          },
          { contact: true },
        ],
      },
    ],
    faqs: [
      {
        q: "Can drop foot get better on its own?",
        a: `Sometimes. Drop foot can get better on its own and with treatment, but sometimes it is permanent, and how it is treated depends on the cause and how long you have had it ([NHS](${NHS_FD})). After a more serious cause, such as a stroke, you may not recover completely ([MedlinePlus](${MLP_FD})).`,
      },
      {
        q: "Will an AFO brace cure my drop foot?",
        a: `No. An AFO helps support the foot and keep it in a more normal position while you walk ([MedlinePlus](${MLP_FD})); it doesn't treat whatever caused the drop foot. NICE says an AFO should be judged on comfort and on the speed and ease of walking ([NICE](${NICE_STROKE})). If it isn't comfortable or doesn't make walking easier, say so: it may need adjusting or a different design.`,
      },
      {
        q: "Is a ready-made AFO good enough, or do I need a custom one?",
        a: "It depends on the cause, the shape of your leg and how much support you need. A ready-made AFO is chosen from several stiffnesses and sizes and fitted without moulding ([braces and supports](/services/off-the-shelf-orthotics)); a custom AFO is moulded from a cast or scan of your leg ([custom orthotics](/services/custom-orthotics)). Farida Cajee-Botes fits both, and if a ready-made one is all you need, she'll say so.",
      },
      {
        q: "Does medical aid pay for an AFO?",
        a: "It depends on your scheme and plan. You can book an orthotist without a referral, but medical aid funding usually needs a doctor's prescription ([do I need a referral?](/blog/referral-orthotist-prosthetist-first-visit); [does medical aid cover orthotics?](/blog/medical-aid-prosthetics-orthotics-cover)).",
      },
      {
        q: "Can an AFO be fitted at home after a stroke?",
        a: "Yes. The history, examination, measuring, casting or scanning, and most fittings can be done at your home, a hospital ward or a care facility across Johannesburg, Sandton, Midrand, Centurion and Pretoria. A custom AFO means at least two visits, because it is made off site in between ([home and hospital visits](/services/home-visits)).",
      },
    ],
    sources: [
      { title: "Foot drop", publisher: "NHS", url: NHS_FD },
      { title: "Foot drop", publisher: "MedlinePlus, US National Library of Medicine", url: MLP_FD },
      { title: "Symptoms of a stroke", publisher: "NHS", url: NHS_STROKE },
      { title: "Sciatica", publisher: "NHS", url: NHS_SCIATICA },
      { title: "Stroke rehabilitation in adults (NG236): recommendations, ankle-foot orthoses", publisher: "NICE", url: NICE_STROKE },
      {
        title: "Effectiveness of an ankle-foot orthosis on walking in patients with stroke: a systematic review and meta-analysis",
        publisher: "Scientific Reports, 2021",
        url: AFO_REVIEW,
      },
    ],
    checked: "8 December 2026",
    dateModified: "2026-12-08",
    condition: { name: "Foot drop", alternateName: ["Drop foot"] },
    relatedSlugs: ["orthotist-home-visits-gauteng", "medical-aid-prosthetics-orthotics-cover", "referral-orthotist-prosthetist-first-visit"],
  },
  {
    slug: "flat-head-baby",
    h1: "Your Baby's Flat Head: What Helps, When to Worry, and Helmets",
    fullTitle: "Flat Head in Babies: When to Worry & Do Helmets Work?",
    description:
      "A flat spot on your baby's head is common and usually improves as they grow. What helps at home, the signs that need a doctor, and what the evidence says about helmets.",
    intro: `Some babies get a flat spot on the head a few months after birth, because they spend a lot of time lying down. It is usually nothing to worry about: it doesn't affect your baby's brain or development, and it usually gets better as they grow ([NHS](${NHS_FH})). Here is what helps, which signs need a doctor, and what the research says about helmets. This page is a guide, not a diagnosis.`,
    lead: {
      src: "/blog/baby-flat-head-shapes-from-above.webp",
      share: "/blog/baby-flat-head-shapes-from-above.jpg",
      alt: "Three baby heads drawn from above, nose at the top: a rounded head; a head flat on one back corner, with one ear further forward (plagiocephaly); and a wide head that is flat across the back (brachycephaly).",
      caption: "Seen from above, with the nose at the top. The blue line marks the flat area.",
    },
    sections: [
      {
        id: "what-it-looks-like",
        heading: "What a flat head looks like",
        blocks: [
          { p: `Doctors call it flat head syndrome, and there are two common patterns ([NHS](${NHS_FH})):` },
          {
            ul: [
              "Flat on one side (plagiocephaly): the head can look uneven, and the ears may not line up.",
              "Flat at the back (brachycephaly): the head can look wide, and the front of the head may bulge outwards.",
            ],
          },
          { p: `Apart from how the head looks, it causes no other symptoms ([NHS](${NHS_FH})).` },
        ],
      },
      {
        id: "why",
        heading: "Why it happens",
        blocks: [
          { p: `A baby's skull is soft and can easily change shape ([NHS](${NHS_FH})). A flat spot can come from:` },
          {
            ul: [
              `spending a lot of time sleeping with the back or side of the head pressed against the mattress ([NHS](${NHS_FH}))`,
              `tight neck muscles (torticollis), which make a baby always rest their head on the same side and can make it hard for them to turn it ([NHS](${NHS_FH}))`,
            ],
          },
          {
            p: `Some babies are born with a flat head, for example when they arrive early, and that is usually nothing to worry about either. Rarely, it can be a sign of something more serious, such as craniosynostosis, a condition where the skull doesn't grow properly ([NHS](${NHS_FH}); [NHS](${NHS_CS})).`,
          },
          {
            p: `American doctors saw more flat spots after parents were advised to put babies to sleep on their backs. But back sleeping has been linked to a drastic fall in sudden infant death syndrome (SIDS), so babies should still always be put down to sleep on their backs ([American Academy of Pediatrics](${AAP_2011}); [NHS](${NHS_FH})).`,
          },
        ],
      },
      {
        id: "what-helps",
        heading: "What you can do at home",
        blocks: [
          { p: `These simple things help prevent a flat spot or stop it getting worse ([NHS](${NHS_FH})):` },
          {
            ul: [
              "Check the shape of your baby's head for changes. The earlier a flat spot is noticed, the easier it is to stop it getting worse.",
              "Give your baby plenty of tummy time while they're awake during the day, and never leave them alone on their tummy.",
              "Move toys and mobiles so your baby turns their head the other way when lying on their back.",
              "Swap the side you feed and carry your baby on.",
              "Keep time lying in a pram or sitting in a car seat short, and take them out when you arrive.",
            ],
          },
          {
            alert: {
              title: "Asleep: always on their back",
              items: [`Always put your baby to sleep on their back, to reduce the risk of sudden infant death syndrome (SIDS) ([NHS](${NHS_FH})).`],
            },
          },
          {
            img: {
              src: "/blog/baby-flat-head-awake-asleep.webp",
              alt: "Checklist, stopping a flat spot getting worse. While awake: tummy time, with you watching; move toys so they turn the other way; swap the side you feed and carry on; less time in car seats and prams. Asleep: always on their back.",
            },
          },
          {
            p: `Treatment usually isn't needed. A flat head often gets better in around 1 to 2 years, as the head grows and your baby spends less time lying on their back. If tight neck muscles are part of the cause, your baby may be referred to a physiotherapist, who will show you gentle exercises ([NHS](${NHS_FH})).`,
          },
        ],
      },
      {
        id: "see-a-doctor",
        heading: "When to see a doctor first",
        blocks: [
          {
            alert: {
              title: "See your baby's doctor if",
              items: [
                `you're concerned about the shape or size of your baby's head ([NHS](${NHS_FH}))`,
                `their head is always tilted to one side, or they have difficulty turning it ([NHS](${NHS_FH}))`,
                `the head is long and narrow, like a rugby ball, or the forehead is pointy or triangular ([NHS](${NHS_CS}))`,
                `the soft spot on top of the head (the fontanelle) disappears before their first birthday ([NHS](${NHS_CS}))`,
              ],
            },
          },
          {
            p: `Craniosynostosis can also make one side of the head look flattened or bulging ([NHS](${NHS_CS})), and telling it apart from a harmless flat spot is a doctor's job ([American Academy of Pediatrics](${AAP_2011})). That is why the doctor comes before any talk of a helmet.`,
          },
        ],
      },
      {
        id: "helmets",
        heading: "Do helmets work?",
        blocks: [
          { p: "The evidence is mixed, and it's worth knowing both sides before you decide." },
          {
            p: `In the UK, the NHS does not offer helmets or headbands for flat head syndrome, because there isn't enough evidence that they work ([NHS](${NHS_FH})).`,
          },
          {
            p: `In a randomised trial in the Netherlands, 84 babies aged 5 to 6 months with moderate to severe flattening were assigned either to six months of helmet treatment or to no helmet. At age two, head shape had improved by the same amount in both groups, and about one in four babies in each group had fully recovered.`,
          },
          {
            p: `Every parent in the helmet group reported at least one side effect, such as skin irritation, sweating, a bad smell, pain, or finding it harder to cuddle their baby. The researchers advised against a helmet as the standard treatment for healthy babies with moderate to severe flattening. The trial didn't include babies with very severe flattening, tight neck muscles (torticollis) or babies born early, so its result may not apply to them ([BMJ, 2014](${HEADS_BMJ})).`,
          },
          {
            p: `The US Congress of Neurological Surgeons reviewed the evidence in 2016. Most of the studies were not randomised, but they showed more, and faster, improvement in head shape with a helmet than with repositioning or physiotherapy, especially when the flattening was severe and the helmet was used at the right time in infancy.`,
          },
          {
            p: `Its guideline recommends a helmet for babies whose moderate to severe flattening persists after repositioning (the at-home steps above) and/or physiotherapy, and for moderate to severe flattening found at an older age. It grades both recommendations at Level II, the middle of its three levels, which it describes as "uncertain clinical certainty" ([CNS guideline](${CNS_HELMET})).`,
          },
          {
            p: "So for most babies, a helmet isn't the first step. If a moderate or severe flat spot hasn't improved with the steps above (and physiotherapy, if your baby was referred for it), a helmet is something to weigh up with your baby's doctor.",
          },
        ],
      },
      {
        id: "orthotist",
        heading: "Where an orthotist comes in",
        blocks: [
          {
            p: "A cranial remoulding helmet is an orthosis, and it is one of the custom devices Farida Cajee-Botes provides ([custom orthotics](/services/custom-orthotics)). It is a lightweight helmet moulded from a 3D scan of your baby's head, worn for most of the day for a set treatment period, and reviewed and adjusted as the head grows.",
          },
          { img: { src: "/devices/diagrams/diagram-cranial-helmet.webp", alt: "Diagram of a baby's head in a remoulding helmet, with the face open" } },
          {
            p: "First, your baby's doctor checks the head shape. Then, if the doctor suggests a helmet, or you'd like an orthotist's view on whether one is worth considering, Farida Cajee-Botes takes your baby's history and examines the head before anything is made. If she sees anything the doctor should look at again, she will tell you so.",
          },
          {
            p: "You can book directly. If you want your medical aid to pay, though, it usually needs a doctor's prescription ([do I need a referral?](/blog/referral-orthotist-prosthetist-first-visit)).",
          },
          { contact: true },
        ],
      },
    ],
    faqs: [
      {
        q: "Will my baby's flat head correct itself?",
        a: `Usually, yes. Flat head syndrome usually corrects itself, and it often gets better in around 1 to 2 years, as the head grows and your baby spends less time lying on their back ([NHS](${NHS_FH})).`,
      },
      {
        q: "Does a flat head affect my baby's brain or development?",
        a: `No. Apart from how the head looks, flat head syndrome causes no other symptoms and does not affect the brain or development ([NHS](${NHS_FH})). Craniosynostosis is a different, rare condition, and a doctor can tell the two apart ([NHS](${NHS_CS})).`,
      },
      {
        q: "Should I change my baby's sleeping position to fix it?",
        a: `No. Always put your baby to sleep on their back, to reduce the risk of sudden infant death syndrome (SIDS) ([NHS](${NHS_FH})). Work on the flat spot while your baby is awake, with tummy time while you watch and by changing which way they face.`,
      },
      {
        q: "Do cranial helmets really work?",
        a: `The evidence is mixed. A randomised trial in babies aged 5 to 6 months with moderate to severe flattening found the same improvement in head shape at age two with or without a helmet ([BMJ, 2014](${HEADS_BMJ})), and the NHS doesn't offer helmets because there isn't enough evidence that they work ([NHS](${NHS_FH})). A 2016 US neurosurgeons' guideline, based mostly on non-randomised studies, recommends a helmet when moderate to severe flattening persists after repositioning and/or physiotherapy, and grades that as "uncertain clinical certainty" ([CNS guideline](${CNS_HELMET})).`,
      },
      {
        q: "When should I see a doctor about my baby's head shape?",
        a: `If you're concerned about the shape or size of the head, if your baby's head is always tilted to one side or they have difficulty turning it ([NHS](${NHS_FH})), or if the head is long and narrow, the forehead is pointy, or the soft spot disappears before their first birthday ([NHS](${NHS_CS})).`,
      },
      {
        q: "Can I get a cranial helmet in Johannesburg?",
        a: `Yes. A cranial remoulding helmet is one of the custom devices Farida Cajee-Botes provides, moulded from a 3D scan of your baby's head. She sees patients at the Orthocast Morningside rooms in Sandton and at home across Johannesburg. Talk to your baby's doctor first: a flat head usually corrects itself ([NHS](${NHS_FH})).`,
      },
    ],
    sources: [
      { title: "Flat head syndrome (plagiocephaly and brachycephaly)", publisher: "NHS", url: NHS_FH },
      { title: "Craniosynostosis", publisher: "NHS", url: NHS_CS },
      {
        title: "Prevention and management of positional skull deformities in infants (clinical report)",
        publisher: "American Academy of Pediatrics, Pediatrics 2011",
        url: AAP_2011,
      },
      {
        title: "Helmet therapy in infants with positional skull deformation: randomised controlled trial",
        publisher: "BMJ, 2014",
        url: HEADS_BMJ,
      },
      {
        title: "Guideline on the role of cranial molding orthosis (helmet) therapy for positional plagiocephaly",
        publisher: "Congress of Neurological Surgeons, 2016",
        url: CNS_HELMET,
      },
    ],
    checked: "8 December 2026",
    dateModified: "2026-12-08",
    condition: {
      name: "Flat head syndrome (positional plagiocephaly and brachycephaly)",
      alternateName: ["Plagiocephaly", "Brachycephaly", "Flat head syndrome"],
    },
    relatedSlugs: ["does-my-child-need-orthotics", "child-walking-on-toes-when-to-worry", "referral-orthotist-prosthetist-first-visit"],
  },
];

export function getGuideBySlug(slug?: string) {
  return CONDITION_GUIDES.find((g) => g.slug === slug);
}
