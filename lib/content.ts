// Single source of truth for all site content.
// Text is reproduced from saisamsthana.org (the organisation's existing site).

export const site = {
  name: "Shirdi Sai Samsthana",
  shortName: "Sai Samsthana",
  tagline: 'World’s Biggest "7 Feet" Marble Idol of Shri Shirdi Sai Baba',
  established: "2001",
  helpline: "+91 80737 75747",
  helplineTel: "+918073775747",
  email: "pr@saisamsthana.org",
  trustee: "Pujya Sri Dr Gurumurthy Guruji",
  copyright:
    "All Copyright 2025 by Sai Samsthana — Created With Devotion By Sai Sevak",
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about-us",
    children: [
      { label: "About Us", href: "/about-us" },
      { label: "Pujya Sri Gurumurthy Guruji", href: "/pujya-sri-gurumurthy-guruji" },
      { label: "Developmental Plan", href: "/developmental-plan" },
    ],
  },
  { label: "Our Seva", href: "/#seva" },
  { label: "Volunteer", href: "/become-volunteer" },
  { label: "FAQ", href: "/#faq" },
];

export const aartiTimings: { name: string; time: string }[] = [
  { name: "Kakada Aarti", time: "6:30 AM" },
  { name: "Morning Mahamangalarthi", time: "9:00 AM" },
  { name: "Madhyana Aarti", time: "12:00 PM" },
  { name: "Dhoopa Aarti", time: "6:30 PM" },
  { name: "Evening Aarti", time: "8:00 PM" },
  { name: "Sheja Aarti", time: "9:30 PM" },
];

export const stats: { value: number; suffix?: string; prefix?: string; label: string }[] = [
  { value: 8200, suffix: "+", label: "Lives nourished every month" },
  { value: 24, label: "Villages reached with Annadhana" },
  { value: 1000, suffix: "+", label: "Meals served every single day" },
  { value: 108, label: "Temples in the sacred mission" },
];

export type Service = {
  slug: string;
  title: string;
  tagline: string;
  image: string;
  blurb: string;
};

export const services: Service[] = [
  {
    slug: "nithya-annadhana",
    title: "Nithya Annadhana",
    tagline: "Daily Meals for Devotees & the Needy",
    image: "/images/card-annadhana.jpg",
    blurb:
      "Through Baba’s grace, daily Annadhana nourishes devotees and rural families across 24 villages — touching over 8,200 lives every month with food, faith, and compassion.",
  },
  {
    slug: "goshala",
    title: "Goshala",
    tagline: "Divine Abode & Nurturing of Gomata",
    image: "/images/card-goshala.jpg",
    blurb:
      "A sacred sanctuary where the holy cows are sheltered, protected, and lovingly cared for — honouring the timeless tradition of Go Seva.",
  },
  {
    slug: "sai-aasare",
    title: "Sai Aasare",
    tagline: "Care & Shelter for the Poor & Aged",
    image: "/images/card-saiaasare.jpg",
    blurb:
      "A compassionate home that offers dignity, care, and companionship to destitute elders and the underprivileged who have nowhere else to turn.",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "Is a donation made to Sai Samsthana 80G tax exempted?",
    a: "Donations made to our organization known as Sai Samsthana have been granted approval under Section 80G of the Income Tax Act and are eligible for tax exemption. Please retain the donation receipt issued by us to claim the exemption while filing your income tax returns.",
  },
  {
    q: "How can we enroll for puja / donate to Sai Samsthana?",
    a: "You can enroll for puja or donate towards Annadhana, old-age care, or any other charity activity by visiting any of our ashrams, or by using online payment methods such as UPI, net banking, credit card, or debit card.",
  },
  {
    q: "Can we donate in cash or in kind?",
    a: "Yes. You may donate in cash (preferably through cheque) or in kind. Items such as tables, chairs, lights, clothes, beds, cots, and other essentials are gratefully accepted for our seva activities.",
  },
  {
    q: "What are the Aarti timings every day?",
    a: "Kakada Aarti at 6:30 AM, Morning Mahamangalarthi at 9:00 AM, Madhyana Aarti at 12:00 PM, Dhoopa Aarti at 6:30 PM, Evening Aarti at 8:00 PM, and Sheja Aarti at 9:30 PM.",
  },
];

// ---------------------------------------------------------------------------
// HOME
// ---------------------------------------------------------------------------
export const home = {
  heroEyebrow: "Jai Sai Ram • Established 2001",
  heroTitle: 'World’s Biggest "7 Feet" Marble Idol of Shri Shirdi Sai Baba',
  intro: [
    "Sai Samsthana, established in 2001 by Pujya Sri Dr. Gurumurthy Guruji, is a spiritual movement rooted in the grace of Shirdi Sai Baba. With Baba’s blessings, the Samsthana stands as a beacon of devotion, love, and selfless service.",
    "Through Shraddha (faith) and Saburi (patience), our mission is to touch lives with compassion and light — reminding everyone that true worship is service to humanity.",
  ],
  missionQuote:
    "Sai Samsthana carries the sacred mission to build 108 Temples, serve Nithya Annadhana, and empower underprivileged students.",
  decadeLine: "Sai Samsthana has been engaging in various non-profit activities for over a decade.",
  decadeScript: "Pujya Sri Gurumurthy Guruji envisioned and established",
};

// ---------------------------------------------------------------------------
// FOUNDER / GURUJI (short, used on home + about)
// ---------------------------------------------------------------------------
export const founder = {
  eyebrow: "Founder & Spiritual Saint",
  name: "Pujya Sri Dr Gurumurthy Guruji",
  intro: [
    "Pujya Sri Dr. Gurumurthy Guruji is a revered saint, blessed by Shri Mahavatar Babaji (Sadhguru), who meditated in the Himalayas for nearly 1008 years. From his early years, Guruji was guided by the divine presence of Shirdi Sai Baba, carrying forward the eternal message of faith, love, and service.",
    "His life’s mission is to awaken souls to the path of inner realization, where surrender becomes the key to divine harmony. Through his tireless dedication, Guruji has touched countless lives by spreading Baba’s teachings, uplifting the poor, and offering selfless service at the lotus feet of Shirdi Sai Baba.",
  ],
  highlight:
    "Guided by Baba’s grace, Pujya Sri Gurumurthy Guruji has led over 100’s of devotees on the path of spiritual enlightenment, shared Sai Baba’s teachings with more than 2–3 lakh people, and continues to feed 1,000+ hungry people every single day.",
  portrait: "/images/guruji-portrait.png",
};

// ---------------------------------------------------------------------------
// GURUJI BIO PAGE
// ---------------------------------------------------------------------------
export const gurujiPage = {
  eyebrow: "Meet the Founder — A Spiritual Saint",
  title: "Pujya Sri Gurumurthy Guruji",
  lead:
    "A spiritual saint blessed by Shri Thrayambak Guruji (Sadhguru), who resided in the Himalayas for nearly 1008 years. This is the story of how Shirdi Sai Baba walked into the life of Pujya Sri Gurumurthy Guruji.",
  sections: [
    {
      heading: "The Early Days at Puttenahalli",
      paras: [
        "During the year 1994, Dr. Sri Gurumurthy Guruji — also known as Sri Guruji — was dwelling in the Puttenahalli area of JP Nagar 7th Phase, where the temple of Shirdi Sai Baba is presently situated. Back then, this area was surrounded by meadows, and behind it there used to be a mango forest and mango fields, with only a few scattered houses.",
        "The JP Nagar area, the 7th Phase and the Puttenahalli Palya region, was a primitive town to reside in. To travel from one place to another, one had to walk to JP Nagar 6th Phase or Sarakki to find transport.",
      ],
    },
    {
      heading: "The School Incident",
      paras: [
        "During those times, Dr. Sri Gurumurthy Guruji was a student of the eighth standard at Patel Education Society in NS Palya, situated close to the BTM layout.",
        "One day the school closed early as an enumeration was being conducted. Guruji walked back home in the late morning and, tired from the long walk, took a quick afternoon nap while his mother was away at work.",
      ],
    },
    {
      heading: "The Divine Visitor",
      paras: [
        "On that same evening, as he had fallen asleep, he heard a voice saying “Allah Malik”. The voice woke him abruptly, and he saw an elderly person with a grown beard standing in front of his house, radiating the presence of a great holy power.",
        "His head was covered with a white cloth, his off-white kurta was creased, and he held a bhiksha bowl. Recalling his mother’s instruction not to make way for strangers, the young Guruji asked the man to leave.",
        "The old man lifted a hand towards the sky and said, “Allah Malik. Gracious child, I know who you are — but do you know me? Are you not concerned about finishing the half-completed task?” Then he answered, “Alright, Allah will open the doors, Allah Malik,” and began to leave.",
        "The old man had hardly walked four or five steps when he suddenly vanished. Distressed, Guruji rushed outside to search for him — wondering how an elderly man could move so fast — but could not find him anywhere.",
      ],
    },
    {
      heading: "Blessings of Shirdi Sai Baba",
      paras: [
        "Nearly 45 minutes later, Guruji heard the same voice saying “Allah Malik.” As he turned, he could not believe his eyes — the same elderly man stood before him.",
        "Sai Baba said, “Gracious child, didn’t I tell you that whenever you call me, I will appear? Allah has cleared a path now.” Looking up at his face, Guruji saw an incredibly bright reflection in the man’s eyes.",
        "Shirdi Sai Baba placed his hand on Guruji’s shoulder and said, “Gracious child, for the goodness of the entire world, sow the seed of Gnana, sermonize Dharma, and carry everyone towards the Satya Marg.” A thrilling, weightless bliss filled his body as Baba placed his hand on his head.",
      ],
    },
    {
      heading: "The Sacred Footprints",
      paras: [
        "A few days after this incident, Guruji noticed that the Tulasi Brindavan in front of the house was full of dried Tulasi leaves. As he removed the withered plant, he was astonished to see a pair of feet glimmering in a faint bluish reflection.",
        "He was too young then to comprehend that these were Sai Baba’s Paada — his sacred footprints. The impressions could be seen in the very mud where the old man had stood days earlier. As he watched in disbelief, the footprints grew brighter. Even today, Guruji can still see Sai Baba’s footprints from when he came to give darshan.",
      ],
    },
  ],
  closingQuote:
    "Since then, on each full-moon evening, Sai Baba’s devotees experience his divine darshan, seek answers to their troubles, and find fulfilment of their aspirations. Everyone can feel the splendid, brilliant reflection in Sai Baba’s eyes during Aarti. Through this Divine Sight, Shirdi Sai Baba answers all our prayers.",
  closingAuthor: "— Pujya Sri Gurumurthy Guruji",
  gallery: [
    { src: "/images/guruji-g1.jpg", alt: "Pujya Sri Gurumurthy Guruji", position: "left" },
    { src: "/images/guruji-g2.jpg", alt: "Pujya Sri Gurumurthy Guruji", position: "top" },
    { src: "/images/guruji-g3.jpg", alt: "Pujya Sri Gurumurthy Guruji", position: "top" },
    { src: "/images/guruji-g4.jpg", alt: "Pujya Sri Gurumurthy Guruji", position: "top" },
  ],
  portraits: [
    // Both are paintings. The first is described from its own Kannada caption.
    {
      src: "/images/guruji-1.jpg",
      alt: "Painting: the young Gurumurthy receives the blessings of Sri Thrayambaka Baba in the forest, 1995",
    },
    {
      src: "/images/guruji-2.jpg",
      alt: "Painting: Shirdi Sai Baba appears at the door of the young Gurumurthy",
    },
  ],
};

// ---------------------------------------------------------------------------
// ABOUT US PAGE
// ---------------------------------------------------------------------------
export const about = {
  eyebrow: "About Us",
  title: "Shirdi Sri Sai Samsthana Trust (R)",
  lead: [
    "Sai Samsthana is a spiritual and service-oriented organization devoted to spreading the teachings of Shirdi Sai Baba and serving the needy with compassion. The Samsthana operates under the spiritual guidance of Dr. Pujyashri Gurumurthy Guruji, whose vision has shaped the organisation since its early days.",
    "Rooted in the values of Shraddha and Saburi, Sai Samsthana works relentlessly across Bangalore, Hassan, Chitradurga, and Mysore — serving thousands through Annadhana, Old Age Home care, medical support, educational help, Goshala seva, and spiritual activities.",
  ],
  idolQuote:
    "The Samsthana is blessed with the world’s biggest 7-feet marble idol of Shirdi Sai Baba, drawing devotees from across Karnataka seeking peace, blessings, and spiritual upliftment.",
  founderEyebrow: "Founder & Guiding Force",
  founderName: "Dr. Pujya Sri Gurumurthy Guruji",
  founderBody: [
    "Every seva activity at Sri Sai Samsthana flows from the vision and compassion of Dr. Pujya Sri Gurumurthy Guruji. His mission is simple — feed the hungry, serve the elderly, support the poor, and guide devotees with Sai Baba’s teachings.",
    "Under his guidance, Sai Samsthana has grown into a state-wide movement of service and devotion. Built on the principles of Shraddha and Saburi, Sri Sai Samsthana works every single day to support the needy and uplift society through various seva activities.",
  ],
  trustsIntro:
    "Sri Sai Samsthana is supported and strengthened by a group of spiritual and service organisations, each working with the same values and purpose. Together, these trusts form a united family dedicated to seva and devotion.",
  connectedTrusts: [
    {
      name: "Sree Shirdi Sai Darshanam Trust",
      desc: "The parent body under which Sri Sai Samsthana functions. It oversees major spiritual, cultural, and service activities including temple seva, Annadhana, and ashram operations.",
    },
    {
      name: "Sree Sai Darshanam Trust",
      desc: "A sister organisation focused on spiritual outreach, bhajans, satsangs, cultural programs, youth guidance, and devotional events conducted across Karnataka.",
    },
    {
      name: "Karnataka Sai Samaja Trust",
      desc: "Dedicated to community welfare across rural and urban Karnataka — supporting medical camps, educational assistance, rural development work, and social upliftment.",
    },
    {
      name: "Shirdi Sai Baba Samsthana Trust",
      desc: "Works to preserve the teachings and traditions of Shirdi Sai Baba — managing temple activities, devotional programs, parayanas, and festival celebrations.",
    },
  ],
  trustees: [
    { name: "Sai Sharath", role: "Trustee", image: "/images/trustee-sharath.jpg" },
    { name: "Yogi Shivanandha", role: "Trustee", image: "/images/trustee-shivanandha.jpg" },
    { name: "Sai Ram Gowda", role: "Administration", image: "/images/trustee-ramgowda.jpg" },
  ],
  coreValues: [
    { title: "Compassion", desc: "Serving every person with love and dignity." },
    { title: "Devotion", desc: "Keeping Sai Baba at the centre of all actions." },
    { title: "Service", desc: "Helping the helpless without expectations." },
    { title: "Discipline", desc: "Ensuring consistency and quality in all activities." },
    { title: "Tradition", desc: "Preserving dharma, culture, and spiritual practices." },
  ],
  joinQuote:
    "When service is done with love, Sai Baba Himself accepts it.",
  joinBody:
    "Every devotee who steps into Sri Sai Samsthana becomes part of a sacred family. Whether through Annadhana, Old Age Home care, Goshala service, or any small offering, your contribution becomes a blessing to countless lives.",
};

// ---------------------------------------------------------------------------
// DEVELOPMENTAL PLAN PAGE
// ---------------------------------------------------------------------------
export const devPlan = {
  eyebrow: "The only journey is the journey within",
  title: "Developmental Plan",
  lead:
    "Sai Samsthana, led by Pujya Sri Gurumurthy Guruji, is actively involved in development plans aimed at educating the poor and feeding the hungry in rural areas.",
  philosophyHeading: "Why is the development of society our goal?",
  philosophy:
    "Each of us is composed of stardust — fleeting renditions of chaos into order. Our existence is shorter than the blink of an eye, yet within it we are called to play a small role in improving the world’s order, embracing beauty and love. Love, in turn, generates more life. To develop society is to honour that purpose: to leave the world a little kinder than we found it.",
  completed: {
    heading: "Successfully Completed",
    location:
      "At our trust ashram on the Bangalore–Mangalore National Highway / Dharmasthala Highway (NH-75)",
    body:
      "We have completed the construction work and installed the deities of Shirdi Sai Baba, Lord Ganesha, Lord Lakshmi Narasimha, Guru Raghavendra, Guru Shanaideva, and Maa Durga Devi mandir at M.S. Ramaiah City, J.P. Nagar 8th Phase, Bangalore temple premises.",
  },
  upcomingBangalore: {
    heading: "Upcoming at our Bangalore Ashram",
    intro: "We will construct the following as funds are raised:",
    items: [
      "A free hospital for the poor and nearby villages.",
      "An Annadhana hall where nearly 500 devotees can partake of Sai Mahaprasada Annadhana at a time.",
      "A budget-oriented school with the latest teaching methods, helping students in nearby villages.",
      "An Old Age Home.",
      "A guest house in the ashram where devotees can relax, escape daily life, and absorb positive spiritual energy.",
      "Shrines for Guru Shanidev, Nagabana, and Lord Udbhava Anjaneya (on the sacred stone where Lord Rama stepped during his exile).",
    ],
  },
  upcomingMadikeri: {
    heading: "Upcoming at our Somwarpet Ashram, Madikeri",
    body:
      "A guest house in the ashram set amidst wonderful coffee plantations, in the womb of mother nature. The lake beside the ashram offers a calm and pleasant mind, helping devotees gain positive energy away from the daily hectic life.",
  },
  publicDevelopments: {
    heading: "Developments Towards the Public",
    items: [
      "Establish a medical centre providing permanent shelter for patients.",
      "Provide a home for homeless widows and destitute children, and a shelter for the elderly.",
      "Construct a higher secondary school, junior college, and a centre for vocational training and women’s empowerment.",
      "Build and run technical schools, study centres, and non-formal education classes.",
      "Construct primary health centres offering medical assistance to the poor and needy.",
      "Establish a home for destitute girls and children affected by natural and man-made disasters.",
      "Build a complete village with schools, medical centres, and facilities to house the needy.",
      "Donate 50% of the cost of Sai Baba idols for temples built in rural Karnataka (through SSDT and individual devotees).",
      "Donate 108 Shiva Lingas (2½ feet) to rural and urban areas of Karnataka.",
      "Organise a free mass-marriage ceremony for 21 couples living below the poverty line.",
      "Construct and install the third and fourth largest 7-ft marble idols of Shirdi Sai Baba in Tumkur city and Gulalu village, Hiriyur Taluk, Chitradurga District.",
    ],
  },
  programs: [
    {
      heading: "Maha Annadhana",
      body:
        "With your benevolent support and the blessings of Shirdi Sai Baba and our Pujya Gurumurthy Guruji, Sai Samsthana Trust has provided Annadhana Seva every Thursday afternoon following the Noon Aarti at the Shri Sadguru Shirdi Sai Baba Temple in M.S. Ramaiah City since 2011. At the Shri Shiva Shakti Shirdi Sai Baba Temple in Puttenahalli, JP Nagar, around 800–1000 devotees partake of Sai Baba Mahaprasadam (since 2001). Since 2017, daily Annadhana Seva is offered at the Shri Sai Sidhashrama Temple in Chikkenahalli Gate, Hirisave Hobli, Channarayapatna Taluk, Hassan District.",
    },
    {
      heading: "Serving Mankind",
      body:
        "With the blessings of Shirdi Sai Baba and the guidance of Poojya Sri Gurumurthy Guruji, Sai Samsthana makes significant contributions towards humanity. We are constructing a temple to support our humanitarian efforts, while the regular Aarti of Shirdi Sai Baba is conducted with utmost devotion and in accordance with all customs and rituals.",
    },
    {
      heading: "Spreading Shri Shirdi Sai Baba’s Life History",
      body:
        "Poojya Sri Gurumurthy Guruji has resolved to build 18 Shri Shirdi Sai Baba temples to spread the entire life history of Shirdi Sai Baba, so that countless devotees may live by Baba’s lessons of Saburi and Shraddha. Turning each mandir into a central spot, numerous infrastructure improvements are carried out for nearby villages and towns, helping the needy and poor.",
    },
    {
      heading: "Sree Sai Maha Vidyadhana",
      body:
        "With the virtue of Shirdi Sai Baba and the margdarshan of Gurumurthy Guruji, we began Sree Sai Maha Vidyadhana in 2015, embracing 8 students and bearing their entire education expenses — uniforms, stationery, books, and school fees. Shri Shirdi Sai Baba always said that Annadhana and Vidyadhana are the simplest paths to attain Mukti. “Drop by drop of water creates a sea” — we humbly request your time and contribution so that every keen child can claim their right to education.",
    },
  ],
  gallery: [
    { src: "/images/gallery-1.jpg", caption: "Baba’s Darshan" },
    { src: "/images/gallery-2.jpg", caption: "Nithya Annadhana" },
    { src: "/images/gallery-3.jpg", caption: "Feed the Hungry" },
    { src: "/images/gallery-4.jpg", caption: "Sai Devotees" },
    { src: "/images/gallery-5.jpg", caption: "Annadhana Every Day" },
  ],
};

// ---------------------------------------------------------------------------
// POLICY (refund / privacy / terms)
// ---------------------------------------------------------------------------
export const policy = {
  title: "Refunds, Terms & Privacy Policy",
  lead:
    "Sai Samsthana Trust is committed to transparency and the responsible stewardship of every contribution made by our devotees.",
  sections: [
    {
      heading: "Donations",
      paras: [
        "All monetary donations made to Sai Samsthana Trust are considered final and non-refundable.",
        "If there is an error in the transaction details, the request may be addressed provided it is received within a reasonable timeframe and can be verified.",
        "For any unauthorized transaction, please notify us immediately so that the matter can be investigated. If tax-related adjustments are needed, contact us promptly to discuss the necessary steps.",
      ],
    },
    {
      heading: "Services & Pujas",
      paras: [
        "For scheduled spiritual services, cancellation requests must be submitted at least 25 days before the scheduled date to potentially qualify for a refund. No refunds are typically provided for same-day cancellations.",
        "Service modifications will be accommodated subject to availability and feasibility. If the organization itself cancels or disrupts a service, we offer either rescheduling or a full refund to the affected individuals.",
      ],
    },
    {
      heading: "Privacy",
      paras: [
        "We respect the privacy of every devotee. Personal information shared with us is used solely to process donations, issue receipts, and communicate about our seva activities. We never sell or share your information with unrelated third parties.",
      ],
    },
    {
      heading: "Policy Updates & Contact",
      paras: [
        "For any questions regarding this policy, please write to us at pr@saisamsthana.org. The organization reserves the right to update this policy at any time, with changes reflected on this website.",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// VOLUNTEER
// ---------------------------------------------------------------------------
export const volunteer = {
  eyebrow: "Seva is the highest worship",
  title: "Become a Volunteer",
  lead:
    "Offer your time, skills, and heart in the service of Shirdi Sai Baba. Every pair of hands brings warmth to a meal served, comfort to an elder, and light to a child’s future.",
  ways: [
    {
      title: "Serve Annadhana",
      desc: "Help prepare and serve Sai Mahaprasadam to devotees and rural families across our centres.",
    },
    {
      title: "Care for Elders",
      desc: "Spend time with residents of our Old Age Home — companionship is itself a sacred offering.",
    },
    {
      title: "Support Education",
      desc: "Mentor students, donate supplies, or sponsor a child through Sree Sai Maha Vidyadhana.",
    },
    {
      title: "Goshala Seva",
      desc: "Assist in the daily care and nurturing of the holy cows at our Goshala.",
    },
    {
      title: "Events & Bhajans",
      desc: "Lend a hand at satsangs, festivals, and devotional programs conducted across Karnataka.",
    },
    {
      title: "Skills & Outreach",
      desc: "Offer medical, technical, or organisational skills at our camps and ashrams.",
    },
  ],
};

// ---------------------------------------------------------------------------
// DONATE
// ---------------------------------------------------------------------------
export const donate = {
  eyebrow: "Daana is the highest dharma",
  title: "Donate with Devotion",
  lead:
    "Your generosity becomes a meal served, an elder cared for, a cow nurtured, and a child’s future secured. Every contribution to Sai Samsthana is an offering at the lotus feet of Shirdi Sai Baba.",
  taxNote:
    "Donations to Sai Samsthana are eligible for tax exemption under Section 80G of the Income Tax Act. Please retain your receipt to claim the exemption.",
  causes: [
    {
      title: "Sponsor Annadhana",
      amount: "₹2,500",
      unit: "feeds 100 devotees",
      desc: "Offer a day of Sai Mahaprasadam to devotees and rural families.",
    },
    {
      title: "Support an Elder",
      amount: "₹5,000",
      unit: "per month",
      desc: "Provide food, shelter, and care for an elder at our Old Age Home.",
    },
    {
      title: "Educate a Child",
      amount: "₹12,000",
      unit: "per year",
      desc: "Bear a child’s education through Sree Sai Maha Vidyadhana.",
    },
    {
      title: "Nurture a Cow",
      amount: "₹3,000",
      unit: "per month",
      desc: "Care for a holy cow at our Goshala with fodder and shelter.",
    },
  ],
  methods: [
    "UPI",
    "Net Banking",
    "Credit Card",
    "Debit Card",
    "Cheque",
    "In-kind donations",
  ],
  inKind:
    "We also gratefully accept in-kind donations — tables, chairs, lights, clothes, beds, cots, and other essentials for our seva activities.",
};
