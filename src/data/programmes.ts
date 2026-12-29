import { VERIFIED_IMAGES } from "@/data/site";
import type { ProgrammeCategory, ProgrammeSlug } from "@/types";

export const PROGRAMMES: ProgrammeCategory[] = [
  {
    slug: "education",
    title: "Education",
    shortTitle: "Education",
    eyebrow: "LEARNING & OPPORTUNITY",
    tagline: "Expanding access to schooling, literacy, and joyful learning spaces for children and adults.",
    intro:
      "Education creates choices and strengthens communities. Vital India Trust works to support children’s learning, encourage school participation, and promote educational opportunities—with particular attention to girls and children from underserved families.",
    howWorkHappens:
      "Through community centres in rural areas such as Neoriya Baank and Bisainda–Biswan, local educators provide classroom learning support, organize co-curricular enrichment such as excursions and Republic Day celebrations, and conduct adult literacy sessions alongside parent engagement.",
    focusAreas: [
      {
        title: "Community Learning Centres",
        description:
          "Accessible local spaces where children receive foundational learning support, mentorship, and encouragement to stay enrolled in school.",
      },
      {
        title: "Girls’ Education & Participation",
        description:
          "Dedicated outreach and financial or practical support aimed at widening educational access for girls in underserved households.",
      },
      {
        title: "Adult & Women’s Literacy",
        description:
          "Structured literacy groups enabling women and adults in local communities to build everyday reading and numeracy confidence.",
      },
      {
        title: "Experiential & Civic Learning",
        description:
          "Educational visits, cultural programmes, and community observances that build curiosity, confidence, and peer connection.",
      },
    ],
    activities: [
      "Community centre instruction led by local educators across foundational subjects",
      "Adult literacy classes and International Literacy Day community engagement",
      "Student excursions, including the 58-student learning visit to Lucknow Zoo on 11 February 2024",
      "Cultural and civic gatherings such as the 75th Republic Day student programme at Neoriya Baank",
    ],
    heroImage: VERIFIED_IMAGES.republicDay,
    cardImage: VERIFIED_IMAGES.girlsEducationAwards,
    galleryImages: [
      VERIFIED_IMAGES.republicDay,
      VERIFIED_IMAGES.childrenEducation,
      VERIFIED_IMAGES.girlsEducationAwards,
      VERIFIED_IMAGES.adultLiteracy,
      VERIFIED_IMAGES.womenLiteracyBanner,
      VERIFIED_IMAGES.zooVisit,
    ],
    relatedSlugs: ["awareness-programme", "healthcare", "livelihoods"],
    seoTitle: "Education Programmes | Vital India Trust",
    seoDescription:
      "Explore Vital India Trust's community education centres, girls' education support, adult literacy sessions, and student learning activities.",
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    shortTitle: "Healthcare",
    eyebrow: "PREVENTIVE CARE & ACCESS",
    tagline: "Connecting underserved communities with preventive health camps, immunization drives, and timely medical outreach.",
    intro:
      "Better access to healthcare can make a meaningful difference to families and communities. Vital India Trust’s healthcare-related initiatives include regular health camps, immunization coordination, and timely assistance for individuals struggling to access essential medical care.",
    howWorkHappens:
      "Community centres serve as trusted local hubs where preventive health camps and National Health Mission vaccination drives can reach families directly. In urgent individual cases, the community team coordinates essential provisions and local medical visits.",
    focusAreas: [
      {
        title: "Community Health Camps",
        description:
          "Organizing accessible local health check-ups and preventive care outreach in partnership with healthcare personnel and village centres.",
      },
      {
        title: "Child & Youth Immunization",
        description:
          "Facilitating vaccination camps at community centres under public health frameworks such as the National Health Mission.",
      },
      {
        title: "Timely Aid for Vulnerable Elders",
        description:
          "Responding directly when elderly or abandoned residents require urgent medical attention and immediate basic necessities.",
      },
      {
        title: "Safe Water & Preventive Hygiene",
        description:
          "Supporting clean drinking water access through infrastructure efforts such as community hand pump installations.",
      },
    ],
    activities: [
      "Community centre vaccination camp under the National Health Mission reaching approximately 81 children aged 5–19",
      "Regular health camp coordination documented across Neoriya Baank and Biswan",
      "Rapid community response arranging medical doctor visits and essentials for vulnerable individuals",
      "Clean-water hand pump installation supporting daily community health",
    ],
    heroImage: VERIFIED_IMAGES.vaccinationCamp,
    cardImage: VERIFIED_IMAGES.vaccinationCamp,
    galleryImages: [
      VERIFIED_IMAGES.vaccinationCamp,
      VERIFIED_IMAGES.handPump,
      VERIFIED_IMAGES.timelyAid,
    ],
    relatedSlugs: ["awareness-programme", "donation", "disaster-preparedness-and-response"],
    seoTitle: "Healthcare Programmes | Vital India Trust",
    seoDescription:
      "Learn about Vital India Trust's community health camps, National Health Mission vaccination drives, and timely medical aid initiatives.",
  },
  {
    slug: "awareness-programme",
    title: "Awareness Programme",
    shortTitle: "Awareness Programme",
    eyebrow: "PARTICIPATION & DIALOGUE",
    tagline: "Working alongside parents, teachers, and neighbours to strengthen education, health awareness, and public-scheme access.",
    intro:
      "Lasting change begins with awareness and participation. Vital India Trust engages parents, guardians, teachers, and community members in open conversations about education, health, and available government schemes so families can make informed decisions.",
    howWorkHappens:
      "Rather than waiting for families to approach a centre alone, our outreach coordinators conduct door-to-door counselling, host guardian gatherings, review teaching quality regularly, and collaborate with local civic leadership when launching community centres.",
    focusAreas: [
      {
        title: "Door-to-Door Parent Counselling",
        description:
          "Individual household conversations addressing financial pressures, practical concerns, and hesitation around schooling—especially for girls.",
      },
      {
        title: "Guardian Awareness Meetings",
        description:
          "Group sessions in villages such as Neoriya Baank bringing families together to discuss children’s education, health, and welfare schemes.",
      },
      {
        title: "Teacher Review & Coordination",
        description:
          "Regular educator meetings to align classroom instruction, monitor student participation, and share community feedback.",
      },
      {
        title: "Community Centre Mobilization",
        description:
          "Working with residents, local leaders, and officials from foundation stone laying through inauguration to build shared ownership.",
      },
    ],
    activities: [
      "Door-to-door parent counselling led by community coordinator Shahrukh Husain",
      "Guardian Awareness Programme meetings in Neoriya Baank, Biswan",
      "Regular teacher review meetings supporting classroom educators",
      "Pre-opening community registration reaching 82 children ahead of the Bisainda–Biswan centre inauguration",
    ],
    heroImage: VERIFIED_IMAGES.guardianAwareness,
    cardImage: VERIFIED_IMAGES.parentCounseling,
    galleryImages: [
      VERIFIED_IMAGES.guardianAwareness,
      VERIFIED_IMAGES.parentCounseling,
      VERIFIED_IMAGES.teacherReview,
      VERIFIED_IMAGES.centreInaugurationStage,
      VERIFIED_IMAGES.layingFoundation,
    ],
    relatedSlugs: ["education", "healthcare", "livelihoods"],
    seoTitle: "Awareness Programmes | Vital India Trust",
    seoDescription:
      "Discover how Vital India Trust partners with parents, teachers, and local communities through counselling, guardian meetings, and centre outreach.",
  },
  {
    slug: "disaster-preparedness-and-response",
    title: "Disaster Preparedness and Response",
    shortTitle: "Disaster Response",
    eyebrow: "RELIEF & RESILIENCE",
    tagline: "Delivering timely seasonal relief, emergency nutrition support, and practical assistance during hardship.",
    intro:
      "When families face sudden hardship or harsh seasonal conditions, timely support and community resilience matter. Vital India Trust’s response work focuses on practical, dignified assistance during emergencies, severe winters, and vulnerable living conditions.",
    howWorkHappens:
      "By maintaining close community networks across villages and centres, the team identifies urgent needs early—mobilizing warm winter blankets, emergency food kits, and shelter-focused relief in coordination with local volunteers and supporters.",
    focusAreas: [
      {
        title: "Winter Protection & Blanket Drives",
        description:
          "Distributing warm blankets at the onset of harsh winter weather to help protect vulnerable families and elders.",
      },
      {
        title: "Emergency Food & Nutrition Relief",
        description:
          "Large-scale and targeted food distribution efforts—including historical COVID-19 pandemic meal relief and household food kits.",
      },
      {
        title: "Shelter & Housing Support",
        description:
          "Documenting and supporting families facing unsafe or fragile shelter conditions under disaster-relief housing outreach.",
      },
      {
        title: "Community-Led Rapid Response",
        description:
          "Leveraging local presence in community centres to reach affected households quickly when unexpected crises occur.",
      },
    ],
    activities: [
      "Seasonal winter blanket distribution to families in need",
      "Historical COVID-19 emergency relief distributing approximately 2.17 million meals over two months (source milestone)",
      "Community food distribution drives providing staple rations",
      "Disaster relief housing assessments and family support",
    ],
    heroImage: VERIFIED_IMAGES.blanketDistribution,
    cardImage: VERIFIED_IMAGES.blanketDistribution,
    galleryImages: [
      VERIFIED_IMAGES.blanketDistribution,
      VERIFIED_IMAGES.disasterReliefHousing,
      VERIFIED_IMAGES.foodDistribution,
      VERIFIED_IMAGES.foodDistributionFamily,
    ],
    relatedSlugs: ["donation", "healthcare", "livelihoods"],
    seoTitle: "Disaster Preparedness and Response | Vital India Trust",
    seoDescription:
      "Read about Vital India Trust's winter blanket distribution, food relief drives, shelter support, and emergency response efforts.",
  },
  {
    slug: "livelihoods",
    title: "Livelihoods",
    shortTitle: "Livelihoods",
    eyebrow: "ECONOMIC STABILITY",
    tagline: "Supporting pathways toward household independence through micro-business evaluation and skill building.",
    intro:
      "Stronger livelihoods help families move toward greater stability and long-term self-reliance. Vital India Trust describes supporting economic upliftment by evaluating and assisting practical micro-business projects alongside foundational community learning.",
    howWorkHappens:
      "Household economic security is closely connected to education and health. During door-to-door counselling, families often highlight livelihood pressures as a key barrier to keeping children in school. Vital India’s approach focuses on reviewing viable micro-enterprise ideas and pairing foundational literacy with practical guidance.",
    focusAreas: [
      {
        title: "Micro-Business Evaluation",
        description:
          "Assessing small-scale livelihood initiatives and local enterprise opportunities to guide individuals and families toward sustainable income.",
      },
      {
        title: "Foundational Skills & Women’s Literacy",
        description:
          "Strengthening literacy and practical confidence—particularly among community women—as a stepping stone toward economic participation.",
      },
      {
        title: "Household Economic Resilience",
        description:
          "Addressing livelihood realities during parent counselling so families do not have to choose between immediate survival and children’s schooling.",
      },
    ],
    activities: [
      "Evaluation and support of micro-business initiatives for economic upliftment (source milestone)",
      "Women’s adult literacy circles strengthening everyday numeracy and reading readiness",
      "Community dialogues identifying local barriers to steady household income",
    ],
    heroImage: VERIFIED_IMAGES.parentCounseling,
    cardImage: VERIFIED_IMAGES.adultLiteracy,
    galleryImages: [
      VERIFIED_IMAGES.parentCounseling,
      VERIFIED_IMAGES.adultLiteracy,
      VERIFIED_IMAGES.womenLiteracyBanner,
    ],
    relatedSlugs: ["awareness-programme", "education", "donation"],
    seoTitle: "Livelihoods Programme | Vital India Trust",
    seoDescription:
      "Learn how Vital India Trust supports economic upliftment through micro-business evaluation, community skill readiness, and women's literacy.",
    verificationNote:
      "Dedicated micro-business beneficiary profiles and field outcome photography are currently being compiled and will be published following participant consent and verification.",
  },
  {
    slug: "donation",
    title: "Donation-Supported Projects",
    shortTitle: "Donation",
    eyebrow: "COMMUNITY INFRASTRUCTURE & ESSENTIAL AID",
    tagline: "Turning supporter generosity into clean water access, winter protection, food kits, and community learning resources.",
    intro:
      "Community programmes need sustained, reliable backing. Contributions directed to Vital India Trust’s essential-needs projects help fund practical infrastructure such as clean-water hand pumps, seasonal winter relief, food distribution, and everyday community-centre operations.",
    howWorkHappens:
      "Direct support initiatives focus on tangible, everyday necessities identified alongside village residents—from clean drinking water points and warm winter blankets to food parcels and learning supplies for children.",
    focusAreas: [
      {
        title: "Clean Water Infrastructure",
        description:
          "Installing local water hand pumps so families have closer, safer daily access to drinking water.",
      },
      {
        title: "Essential Seasonal & Food Aid",
        description:
          "Providing staple food distribution sacks and winter blankets to households experiencing acute need.",
      },
      {
        title: "Sustaining Community Centres",
        description:
          "Supporting classroom spaces, teaching resources, and community outreach across active villages.",
      },
    ],
    activities: [
      "Hand pump installations expanding clean drinking water access",
      "Food relief distributions supporting households with essential staples",
      "Winter blanket distribution drives prior to peak cold seasons",
      "Ongoing backing for education, healthcare, and awareness programmes",
    ],
    heroImage: VERIFIED_IMAGES.handPump,
    cardImage: VERIFIED_IMAGES.handPump,
    galleryImages: [
      VERIFIED_IMAGES.handPump,
      VERIFIED_IMAGES.foodDistributionFamily,
      VERIFIED_IMAGES.foodDistribution,
      VERIFIED_IMAGES.blanketDistribution,
    ],
    relatedSlugs: ["disaster-preparedness-and-response", "healthcare", "education"],
    seoTitle: "Donation-Supported Projects | Vital India Trust",
    seoDescription:
      "See how community support enables clean water hand pumps, food relief, winter blankets, and local community centres at Vital India Trust.",
  },
];

export const HOMEPAGE_PROGRAMME_SLUGS: ProgrammeSlug[] = [
  "education",
  "healthcare",
  "awareness-programme",
  "livelihoods",
  "disaster-preparedness-and-response",
];

export function getProgrammeBySlug(slug: string): ProgrammeCategory | undefined {
  return PROGRAMMES.find((p) => p.slug === slug);
}

export function getRelatedProgrammes(slugs: ProgrammeSlug[]): ProgrammeCategory[] {
  return slugs
    .map((slug) => PROGRAMMES.find((p) => p.slug === slug))
    .filter((p): p is ProgrammeCategory => Boolean(p));
}
