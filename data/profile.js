// CommonJS on purpose: scripts/build-content.js reads this file too.
module.exports = {
  name: "Shikhar Gupta",
  headline: "Shikhar Gupta builds the checks that make AI output safe to ship.",
  intro:
    "I’m a software engineer on Automation & Tools at American Express in Bengaluru. I work on developer tools, AI agents and the backend systems around them.",
  checks: [
    {
      system: "JUnit test generator",
      context: "American Express",
      generates: "An LLM writes unit tests for existing Java code",
      checks: "The project build, the test run and JaCoCo coverage",
      failure: "The broken test goes back to be fixed and tried again",
    },
    {
      system: "Provebug",
      context: "Personal project",
      generates: "AI testers report bugs in a web product",
      checks: "Code repeats the steps twice in a clean browser, then a separate reviewer reads the facts",
      failure: "The report is marked as disputed or not repeated, and kept out of the proven list",
    },
    {
      system: "PostMortemEng",
      context: "Personal project",
      generates: "Agents write the script, art direction and components for a video",
      checks: "A QA reviewer that validates every handoff against a schema",
      failure: "It’s rejected before rendering. That happened 20 times in 7 test renders",
    },
    {
      system: "ScheduRx calling agent",
      context: "Personal project",
      generates: "A voice agent handles patient phone calls",
      checks: "An internal tools API that needs a bearer token",
      failure: "The agent can’t reach clinic data. It never talks to the database directly",
    },
  ],
  experience: [
    {
      company: "American Express",
      role: "Software Engineer, Automation & Tools",
      place: "Bengaluru, India",
      dates: "January 2025 to present",
      stack: ["TypeScript", "Java", "Python", "VS Code API", "JaCoCo", "LightGBM", "Flask", "Octokit", "OpenTelemetry"],
      points: [
        {
          name: "Autonomous JUnit generation",
          text: "Built a VS Code extension that generates JUnit tests for Java codebases, combining AST parsing with LLMs. A build, validate and fix loop with JaCoCo coverage analysis and automated retries repairs broken tests. Cut test-creation time by about 20%.",
        },
        {
          name: "Skills-PM, a package manager for Claude skills",
          text: "Designed and built a terminal package manager in TypeScript, Ink and Octokit, with multi-registry federation, lock-file management and GitHub API integration. 12+ teams can find and install 15,000+ skills without redundant clones.",
        },
        {
          name: "Record linkage for France bill payments",
          text: "Designed an 8-stage adjudication pipeline that pairs Fellegi-Sunter probabilistic scoring with a calibrated LightGBM classifier over a 25-feature name-comparison vector, served through a Flask REST API. It ran in shadow mode against live production traffic and cut chargeback cases by 12%.",
        },
        {
          name: "Review agents and observability",
          text: "Built pull request review agents on OpenCode and a Confluence-to-video documentation pipeline on Remotion and Claude. Worked on OpenTelemetry instrumentation, Dependabot upgrades and EarlyBird secrets scanning across services.",
        },
      ],
    },
    {
      company: "Nasdaq",
      role: "Software Engineering Intern",
      place: "Remote",
      dates: "June to July 2024",
      stack: ["Java", "Spring Boot", "Azure OpenAI", "RAG", "iOS", "Alamofire"],
      points: [
        {
          name: "RAG backend for sensitive documents",
          text: "Developed the Spring Boot MVC backend of a conversational RAG agent over large, sensitive documents, using Azure OpenAI and prompt advisors. Improved processing accuracy by about 30%.",
        },
        {
          name: "Parallel embedding framework",
          text: "Designed and implemented a parallel processing framework for batch embedding creation, cutting document indexing time by about 80%. Also built a prototype iOS client, connected to the backend through Alamofire.",
        },
      ],
    },
    {
      company: "Futurepedia",
      role: "Software Engineering Intern, Full Stack",
      place: "Remote",
      dates: "October 2022 to June 2024",
      project: "futurepedia",
      stack: ["Next.js", "Sanity", "Typesense", "Upstash Redis", "Vercel"],
      points: [
        {
          name: "Vector search and scale",
          text: "Scaled a Next.js and Sanity CMS platform on Vercel to 200,000+ users, and led the integration of Typesense vector search, which improved search precision by about 60%.",
        },
        {
          name: "Serverless caching and page performance",
          text: "Added serverless caching with Upstash Redis and custom lazy-loaded YouTube embeds. Cut operating costs by about 19%, raised the Lighthouse score by about 20 points and improved conversions by about 15%.",
        },
      ],
    },
  ],
  // Only shown in the PDF resume.
  education: [
    {
      name: "IIIT Gwalior",
      text: "Dual degree (Integrated Master’s) in Information Technology, CGPA 7.02",
      dates: "2020 to 2025",
    },
    {
      name: "CMS Kanpur Road, Lucknow",
      text: "ISC Class XII 95.6% (2019), Class X 93.6% (2017)",
      dates: "",
    },
  ],
  achievements: [
    {
      name: "Codeforces",
      href: "https://codeforces.com/contests/with/_vladimir_",
      text: "Expert, highest rating 1660. Ranked 170 of 22,000+ in Round 863 (Div. 3) and 1313 of 18,000+ in Round 794 (Div. 2)",
    },
    { name: "LeetCode", href: "https://leetcode.com/shikhar2001/", text: "Rating 1806, best rank 171" },
    { name: "Google Hash Code", text: "Rank 1898" },
  ],
  background: [
    { name: "Languages", text: "Java, Python, TypeScript, JavaScript, C++, Kotlin" },
    {
      name: "AI agents and LLMs",
      text: "RAG, tool calling, MCP, Claude, Azure OpenAI, Ollama, LangChain, Vercel AI SDK, LiveKit, Whisper",
    },
    {
      name: "Machine learning and search",
      text: "LightGBM, probabilistic record linkage, embeddings, Typesense, Pinecone",
    },
    {
      name: "Backend and data",
      text: "Spring Boot, Node.js, Express, Flask, PostgreSQL, MongoDB, Redis, Firebase, Twilio",
    },
    {
      name: "Infrastructure and testing",
      text: "Docker, Kubernetes, GitHub Actions, OpenTelemetry, Vercel, Playwright, Puppeteer, JUnit, JaCoCo",
    },
    {
      name: "Frontend and media",
      text: "Next.js, React, Sanity, Remotion, FFmpeg, Canvas, terminal apps with Ink",
    },
    {
      name: "Education",
      text: "Integrated Master’s (dual degree) in Information Technology, IIIT Gwalior, 2020 to 2025",
    },
    {
      name: "Competitive programming",
      text: "Codeforces Expert, highest rating 1660. LeetCode rating 1806. Ranked 170 of 22,000+ in Codeforces Round 863 (Div. 3)",
    },
    {
      name: "Open source",
      text: "monk-minal, a typing test for the terminal",
      href: "https://www.npmjs.com/package/monk-minal",
    },
  ],
};
