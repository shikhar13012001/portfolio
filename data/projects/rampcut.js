const dir = "/works/rampcut";
module.exports = {
  slug: "rampcut",
  title: "Rampcut",
  line: "A video editor in the browser for speed ramps. Draw a speed curve, and it retimes the footage to match.",
  summary:
    "FFmpeg can’t follow a smooth curve, so Rampcut breaks it into many short constant-speed pieces. Footage never leaves the browser.",
  resume:
    "A video editor in the browser for speed ramps. FFmpeg can’t follow a smooth curve, so Rampcut breaks it into many short constant-speed pieces.",
  seoTitle: "Rampcut: speed-ramp video editor",
  seoDescription:
    "Rampcut (formerly Rampify) is a speed-ramp video editor that runs in the browser. Draw a speed curve and export an MP4 with FFmpeg.wasm, with no upload.",
  color: "#17403c",
  onColor: "#fdf8ea",
  role: "Creator and engineer. Formerly called Rampify",
  dates: "2025 to present",
  links: [
    { label: "Open the editor", href: "https://rampcut.astralbuild.dev/" },
    { label: "View the code", href: "https://github.com/shikhar13012001/rampify" },
  ],
  cover: { src: `${dir}/editor.jpg`, width: 1920, height: 1200, alt: "The Rampcut editor with a boxing clip, a speed curve and curve presets" },
  demo: "ramp",
  flow: {
    columns: [
      [{ name: "Speed curve", note: "A Bézier curve drawn on the timeline" }],
      [{ name: "Newton-Raphson solver", note: "Finds the speed at each moment" }],
      [{ name: "Segments", note: "50 to 100 constant speeds per region" }],
      [{ name: "FFmpeg.wasm", note: "Retimes each piece and stitches them" }],
    ],
    gates: [false, false, false],
  },
  notesTitle: "The hard parts",
  notes: [
    {
      title: "A curve doesn’t tell you the speed at a given time",
      text: "A Bézier curve is defined by its own parameter, not by time. To retime a frame you first have to solve for the parameter, which is what the Newton-Raphson step does.",
    },
    {
      title: "FFmpeg only understands constant speed",
      text: "It has no way to apply a speed that changes continuously. Each region is split into 50 to 100 constant-speed segments, which is an approximation: more segments follow the curve better, but add more pieces to process.",
    },
    {
      title: "The AI models run on the visitor’s computer",
      text: "RIFE generates the missing frames for slow motion, and Whisper writes the captions. Both run in the browser, so the footage still isn’t uploaded. The cost is a model download the first time, and AI slow motion is slow on most computers.",
    },
    {
      title: "It had to fit an automated pipeline",
      text: "Desktop editors such as DaVinci Resolve and CapCut couldn’t slot into my video pipeline, so I built one that runs entirely in the browser with Canvas and WebAssembly.",
    },
  ],
  gallery: [
    { src: `${dir}/editor.jpg`, width: 1920, height: 1200, alt: "The editor with a boxing clip loaded, curve presets on the left and the speed curve below" },
    { src: `${dir}/beat.jpg`, width: 1920, height: 1200, alt: "Beat sync page showing a speed curve that peaks on every beat" },
  ],
  stack: ["React", "Zustand", "HTML Canvas", "FFmpeg.wasm", "RIFE", "Whisper"],
};
