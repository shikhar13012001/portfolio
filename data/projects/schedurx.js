const dir = "/works/schedurx";
module.exports = {
  slug: "schedurx",
  title: "ScheduRx",
  line: "A clinic operating system for independent doctors in India: a staff dashboard, a booking site and a phone agent.",
  summary:
    "Three separate apps share one API that owns the data. The phone agent has to ask that API for everything.",
  resume:
    "A clinic operating system for independent doctors in India. A staff dashboard, a booking site and a phone agent share one API that owns the data.",
  seoTitle: "ScheduRx: clinic software with a voice agent",
  seoDescription:
    "ScheduRx is a clinic operating system for independent doctors in India: a staff dashboard, booking site and voice agent on one shared API.",
  color: "#f47b3d",
  onColor: "#1f0e05",
  role: "Founder and full-stack engineer",
  dates: "2025 to present",
  links: [{ label: "Visit schedurx.com", href: "https://www.schedurx.com/" }],
  cover: { src: `${dir}/background.png`, width: 1282, height: 856, alt: "ScheduRx homepage with the clinic dashboard on a laptop and phone" },
  flow: {
    columns: [
      [
        { name: "Staff dashboard", note: "Next.js, with a live patient queue" },
        { name: "Booking site", note: "Where patients pick a slot" },
        { name: "Calling agent", note: "Uses a token-gated tools API" },
      ],
      [{ name: "Express API", note: "The only service that owns data and integrations" }],
      [
        { name: "Supabase Postgres", note: "Source of truth, with Realtime updates" },
        { name: "Nettu Scheduler", note: "Calendar and availability" },
        { name: "Stripe and Twilio", note: "Billing, WhatsApp and SMS" },
      ],
    ],
    gates: [true, false],
    key: "Requests are checked here. Staff sign in with Firebase ID tokens, and the calling agent needs a bearer token.",
  },
  notesTitle: "Decisions behind it",
  notes: [
    {
      title: "The phone agent gets tools, not the database",
      text: "The calling agent is its own service. It works through an internal tools API behind a bearer token, so what it can do is limited to the tools it’s given.",
    },
    {
      title: "One API owns every integration",
      text: "Nettu handles only calendars and availability. Stripe handles billing, after a move away from Razorpay. Because both sit behind the Express API, that kind of switch stays out of the apps.",
    },
    {
      title: "Sessions live in the token",
      text: "Firebase custom claims carry each person’s role, clinic and doctor ID, so there are no server-side sessions to keep in sync across services.",
    },
    {
      title: "The assistant works where staff already are",
      text: "A Vercel AI SDK assistant on GPT-4o mini answers inside the dashboard and replies to WhatsApp messages through tool calls. ElevenLabs adds speech and visit transcription.",
    },
  ],
  gallery: [
    { src: `${dir}/SS5.png`, width: 1286, height: 860, alt: "Morning view showing two patients left and who is being seen now" },
    { src: `${dir}/SS4.png`, width: 1281, height: 856, alt: "A Kannada phone call and a WhatsApp reschedule leading to one calendar outcome" },
    { src: `${dir}/SS3.png`, width: 1278, height: 857, alt: "The patient journey in six steps, from enquiry to follow-up" },
    { src: `${dir}/SS8.png`, width: 1282, height: 858, alt: "Ask ScheduRx panel with quick actions over the dashboard" },
  ],
  stack: ["Next.js 14", "TypeScript", "Express 5", "Supabase", "Firebase Auth", "TanStack Query", "Zustand", "Stripe", "Twilio", "ElevenLabs", "Vercel AI SDK", "Nettu Scheduler"],
};
