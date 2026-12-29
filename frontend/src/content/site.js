import POSTS from "./blogs.json";

const img = (name) => `${process.env.PUBLIC_URL || ""}/images/${name}`;

// WhatsApp assumed to be the same as the phone number. Digits only with country code.
export const CONTACT = {
  whatsappNumber: "919773986181",
  phoneDisplay: "+91 97739 86181",
  phoneTel: "+919773986181",
  address: "Purvanchal Royal Park, Sector 137, Noida",
  hours: "9 AM to 7:30 PM",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Purvanchal%20Royal%20Park%2C%20Sector%20137%2C%20Noida",
};

export const LOGO_PNG =
  "https://customer-assets-lqy194kg.emergentagent.net/job_healing-therapies--3eaido5t/artifacts/4cd4d3b385f441e4_Healing%20Therapies%20Logo.png";

export const DEFAULT_WA_MESSAGE =
  "Hello Healing Therapies, I would like to book a session with Namrata.";

export const NAV = [
  { id: "challenges", label: "Challenges" },
  { id: "about", label: "About" },
  { id: "therapies", label: "Therapies" },
  { id: "process", label: "Process" },
  { id: "why", label: "Why Us" },
  { id: "gallery", label: "Gallery" },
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
  trust: ["18 Years of Experience", "Personalised Sessions", "In-Person & Online Consultations"],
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
  slides: [
    { src: img("namrata/namrata-1.jpg"), alt: "Namrata, Trainer, Therapist and Transformational Coach", caption: "Namrata — Trainer, Therapist & Coach", pos: "50% 22%" },
    { src: img("namrata/namrata-2.jpg"), alt: "Namrata listening and taking notes during a session", caption: "Personalised, one-to-one sessions", pos: "60% 28%" },
    { src: img("namrata/namrata-3.jpg"), alt: "Namrata in a calm consultation with a client", caption: "A respectful, non-judgmental space", pos: "50% 30%" },
  ],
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
  "In-person and online session options.",
  "Respectful, confidential and non-judgmental environment.",
];

export const CERTIFICATES = [
  { id: "reiki", title: "Reiki Master", detail: "Usui Shiki Ryoho · Spiritual Education and Healing Centre, Delhi · 2016", src: img("certificates/reiki-master.jpg"), alt: "Reiki Master certificate awarded to Namrata", ratio: "aspect-[1061/1500]", span: "col-span-2" },
  { id: "nlp", title: "NLP Practitioner", detail: "Atmabhan Academy · 2017", src: img("certificates/nlp-practitioner.jpg"), alt: "NLP Practitioner certificate awarded to Namrata", ratio: "aspect-[1500/1061]", span: "col-span-3" },
];

export const STORIES = {
  title: "Success Stories",
  note: "Client feedback and experiences, published with consent.",
  items: [
    {
      name: "Pragati Jain",
      detail: "San Francisco",
      quote:
        "I had a very good experience with having sessions with you. The things and tools that you suggested are helping me and it also increased my confidence to some extent. I understood the value of positive affirmations and that helped me as well. I am really grateful for you, you were and are always there whenever I need you and your prompt replies and availability whenever I needed you was very helpful as well. Another thing, you always guided without any judgment or without giving any right or wrong because there is no right and wrong. Thanks for the sessions whenever I needed them.",
    },
    {
      name: "Isha",
      detail: "IT Professional, Noida",
      quote:
        "Hey, I’m really glad a friend recommended you to me, Mrs. Namrata. Even in just one visit, I felt so heard, comfortable and understood. Your spiritual approach really helped me look within, and I genuinely felt lighter after talking to you. Thank you so much for listening to me. I would definitely recommend you to my friends and family who feel they need the right guidance.",
    },
    {
      name: "Rashi Gaur",
      detail: "Magazine Editor, Singapore",
      quote:
        "OMG! After your session, I called her. She didn’t receive. And then I called up other friend who doesn’t smoke but because I wanted to. And I was stunned to find out that my smoke packet wasn’t there. I literally got goosebumps.",
    },
    {
      name: "Pooja",
      detail: "IT Professional, Pune",
      quote:
        "Namrata’s NLP healing has had a remarkable impact on both my professional mindset and personal well-being. In a demanding corporate environment, it is easy to lose momentum — she helped me reframe my approach, stay consistently motivated, and navigate challenges with greater emotional steadiness. She is an empathetic, insightful practitioner, and I strongly recommend her to anyone seeking both mental clarity and emotional resilience.",
    },
    {
      name: "Ashwariya Doval",
      detail: "IIT Roorkee",
      quote:
        "Namrata’s healing therapy has brought tremendous relief to my mother, who had been struggling with knee pain for a long time. Throughout the sessions, she was incredibly patient, caring, and attentive to my mother’s comfort. Her guidance not only eased the physical discomfort but also brought renewed hope and positivity back into my mother’s daily life. I am truly grateful for her support and would wholeheartedly recommend her to anyone dealing with chronic pain or seeking gentle, effective healing.",
    },
  ],
};

export const BLOG_POSTS = POSTS.map((p) => ({ ...p, image: img(p.image) }));

export const PROFILE = {
  name: "Namrata",
  roles: ["Trainer", "Therapist", "Transformational Coach"],
  bio: "Her approach combines behavioural understanding, structured Healing and holistic wellness practices.",
  portrait: img("namrata/namrata-1.jpg"),
  portraitPos: "48% 20%",
  facts: [
    { k: "Experience", v: "18 years" },
    { k: "Certifications", v: "Certified Reiki Master & NLP Practitioner" },
    { k: "Corporate", v: "Former Training Manager, multinational financial institutions" },
    { k: "Media", v: "Panel Psychologist with NDTV · 50+ TV programmes" },
    { k: "Author", v: "", placeholder: true, hint: "[PLACEHOLDER — book title]" },
    { k: "Sessions", v: "In-Person (Sector 137, Noida) & Online" },
    { k: "Awards", v: "", placeholder: true },
  ],
};

export const JOURNEY = {
  title: ["Begin Your", "Journey Today"],
  lead: "You deserve to invest time in your own well-being.",
  text: "Whether you want to understand your thought patterns, work on your confidence, explore Reiki or simply dedicate time to yourself, we are here to help you take the first step.",
  ask: "Book your personal consultation with Namrata.",
  image: img("journey.jpg"),
  imageAlt: "A sunlit path winding through green hills at sunrise",
};

const GALLERY_ORDER = [7, 2, 3, 1, 4, 6, 9, 12, 5, 8, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20];
const TOP_FOCUS = [2, 3, 4, 5, 8, 16];
export const GALLERY = GALLERY_ORDER.map((n, i) => ({
  src: img(`gallery/g-${String(n).padStart(2, "0")}.jpg`),
  alt: `Namrata at a workshop or community session — photo ${i + 1}`,
  pos: TOP_FOCUS.includes(n) ? "50% 22%" : "50% 45%",
}));

export const DISCLAIMER =
  "Reiki and NLP sessions are complementary wellness practices and are not a substitute for medical or psychiatric care. If you are in crisis or need medical advice, please contact a qualified professional or local emergency services.";
