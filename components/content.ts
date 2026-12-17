/** Copy for the Garage Offices website. English only for now; page text lives here so it's easy to edit or translate. */

export const NAV_LINKS = [
  { label: "What it is", href: "/#what" },
  { label: "Templates", href: "/templates" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/#faq" },
  { label: "Investors", href: "/investors" },
];

export const HERO = {
  eyebrow: "Introducing Garage Offices",
  title: "Run your school, classes or business",
  highlight: "from one online office.",
  body:
    "Garage Offices gives you a home on the internet for your students, members and customers: a community, live and recorded classes, events, bookings and a store, with UPI and card payments built in.",
  primaryCta: "Start for free",
  secondaryCta: "Browse templates",
  proof: ["Free plan, no card needed", "Ready in under 10 minutes", "Same Garage login you already use"],
};

export const WHAT_IS = {
  eyebrow: "What is Garage Offices?",
  title: "Your organisation's online office, ready in minutes",
  body:
    "An office is a private online space you run under your own name. Your people join it, learn in it, talk in it and pay you in it. You add templates for what you run, like a school, tutor batches or a community, then your classes or products, and share one link.",
  points: [
    { title: "Your people in one place", body: "Students, parents, members or customers join with one link and one login." },
    { title: "Teach and meet live", body: "Live classes and sessions, with recordings saved for later." },
    { title: "Sell anything", body: "Courses, memberships, bookable calls, event tickets and physical products." },
    { title: "Get paid", body: "UPI, cards and recurring fees, with payouts and GST invoices in your dashboard." },
  ],
};

/** What an office replaces. */
export const REPLACES = [
  "WhatsApp and Telegram groups",
  "A separate course website",
  "Booking and calendar links",
  "Payment links and spreadsheets",
  "A video-call app for classes",
  "A separate online store",
];

export const PILLARS = [
  {
    id: "teach",
    title: "Teach",
    body: "Courses, live classes, recordings, tests and 1:1 sessions.",
  },
  {
    id: "community",
    title: "Connect",
    body: "Channels, announcements, chat and events for everyone in your office.",
  },
  {
    id: "sell",
    title: "Earn",
    body: "Fees, memberships, digital products and a store, paid by UPI or card.",
  },
] as const;

export const STEPS = [
  { title: "Sign in with Garage", body: "Use your email or phone number. New here? We'll set you up in the same step." },
  { title: "Pick a template", body: "School, tutor, coaching institute, fitness coach and more." },
  { title: "Add your first class or offer", body: "Set a price, or keep it free." },
  { title: "Share your office link", body: "Send it to your students, parents or customers and you're open." },
];

export const FAQS = [
  {
    q: "What is a Garage Office?",
    a: "It's your organisation's own online space on Garage. You can run a community, live and recorded classes, events, bookable sessions and a store from it, and collect payments by UPI or card.",
  },
  {
    q: "Is it really free to start?",
    a: "Yes. The Starter plan is free for up to 100 members, with no card needed. On Starter, Garage keeps 8% of sales made in your office. Paid plans lower that fee and add more features.",
  },
  {
    q: "Do I need a new account?",
    a: "No. Garage Offices uses your Garage login. If you don't have one yet, you'll create it in the same step by entering your email or phone number and a one-time code.",
  },
  {
    q: "Can a school use it for fees and parent communication?",
    a: "Yes. The School template sets up class channels, a parents' space, events and a store, and you can collect term or monthly fees with recurring billing.",
  },
  {
    q: "Can I change my template later?",
    a: "Yes. A template is only a starting point. You can add, rename or remove any channel, course or product at any time.",
  },
  {
    q: "How do I get paid?",
    a: "Payments go through our licensed payment partner, which splits each payment and settles your share to your bank account. Every payout shows in your dashboard.",
  },
];
