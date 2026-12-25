const dir = "/works/rampify";
module.exports = {
  slug: "rampify",
  title: "Rampify",
  line: "A video editor in the browser for speed ramps. Draw a speed curve, and it retimes the footage to match.",
  summary:
    "FFmpeg can’t follow a smooth curve, so Rampify breaks it into many short constant-speed pieces. Footage never leaves the browser.",
  seoTitle: "Rampify: speed-ramp video editor",
  seoDescription:
    "Rampify is a browser-based speed-ramp video editor. Draw a speed curve and export with FFmpeg.wasm, entirely client-side, with no upload.",
  color: "#17403c",
  onColor: "#fdf8ea",
  role: "Creator and engineer",
  dates: "2025 to present",
  links: [
    { label: "Open the editor", href: "https://rampify-eight.vercel.app/" },
    { label: "View the code", href: "https://github.com/shikhar13012001/rampify" },
  ],
  cover: { src: `${dir}/background.png`, width: 1672, height: 941, alt: "Rampify editor with a car clip, a speed curve and presets" },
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
      title: "It had to fit an automated pipeline",
      text: "Desktop editors such as DaVinci Resolve and CapCut couldn’t slot into my video pipeline, so I built one that runs entirely in the browser with Canvas and WebAssembly.",
    },
  ],
  gallery: [
    { src: `${dir}/SS6.png`, width: 1281, height: 858, alt: "The editor with a clip loaded, beat sync on and a speed curve below" },
    { src: `${dir}/SS1.png`, width: 1282, height: 857, alt: "Rampify homepage reading “Speed ramp your videos. No installs.”" },
  ],
  stack: ["React", "Zustand", "HTML Canvas", "FFmpeg.wasm"],
};
