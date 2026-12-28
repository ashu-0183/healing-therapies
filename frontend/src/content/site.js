const img = (name) => `${process.env.PUBLIC_URL || ""}/images/${name}`;

// [PLACEHOLDER] Fill these in when ready. Numbers: digits only with country code, e.g. "919812345678".
export const CONTACT = {
  whatsappNumber: "",
  phoneNumber: "",
  email: "",
  address: "",
  hours: "",
  mapEmbedUrl: "",
};

export const LOGO_PNG =
  "https://customer-assets-gfyr7b9c.emergentagent.net/job_5867b5ca-8c03-4222-813e-c17f0a8e5cf7/artifacts/92c7b1d35b20bcfc_Healing%20Therapies%20Logo.png";

export const DEFAULT_WA_MESSAGE =
  "Hello Healing Therapies, I would like to book a session with Namrata.";

export const NAV = [
  { id: "challenges", label: "Challenges" },
  { id: "about", label: "About" },
  { id: "therapies", label: "Therapies" },
  { id: "process", label: "Process" },
  { id: "why", label: "Why Us" },
  { id: "resources", label: "Resources" },
  { id: "booking", label: "Contact" },
];

export const HERO = {
  eyebrow: "Healing Therapies — with Namrata",
  lines: [
    { pre: "Transform Your", em: "Mind." },
    { pre: "Restore Your", em: "Balance." },
    { pre: "Rediscover", em: "Yourself." },
  ],
  subline: ["NLP Healing", "Reiki Healing", "Emotional Wellness", "Personal Transformation"],
  intro: [
    "Sometimes, the answers we seek are not outside us. They begin with understanding our thoughts, emotions, beliefs and behavioural patterns.",
    "At Healing Therapies, we provide a supportive space to explore personal challenges, develop a healthier mindset and work towards greater emotional balance.",
  ],
  trust: ["18 Years of Experience", "Personalised Sessions", "Online & In-Person Consultations"],
  image: img("hero-calm.jpg"),
};

export const MARQUEE = [
  "Transform Your Mind",
  "NLP Healing",
  "Restore Your Balance",
  "Reiki Healing",
  "Rediscover Yourself",
  "Emotional Wellness",
  "Personal Transformation",
];

export const CHALLENGES = {
  title: ["Discover a Better", "Relationship With", "Yourself"],
  question: "Are you experiencing any of these challenges?",
  items: [
    "Constant stress, overthinking or mental exhaustion?",
    "Lack of confidence or self-belief?",
    "Difficulty managing emotions?",
    "Repetitive negative thought patterns?",
    "Relationship or communication challenges?",
    "Feeling disconnected, overwhelmed or directionless?",
    "Difficulty maintaining focus and motivation?",
  ],
  closing: [
    "Every individual has a different journey. Understanding your concerns is the first step towards identifying the right approach.",
    "At Healing Therapies, we focus on personalised sessions that encourage self-awareness, emotional wellness and positive behavioural development.",
  ],
};

export const ABOUT = {
  title: ["Meet Namrata –", "Your Guide Towards", "Personal Growth"],
  paras: [
    "Namrata is a Trainer, Therapist and Transformational Coach with extensive experience in behavioural training, emotional wellness and personal development.",
    "With 18 years of experience, she brings together professional training experience and holistic wellness practices to create personalised sessions for individuals seeking personal growth and emotional balance.",
  ],
  journeyLabel: "Her professional journey includes:",
  journey: [
    "Training more than 2,000 financial advisors and managers.",
    "Working as a Training Manager in multinational financial institutions.",
    "Serving as a Panel Psychologist with NDTV.",
    "Appearing in more than 50 television programmes.",
    "Working as a certified Reiki Master and NLP Practitioner.",
    "Leading social impact initiatives, benefiting over 1,500 young girls through mindfulness, confidence-building and emotional empowerment initiatives.",
  ],
  quote: "Do what you can, with what you have, where you are.",
  quoteImage: img("leaf-shadow.jpg"),
};

export const SERVICES = [
  {
    id: "nlp",
    no: "01",
    title: "NLP Healing",
    subtitle: "Understand Your Mind, Transform Your Patterns",
    paras: [
      "Neuro-Linguistic Programming (NLP) explores the relationship between thoughts, language, emotions and behavioural patterns.",
      "NLP-based healing uses structured techniques and guided exercises to help individuals examine limiting beliefs, develop self-awareness and work towards their personal goals.",
    ],
    focusLabel: "Our NLP sessions may focus on:",
    focus: [
      "Overcoming limiting beliefs",
      "Building confidence and self-esteem",
      "Managing unhelpful thought patterns",
      "Improving communication skills",
      "Developing emotional awareness",
      "Strengthening motivation and goal clarity",
      "Personal and professional development",
    ],
    closing: "Begin Your Personal Transformation Journey.",
    cta: "BOOK AN NLP SESSION",
    sessionType: "NLP Healing",
    image: img("nlp-healing.jpg"),
    tone: "forest",
    frame: "arch",
  },
  {
    id: "reiki",
    no: "02",
    title: "Reiki Healing",
    subtitle: "Reconnect With Inner Balance",
    paras: [
      "Reiki is a complementary wellness practice originating in Japan. It involves a practitioner offering a calm, supportive session using light touch or hands held just above the body, depending on the client's preference.",
      "Reiki sessions are intended to provide a relaxing environment and support personal wellness and relaxation.",
    ],
    focusLabel: "Reiki sessions can offer an opportunity for:",
    focus: [
      "Deep relaxation and quiet reflection",
      "Mindfulness and self-awareness",
      "Taking time away from everyday stress",
      "A sense of calm and personal balance",
      "Supporting an overall wellness routine",
    ],
    closing: "Every session is personalised according to individual comfort and preferences.",
    cta: "EXPERIENCE A REIKI SESSION",
    sessionType: "Reiki Healing",
    image: img("reiki-healing.jpg"),
    tone: "stone",
    frame: "circle",
  },
  {
    id: "wellness",
    no: "03",
    title: "Emotional Wellness & Personal Development",
    subtitle: "",
    paras: [
      "Emotional wellness is an important part of living a balanced and fulfilling life.",
      "Our personalised Healing sessions help individuals explore their emotional experiences, recognise behavioural patterns and develop practical approaches to everyday challenges.",
    ],
    focusLabel: "Areas of focus include:",
    focus: [
      "Emotional awareness",
      "Stress management",
      "Self-confidence",
      "Personal boundaries",
      "Positive communication",
      "Mindfulness and self-development",
    ],
    closing: "",
    cta: "",
    sessionType: "Emotional Wellness & Personal Development",
    image: img("emotional-wellness.jpg"),
    tone: "ivory",
    frame: "pill",
  },
  {
    id: "relationship",
    no: "04",
    title: "Relationship & Communication Healing",
    subtitle: "",
    paras: [
      "Healthy relationships begin with understanding, communication and mutual respect.",
      "Our Healing sessions focus on helping individuals explore communication patterns, understand their responses and develop healthier ways of interacting with others.",
    ],
    focusLabel: "Areas of focus include:",
    focus: [
      "Communication challenges",
      "Understanding relationship patterns",
      "Emotional awareness",
      "Conflict management",
      "Personal boundaries",
    ],
    closing: "",
    cta: "",
    sessionType: "Relationship & Communication Healing",
    image: img("relationship-healing.jpg"),
    tone: "teal",
    frame: "arch",
  },
];

export const SESSION_TYPES = [
  "NLP Healing",
  "Reiki Healing",
  "Emotional Wellness & Personal Development",
  "Relationship & Communication Healing",
  "Not sure yet — help me choose",
];

export const STEPS = [
  { title: "Initial Consultation", text: "Share your concerns, expectations and personal wellness goals." },
  { title: "Understanding Your Needs", text: "Namrata understands your requirements and discusses a suitable session approach." },
  { title: "Personalised Sessions", text: "Participate in NLP Healing, Reiki sessions or a combination where appropriate." },
  { title: "Your Continued Growth", text: "Reflect on your experience and work towards practical personal development goals." },
];

export const WHY = [
  "Experienced practitioner with a background in behavioural training.",
  "Personalised rather than one-size-fits-all sessions.",
  "Professional corporate training experience.",
  "Media presence and public engagement.",
  "NLP and Reiki expertise under one platform.",
  "Online and in-person session options.",
  "Respectful, confidential and non-judgmental environment.",
];

export const CERTIFICATES = [
  { id: "reiki", title: "Reiki Master Certificate", image: "" },
  { id: "nlp", title: "NLP Practitioner Certificate", image: "" },
];

export const STORIES = {
  title: "Success Stories",
  note: "Client feedback and experiences, published with consent.",
  items: [],
};

export const BLOGS = [
  { id: "b1", tag: "NLP Healing", title: "", image: img("blog-1.jpg") },
  { id: "b2", tag: "Reiki Healing", title: "", image: img("blog-2.jpg") },
  { id: "b3", tag: "Emotional Wellness", title: "", image: img("blog-3.jpg") },
];

export const PROFILE = {
  name: "Namrata",
  roles: ["Trainer", "Therapist", "Transformational Coach"],
  bio: "Her approach combines behavioural understanding, structured Healing and holistic wellness practices.",
  portrait: "",
  facts: [
    { k: "Experience", v: "18 years" },
    { k: "Certifications", v: "Certified Reiki Master & NLP Practitioner" },
    { k: "Corporate", v: "Former Training Manager, multinational financial institutions" },
    { k: "Media", v: "Panel Psychologist with NDTV · 50+ TV programmes" },
    { k: "Sessions", v: "Online & In-Person" },
    { k: "Registration no.", v: "", placeholder: true },
    { k: "Awards", v: "", placeholder: true },
  ],
};

export const JOURNEY = {
  title: ["Begin Your", "Journey Today"],
  lead: "You deserve to invest time in your own well-being.",
  text: "Whether you want to understand your thought patterns, work on your confidence, explore Reiki or simply dedicate time to yourself, we are here to help you take the first step.",
  ask: "Book your personal consultation with Namrata.",
  image: img("journey.jpg"),
};
