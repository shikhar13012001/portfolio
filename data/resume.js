// Experience and skills as worded in the resume (RESUME.pdf and resume.md).
// The website has its own, more technical wording in profile.js. Keep the facts in both the same.
module.exports = {
  experience: [
    {
      company: "American Express",
      role: "Software Engineer, Automation & Tools",
      place: "Bengaluru, India",
      dates: "January 2025 to present",
      points: [
        {
          name: "JUnit test generator",
          text: "A VS Code extension that writes JUnit tests for Java codebases on its own, using LLMs, AST parsing and a build, validate and fix loop. With JaCoCo coverage analysis and automated retries, it cut test-creation time by about 20%.",
        },
        {
          name: "Skills-PM",
          text: "A terminal package manager for the internal Claude skills ecosystem, built with TypeScript, Ink and Octokit. It federates several registries and uses a lock file, so 12+ teams can find and install 15,000+ skills without cloning the same repositories again.",
        },
        {
          name: "Record linkage for France bill payments",
          text: "An 8-stage adjudication pipeline that pairs Fellegi-Sunter probabilistic scoring with a calibrated LightGBM classifier over 25 name-comparison features, served through a Flask REST API.",
        },
        {
          name: "Automation around the codebase",
          text: "Pull request review agents on OpenCode, a pipeline that turns Confluence pages into videos with Remotion and Claude, and OpenTelemetry, Dependabot and secrets-scanning work across services.",
        },
      ],
    },
    {
      company: "Nasdaq",
      role: "Software Engineering Intern",
      place: "Remote",
      dates: "June to July 2024",
      points: [
        {
          name: "Document assistant",
          text: "The backend for a RAG agent over large, sensitive documents, built with Spring Boot and Azure OpenAI. It improved processing accuracy by about 30%.",
        },
        {
          name: "Parallel embedding",
          text: "A framework that creates embeddings in parallel batches and cut document indexing time by about 80%. I also built a prototype iOS app on top of the backend.",
        },
      ],
    },
    {
      company: "Futurepedia",
      role: "Software Engineering Intern, Full Stack",
      place: "Remote",
      dates: "October 2022 to June 2024",
      project: "futurepedia",
      points: [
        {
          name: "Search and scale",
          text: "Took a Next.js and Sanity platform to 200,000+ users, and led the move to Typesense vector search, which improved search precision by about 60%.",
        },
        {
          name: "Cost and speed",
          text: "Serverless caching and lazy-loaded embeds cut operating costs by about 19%, raised the Lighthouse score by about 20 points and improved conversions by about 15%.",
        },
      ],
    },
  ],
  background: [
    { name: "Languages", text: "Java, Python, TypeScript, JavaScript, C++, Kotlin" },
    {
      name: "AI and data",
      text: "RAG, tool calling, MCP, Vercel AI SDK, LangChain, Azure OpenAI, Claude, Ollama, Whisper, LightGBM, Typesense",
    },
    {
      name: "Backend and infrastructure",
      text: "Spring Boot, Node.js, Express, Flask, PostgreSQL, Redis, Docker, Kubernetes, GitHub Actions, OpenTelemetry, Twilio",
    },
    { name: "Product", text: "Next.js, React, Remotion, FFmpeg, Canvas, terminal apps with Ink" },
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
