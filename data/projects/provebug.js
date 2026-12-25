const dir = "/works/provebug";
module.exports = {
  slug: "provebug",
  title: "Provebug",
  line: "Browser agents that test a web product, and have to prove every bug they report.",
  summary:
    "AI testers find real bugs and bury them in wrong ones. Here, code repeats each report twice in a clean browser and a separate reviewer judges it. What survives comes with a Playwright test that fails until the bug is fixed.",
  // Used in the PDF resume, where space is short.
  resume:
    "AI testers go through a web product. Code repeats each bug they report twice in a clean browser, and a separate reviewer judges it. In benchmarks on two invented products, 34 of 36 proven reports were right, against 5 of 8 for a tester that just reports.",
  seoTitle: "Provebug: AI browser testing agent",
  seoDescription:
    "Provebug is a browser automation agent for QA. AI testers explore a web product, code repeats each bug twice, and proven ones become Playwright tests.",
  color: "#0a0a0a",
  onColor: "#fafafa",
  role: "Creator and engineer",
  dates: "2026 to present",
  links: [{ label: "View the code", href: "https://github.com/shikhar13012001/browser-automation-agent" }],
  cover: { src: `${dir}/basket.png`, width: 1075, height: 562, alt: "Evidence from a report: a booking fee labelled 5% is outlined, charging £26.40 on £330" },
  share: `${dir}/fee.png`,
  reportsTitle: "Four reports from one run. One is wrong.",
  reportsNote:
    "From the project’s demo, a small ticket shop with planted bugs. The testers’ words are a recording of a real model. The browser, the repeats and the checks ran live.",
  reports: [
    {
      claim: "Booking fee label says 5% but charges 8%",
      checked: "The page shows “Booking fee (5%) · £26.40” on a £330 subtotal. Seen again 2 of 2 times, and cut from 7 steps to 5.",
      reviewer: "£26.40 on £330 is 8%, so the page contradicts itself.",
      proven: true,
    },
    {
      claim: "City filter does not filter events by city",
      checked: "The page does list events from Bath and York. Seen again 2 of 2 times.",
      reviewer: "The tester had set the filter to “All”, so showing every city is correct.",
      proven: false,
    },
    {
      claim: "Plus sign silently stripped from email address at checkout",
      checked: "After entering test+user@example.com, the page says “We sent 3 tickets to test@example.com”. Seen again 2 of 2 times.",
      reviewer: "The confirmation names a different address from the one entered.",
      proven: true,
    },
    {
      claim: "Price sort does not order events by price",
      checked: "Sorted by price, the list reads £105, £120, £38. Seen again 2 of 2 times, and cut from 29 steps to 3.",
      reviewer: "The order contradicts the option the user chose.",
      proven: true,
    },
  ],
  resultsColumns: ["Measure", "A tester that just reports", "Provebug"],
  results: [
    { measure: "Reports that were right", before: "5 of 8", after: "34 of 36, or 30 of 36 on a stricter count" },
    { measure: "Planted bugs found per run", before: "18%", after: "33% with one tester, 57% with three" },
    { measure: "Reports on bug-free pages", before: "0 in 2 runs", after: "0 in 2 runs with one tester" },
    { measure: "Input tokens per product", before: "47,000", after: "214,000 with one tester, 570,000 with three" },
  ],
  resultsNote:
    "20 runs on two invented products with 14 planted bugs, both kept out of development. The testers, the reviewer and the scoring all used one open model, Nemotron 3.5 Super (120B).",
  flow: {
    columns: [
      [{ name: "Testers", note: "AI personas, each in its own browser" }],
      [{ name: "Prover", note: "Code repeats the steps twice in a clean browser" }],
      [{ name: "Reviewer", note: "A model that never sees the tester’s reasoning" }],
      [
        { name: "Report", note: "Evidence, a screenshot and the shortest steps found" },
        { name: "Playwright test", note: "Fails until the bug is fixed" },
      ],
    ],
    gates: [true, true, true],
    key: "A report stops here if the page doesn’t show the evidence, the steps don’t repeat, or the reviewer says the product is right.",
  },
  notesTitle: "What I decided, and what’s still wrong",
  notes: [
    {
      title: "Code decides what happened. A model decides if it’s wrong",
      text: "Whether a page shows some text is a fact, and code can check it. Whether that is a defect is a judgement, so a separate reviewer makes it. It gets the steps and the confirmed facts, without the tester’s argument.",
    },
    {
      title: "Asking for evidence did most of the work",
      text: "The repeats and the review were built to filter out wrong reports. Making the tester quote the page left them little to catch, and one tester found nearly twice as many bugs per run.",
    },
    {
      title: "A page as a short list costs far fewer tokens",
      text: "The agent reads each page as a short list of elements. On 28 runs of everyday browser tasks with a small model it got 21 right and Playwright MCP got 22, on about a seventh of the input tokens.",
    },
    {
      title: "Two proven reports quoted the wrong thing",
      text: "Both bugs were real, but the quoted text also appears on a correct page, so their tests would keep failing after a fix. That is next to fix. The reviewer is also the same model as the testers, so it can share their blind spots, and the benchmark products are small and invented.",
    },
  ],
  gallery: [
    { src: `${dir}/fee.png`, width: 960, height: 1964, alt: "Report entry for the booking fee bug, with steps, evidence and a screenshot" },
    { src: `${dir}/sort.png`, width: 960, height: 1966, alt: "Report entry for the price sort bug, cut down from 29 steps to 3" },
    { src: `${dir}/email.png`, width: 960, height: 2510, alt: "Report entry for the email bug, with all 13 steps" },
  ],
  stack: ["TypeScript", "Model Context Protocol", "Puppeteer", "Playwright", "Next.js", "Postgres", "Zod"],
};
