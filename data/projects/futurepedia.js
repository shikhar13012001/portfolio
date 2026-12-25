const dir = "/works/futurepedia";
module.exports = {
  slug: "futurepedia",
  title: "Futurepedia",
  line: "A directory of AI tools and news used by more than 200,000 people.",
  summary: "I worked across the stack for 20 months, on search, page speed and running costs.",
  seoTitle: "Futurepedia: AI tools directory",
  seoDescription:
    "Futurepedia is a directory of AI tools and news, scaled to 200,000+ users on Next.js and Sanity, with Typesense vector search.",
  color: "#14264f",
  onColor: "#eaf0ff",
  role: "Software engineering intern, full stack",
  dates: "October 2022 to June 2024",
  links: [{ label: "Visit futurepedia.io", href: "https://www.futurepedia.io/" }],
  cover: { src: `${dir}/background.png`, width: 1152, height: 656, alt: "Futurepedia homepage at an angle" },
  resultsColumns: ["Change", "What moved", "By how much"],
  results: [
    { measure: "Typesense vector search instead of keyword search", before: "Search precision", after: "About 60% better" },
    { measure: "Serverless caching with Upstash Redis, and lazy-loaded YouTube embeds", before: "Operating cost", after: "About 19% lower" },
    { measure: "The same caching and embed work", before: "Lighthouse performance score", after: "About 20 points higher" },
    { measure: "The same caching and embed work", before: "Conversions", after: "About 15% higher" },
  ],
  gallery: [
    { src: `${dir}/SS1.png`, width: 1899, height: 1075, alt: "Futurepedia homepage with search and trending AI tools" },
    { src: `${dir}/SS2.png`, width: 1505, height: 857, alt: "Tool cards with ratings, pricing and tags" },
    { src: `${dir}/SS7.png`, width: 1728, height: 1117, alt: "Desktop and mobile layouts side by side" },
    { src: `${dir}/SS6.png`, width: 1920, height: 1080, alt: "Form for submitting a new AI tool" },
  ],
  stack: ["Next.js", "Sanity CMS", "Typesense", "Upstash Redis", "Firebase", "Google Cloud", "Vercel"],
};
