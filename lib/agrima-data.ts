export type PillarSlug = "all" | "get-found" | "make-your-case" | "make-it-loved";

export interface TestimonialItem {
  id: string;
  pillar: Exclude<PillarSlug, "all">;
  name: string;
  context: string;
  role: string;
  reachBadge: string;
  links: { label: string; url: string }[];
  quote: string;
  proofTargetId: string;
}

export interface ServicePillar {
  number: string;
  slug: Exclude<PillarSlug, "all">;
  title: string;
  headline: string;
  capabilities: string[];
  summary: string;
  proofLabel: string;
  proofIds: string[];
  testimonial: TestimonialItem;
}

export interface ProofOfWorkItem {
  id: string;
  title: string;
  shortLabel: string;
  pillar: Exclude<PillarSlug, "all">;
  pillarLabel: string;
  badgeText: string;
  tags: string[];
  summary: string;
  funnelDiagnosis: string;
  executionHighlights: string[];
  deliverables: string[];
  accentColor: string;
}

export interface AiStackTool {
  index: string;
  tool: string;
  role: string;
  note: string;
  tag: string;
}

export const PORTFOLIO_COPY = {
  name: "Agrima Dwivedi",
  brandMark: "AGRIMA",
  titleTag: "Agrima Dwivedi | A Tasteful Marketer",
  heroHeadlineLine1: "A Tasteful",
  heroHeadlineLine2: "Marketer",
  heroAltHeadline: "You built something great. Let’s make sure people know about it.",
  heroLeadBold: "YOU BUILT SOMETHING GREAT. LET’S MAKE SURE PEOPLE KNOW ABOUT IT.",
  heroBody:
    "YOU DON’T NEED CLAUDE MAX TO TELL YOUR BRAND’S STORY TO THE WORLD. YOU NEED A TASTEFUL MARKETER WHO UNDERSTANDS USER FUNNELS AND HELPS YOUR BRAND GET DISCOVERED, REMEMBERED, AND LOVED.",
  heroCta: "MY WORK",
  heroBracketLeft: "My marketing brain",
  heroBracketRight: "+ AI. In that order.",

  philosophy: {
    eyebrow: "Work of a lifetime",
    lead: "There’s work that pays the bills, and there is work that gives your life meaning.",
    contrast:
      "Work that pays the bills makes you get out of bed in the morning. Work of a lifetime makes you dedicate your nights and weekends.",
    closing: "It flows more than it forces. It’s personal more than productive.",
    bioHeadline:
      "I’M AGRIMA — MY LIFE’S WORK IS GETTING PEOPLE AND BRANDS DISCOVERED.",
    bioLead:
      "YOU BUILT SOMETHING BEAUTIFUL. I’D LOVE TO BRING IT IN FRONT OF MORE PEOPLE, CONSISTENTLY AND TASTEFULLY.",
    bioBody:
      "I WORK WITH PEOPLE WHO HAVE SOMETHING REAL TO SAY AND JUST NEED HELP SAYING IT WELL.",
    whatILoveTitle: "WHAT I LOVE:",
    whatILove: [
      {
        num: "01",
        text: "SUSTAINABLE GROWTH OVER MONTHS (I’M NOT A GROWTH HACKER)",
      },
      {
        num: "02",
        text: "PEOPLE-FIRST INDUSTRIES",
      },
      {
        num: "03",
        text: "COMMUNICATION AND MUTUAL RESPECT",
      },
    ],
  },

  aiStackIntro: {
    headline: "My marketing brain + AI. In that order.",
    paragraphs: [
      "I work out what a brand needs to grow. I look at the data, find where the leaks are, and build a strategy around them.",
      "I’ve grown businesses for 3 years before AI, so I know what I’m doing.",
      "AI comes in to execute faster, but slop never makes the cut.",
    ],
    footerTag: "+ ALWAYS LEARNING ABOUT NEW TOOLS!",
  },

  contact: {
    headline: "I think this has potential.",
    subheadline: "(Us, I mean.)",
    email: "agrimadwivedi22@gmail.com",
    linkedin: "https://www.linkedin.com/in/agrimadwivedi/",
    twitter: "https://x.com/agrimaDw",
  },
};

export const AI_STACK: AiStackTool[] = [
  {
    index: "01",
    tool: "ChatGPT",
    role: "for copywriting",
    note: "Rapid hook iteration, messaging variants, and sharp editorial polish guided by real positioning.",
    tag: "COPYWRITING",
  },
  {
    index: "02",
    tool: "Claude",
    role: "for strategy",
    note: "Funnel leak synthesis, ICP narrative structuring, and deep positioning architecture.",
    tag: "STRATEGY",
  },
  {
    index: "03",
    tool: "Claude Design",
    role: "for graphics",
    note: "Campaign visual layouts, editorial graphics, and cohesive brand artifacts without template fatigue.",
    tag: "GRAPHICS",
  },
  {
    index: "04",
    tool: "Hydrogen (Gemini)",
    role: "for interactive elements",
    note: "Interactive web experiences, launch microsites, and living prototypes that feel unforgettable.",
    tag: "INTERACTIVE",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "shreyans",
    pillar: "get-found",
    name: "Shreyans Sancheti",
    context: "on Growth Consulting Sessions",
    role: "Forbes 30u30, Asia · Founder, Linkrunner.io",
    reachBadge: "32.4K\nLinkedIn",
    links: [
      { label: "Linkrunner.io", url: "http://linkrunner.io" },
      {
        label: "32.4K on LinkedIn",
        url: "https://www.linkedin.com/in/shreyans-sancheti/",
      },
    ],
    quote:
      "Growth consulting sessions focused on finding real funnel leaks and compounding organic search & acquisition visibility.",
    proofTargetId: "traffic-case-studies",
  },
  {
    id: "yashvi",
    pillar: "make-your-case",
    name: "Yashvi Dhruv",
    context: "on Bluelearn’s PR Video",
    role: "Network Lead @Offline Air",
    reachBadge: "13.2K\nTwitter",
    links: [
      { label: "13.2K on Twitter", url: "https://x.com/YashviDhruvv" },
    ],
    quote:
      "Clear narrative framing and crisp positioning turned Bluelearn’s story into a PR video people understood, felt, and shared.",
    proofTargetId: "bl-pr-video",
  },
  {
    id: "siddhartha",
    pillar: "make-it-loved",
    name: "Siddhartha Kathpalia",
    context: "on our recent viral post",
    role: "AirBnb Superhost, ex-PMM Mentor on GrowthSchool, Limca Record Holder for India’s Largest Crossword",
    reachBadge: "12.7K\nLinkedIn",
    links: [],
    quote:
      "High-taste storytelling and distribution instincts that turned a grounded brand moment into an organic LinkedIn breakout.",
    proofTargetId: "linkedin-growth",
  },
];

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    number: "01",
    slug: "get-found",
    title: "01 / Get Found",
    headline: "Get discovered on Google and AI search.",
    capabilities: ["SEO & GEO", "Search Strategy", "Lead & Revenue Growth"],
    summary:
      "I help you improve your visibility and get you more leads and revenue.",
    proofLabel: "Traffic case studies",
    proofIds: ["traffic-case-studies"],
    testimonial: TESTIMONIALS[0],
  },
  {
    number: "02",
    slug: "make-your-case",
    title: "02 / Make Your Case",
    headline:
      "Make it easy for people to understand what you do and what value you can add to their life.",
    capabilities: ["Positioning", "Websites", "Landing pages"],
    summary: "I build your positioning, copy, and other messaging assets.",
    proofLabel: "BL PR video, GFF Landing Page",
    proofIds: ["bl-pr-video", "gff-landing-page"],
    testimonial: TESTIMONIALS[1],
  },
  {
    number: "03",
    slug: "make-it-loved",
    title: "03 / Make It Loved",
    headline: "Give people something to remember you by.",
    capabilities: [
      "Brand philosophy",
      "Campaigns",
      "Events",
      "Packaging",
      "Creative direction",
    ],
    summary:
      "I work with you to understand the why behind the brand, and help you build memorable experiences around it.",
    proofLabel: "GFF booth, merch, newsletter, LinkedIn growth",
    proofIds: ["gff-booth-merch", "newsletter-system", "linkedin-growth"],
    testimonial: TESTIMONIALS[2],
  },
];

export const PROOF_OF_WORK: ProofOfWorkItem[] = [
  {
    id: "traffic-case-studies",
    title: "Traffic Case Studies",
    shortLabel: "SEO & GEO · SEARCH STRATEGY",
    pillar: "get-found",
    pillarLabel: "01 / GET FOUND",
    badgeText: "01",
    tags: ["SEO & GEO", "Search Strategy", "Lead & Revenue Growth"],
    summary:
      "Full-funnel search architecture designed to capture high-intent buyers across traditional Google search and AI answer engines (GEO), turning discovery into qualified pipeline.",
    funnelDiagnosis:
      "Audit search intent gaps, diagnose where high-intent organic visitors drop before conversion, and align content clusters with commercial product triggers.",
    executionHighlights: [
      "Built topical authority maps covering bottom-of-funnel comparisons, category education, and AI-citation-ready structured pages.",
      "Paired technical hygiene with human-first editorial copy so pages rank and convert without reading like AI slop.",
      "Connected search landing pages directly to clear lead capture and demo/trial paths.",
    ],
    deliverables: [
      "SEO & GEO Opportunity Audit",
      "Search Intent & Funnel Mapping",
      "High-Converting Editorial Content System",
    ],
    accentColor: "#0012FF",
  },
  {
    id: "bl-pr-video",
    title: "BL PR Video",
    shortLabel: "POSITIONING · STORYTELLING",
    pillar: "make-your-case",
    pillarLabel: "02 / MAKE YOUR CASE",
    badgeText: "02",
    tags: ["Positioning", "PR Narrative", "Creative Direction"],
    summary:
      "Crafted the core narrative arc and script direction for Bluelearn’s PR announcement video — making the brand’s mission unmistakably clear and emotionally resonant.",
    funnelDiagnosis:
      "Early-stage community & product launches often fail because they lead with features instead of the human tension they solve.",
    executionHighlights: [
      "Distilled complex product & community value into a crisp, memorable opening hook.",
      "Aligned pacing, visual storytelling cues, and spoken copy for maximum organic shareability.",
      "Highlighted by Yashvi Dhruv (Network Lead @Offline Air · 13.2K on Twitter).",
    ],
    deliverables: [
      "Narrative Positioning & Script",
      "PR Launch Storyboard Direction",
      "Social Distribution Cutdowns",
    ],
    accentColor: "#000000",
  },
  {
    id: "gff-landing-page",
    title: "GFF Landing Page",
    shortLabel: "POSITIONING · LANDING PAGES",
    pillar: "make-your-case",
    pillarLabel: "02 / MAKE YOUR CASE",
    badgeText: "02",
    tags: ["Positioning", "Websites", "Landing Pages"],
    summary:
      "Designed messaging hierarchy, above-the-fold clarity, and conversion-focused landing page copy for Global Fintech Fest (GFF) presence — turning event curiosity into booked conversations.",
    funnelDiagnosis:
      "Event visitors scan in seconds; vague taglines lose prospects before they reach the CTA.",
    executionHighlights: [
      "Rewrote value proposition so visitors immediately grasp what the product does and why it matters.",
      "Structured proof points, objection-handling copy, and frictionless lead capture.",
      "Maintained visual and tonal restraint so the brand felt confident and credible.",
    ],
    deliverables: [
      "Landing Page Wireframe & Copy",
      "Positioning Hierarchy",
      "Event Funnel Conversion Flow",
    ],
    accentColor: "#0012FF",
  },
  {
    id: "gff-booth-merch",
    title: "GFF Booth & Merch",
    shortLabel: "EVENTS · PACKAGING · DIRECTION",
    pillar: "make-it-loved",
    pillarLabel: "03 / MAKE IT LOVED",
    badgeText: "03",
    tags: ["Events", "Packaging", "Creative Direction"],
    summary:
      "Translated brand philosophy into a physical world at GFF — from booth visual direction and tactile copy moments to custom merch people actually wanted to wear and keep.",
    funnelDiagnosis:
      "Most conference booths blend into generic roll-up banners and forgettable swag that ends up in hotel bins.",
    executionHighlights: [
      "Directed booth spatial copy and visual focal points to pull foot traffic naturally.",
      "Designed merch and packaging moments as physical extensions of the brand story.",
      "Created share-worthy physical touchpoints that sparked organic social mentions.",
    ],
    deliverables: [
      "Booth Creative Direction & Signage",
      "Custom Branded Merch Concepting",
      "Tactile Packaging & Experience Design",
    ],
    accentColor: "#000000",
  },
  {
    id: "newsletter-system",
    title: "Newsletter System",
    shortLabel: "BRAND PHILOSOPHY · RETENTION",
    pillar: "make-it-loved",
    pillarLabel: "03 / MAKE IT LOVED",
    badgeText: "03",
    tags: ["Brand Philosophy", "Campaigns", "Editorial Retention"],
    summary:
      "Built an editorial newsletter voice and recurring cadence that audiences look forward to opening — deepening trust over months rather than burning list goodwill.",
    funnelDiagnosis:
      "Newsletters fail when every send feels automated or purely transactional.",
    executionHighlights: [
      "Defined a distinct, personal editorial POV rooted in the brand’s real perspective.",
      "Balanced storytelling, product moments, and thoughtful curation with high read-through flow.",
    ],
    deliverables: [
      "Editorial Voice & Format Architecture",
      "Recurring Campaign Calendar",
      "Subscriber Retention Loops",
    ],
    accentColor: "#0012FF",
  },
  {
    id: "linkedin-growth",
    title: "LinkedIn Growth",
    shortLabel: "CAMPAIGNS · VIRAL DISTRIBUTION",
    pillar: "make-it-loved",
    pillarLabel: "03 / MAKE IT LOVED",
    badgeText: "03",
    tags: ["Campaigns", "Brand Philosophy", "Organic Distribution"],
    summary:
      "Strategic LinkedIn positioning and narrative posts that broke out organically — pairing founder personality with sharp strategic hooks rather than recycled engagement bait.",
    funnelDiagnosis:
      "Most feeds look identical because teams optimize for algorithm tricks over genuine point of view.",
    executionHighlights: [
      "Identified stories and cultural hooks worth stopping the scroll for.",
      "Sparked high-signal organic reach praised by Siddhartha Kathpalia (12.7K on LinkedIn).",
      "Turned passive feed impressions into inbound conversations and long-term brand affinity.",
    ],
    deliverables: [
      "Founder & Brand Content Strategy",
      "Viral Post Architecture & Copywriting",
      "Sustainable Distribution Playbook",
    ],
    accentColor: "#0012FF",
  },
];

export const WORK_CATEGORIES: { id: PillarSlug; label: string }[] = [
  { id: "all", label: "/ALL" },
  { id: "get-found", label: "/GET FOUND" },
  { id: "make-your-case", label: "/MAKE YOUR CASE" },
  { id: "make-it-loved", label: "/MAKE IT LOVED" },
];

export const RESUME_SECTIONS = [
  {
    label: "IDENTITY:",
    paragraphs: [
      "AGRIMA DWIVEDI — A TASTEFUL MARKETER.",
      "SOMEONE WHO UNDERSTANDS USER FUNNELS AND HELPS YOUR BRAND GET DISCOVERED, REMEMBERED, AND LOVED.",
    ],
  },
  {
    label: "TRACK RECORD:",
    paragraphs: [
      "3+ YEARS GROWING BUSINESSES BEFORE THE AI WAVE — FUNNEL DIAGNOSTICS, SEO & GEO SEARCH STRATEGY, POSITIONING, LANDING PAGES, BRAND CAMPAIGNS, EVENTS, PACKAGING, AND CREATIVE DIRECTION.",
      "TRUSTED BY FOUNDERS & OPERATORS INCLUDING SHREYANS SANCHETI (FORBES 30U30 ASIA, LINKRUNNER.IO), YASHVI DHRUV (OFFLINE AIR / BLUELEARN), AND SIDDHARTHA KATHPALIA.",
    ],
  },
  {
    label: "01 / GET FOUND:",
    paragraphs: [
      "GET DISCOVERED ON GOOGLE AND AI SEARCH.",
      "SEO & GEO · SEARCH STRATEGY · LEAD & REVENUE GROWTH — IMPROVING VISIBILITY TO DRIVE QUALIFIED LEADS AND COMPOUNDING REVENUE.",
    ],
  },
  {
    label: "02 / MAKE YOUR CASE:",
    paragraphs: [
      "MAKE IT EASY FOR PEOPLE TO UNDERSTAND WHAT YOU DO AND WHAT VALUE YOU ADD TO THEIR LIFE.",
      "POSITIONING · WEBSITES · LANDING PAGES · PR NARRATIVES (BLUELEARN PR VIDEO, GFF LANDING PAGE).",
    ],
  },
  {
    label: "03 / MAKE IT LOVED:",
    paragraphs: [
      "GIVE PEOPLE SOMETHING TO REMEMBER YOU BY.",
      "BRAND PHILOSOPHY · CAMPAIGNS · EVENTS · PACKAGING · CREATIVE DIRECTION (GFF BOOTH, MERCH, NEWSLETTER, LINKEDIN GROWTH).",
    ],
  },
  {
    label: "MARKETING BRAIN + AI:",
    paragraphs: [
      "CHATGPT FOR COPYWRITING · CLAUDE FOR STRATEGY · CLAUDE DESIGN FOR GRAPHICS · HYDROGEN (GEMINI) FOR INTERACTIVE ELEMENTS.",
      "I LOOK AT THE DATA, FIND WHERE THE LEAKS ARE, AND BUILD A STRATEGY AROUND THEM. AI COMES IN TO EXECUTE FASTER — SLOP NEVER MAKES THE CUT.",
    ],
  },
  {
    label: "WHAT I LOVE:",
    paragraphs: [
      "SUSTAINABLE GROWTH OVER MONTHS (I’M NOT A GROWTH HACKER) · PEOPLE-FIRST INDUSTRIES · COMMUNICATION AND MUTUAL RESPECT.",
    ],
  },
];

export const TASTE_MODE_STICKERS = [
  {
    text: "01 / GET FOUND",
    sub: "SEO & GEO",
    bg: "#0012FF",
    fg: "#FFFFFF",
    border: "#0012FF",
  },
  {
    text: "NO AI SLOP",
    sub: "TASTE FIRST",
    bg: "#000000",
    fg: "#FFFFFF",
    border: "#000000",
  },
  {
    text: "02 / MAKE YOUR CASE",
    sub: "POSITIONING",
    bg: "#FFFFFF",
    fg: "#000000",
    border: "#000000",
  },
  {
    text: "03 / MAKE IT LOVED",
    sub: "CAMPAIGNS & EVENTS",
    bg: "#FFFFFF",
    fg: "#0012FF",
    border: "#0012FF",
  },
  {
    text: "URBAN DICTIONARY:",
    sub: "A TASTEFUL MARKETER",
    bg: "#E8E8E8",
    fg: "#000000",
    border: "#000000",
  },
  {
    text: "MY MARKETING BRAIN",
    sub: "+ AI. IN THAT ORDER.",
    bg: "#0012FF",
    fg: "#FFFFFF",
    border: "#0012FF",
  },
  {
    text: "DISCOVERED",
    sub: "REMEMBERED · LOVED",
    bg: "#FFFFFF",
    fg: "#000000",
    border: "#000000",
  },
  {
    text: "3+ YRS PRE-AI",
    sub: "REAL FUNNELS",
    bg: "#000000",
    fg: "#FFFFFF",
    border: "#000000",
  },
];
