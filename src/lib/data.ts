export const UNIVERSITIES = [
  "IBA DU",
  "IBA JU",
  "BUP",
  "NSU",
  "BRAC",
  "CU",
] as const;

export const FEATURES = [
  {
    icon: "Notebook" as const,
    title: "Master Syllabus",
    description:
      "Carefully curated and updated lecture sheets tailored specifically for IBA & BUP admission tests.",
  },
  {
    icon: "ChalkboardTeacher" as const,
    title: "Expert Mentorship",
    description:
      "Learn from IBA & BUP alumni who've been through the exact same journey and know what it takes.",
  },
  {
    icon: "Headset" as const,
    title: "24/7 Support",
    description:
      "Round-the-clock doubt resolution through our dedicated online support channels.",
  },
  {
    icon: "Lightning" as const,
    title: "Fun & Engaging Classes",
    description:
      "Interactive, high-energy classes with fun instructors designed to keep you engaged and maximize retention.",
  },
  {
    icon: "Target" as const,
    title: "Real Exam Rigor",
    description:
      "Personalized feedback and timed mock tests that simulate actual exam conditions to build speed and confidence.",
  },
  {
    icon: "Timer" as const,
    title: "Small Batches",
    description:
      "25–30 students per batch ensuring personalized attention and focused growth for every student.",
  },
] as const;

export const TESTIMONIALS = [
  {
    name: "Mehrabur Rahman",
    college: "Faujdarhat Cadet College",
    rank: "IBA-8TH",
    isTop: false,
    quote:
      "Their courses are beautifully planned and executed. Thanks Blueprint for your support in my perilous journey.",
  },
  {
    name: "Faria Alam",
    college: "Viqarunnisa Noon School & College",
    rank: "IBA-12TH",
    isTop: false,
    quote:
      "The mock tests were incredibly close to the actual exam. I felt completely prepared on test day.",
  },
  {
    name: "Tanvir Hasan",
    college: "Dhaka College",
    rank: "BUP-3RD",
    isTop: true,
    quote:
      "Blueprint's structured approach and amazing mentors helped me achieve a rank I never thought possible.",
  },
  {
    name: "Nusrat Jahan",
    college: "Holy Cross College",
    rank: "IBA-5TH",
    isTop: true,
    quote:
      "From Math fundamentals to English strategies, every class was worth it. Best investment of my life.",
  },
  {
    name: "Rafid Islam",
    college: "Notre Dame College",
    rank: "BUP-7TH",
    isTop: false,
    quote:
      "The 24/7 support system is what sets Blueprint apart. Any doubt, any time — they were always there.",
  },
  {
    name: "Sabrina Akter",
    college: "Rajuk Uttara Model College",
    rank: "IBA-15TH",
    isTop: false,
    quote:
      "I joined Blueprint with zero confidence. Their mentors didn't just teach — they believed in me.",
  },
] as const;

export const COURSE_STATS = [
  { value: 16, label: "Math Classes", suffix: "" },
  { value: 12, label: "English Classes", suffix: "" },
  { value: 3, label: "Analytical Classes", suffix: "" },
  { value: 2, label: "GK Classes", suffix: "" },
] as const;

export const COURSE_TOPICS = [
  { no: 1, subject: "Math", topic: "Numbers Basics" },
  { no: 2, subject: "English", topic: "Grammar Review" },
  { no: 3, subject: "Math", topic: "Fractions & Ratio" },
  { no: 4, subject: "English", topic: "Phrase/Sentence" },
  { no: 5, subject: "Math", topic: "Numbers Advanced" },
  { no: 6, subject: "Math", topic: "Percentage" },
  { no: 7, subject: "English", topic: "Subject-Verb" },
  { no: 8, subject: "Math", topic: "Profit-Loss" },
  { no: 9, subject: "English", topic: "Pronouns" },
  { no: 10, subject: "Math", topic: "Inequalities & Interest" },
  { no: 11, subject: "English", topic: "Subjunctive" },
  { no: 12, subject: "Math", topic: "Average & Age" },
  { no: 13, subject: "English", topic: "Conditionals" },
  { no: 14, subject: "Math", topic: "Mixture" },
  { no: 15, subject: "English", topic: "Adjective/Adverb" },
  { no: 16, subject: "Math", topic: "Speed, Distance & Time" },
  { no: 17, subject: "English", topic: "Comparison" },
  { no: 18, subject: "Math", topic: "Work Done" },
  { no: 19, subject: "English", topic: "Connectors" },
  { no: 20, subject: "Math", topic: "Set, Permutation & Probability" },
  { no: 21, subject: "English", topic: "SC" },
  { no: 22, subject: "Math", topic: "Triangles, Polygons" },
  { no: 23, subject: "English", topic: "Error Detection" },
  { no: 24, subject: "Math", topic: "Circles & Solid Geometry" },
  { no: 25, subject: "English", topic: "Reading" },
  { no: 26, subject: "GK", topic: "General Knowledge 1" },
  { no: 27, subject: "English", topic: "Writing" },
  { no: 28, subject: "GK", topic: "General Knowledge 2" },
  { no: 29, subject: "English", topic: "Review Test" },
  { no: 30, subject: "Analytical", topic: "Puzzles" },
  { no: 31, subject: "Analytical", topic: "Data Sufficiency" },
  { no: 32, subject: "Analytical", topic: "Critical Reasoning" },
] as const;

export const PRICING = {
  offline: {
    mode: "Offline",
    original: "16,000",
    current: "14,000",
    currency: "BDT",
    discount: "*HSC Exam Discount — limited time offer",
    locations: ["Farmgate", "Mouchak", "Uttara"],
    batchSize: "25–30 Students per batch",
    featured: true,
  },
  online: {
    mode: "Online",
    original: "10,000",
    current: "8,000",
    currency: "BDT",
    discount: "*HSC Exam Discount — limited time offer",
    details: ["Via Google Meet", "25–30 Students per batch"],
    featured: false,
  },
} as const;

export const BRANCHES = [
  {
    name: "Farmgate",
    address:
      "Suite No. 125, 74/B/1, RH Home Center, Green Road, Dhaka-1205",
    phone: "01581 455910",
  },
  {
    name: "Mouchak",
    address:
      "3rd Floor, Hosna Center, Siddeswari Road, Ramna, Dhaka-1217",
    phone: "01617 171944",
  },
  {
    name: "Uttara",
    address:
      "House 12, Road 7, Sector 3, Uttara, Dhaka-1230",
    phone: "01581 455910",
  },
] as const;
