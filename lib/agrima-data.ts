export type PillarSlug = "all" | "get-found" | "make-your-case" | "make-it-loved";

export interface TestimonialItem {
  id: string;
  pillar: Exclude<PillarSlug, "all">;
  name: string;
  avatarSrc?: string;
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
  previewSrc: string;
  previewMetric: string;
  previewFit?: "cover" | "contain";
  testimonial: TestimonialItem;
}

export interface ProofOfWorkGalleryItem {
  src: string;
  caption: string;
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
  imageSrc?: string;
  imageFit?: "cover" | "contain";
  gallery?: ProofOfWorkGalleryItem[];
  liveUrl?: { label: string; href: string };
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
  titleTag: "Agrima Dwivedi | Brand & Growth Strategy",
  heroHeadlineLine1: "A Tasteful",
  heroHeadlineLine2: "Marketer",
  heroAltHeadline: "Growth, positioning & brand storytelling.",
  heroLeadBold: "GROWTH, POSITIONING & BRAND STORYTELLING.",
  heroBody:
    "HELPING AMBITIOUS TEAMS TURN SHARP STRATEGY AND NARRATIVE INTO LASTING DEMAND.",
  heroCta: "MY WORK",
  heroBracketLeft: "Positioning",
  heroBracketRight: "Stories that compound.",

  philosophy: {
    eyebrow: "Work of a lifetime",
    lead: "There’s work that pays the bills, and there is work that gives your life meaning.",
    contrast:
      "Work that pays the bills makes you get out of bed. Work of a lifetime claims your nights and weekends.",
    closing: "It flows more than it forces. Personal more than productive.",
    bioHeadline: "I’M AGRIMA — I HELP GOOD BRANDS STAND OUT AND GROW.",
    bioLead:
      "STRATEGY, NARRATIVE, AND DISTRIBUTION FOR TEAMS WITH SOMETHING REAL TO SAY.",
    bioBody:
      "FOR BRANDS WHO VALUE TASTE OVER NOISE.",
    whatILoveTitle: "WHAT I LOVE",
    whatILove: [
      {
        num: "01",
        text: "SUSTAINABLE GROWTH OVER MONTHS",
      },
      {
        num: "02",
        text: "PEOPLE-FIRST INDUSTRIES",
      },
      {
        num: "03",
        text: "COMMUNICATION & MUTUAL RESPECT",
      },
    ],
  },

  aiStackIntro: {
    headline: "My marketing brain + AI. In that order.",
    paragraphs: [
      "Positioning and strategy lead every decision — built across 3+ years of organic growth work. AI speeds up the craft without diluting voice.",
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
    role: "Copywriting",
    note: "Sharper hooks & messaging variants.",
    tag: "COPYWRITING",
  },
  {
    index: "02",
    tool: "Claude",
    role: "Strategy",
    note: "Funnel diagnostics & ICP narrative.",
    tag: "STRATEGY",
  },
  {
    index: "03",
    tool: "Claude Design",
    role: "Graphics",
    note: "Editorial visuals with zero template noise.",
    tag: "GRAPHICS",
  },
  {
    index: "04",
    tool: "Hydrogen",
    role: "Interactive",
    note: "Living prototypes & interactive launches.",
    tag: "INTERACTIVE",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "shreyans",
    pillar: "get-found",
    name: "Shreyans Sancheti",
    avatarSrc: "/images/people/shreyans-sancheti.jpg",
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
    avatarSrc: "/images/people/yashvi-dhruv.jpg",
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
    avatarSrc: "/images/people/siddhartha-kathpalia.jpg",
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
    headline: "Get discovered on Google & AI search.",
    capabilities: ["SEO & GEO", "Search Strategy", "Lead & Revenue Growth"],
    summary: "Compounding search visibility turned into qualified pipeline.",
    proofLabel: "Traffic case studies",
    proofIds: ["traffic-case-studies"],
    previewSrc: "/images/work/traffic-gsc-blog.jpg",
    previewMetric: "9.78M IMPRESSIONS · 38.4K CLICKS",
    previewFit: "contain",
    testimonial: TESTIMONIALS[0],
  },
  {
    number: "02",
    slug: "make-your-case",
    title: "02 / Make Your Case",
    headline: "Clarify what you do and why it matters.",
    capabilities: ["Positioning", "Websites", "Landing pages"],
    summary: "Sharp messaging, conversion copy, and launch narratives.",
    proofLabel: "BL PR video, GFF Landing Page",
    proofIds: ["bl-pr-video", "gff-landing-page"],
    previewSrc: "/images/work/gff-landing-page.png",
    previewMetric: "DIAMOND PARTNER · 27K PR VIDEO",
    previewFit: "cover",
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
    summary: "Memorable physical & digital brand worlds around your story.",
    proofLabel: "GFF booth, merch, newsletter, LinkedIn growth",
    proofIds: ["gff-booth-merch", "newsletter-system", "linkedin-growth"],
    previewSrc: "/images/work/gff-merch-totes.png",
    previewMetric: "GFF BOOTH & SWAG · 180K LINKEDIN",
    previewFit: "cover",
    testimonial: TESTIMONIALS[2],
  },
];

export const PROOF_OF_WORK: ProofOfWorkItem[] = [
  {
    id: "traffic-case-studies",
    title: "Traffic Case Studies",
    shortLabel: "9.78M IMPRESSIONS · US SEO & AI",
    pillar: "get-found",
    pillarLabel: "01 / GET FOUND",
    badgeText: "01",
    tags: ["SEO & GEO", "Search Strategy", "Lead & Revenue Growth"],
    summary:
      "Built an organic US blog and search engine that outlasted campaign budgets — reaching 9.78M impressions & 38.4K clicks on the blog, 4.5M impressions across US web pages, and compounding AI search (GA) & inbound lead growth.",
    funnelDiagnosis:
      "Audit search intent gaps, diagnose where high-intent organic visitors drop before conversion, and align content clusters with commercial product triggers across Google and AI engines.",
    executionHighlights: [
      "Scaled US blog content to 9.78M impressions & 38.4K clicks (0.4% CTR, avg position 8.3 in Google Search Console).",
      "Drove 4.5M impressions & 9.14K clicks across US commercial website SEO while compounding AI Traffic (GA) MoM through Mar 2026.",
      "Turned organic discovery into a sharp Jan–Mar surge in monthly website lead generation.",
    ],
    deliverables: [
      "SEO & GEO Opportunity Audit",
      "Search Intent & Funnel Mapping",
      "US Blog & Lead Content System",
    ],
    accentColor: "#0012FF",
    imageSrc: "/images/work/traffic-gsc-blog.jpg",
    imageFit: "contain",
    gallery: [
      {
        src: "/images/work/traffic-gsc-blog.jpg",
        caption: "US Blog SEO (6 months GSC) — 9.78M impressions · 38.4K clicks · 8.3 avg position",
      },
      {
        src: "/images/work/traffic-gsc-site.jpg",
        caption: "US Website SEO (6 months GSC) — 4.5M impressions · 9.14K clicks",
      },
      {
        src: "/images/work/traffic-ai-mom.jpg",
        caption: "AI Traffic (GA) MoM — consistent compounding growth from Jan to Mar 2026",
      },
      {
        src: "/images/work/traffic-leads-mom.jpg",
        caption: "MoM Leads Growth from website — sharp Jan–Mar qualified lead surge",
      },
    ],
  },
  {
    id: "bl-pr-video",
    title: "BL PR Video",
    shortLabel: "27K VIEWS · POSITIONING & SCRIPT",
    pillar: "make-your-case",
    pillarLabel: "02 / MAKE YOUR CASE",
    badgeText: "02",
    tags: ["Positioning", "PR Narrative", "Creative Direction"],
    summary:
      "Scripted Bluelearn’s most-watched video (27K+ views) — crafting a human narrative arc and brand story that made people understand the mission and actually stay.",
    funnelDiagnosis:
      "Early-stage community & product launches often fail because they lead with features instead of the human tension they solve.",
    executionHighlights: [
      "Distilled complex product & community value into a crisp, memorable opening hook that earned 27K views.",
      "Aligned pacing, visual storytelling cues, and spoken copy for maximum organic shareability.",
      "Highlighted by Yashvi Dhruv (CMO, Bluelearn · 13.2K on Twitter).",
    ],
    deliverables: [
      "Narrative Positioning & Script",
      "PR Launch Storyboard Direction",
      "Social Distribution Cutdowns",
    ],
    accentColor: "#000000",
    imageSrc: "/images/work/bl-pr-video.png",
    imageFit: "cover",
    gallery: [
      {
        src: "/images/work/bl-pr-video.png",
        caption: "Bluelearn’s most-watched brand story video — 27K views on YouTube",
      },
      {
        src: "/images/work/brand-video-veo3.png",
        caption: "Signzy GFF Veo 3 campaign film — \"Now? trust lives in ones and zeros\"",
      },
    ],
    liveUrl: {
      label: "WATCH ON YOUTUBE",
      href: "https://youtu.be/Paeq1zyeDFA?si=LU4E4dNsj5IGXHMn",
    },
  },
  {
    id: "gff-landing-page",
    title: "GFF Landing Page",
    shortLabel: "DIAMOND PARTNER · SIGNZY GFF",
    pillar: "make-your-case",
    pillarLabel: "02 / MAKE YOUR CASE",
    badgeText: "02",
    tags: ["Positioning", "Websites", "Landing Pages"],
    summary:
      "Designed campaign positioning, Renaissance art direction, and conversion copy for Signzy’s Global Fintech Fest (GFF) Diamond Partner landing page — turning event curiosity into booked RSVP meetings.",
    funnelDiagnosis:
      "Event visitors scan in seconds; generic enterprise fintech taglines lose prospects before they reach the RSVP CTA.",
    executionHighlights: [
      "Paired Renaissance-painted visual identity with unmistakable above-the-fold fintech positioning.",
      "Structured proof points, meeting RSVP conversion flow, and event storytelling for Diamond Partner visibility.",
      "Unified online campaign copy seamlessly with physical GFF booth signage and merchandise.",
    ],
    deliverables: [
      "Campaign Landing Page & Copy",
      "Visual Positioning Direction",
      "Event RSVP Conversion Flow",
    ],
    accentColor: "#0012FF",
    imageSrc: "/images/work/gff-landing-page.png",
    imageFit: "cover",
    gallery: [
      {
        src: "/images/work/gff-landing-page.png",
        caption: "Signzy Global Fintech Fest 2025 Diamond Partner campaign landing page",
      },
      {
        src: "/images/work/ai-robots-editorial.jpg",
        caption: "Editorial illustration supporting fintech & AI storytelling",
      },
    ],
    liveUrl: {
      label: "VISIT SIGNZY GFF",
      href: "https://www.signzy.com/global-fintech-fest",
    },
  },
  {
    id: "gff-booth-merch",
    title: "GFF Booth & Merch",
    shortLabel: "PM MODI VISIT · RENAISSANCE SWAG",
    pillar: "make-it-loved",
    pillarLabel: "03 / MAKE IT LOVED",
    badgeText: "03",
    tags: ["Events", "Packaging", "Creative Direction"],
    summary:
      "Turned Signzy’s Global Fintech Fest booth into a physical magnet — a booth so compelling Prime Minister Narendra Modi stopped by, paired with Renaissance fintech totes & tee merch attendees actually lined up for.",
    funnelDiagnosis:
      "Most conference booths blend into generic roll-up banners and forgettable swag that ends up in hotel bins.",
    executionHighlights: [
      "Directed Signzy’s GFF 2024 & 2025 booth storytelling where PM Narendra Modi visited on the expo floor.",
      "Wrote sharp fintech copy for Renaissance totes & merch (\"Trust issues? We got you.\", \"Fraud proof & fabulous\", \"Nothing Fake\").",
      "Extended campaign hooks across card sleeves (\"Slide into Privacy\") and illuminated spatial signage.",
    ],
    deliverables: [
      "Booth Creative Direction & Signage",
      "Custom Renaissance Tote & Merch Swag",
      "Tactile Event Packaging",
    ],
    accentColor: "#000000",
    imageSrc: "/images/work/gff-merch-totes.png",
    imageFit: "cover",
    gallery: [
      {
        src: "/images/work/gff-merch-totes.png",
        caption: "Renaissance-era art, fintech copy, and the conference tote people lined up for",
      },
      {
        src: "/images/work/gff-booth-pm.png",
        caption: "Signzy at Global Fintech Fest 2024 — booth visited by PM Narendra Modi",
      },
      {
        src: "/images/work/gff-booth-wide.jpg",
        caption: "Signzy GFF booth — \"The global standard for digital trust.\"",
      },
      {
        src: "/images/work/gff-booth-3d.png",
        caption: "Isometric 3D Renaissance booth direction mockup",
      },
    ],
    liveUrl: {
      label: "VIEW GFF SWAG POST",
      href: "https://x.com/TeamSignzy/status/1976194405645361309?s=20",
    },
  },
  {
    id: "newsletter-system",
    title: "Newsletter System",
    shortLabel: "52.92% OPEN · SHARK TANK ISSUE",
    pillar: "make-it-loved",
    pillarLabel: "03 / MAKE IT LOVED",
    badgeText: "03",
    tags: ["Brand Philosophy", "Campaigns", "Editorial Retention"],
    summary:
      "Wrote Bakarmax’s most-read newsletter issue around their Shark Tank India moment (\"Swimming With The Sharks\"), and built a monthly US fintech digest achieving a 52.92% open rate and 11.55% CTR.",
    funnelDiagnosis:
      "Newsletters fail when every send feels automated or purely transactional instead of worth reading.",
    executionHighlights: [
      "Turned Bakarmax’s Shark Tank appearance into the most-read issue in the publication’s history.",
      "Maintained a 52.92% open rate & 11.55% CTR on monthly US dispatches like \"The Paradox of Trust\" and \"Compliance Cut\".",
      "Balanced sharp visual infographics with personal, culturally aware storytelling.",
    ],
    deliverables: [
      "Editorial Voice & Issue Architecture",
      "Data-Backed Infographic Newsletters",
      "High-Retention Distribution Cadence",
    ],
    accentColor: "#0012FF",
    imageSrc: "/images/work/newsletter-bakarmax.png",
    imageFit: "contain",
    gallery: [
      {
        src: "/images/work/newsletter-bakarmax.png",
        caption: "Bakarmax — \"Swimming With The Sharks\" (most-read issue in Bakarmax's history)",
      },
      {
        src: "/images/work/newsletter-paradox-us.jpg",
        caption: "Monthly US Newsletter — 52.92% open rate · 11.55% CTR (\"The Paradox of Trust\")",
      },
      {
        src: "/images/work/newsletter-compliance-cut.jpg",
        caption: "Compliance Cut — broadsheet regulatory brief for US fintech readers",
      },
    ],
    liveUrl: {
      label: "READ SHARK TANK ISSUE",
      href: "https://mailchi.mp/bakarmax.com/swimming-with-the-sharks",
    },
  },
  {
    id: "linkedin-growth",
    title: "LinkedIn Growth",
    shortLabel: "180K PRESENCE · 1.4M IMPRESSIONS",
    pillar: "make-it-loved",
    pillarLabel: "03 / MAKE IT LOVED",
    badgeText: "03",
    tags: ["Campaigns", "Brand Philosophy", "Organic Distribution"],
    summary:
      "Grew a C-suite B2B LinkedIn presence to 180K with 1.4M+ impressions and 15,272 reactions — pairing taste-first storytelling, Veo 3 campaign films, and cultural timing over recycled engagement bait.",
    funnelDiagnosis:
      "Most B2B feeds look identical because teams optimize for algorithm tricks over genuine point of view.",
    executionHighlights: [
      "Generated 1,427,972 impressions, 15,272 reactions, 587 comments, and 99 reposts (Apr '25 – Apr '26).",
      "Shipped Signzy’s Veo 3 GFF campaign film (\"Now? trust lives in ones and zeros\" · ~200 likes) built to feel deeply human.",
      "Earned organic breakout praise from C-suite readers and operators including Siddhartha Kathpalia.",
    ],
    deliverables: [
      "B2B LinkedIn Strategy & Copywriting",
      "AI-Assisted Campaign Video Direction",
      "Sustainable Distribution System",
    ],
    accentColor: "#0012FF",
    imageSrc: "/images/work/linkedin-analytics.png",
    imageFit: "contain",
    gallery: [
      {
        src: "/images/work/linkedin-analytics.png",
        caption: "LinkedIn Analytics (Apr '25 – Apr '26) — 1,427,972 impressions · 15,272 reactions · 180K C-suite B2B audience",
      },
      {
        src: "/images/work/brand-video-veo3.png",
        caption: "Signzy GFF Veo 3 campaign film — \"Now? trust lives in ones and zeros\"",
      },
      {
        src: "/images/work/deepfake-scanner.jpg",
        caption: "Visual storytelling asset for digital trust & identity verification campaigns",
      },
    ],
    liveUrl: {
      label: "VIEW SIGNZY LINKEDIN",
      href: "https://www.linkedin.com/company/teamsignzy/",
    },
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
      "AGRIMA DWIVEDI — BRAND & GROWTH STRATEGIST.",
      "TURNING POSITIONING, ORGANIC SEARCH, AND BRAND STORYTELLING INTO LASTING MARKET DEMAND.",
    ],
  },
  {
    label: "TRACK RECORD:",
    paragraphs: [
      "3+ YEARS GROWING TECH AND CONSUMER BRANDS ACROSS SEO & GEO SEARCH STRATEGY, POSITIONING, LAUNCH FILMS, EVENTS, PACKAGING, AND EDITORIAL RETENTION.",
      "TRUSTED BY FOUNDERS & OPERATORS INCLUDING SHREYANS SANCHETI (FORBES 30U30 ASIA, LINKRUNNER.IO), YASHVI DHRUV (OFFLINE AIR / BLUELEARN), AND SIDDHARTHA KATHPALIA.",
    ],
  },
  {
    label: "01 / GET FOUND:",
    paragraphs: [
      "SEARCH VISIBILITY ON GOOGLE AND AI ENGINES.",
      "SEO & GEO · SEARCH STRATEGY · LEAD & REVENUE GROWTH — COMPOUNDING ORGANIC PIPELINE AND EDITORIAL AUTHORITY.",
    ],
  },
  {
    label: "02 / MAKE YOUR CASE:",
    paragraphs: [
      "CLARITY IN POSITIONING, WEBSITES, AND LAUNCH NARRATIVES.",
      "MESSAGING ARCHITECTURE · LANDING PAGES · PR STORYTELLING (BLUELEARN PR VIDEO, SIGNZY GFF CAMPAIGN).",
    ],
  },
  {
    label: "03 / MAKE IT LOVED:",
    paragraphs: [
      "BRAND WORLDS PEOPLE REMEMBER AND TALK ABOUT.",
      "CREATIVE DIRECTION · EVENTS · MERCHANDISE · NEWSLETTERS · LINKEDIN DISTRIBUTION (GFF BOOTH, BAKARMAX, SIGNZY).",
    ],
  },
  {
    label: "STACK & PROCESS:",
    paragraphs: [
      "CHATGPT FOR COPYWRITING · CLAUDE FOR STRATEGY · CLAUDE DESIGN FOR GRAPHICS · HYDROGEN (GEMINI) FOR INTERACTIVE BUILDS.",
      "STRATEGY AND BRAND VOICE LEAD EVERY CAMPAIGN — AI ACCELERATES PRODUCTION.",
    ],
  },
  {
    label: "WHAT I VALUE:",
    paragraphs: [
      "SUSTAINABLE GROWTH OVER MONTHS · PEOPLE-FIRST INDUSTRIES · CLEAR COMMUNICATION AND MUTUAL RESPECT.",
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
    text: "STORYTELLING",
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
    text: "BRAND VOICE:",
    sub: "SHARP & HUMAN",
    bg: "#E8E8E8",
    fg: "#000000",
    border: "#000000",
  },
  {
    text: "GROWTH",
    sub: "+ POSITIONING",
    bg: "#0012FF",
    fg: "#FFFFFF",
    border: "#0012FF",
  },
  {
    text: "9.78M REACH",
    sub: "180K B2B LINKEDIN",
    bg: "#FFFFFF",
    fg: "#000000",
    border: "#000000",
  },
  {
    text: "3+ YRS GROWTH",
    sub: "ORGANIC DEMAND",
    bg: "#000000",
    fg: "#FFFFFF",
    border: "#000000",
  },
];
