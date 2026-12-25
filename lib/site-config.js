export const SITE = {
  url: "https://astralbuild.dev",
  name: "Shikhar Gupta",
  titleTemplate: "%s | Shikhar Gupta",
  defaultTitle: "Shikhar Gupta | Software Engineer — AI Products & Backend Systems",
  description:
    "Software Engineer building AI-driven products, agentic developer tooling, and backend systems. Currently at American Express.",
  profileImage: "/images/profile.png",
  // Social cards live in /public/og, one per page, all 1200x630.
  ogImage: "/og/home.jpg",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  email: "ishgupta2015@gmail.com",
  twitterHandle: "@Nodlehs73",
  locale: "en_US",
  socials: {
    github: "https://github.com/shikhar13012001",
    linkedin: "https://www.linkedin.com/in/shikhar-gupta-71ab59201",
    twitter: "https://x.com/Nodlehs73",
  },
  works: ["schedurx", "postmortemeng", "rampify", "futurepedia"],
};

export const ogImageAbsoluteUrl = `${SITE.url}${SITE.ogImage}`;