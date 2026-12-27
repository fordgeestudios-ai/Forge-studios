export const WHATSAPP_NUMBER = "7542878967";
export const CONTACT_EMAIL = "fordgeestudios@gmail.com";

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface StrategyStep {
  number: string;
  phase: string;
  title: string;
  shortTitle: string;
  summary: string;
  whatWeDo: string[];
  outcome: string;
}

export const STRATEGY_STEPS: StrategyStep[] = [
  {
    number: "01",
    phase: "Research",
    title: "Market & Competitor Analysis",
    shortTitle: "Market Research",
    summary:
      "Before recording a single clip, we study your local market, top-performing competitors, audience questions, and what people already search before choosing a provider or brand.",
    whatWeDo: [
      "Audit competitor hooks, formats, posting cadence, and comments",
      "Spot content gaps and unanswered buyer or patient doubts",
      "Map what makes viewers trust one business over another",
    ],
    outcome: "A clear positioning angle built on real market gaps instead of guesswork.",
  },
  {
    number: "02",
    phase: "Planning",
    title: "Goal-Focused Content Strategy",
    shortTitle: "Content Strategy",
    summary:
      "Every content pillar connects back to a business objective: discovery for new audiences, education that builds authority, trust proof that removes doubt, and conversion pieces that drive enquiries.",
    whatWeDo: [
      "Define core content pillars aligned to patient enquiries and bookings",
      "Balance reach-focused reels with high-trust educational posts",
      "Build a structured monthly publishing calendar",
    ],
    outcome: "Every post has a clear job inside your enquiry funnel.",
  },
  {
    number: "03",
    phase: "Writing",
    title: "Full Content Scripting",
    shortTitle: "Scripting",
    summary:
      "We write every word before shoot day so you never freeze in front of the camera. Each script pairs a sharp scroll-stopping hook with plain-English value and a natural closing prompt.",
    whatWeDo: [
      "Write hooks engineered for the first three seconds",
      "Structure clear, concise talking points without robotic jargon",
      "Weave trust signals and a single clear call to action into every script",
    ],
    outcome: "Camera-ready scripts built to hold attention and prompt action.",
  },
  {
    number: "04",
    phase: "Production",
    title: "Shoot & Line-by-Line Guidance",
    shortTitle: "Shoot Guidance",
    summary:
      "Whether we are on set with you or directing your team remotely, we guide pacing, framing, lighting, tone, and delivery line by line so the final footage feels confident and authentic.",
    whatWeDo: [
      "Direct body language, voice energy, and line-by-line delivery",
      "Plan clean angles, B-roll cutaways, and lighting setups",
      "Batch multiple weeks of content inside focused shoot sessions",
    ],
    outcome: "Natural, authoritative footage without spending days filming.",
  },
  {
    number: "05",
    phase: "Post-Production",
    title: "Retention Editing & Polish",
    shortTitle: "Editing",
    summary:
      "Raw clips are turned into sharp, well-paced assets designed for mobile viewers. Clean captions, intentional pacing, visual context, and balanced audio keep audiences watching through to the call to action.",
    whatWeDo: [
      "Cut dead air and structure visual pacing for high completion",
      "Add readable on-brand captions and supportive B-roll graphics",
      "Color-grade and master audio for crisp playback on every phone",
    ],
    outcome: "Scroll-stopping edits that reflect the real quality of your work.",
  },
  {
    number: "06",
    phase: "Distribution",
    title: "Multi-Platform Optimization",
    shortTitle: "Reach Optimization",
    summary:
      "We do not dump the same file blindly everywhere. Titles, captions, covers, search keywords, hashtags, and aspect ratios are tailored for every platform so your message travels further organically.",
    whatWeDo: [
      "Optimize cover frames, searchable captions, and keyword placement",
      "Adapt formats natively for Instagram Reels, Shorts, and LinkedIn",
      "Maintain consistent posting windows around audience activity",
    ],
    outcome: "Compounding organic reach across the platforms your audience checks daily.",
  },
  {
    number: "07",
    phase: "Operations",
    title: "Posting & Account Management",
    shortTitle: "Management",
    summary:
      "Once content is approved, we handle the operational side end to end: scheduling, publishing, story sequencing, bio hygiene, pinned posts, and ongoing feedback loops based on real viewer response.",
    whatWeDo: [
      "Manage uploads, descriptions, covers, and pinned conversion posts",
      "Keep profile bio, highlights, and WhatsApp links aligned to your offer",
      "Review retention, saves, replies, and enquiry volume each cycle",
    ],
    outcome: "Consistent brand presence without you managing calendars or uploads.",
  },
  {
    number: "08",
    phase: "Conversion",
    title: "CTA & Q&A Conversion Systems",
    shortTitle: "Conversion System",
    summary:
      "Views mean nothing without a path forward. We pair purposeful call-to-action scripts with trust-building Q&A content that removes hesitation and moves viewers directly into WhatsApp, DMs, or booked appointments.",
    whatWeDo: [
      "Deploy direct comment triggers, DM keywords, and WhatsApp pathways",
      "Turn real audience questions and objections into weekly Q&A reels",
      "Guide prospects clearly toward consultation or booking next steps",
    ],
    outcome: "Passive viewers become informed, high-intent enquiries and patients.",
  },
];

export interface ConversionTrack {
  id: "cta" | "qna" | "platforms";
  label: string;
  headline: string;
  description: string;
  tactics: {
    title: string;
    detail: string;
    example: string;
  }[];
  pathway: { step: string; detail: string }[];
}

export const CONVERSION_TRACKS: ConversionTrack[] = [
  {
    id: "cta",
    label: "CTA Strategy",
    headline: "Give every interested viewer one obvious next step",
    description:
      "Instead of generic 'follow for more' endings, each piece matches its call to action to how warm the viewer is—making it effortless to ask a question or book a consultation.",
    tactics: [
      {
        title: "Soft Enquiry Triggers",
        detail: "Low-friction prompts on educational posts that invite comments or direct messages from viewers researching an issue.",
        example: "Comment 'GUIDE' and we will share the checklist directly on WhatsApp.",
      },
      {
        title: "Direct Consultation Prompts",
        detail: "Focused closing lines on high-trust problem/solution reels that move ready buyers straight into your booking chat.",
        example: "Tap the link in bio to speak with our team about your symptoms this week.",
      },
      {
        title: "Profile & Highlight Routing",
        detail: "Pinned reels, story highlights, and clean bio positioning ensure visitors immediately see how to contact you.",
        example: "Bio links routed straight into pre-filled WhatsApp enquiries with clear intent.",
      },
    ],
    pathway: [
      { step: "Viewer Stops", detail: "Sharp hook tailored to a real problem or goal" },
      { step: "Trust Builds", detail: "Clear explanation in plain, honest language" },
      { step: "CTA Triggers", detail: "One specific next step via DM or WhatsApp" },
      { step: "Enquiry Lands", detail: "Warm lead ready to book a call or visit" },
    ],
  },
  {
    id: "qna",
    label: "Q&A Strategy",
    headline: "Answer hesitation publicly so patients arrive ready to trust",
    description:
      "Most people stay quiet because they are unsure about cost, safety, comfort, or process. Turning genuine questions into calm Q&A videos converts skeptical viewers into confident patients and clients.",
    tactics: [
      {
        title: "Objection-First Reels",
        detail: "Address the exact doubts people ask privately on phone calls—before they ever reach your desk.",
        example: "What actually happens during your first consultation, step by step.",
      },
      {
        title: "Story Q&A Sequences",
        detail: "Weekly question prompts that spark real replies, surface buyer concerns, and create direct conversation starters.",
        example: "Turning a single Instagram question sticker into 3–4 DM enquiries.",
      },
      {
        title: "Comment-to-Content Loop",
        detail: "Every recurring question in comments or WhatsApp chats becomes the script for the next high-intent video.",
        example: "Real audience questions outperform guessed content topics every time.",
      },
    ],
    pathway: [
      { step: "Real Question", detail: "Pulled from comments, DMs, or clinic visits" },
      { step: "Calm Answer", detail: "Scripted line-by-line for clarity and warmth" },
      { step: "Doubt Removed", detail: "Viewer sees expertise and feels understood" },
      { step: "Patient Books", detail: "Reaches out already trusting your approach" },
    ],
  },
  {
    id: "platforms",
    label: "Platform Reach",
    headline: "Every platform optimized for how its audience discovers you",
    description:
      "One shoot produces tailored distribution across channels. Each platform gets native framing, searchable keywords, clean covers, and pacing built for organic reach.",
    tactics: [
      {
        title: "Instagram Reels & Stories",
        detail: "Hooks built for replays and shares, backed by keyword-rich captions, clean grid covers, and daily enquiry stories.",
        example: "Discovery reels feed profile visits; stories convert warm followers.",
      },
      {
        title: "YouTube Shorts & Long-Form",
        detail: "Searchable problem-based titles and descriptions help local prospects find trusted answers long after upload day.",
        example: "Evergreen explanations keep generating enquiries months later.",
      },
      {
        title: "LinkedIn & Google Discovery",
        detail: "Doctor-led authority for referrals, second opinions, and local search trust alongside your clinic profile.",
        example: "Consistent credibility everywhere a patient checks your name before booking.",
      },
    ],
    pathway: [
      { step: "Single Shoot", detail: "Batched session directed line by line" },
      { step: "Native Cuts", detail: "Adjusted hooks, covers, and captions per channel" },
      { step: "Wider Reach", detail: "Algorithm-friendly retention and search keywords" },
      { step: "Cross-Platform Trust", detail: "Seen consistently wherever buyers look" },
    ],
  },
];

export interface OfferTier {
  id: string;
  label: string;
  name: string;
  bestFor: string;
  description: string;
  deliverables: string[];
  ctaLabel: string;
  whatsappMessage: string;
  featured?: boolean;
}

export const OFFER_TIERS: OfferTier[] = [
  {
    id: "done-for-you",
    label: "Flagship System",
    name: "Full Done-For-You Patient Enquiry System",
    bestFor: "Doctors, specialists & clinics ready to turn views into consistent patient enquiries",
    description:
      "We run your complete content-to-enquiry workflow end to end—so you stay focused on serving patients and clients while we handle the strategy, scripts, direction, editing, publishing, and conversion path.",
    deliverables: [
      "Competitor & local market analysis each cycle",
      "Goal-focused monthly content calendar & pillars",
      "Full scripts with hooks, body, and conversion CTAs",
      "Shoot planning & line-by-line on-camera guidance",
      "Retention-focused editing, captions, and cover design",
      "Multi-platform optimization, posting & account management",
      "Q&A conversion sequences & WhatsApp enquiry routing",
    ],
    ctaLabel: "Apply for Full System",
    whatsappMessage:
      "Hi Forge Studios! I'm interested in the Full Done-For-You Enquiry System. Let's discuss my goals.",
    featured: true,
  },
  {
    id: "strategy-blueprint",
    label: "Starter Offer",
    name: "Strategy & Scripting Blueprint",
    bestFor: "Teams that film in-house but want real direction and conversion structure",
    description:
      "Get the research, positioning, monthly content roadmap, and camera-ready scripts your team needs to stop guessing and start posting with clear purpose.",
    deliverables: [
      "Market & competitor gap breakdown",
      "Clear content pillars tied to your business goals",
      "Monthly batch of scripted reels & Q&A prompts",
      "Line-by-line delivery notes for shoot day",
      "CTA & profile conversion optimization checklist",
    ],
    ctaLabel: "Request Blueprint Details",
    whatsappMessage:
      "Hi Forge Studios! I'd like details on the Strategy & Scripting Blueprint.",
  },
];

export interface ReelItem {
  title: string;
  topic: string;
  url: string;
}

export interface WorkItem {
  id: string;
  client: string;
  specialty: string;
  location: string;
  practice: string;
  credentials: string;
  instagramHandle: string;
  instagramUrl: string;
  youtubeHandle?: string;
  youtubeUrl?: string;
  websiteLabel?: string;
  websiteUrl?: string;
  summary: string;
  contentThemes: string[];
  strategyApplied: string[];
  reels?: ReelItem[];
}

/**
 * Add 3–4 verified Instagram Reel URLs into any client's `reels` array to
 * automatically render a clickable reel grid under their profile card.
 */
export const WORK_SHOWCASE: WorkItem[] = [
  {
    id: "dr-rohit-madhurkar",
    client: "Dr. Rohit Madhurkar",
    specialty: "Interventional Radiology & Oncology",
    location: "Bangalore",
    practice: "PinHole Clinic, Banashankari · Apollo Hospitals, Bannerghatta Rd",
    credentials:
      "12+ yrs experience · MBBS, MD, IR Fellowship (HCG) · Past President, ISVIR Karnataka",
    instagramHandle: "drrohitm",
    instagramUrl: "https://www.instagram.com/drrohitm/",
    youtubeHandle: "@drrohitm",
    youtubeUrl: "https://www.youtube.com/@drrohitm",
    websiteLabel: "drrohitm.com",
    websiteUrl: "https://drrohitm.com",
    summary:
      "Making minimally invasive, non-surgical 'pinhole' treatments easy for everyday patients to understand—building calm clinical authority before they step into a consultation.",
    contentThemes: [
      "Varicose veins — non-surgical laser, RFA & glue therapy",
      "Uterine fibroid embolization (UFE) & women's vascular care",
      "Prostatic artery embolization (PAE) for enlarged prostate",
      "Varicocele embolization & thyroid nodule treatments",
      "Interventional oncology — TACE, SIRT & tumor ablation",
    ],
    strategyApplied: [
      "Translating complex pinhole procedures into clear, reassuring hooks",
      "Line-by-line scripted teleprompter direction for confident delivery",
      "Dual-channel reach across Instagram Reels & searchable YouTube videos",
    ],
  },
  {
    id: "dr-arya-madhurkar",
    client: "Dr. Arya Madhurkar",
    specialty: "Endodontics & Cosmetic Dentistry",
    location: "Bangalore",
    practice: "Toothfluencer Dental, Banashankari 2nd Stage",
    credentials:
      "MDS Conservative Dentistry & Endodontics · RV Dental College · Certified Smile Designer",
    instagramHandle: "toothfluencer.dental",
    instagramUrl: "https://www.instagram.com/toothfluencer.dental/",
    websiteLabel: "toothfluencer.com",
    websiteUrl: "https://www.toothfluencer.com",
    summary:
      "Blending modern painless dentistry with approachable patient education, relatable dental humor, and local-language explainers that turn hesitation into confident clinic visits.",
    contentThemes: [
      "Single-sitting painless root canal treatments",
      "Digital Smile Design (DSD), veneers & teeth whitening",
      "Clear aligners, braces, crowns & dental implants",
      "Relatable dental humor & everyday oral-care myths",
      "Regional Kannada dental awareness & procedure explainers",
    ],
    strategyApplied: [
      "Hook-led awareness reels that remove fear around dental procedures",
      "Balanced content mix across education, humor & clinic credibility",
      "Clear consultation pathways guiding Bangalore viewers to book",
    ],
  },
];

export interface PublishedReel {
  id: string;
  shortcode: string;
  label: string;
  url: string;
  embedUrl: string;
}

/**
 * Live published Instagram Reels produced by Forge Studios.
 * Add a `title` or group under a specific doctor inside `WORK_SHOWCASE`
 * whenever you want them labeled or split by client.
 */
export const PUBLISHED_REELS: PublishedReel[] = [
  {
    id: "reel-01",
    shortcode: "Dfjsg-MSU0L",
    label: "Reel 01",
    url: "https://www.instagram.com/reel/Dfjsg-MSU0L/",
    embedUrl: "https://www.instagram.com/reel/Dfjsg-MSU0L/embed/",
  },
  {
    id: "reel-02",
    shortcode: "DdEDOzcDu21",
    label: "Reel 02",
    url: "https://www.instagram.com/reel/DdEDOzcDu21/",
    embedUrl: "https://www.instagram.com/reel/DdEDOzcDu21/embed/",
  },
  {
    id: "reel-03",
    shortcode: "DgPk9hOS1D9",
    label: "Reel 03",
    url: "https://www.instagram.com/reel/DgPk9hOS1D9/",
    embedUrl: "https://www.instagram.com/reel/DgPk9hOS1D9/embed/",
  },
  {
    id: "reel-04",
    shortcode: "DgphJp-x08l",
    label: "Reel 04",
    url: "https://www.instagram.com/reel/DgphJp-x08l/",
    embedUrl: "https://www.instagram.com/reel/DgphJp-x08l/embed/",
  },
  {
    id: "reel-05",
    shortcode: "DgfBqwVsFIO",
    label: "Reel 05",
    url: "https://www.instagram.com/reel/DgfBqwVsFIO/",
    embedUrl: "https://www.instagram.com/reel/DgfBqwVsFIO/embed/",
  },
  {
    id: "reel-06",
    shortcode: "DfKKvgnRgKK",
    label: "Reel 06",
    url: "https://www.instagram.com/reel/DfKKvgnRgKK/",
    embedUrl: "https://www.instagram.com/reel/DfKKvgnRgKK/embed/",
  },
];
