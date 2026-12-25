# Shikhar Gupta

I’m a software engineer on Automation & Tools at American Express in Bengaluru. I work on developer tools, AI agents and the backend systems around them.

ishgupta2015@gmail.com | https://astralbuild.dev | https://github.com/shikhar13012001 | https://www.linkedin.com/in/shikhar-gupta-71ab59201

## Experience

### American Express: Software Engineer, Automation & Tools
January 2025 to present, Bengaluru, India

- **Autonomous JUnit generation.** Built a VS Code extension that generates JUnit tests for Java codebases, combining AST parsing with LLMs. A build, validate and fix loop with JaCoCo coverage analysis and automated retries repairs broken tests. Cut test-creation time by about 20%.
- **Skills-PM, a package manager for Claude skills.** Designed and built a terminal package manager in TypeScript, Ink and Octokit, with multi-registry federation, lock-file management and GitHub API integration. 12+ teams can find and install 15,000+ skills without redundant clones.
- **Record linkage for France bill payments.** Designed an 8-stage adjudication pipeline that pairs Fellegi-Sunter probabilistic scoring with a calibrated LightGBM classifier over a 25-feature name-comparison vector, served through a Flask REST API.
- **Review agents and observability.** Built pull request review agents on OpenCode and a Confluence-to-video documentation pipeline on Remotion and Claude. Worked on OpenTelemetry instrumentation, Dependabot upgrades and EarlyBird secrets scanning across services.

Built with TypeScript, Java, Python, VS Code API, JaCoCo, LightGBM, Flask, Octokit, OpenTelemetry.

### Nasdaq: Software Engineering Intern
June to July 2024, Remote

- **RAG backend for sensitive documents.** Developed the Spring Boot MVC backend of a conversational RAG agent over large, sensitive documents, using Azure OpenAI and prompt advisors. Improved processing accuracy by about 30%.
- **Parallel embedding framework.** Designed and implemented a parallel processing framework for batch embedding creation, cutting document indexing time by about 80%. Also built a prototype iOS client, connected to the backend through Alamofire.

Built with Java, Spring Boot, Azure OpenAI, RAG, iOS, Alamofire.

### Futurepedia: Software Engineering Intern, Full Stack
October 2022 to June 2024, Remote

- **Vector search and scale.** Scaled a Next.js and Sanity CMS platform on Vercel to 200,000+ users, and led the integration of Typesense vector search, which improved search precision by about 60%.
- **Serverless caching and page performance.** Added serverless caching with Upstash Redis and custom lazy-loaded YouTube embeds. Cut operating costs by about 19%, raised the Lighthouse score by about 20 points and improved conversions by about 15%.

Built with Next.js, Sanity, Typesense, Upstash Redis, Vercel.

## Projects

### Provebug
Creator and engineer, 2026 to present. https://astralbuild.dev/works/provebug

Browser agents that test a web product, and have to prove every bug they report. AI testers find real bugs and bury them in wrong ones. Here, code repeats each report twice in a clean browser and a separate reviewer judges it. What survives comes with a Playwright test that fails until the bug is fixed.

Built with TypeScript, Model Context Protocol, Puppeteer, Playwright, Next.js, Postgres, Zod.

### PostMortemEng
Solo creator and engineer, 2025 to present. https://astralbuild.dev/works/postmortemeng

A team of AI agents that turns the story of an engineering failure into a narrated YouTube Short. Making one used to take 6 to 10 hours. The pipeline takes about 7 minutes, and a reviewer between every stage stops bad output before it turns into a broken video.

Built with Remotion, GSAP, Ollama, Kokoro TTS, Whisper, FFmpeg, Zod.

### ScheduRx
Founder and full-stack engineer, 2025 to present. https://astralbuild.dev/works/schedurx

A clinic operating system for independent doctors in India: a staff dashboard, a booking site and a phone agent. Three separate apps share one API that owns the data. The phone agent has to ask that API for everything.

Built with Next.js 14, TypeScript, Express 5, Supabase, Firebase Auth, TanStack Query, Zustand, Stripe, Twilio, ElevenLabs, Vercel AI SDK, Nettu Scheduler.

### Rampcut
Creator and engineer. Formerly called Rampify, 2025 to present. https://astralbuild.dev/works/rampcut

A video editor in the browser for speed ramps. Draw a speed curve, and it retimes the footage to match. FFmpeg can’t follow a smooth curve, so Rampcut breaks it into many short constant-speed pieces. Footage never leaves the browser.

Built with React, Zustand, HTML Canvas, FFmpeg.wasm, RIFE, Whisper.

## Skills and tools

- **Languages:** Java, Python, TypeScript, JavaScript, C++, Kotlin
- **AI agents and LLMs:** RAG, tool calling, MCP, Claude, Azure OpenAI, Ollama, LangChain, Vercel AI SDK, LiveKit, Whisper
- **Machine learning and search:** LightGBM, probabilistic record linkage, embeddings, Typesense, Pinecone
- **Backend and data:** Spring Boot, Node.js, Express, Flask, PostgreSQL, MongoDB, Redis, Firebase, Twilio
- **Infrastructure and testing:** Docker, Kubernetes, GitHub Actions, OpenTelemetry, Vercel, Playwright, Puppeteer, JUnit, JaCoCo
- **Frontend and media:** Next.js, React, Sanity, Remotion, FFmpeg, Canvas, terminal apps with Ink
- **Education:** Integrated Master’s (dual degree) in Information Technology, IIIT Gwalior, 2020 to 2025
- **Competitive programming:** Codeforces Expert, highest rating 1660. LeetCode rating 1806. Ranked 170 of 22,000+ in Codeforces Round 863 (Div. 3)
- **Open source:** [monk-minal, a typing test for the terminal](https://www.npmjs.com/package/monk-minal)
