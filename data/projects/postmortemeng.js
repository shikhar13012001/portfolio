const dir = "/works/postmortemeng";
const portrait = { width: 941, height: 1672 };
module.exports = {
  slug: "postmortemeng",
  title: "PostMortemEng",
  line: "A team of AI agents that turns the story of an engineering failure into a narrated YouTube Short.",
  summary:
    "Making one used to take 6 to 10 hours. The pipeline takes about 7 minutes, and a reviewer between every stage stops bad output before it turns into a broken video.",
  seoTitle: "PostMortemEng: AI video pipeline",
  seoDescription:
    "PostMortemEng is a multi-agent AI pipeline that turns engineering-failure research into narrated YouTube Shorts, with a QA gate at every handoff.",
  color: "#ffd21f",
  onColor: "#14120a",
  role: "Solo creator and engineer",
  dates: "2025 to present",
  links: [
    { label: "View the code", href: "https://github.com/shikhar13012001/remotion-ollama-short-generator" },
  ],
  cover: { src: `${dir}/background.png`, width: 1672, height: 941, alt: "PostMortem poster cards about race conditions, outages and latency" },
  preview: {
    src: `${dir}/clips/preview.mp4`,
    poster: `${dir}/clips/preview.jpg`,
    label: "Silent preview of a Short about a cooling failure in AWS us-east-1",
  },
  videosTitle: "Two finished Shorts",
  videos: [
    { src: `${dir}/clips/short-1.mp4`, poster: `${dir}/clips/short-1.jpg`, caption: "A cooling failure in AWS us-east-1, 25 seconds" },
    { src: `${dir}/clips/short-2.mp4`, poster: `${dir}/clips/short-2.jpg`, caption: "How one false post can crash a market, 48 seconds" },
  ],
  results: [
    { measure: "Time to make one video", before: "6 to 10 hours", after: "About 7 minutes" },
    { measure: "Render speed", before: "1×", after: "24×, after fixing worker concurrency" },
    { measure: "Bad generations stopped", before: "No gate", after: "20 across 7 test renders" },
  ],
  flow: {
    columns: [
      [{ name: "Script Writer", note: "Turns research into a narrated script" }],
      [{ name: "Art Director", note: "Plans how each scene looks" }],
      [{ name: "Component Builder", note: "Writes the scenes as components" }],
      [
        { name: "Narration", note: "Kokoro TTS, with Whisper timing the captions" },
        { name: "Render", note: "Remotion, GSAP and FFmpeg" },
      ],
    ],
    gates: [true, true, true],
    key: "QA Reviewer. Output that doesn’t match the schema is rejected here.",
  },
  notesTitle: "What broke, and what I decided",
  notes: [
    {
      title: "Rendering was the real bottleneck",
      text: "I couldn’t call it automated while renders were that slow. I traced the problem to a worker-concurrency misconfiguration, and fixing it made renders 24× faster. Without that fix, the 7-minute figure wouldn’t be true.",
    },
    {
      title: "The reviewer sits between stages, not at the end",
      text: "Each handoff is validated against a schema. A bad script never reaches art direction, and a bad component never reaches the renderer, where a mistake costs the most time.",
    },
    {
      title: "Captions follow the audio, not the script",
      text: "Kokoro TTS reads the script, then Whisper listens to the result and aligns the captions word by word.",
    },
  ],
  gallery: [
    { src: `${dir}/SS3.png`, ...portrait, alt: "Scene reading “serverless ≠ hardwareless”, with a cloud peeling back to show machinery" },
    { src: `${dir}/SS9.png`, ...portrait, alt: "Collage scene reading “verification is slower than panic”" },
    { src: `${dir}/SS7.png`, ...portrait, alt: "Scene reading “uptime is physical”, with layers of infrastructure under a cloud" },
    { src: `${dir}/SS6.png`, ...portrait, alt: "Scene reading “one zone. weirdly big blast radius.”" },
    { src: `${dir}/SS13.png`, ...portrait, alt: "Collage of a figure with a television for a head, reading a newspaper" },
    { src: `${dir}/SS8.png`, ...portrait, alt: "Scene of floating dashboards reading “one hot room away?”" },
  ],
  stack: ["Remotion", "GSAP", "Ollama", "Kokoro TTS", "Whisper", "FFmpeg", "Zod"],
};
