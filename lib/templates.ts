/**
 * Garage Offices templates: ready-made setups for one kind of business. One office holds many of them (see
 * lib/office-templates.ts). Shown on /templates and /templates/<slug>; "Start for free" there passes the slug to the
 * dashboard, which adds it to the office (see lib/links.ts).
 *
 * Each template is built only from what an office already has: community channels, courses, live streams, events,
 * services (bookable calls), digital products, Garage Shop products and recurring billing.
 */

import { MORE_TEMPLATES } from "./templates-more";

export type TemplateCategory = "education" | "coaching" | "creative" | "business" | "community";

export const TEMPLATE_CATEGORIES: { id: TemplateCategory; label: string }[] = [
  { id: "education", label: "Education" },
  { id: "coaching", label: "Coaching & wellness" },
  { id: "creative", label: "Creative" },
  { id: "business", label: "Business" },
  { id: "community", label: "Community" },
];

export type TemplateIcon =
  | "school"
  | "tutor"
  | "institute"
  | "music"
  | "fitness"
  | "yoga"
  | "consultant"
  | "brand"
  | "creator"
  | "exam"
  | "language"
  | "code"
  | "kids"
  | "nutrition"
  | "therapy"
  | "career"
  | "lifecoach"
  | "art"
  | "camera"
  | "cooking"
  | "agency"
  | "cohort"
  | "alumni"
  | "sports"
  | "blank";

export type TemplateFieldType = "text" | "textarea" | "number" | "select";

export interface TemplateField {
  key: string;
  label: string;
  type: TemplateFieldType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  helperText?: string;
}

export interface OfficeTemplate {
  slug: string;
  name: string;
  category: TemplateCategory;
  icon: TemplateIcon;
  /** Accent colour for the template's previews. */
  accent: string;
  tagline: string;
  description: string;
  /** Who it's for, one short line each. */
  idealFor: string[];
  /** Basic fields collected on the dashboard when setting up this template for an office. */
  fields: TemplateField[];
  /** What the office opens with: its channels, courses, events and so on. */
  includes: { title: string; body: string }[];
  /** Example offers with example prices, to show how the office earns. Prices are suggestions, in INR. */
  sampleOffers: { name: string; type: string; price: string }[];
  /** Community channels the office starts with. */
  channels: string[];
  /** Example live session and upcoming event, for the template's preview picture. */
  preview: { live: string; event: string };
}

const BASE_TEMPLATES: OfficeTemplate[] = [
  {
    slug: "school",
    name: "School",
    category: "education",
    icon: "school",
    accent: "#2563eb",
    tagline: "One place for classes, parents and school life",
    description:
      "Give every class its own channel, run live and recorded lessons, share notices with parents and sell books and uniforms, without juggling WhatsApp groups.",
    idealFor: ["K-12 schools", "Pre-schools and play schools", "International and CBSE/ICSE schools"],
    fields: [
      { key: "schoolName", label: "School name", type: "text", required: true, placeholder: "e.g. Vidya Mandir Public School" },
      {
        key: "board",
        label: "Board / curriculum",
        type: "select",
        required: true,
        options: ["CBSE", "ICSE", "State Board", "IB / Cambridge", "Pre-school / Montessori", "Other"],
      },
      { key: "grades", label: "Classes / grades offered", type: "text", required: true, placeholder: "e.g. Nursery to Class 10" },
      { key: "city", label: "City", type: "text", required: true, placeholder: "e.g. Bengaluru" },
      { key: "monthlyFee", label: "Typical fee (₹)", type: "number", placeholder: "e.g. 4500", helperText: "Optional monthly or term fee estimate" },
    ],
    includes: [
      { title: "Class channels", body: "A channel per class and section for homework, notices and doubts." },
      { title: "Parent community", body: "A separate space for announcements, PTM schedules and circulars." },
      { title: "Live and recorded classes", body: "Teach live, then keep the recording in the class course." },
      { title: "Events", body: "Annual day, sports day and PTMs with RSVPs and reminders." },
      { title: "School store", body: "Books, uniforms and stationery, paid by UPI or card." },
      { title: "Fee collection", body: "Monthly or term fees with recurring billing and receipts." },
    ],
    sampleOffers: [
      { name: "Term fee (Class 6)", type: "Recurring", price: "₹12,000 / term" },
      { name: "Summer coding camp", type: "Course", price: "₹2,999" },
      { name: "Uniform set", type: "Product", price: "₹1,450" },
    ],
    channels: ["#announcements", "#class-6a", "#class-6b", "#parents", "#sports", "#library"],
    preview: { live: "Class 8 Science, live", event: "Annual day, 14 Feb" },
  },
  {
    slug: "tutor",
    name: "Tutor",
    category: "education",
    icon: "tutor",
    accent: "#7c3aed",
    tagline: "Batches, recorded lessons and doubt sessions",
    description:
      "Run your tuition batches online: live classes, recorded lessons, tests and 1:1 doubt calls, with monthly fees collected automatically.",
    idealFor: ["Home and online tutors", "Subject teachers", "Language tutors"],
    fields: [
      { key: "subjects", label: "Subjects taught", type: "text", required: true, placeholder: "e.g. Mathematics, Physics" },
      { key: "levels", label: "Classes or exams", type: "text", required: true, placeholder: "e.g. Class 9–12, CBSE" },
      {
        key: "batchFormat",
        label: "Batch format",
        type: "select",
        required: true,
        options: ["Live online batches", "In-person + recorded", "1:1 tuition", "Hybrid"],
      },
      { key: "monthlyFee", label: "Monthly fee per student (₹)", type: "number", required: true, placeholder: "e.g. 1500" },
    ],
    includes: [
      { title: "Batch channels", body: "One channel per batch for notes, homework and questions." },
      { title: "Recorded course", body: "Chapter-wise video lessons students can rewatch." },
      { title: "Live classes", body: "Teach live and pin the next class or test series." },
      { title: "Doubt-clearing calls", body: "Bookable 1:1 calls with your own price and time slots." },
      { title: "Monthly fees", body: "Recurring billing by UPI Autopay or card." },
      { title: "Parent updates", body: "A parents' channel for progress and attendance." },
    ],
    sampleOffers: [
      { name: "Class 10 Maths batch", type: "Recurring", price: "₹1,500 / month" },
      { name: "1:1 doubt session", type: "Service", price: "₹499 / 30 min" },
      { name: "Chapter notes pack", type: "Digital product", price: "₹199" },
    ],
    channels: ["#announcements", "#batch-morning", "#batch-evening", "#doubts", "#parents"],
    preview: { live: "Class 10 Maths, evening batch", event: "Unit test, Saturday" },
  },
  {
    slug: "coaching-institute",
    name: "Coaching institute",
    category: "education",
    icon: "institute",
    accent: "#0f766e",
    tagline: "Test prep with courses, mock tests and mentors",
    description:
      "For coaching centres preparing students for exams: structured courses, mock-test series, mentor calls and a community where toppers help juniors.",
    idealFor: ["JEE, NEET and CUET coaching", "Government exam prep", "Skill-certification institutes"],
    fields: [
      { key: "instituteName", label: "Institute name", type: "text", required: true, placeholder: "e.g. Apex Scholars Academy" },
      { key: "targetExams", label: "Target exams", type: "text", required: true, placeholder: "e.g. JEE, NEET, CUET" },
      {
        key: "mode",
        label: "Delivery mode",
        type: "select",
        required: true,
        options: ["Online", "Offline centre", "Hybrid"],
      },
      { key: "courseFee", label: "Flagship course fee (₹)", type: "number", required: true, placeholder: "e.g. 24999" },
    ],
    includes: [
      { title: "Course library", body: "Subject-wise courses with chapters and resources." },
      { title: "Test series", body: "Sell mock-test packs as digital products." },
      { title: "Mentor calls", body: "Bookable calls with faculty and mentors." },
      { title: "Live revision", body: "Live sessions before every exam with recordings after." },
      { title: "Student community", body: "Channels by exam and by batch, moderated by faculty." },
      { title: "Admissions events", body: "Free demo classes and seminars with registrations." },
    ],
    sampleOffers: [
      { name: "NEET 2027 full course", type: "Course", price: "₹24,999" },
      { name: "Mock-test series (30 tests)", type: "Digital product", price: "₹1,999" },
      { name: "Mentor call", type: "Service", price: "₹799 / 45 min" },
    ],
    channels: ["#announcements", "#physics", "#chemistry", "#biology", "#mock-tests", "#mentors"],
    preview: { live: "Physics revision, live", event: "Free demo class, Sunday" },
  },
  {
    slug: "music-dance-academy",
    name: "Music & dance academy",
    category: "creative",
    icon: "music",
    accent: "#db2777",
    tagline: "Classes, recitals and a store for your academy",
    description:
      "Teach live and recorded classes, run recitals and workshops, and sell instruments or costumes, all from your academy's office.",
    idealFor: ["Music schools", "Dance studios", "Art and drama academies"],
    fields: [
      { key: "academyName", label: "Academy name", type: "text", required: true, placeholder: "e.g. Swara Kala Studio" },
      { key: "artForms", label: "Art forms taught", type: "text", required: true, placeholder: "e.g. Guitar, Hindustani vocals, Kathak" },
      {
        key: "ageGroup",
        label: "Student age group",
        type: "select",
        required: true,
        options: ["Kids (4–12)", "Teens & adults", "All ages"],
      },
      { key: "monthlyFee", label: "Monthly membership fee (₹)", type: "number", required: true, placeholder: "e.g. 2000" },
    ],
    includes: [
      { title: "Level-wise courses", body: "Beginner to advanced lessons, recorded and live." },
      { title: "Practice community", body: "Students share practice videos and get feedback." },
      { title: "Workshops and recitals", body: "Ticketed events with reminders." },
      { title: "Private lessons", body: "Bookable 1:1 lessons." },
      { title: "Academy store", body: "Instruments, accessories and costumes." },
      { title: "Monthly membership", body: "Recurring fees for regular classes." },
    ],
    sampleOffers: [
      { name: "Guitar for beginners", type: "Course", price: "₹3,499" },
      { name: "Monthly dance membership", type: "Recurring", price: "₹2,000 / month" },
      { name: "Annual recital ticket", type: "Event", price: "₹300" },
    ],
    channels: ["#announcements", "#practice-videos", "#beginners", "#advanced", "#events"],
    preview: { live: "Kathak beginners, live", event: "Spring recital, 22 Mar" },
  },
  {
    slug: "fitness-coach",
    name: "Fitness coach",
    category: "coaching",
    icon: "fitness",
    accent: "#ea580c",
    tagline: "Programs, live workouts and product picks",
    description:
      "Sell training programs, run live workouts and recommend the supplements and gear you trust from Garage Shop.",
    idealFor: ["Personal trainers", "Online fitness coaches", "Gyms and studios"],
    fields: [
      {
        key: "specialty",
        label: "Training focus",
        type: "select",
        required: true,
        options: ["Strength & conditioning", "Fat loss & HIIT", "Mobility & functional", "Sports performance", "General fitness"],
      },
      { key: "programName", label: "Primary program name", type: "text", required: true, placeholder: "e.g. 12-week strength program" },
      { key: "coachingPrice", label: "Monthly coaching price (₹)", type: "number", required: true, placeholder: "e.g. 3999" },
      {
        key: "checkInDuration",
        label: "1:1 check-in call length",
        type: "select",
        options: ["15 min", "20 min", "30 min", "45 min"],
      },
    ],
    includes: [
      { title: "Training programs", body: "Week-by-week plans with videos." },
      { title: "Live workouts", body: "Group sessions with Buy Now for your programs." },
      { title: "Check-in calls", body: "Bookable 1:1 coaching calls." },
      { title: "Transformation community", body: "Members post progress and stay accountable." },
      { title: "Product picks", body: "Recommend Garage Shop products and earn on sales." },
      { title: "Membership", body: "Monthly coaching with recurring billing." },
    ],
    sampleOffers: [
      { name: "12-week strength program", type: "Course", price: "₹2,499" },
      { name: "Monthly online coaching", type: "Recurring", price: "₹3,999 / month" },
      { name: "1:1 check-in call", type: "Service", price: "₹599 / 20 min" },
    ],
    channels: ["#announcements", "#workouts", "#progress", "#nutrition", "#questions"],
    preview: { live: "Morning HIIT, live", event: "30-day challenge kickoff" },
  },
  {
    slug: "yoga-wellness",
    name: "Yoga & wellness",
    category: "coaching",
    icon: "yoga",
    accent: "#16a34a",
    tagline: "Classes, retreats and a calm community",
    description:
      "Run daily live classes, sell recorded series and retreats, and build a community around your practice.",
    idealFor: ["Yoga teachers", "Meditation and breathwork guides", "Wellness studios"],
    fields: [
      {
        key: "practiceStyle",
        label: "Practice style",
        type: "select",
        required: true,
        options: ["Hatha / Ashtanga", "Vinyasa flow", "Pranayama & meditation", "Prenatal / therapeutic", "Mixed wellness"],
      },
      { key: "scheduleWindow", label: "Live class timing", type: "text", required: true, placeholder: "e.g. Mon–Sat, 6:30 AM IST" },
      { key: "membershipFee", label: "Monthly class membership (₹)", type: "number", required: true, placeholder: "e.g. 1200" },
      {
        key: "welcomeNote",
        label: "Welcome note for members",
        type: "textarea",
        placeholder: "What beginners should bring or expect in their first week",
      },
    ],
    includes: [
      { title: "Daily live classes", body: "Scheduled sessions members join from anywhere." },
      { title: "Recorded series", body: "Themed series such as morning flow or back care." },
      { title: "Retreats and workshops", body: "Ticketed events with limited seats." },
      { title: "Private sessions", body: "Bookable 1:1 sessions." },
      { title: "Practice community", body: "A daily practice feed and Q&A." },
      { title: "Wellness store", body: "Mats, props and wellness products." },
    ],
    sampleOffers: [
      { name: "Class membership", type: "Recurring", price: "₹1,200 / month" },
      { name: "21-day morning flow", type: "Course", price: "₹999" },
      { name: "Weekend retreat", type: "Event", price: "₹6,500" },
    ],
    channels: ["#announcements", "#daily-practice", "#beginners", "#retreats", "#questions"],
    preview: { live: "Sunrise flow, live", event: "Weekend retreat, Rishikesh" },
  },
  {
    slug: "consultant",
    name: "Consultant",
    category: "business",
    icon: "consultant",
    accent: "#475569",
    tagline: "Paid calls, toolkits and a private client space",
    description:
      "Sell consulting calls and packages, offer templates and toolkits, and give each client a private space for updates.",
    idealFor: ["Business and strategy consultants", "CAs, lawyers and advisors", "Career coaches"],
    fields: [
      { key: "expertise", label: "Consulting area", type: "text", required: true, placeholder: "e.g. B2B growth, Tax & GST, Career coaching" },
      {
        key: "callDuration",
        label: "Paid call duration",
        type: "select",
        required: true,
        options: ["30 min", "45 min", "60 min", "90 min"],
      },
      { key: "callFee", label: "Call fee (₹)", type: "number", required: true, placeholder: "e.g. 2500" },
      {
        key: "bio",
        label: "Short bio / credentials",
        type: "textarea",
        required: true,
        placeholder: "Your experience and what clients get out of a session",
      },
    ],
    includes: [
      { title: "Bookable calls", body: "Discovery and paid calls with your calendar." },
      { title: "Packages", body: "Multi-session engagements with one payment." },
      { title: "Toolkits", body: "Templates, checklists and guides as digital products." },
      { title: "Client spaces", body: "A private channel per client for documents and updates." },
      { title: "Webinars", body: "Free or paid sessions to bring in new clients." },
      { title: "Invoices", body: "Payments with GST invoices in your dashboard." },
    ],
    sampleOffers: [
      { name: "Strategy call", type: "Service", price: "₹2,500 / 60 min" },
      { name: "Growth audit package", type: "Service", price: "₹25,000" },
      { name: "Operations toolkit", type: "Digital product", price: "₹1,499" },
    ],
    channels: ["#announcements", "#resources", "#client-acme", "#webinars"],
    preview: { live: "Pricing strategy webinar", event: "Office hours, Thursday" },
  },
  {
    slug: "d2c-brand",
    name: "D2C brand",
    category: "business",
    icon: "brand",
    accent: "#b45309",
    tagline: "A community and store around your products",
    description:
      "Turn buyers into a community: product launches, live selling, recipes or how-tos, and loyal customers who come back.",
    idealFor: ["Food, wellness and beauty brands", "Home-grown and organic brands", "Brands already on Garage Shop"],
    fields: [
      { key: "brandName", label: "Brand name", type: "text", required: true, placeholder: "e.g. Sattva Farms" },
      {
        key: "productCategory",
        label: "Product category",
        type: "select",
        required: true,
        options: ["Food & beverages", "Skincare & beauty", "Wellness & supplements", "Apparel & accessories", "Home & lifestyle", "Other"],
      },
      { key: "heroProduct", label: "Flagship product & price", type: "text", required: true, placeholder: "e.g. A2 Bilona Ghee, 500 ml — ₹1,799" },
      { key: "supportEmail", label: "Customer support email or handle", type: "text", placeholder: "e.g. care@sattvafarms.in" },
    ],
    includes: [
      { title: "Product store", body: "Your catalogue, with UPI and card checkout." },
      { title: "Live selling", body: "Go live and pin products viewers can buy." },
      { title: "Launch events", body: "Early access and launch-day events." },
      { title: "Customer community", body: "Reviews, recipes, tips and questions." },
      { title: "Creator partners", body: "Creators recommend your products from their offices." },
      { title: "Members' club", body: "Paid membership with member-only offers." },
    ],
    sampleOffers: [
      { name: "A2 ghee, 500 ml", type: "Product", price: "₹1,799" },
      { name: "Members' club", type: "Recurring", price: "₹299 / month" },
      { name: "Cooking masterclass", type: "Event", price: "₹499" },
    ],
    channels: ["#announcements", "#new-launches", "#recipes", "#reviews", "#members"],
    preview: { live: "Live: new launch unboxing", event: "Cooking masterclass, Friday" },
  },
  {
    slug: "creator-community",
    name: "Creator community",
    category: "community",
    icon: "creator",
    accent: "#9333ea",
    tagline: "A paid community for your audience",
    description:
      "Bring your followers from Instagram or YouTube into a community you own, with a paid tier, live sessions and digital products.",
    idealFor: ["YouTubers and Instagram creators", "Newsletter writers", "Podcasters"],
    fields: [
      { key: "topic", label: "Community topic", type: "text", required: true, placeholder: "e.g. Photography, Indie hacking, Personal finance" },
      {
        key: "primaryPlatform",
        label: "Where your audience knows you",
        type: "select",
        required: true,
        options: ["Instagram", "YouTube", "X / Twitter", "LinkedIn", "Newsletter / Podcast", "Other"],
      },
      { key: "membershipFee", label: "Paid tier monthly price (₹)", type: "number", required: true, placeholder: "e.g. 499" },
      {
        key: "memberPerks",
        label: "What paid members get",
        type: "textarea",
        required: true,
        placeholder: "e.g. Weekly AMA, preset pack, private inner-circle channel",
      },
    ],
    includes: [
      { title: "Free and paid tiers", body: "An open space plus a paid inner circle." },
      { title: "Live sessions", body: "AMAs and behind-the-scenes streams." },
      { title: "Digital products", body: "Presets, e-books, templates and guides." },
      { title: "Challenges", body: "Time-boxed challenges as courses." },
      { title: "Meetups", body: "Online and in-person events." },
      { title: "Product picks", body: "Recommend Garage Shop products you use." },
    ],
    sampleOffers: [
      { name: "Inner circle", type: "Recurring", price: "₹499 / month" },
      { name: "Lightroom preset pack", type: "Digital product", price: "₹699" },
      { name: "30-day challenge", type: "Course", price: "₹1,499" },
    ],
    channels: ["#welcome", "#announcements", "#inner-circle", "#wins", "#ask-me-anything"],
    preview: { live: "Ask me anything, live", event: "Members' meetup, Bengaluru" },
  },
];

export const OFFICE_TEMPLATES: OfficeTemplate[] = [...BASE_TEMPLATES, ...MORE_TEMPLATES];

/** An empty starting point the founder builds up in the customizer. Not listed on /templates. */
export const BLANK_TEMPLATE: OfficeTemplate = {
  slug: "blank",
  name: "Blank",
  category: "business",
  icon: "blank",
  accent: "#fbd10d",
  tagline: "Start empty and add only the sections you need",
  description: "No sample content. Add your own sections, offers, fields and channels in the customizer.",
  idealFor: [],
  fields: [],
  includes: [],
  sampleOffers: [],
  channels: ["#announcements"],
  preview: { live: "", event: "" },
};

export function getTemplate(slug: string): OfficeTemplate | undefined {
  return slug === BLANK_TEMPLATE.slug ? BLANK_TEMPLATE : OFFICE_TEMPLATES.find((t) => t.slug === slug);
}

export function templatesIn(category: TemplateCategory | "all"): OfficeTemplate[] {
  return category === "all" ? OFFICE_TEMPLATES : OFFICE_TEMPLATES.filter((t) => t.category === category);
}

/** Required basic fields for `template` that are still blank in `values`. */
export function missingRequiredFields(
  template: OfficeTemplate,
  values: Record<string, string>
): TemplateField[] {
  return template.fields.filter((f) => f.required && !(values[f.key] ?? "").trim());
}
