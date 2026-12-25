# Shikhar Gupta

I’m a software engineer on Automation & Tools at American Express in Bengaluru. I work on developer tools, AI agents and the backend systems around them.

ishgupta2015@gmail.com | https://astralbuild.dev | https://github.com/shikhar13012001 | https://www.linkedin.com/in/shikhar-gupta-71ab59201

## Experience

### American Express: Software Engineer, Automation & Tools
January 2025 to present, Bengaluru, India

- **JUnit test generator.** A VS Code extension that writes JUnit tests for Java codebases on its own, using LLMs, AST parsing and a build, validate and fix loop. With JaCoCo coverage analysis and automated retries, it cut test-creation time by about 20%.
- **Skills-PM.** A terminal package manager for the internal Claude skills ecosystem, built with TypeScript, Ink and Octokit. It federates several registries and uses a lock file, so 12+ teams can find and install 15,000+ skills without cloning the same repositories again.
- **Record linkage for France bill payments.** An 8-stage adjudication pipeline that pairs Fellegi-Sunter probabilistic scoring with a calibrated LightGBM classifier over 25 name-comparison features, served through a Flask REST API.
- **Automation around the codebase.** Pull request review agents on OpenCode, a pipeline that turns Confluence pages into videos with Remotion and Claude, and OpenTelemetry, Dependabot and secrets-scanning work across services.

### Nasdaq: Software Engineering Intern
June to July 2024, Remote

- **Document assistant.** The backend for a RAG agent over large, sensitive documents, built with Spring Boot and Azure OpenAI. It improved processing accuracy by about 30%.
- **Parallel embedding.** A framework that creates embeddings in parallel batches and cut document indexing time by about 80%. I also built a prototype iOS app on top of the backend.

### Futurepedia: Software Engineering Intern, Full Stack
October 2022 to June 2024, Remote

- **Search and scale.** Took a Next.js and Sanity platform to 200,000+ users, and led the move to Typesense vector search, which improved search precision by about 60%.
- **Cost and speed.** Serverless caching and lazy-loaded embeds cut operating costs by about 19%, raised the Lighthouse score by about 20 points and improved conversions by about 15%.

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

## Tools and background

- **Languages:** Java, Python, TypeScript, JavaScript, C++, Kotlin
- **AI and data:** RAG, tool calling, MCP, Vercel AI SDK, LangChain, Azure OpenAI, Claude, Ollama, Whisper, LightGBM, Typesense
- **Backend and infrastructure:** Spring Boot, Node.js, Express, Flask, PostgreSQL, Redis, Docker, Kubernetes, GitHub Actions, OpenTelemetry, Twilio
- **Product:** Next.js, React, Remotion, FFmpeg, Canvas, terminal apps with Ink
- **Education:** Integrated Master’s (dual degree) in Information Technology, IIIT Gwalior, 2020 to 2025
- **Competitive programming:** Codeforces Expert, highest rating 1660. LeetCode rating 1806. Ranked 170 of 22,000+ in Codeforces Round 863 (Div. 3)
- **Open source:** [monk-minal, a typing test for the terminal](https://www.npmjs.com/package/monk-minal)
