export const profile = {
  name: "Archit Singh Bhadouriya",
  shortName: "Archit",
  role: "Computer Science Engineering Student",
  focus: "Artificial Intelligence & Machine Learning",
  college: "Newton School of Technology, Pune",
  batch: "Turing",
  lab: "Lambda",
  email: "architbhaouriya1@gmail.com",
  github: "https://github.com/nonsto07",
  linkedin: "https://www.linkedin.com/in/archit-bhadouriya-64808142b/",
  project: {
    title: "PERPLEX — Surprise Terrain",
    url: "https://perplex-nine.vercel.app/",
    source: "https://github.com/Vaibhav-047/PERPLEX",
    description:
      "An interactive explainer that turns token surprisal into a point-cloud landscape, then shows how average surprise relates to perplexity.",
    features: [
      "A four-step visual walkthrough from tokens to perplexity.",
      "A clearly labelled simulation lab for exploring token probabilities.",
      "An optional browser-local WebGPU model path, with a first-run model download.",
    ],
    technologies: ["WebGPU", "Transformers.js", "Qwen2.5-0.5B", "SmolLM2-135M"],
  },
} as const;

export const socialLinks = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
] as const;

export const education = {
  institution: profile.college,
  degree: "B.Tech — Computer Science Engineering",
  specialization: "Artificial Intelligence & Machine Learning",
  dates: "2026–Present",
  batch: profile.batch,
  lab: profile.lab,
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Programming fundamentals",
    "Software development",
    "Browser technologies",
  ],
} as const;

export const skillGroups = [
  {
    title: "Core skills",
    note: "Current strengths",
    skills: ["Python", "Video editing"],
  },
  {
    title: "Practical exposure",
    note: "Built through coursework and assignments",
    skills: ["JavaScript", "HTML", "CSS", "Playwright", "Git & GitHub", "Browser APIs"],
  },
  {
    title: "Technical areas",
    note: "Learning and exploring",
    skills: [
      "Artificial intelligence",
      "Large language models",
      "Responsive design",
      "Web accessibility",
      "Automated testing",
      "UI regression testing",
      "Error and fallback handling",
    ],
  },
] as const;

export type ContributionCategory =
  | "Accessibility"
  | "Responsive"
  | "Browser APIs"
  | "Security"
  | "Automated testing"
  | "Documentation"
  | "Reliability";

export type Contribution = {
  id: string;
  shortId: string;
  title: string;
  technology: string;
  example: string;
  objective: string;
  scope: string;
  testFile: string;
  issue: string;
  pullRequest: string;
  status: "Open";
  author: "nonsto07";
  submittedAt: "21 Nov 2026";
  categories: ContributionCategory[];
};

export const contributionCategories: ContributionCategory[] = [
  "Accessibility",
  "Responsive",
  "Browser APIs",
  "Security",
  "Automated testing",
  "Documentation",
  "Reliability",
];

export const contributions: Contribution[] = [
  {
    id: "R55-T041",
    shortId: "041",
    title: "Keyboard accessibility",
    technology: "Web Speech API",
    example: "web-speech-api/index.html",
    objective: "Check that a static browser demonstration remains usable without a mouse.",
    scope: "Tab order, visible focus, keyboard activation, and a skip-to-content path where the page needs one.",
    testFile: "tests/course/r55-t041.mjs",
    issue: "https://github.com/S-AI-Projects/dom-examples/issues/41",
    pullRequest: "https://github.com/S-AI-Projects/dom-examples/pull/82",
    status: "Open",
    author: "nonsto07",
    submittedAt: "21 Nov 2026",
    categories: ["Accessibility", "Browser APIs", "Automated testing"],
  },
  {
    id: "R55-T042",
    shortId: "042",
    title: "Responsive layout checks",
    technology: "Channel Messaging API",
    example: "channel-messaging-multimessage/index.html",
    objective: "Check that the example remains readable at 360 × 800 and 1280 × 800.",
    scope: "Look for horizontal overflow, clipped controls, and content that changes order unexpectedly.",
    testFile: "tests/course/r55-t042.mjs",
    issue: "https://github.com/S-AI-Projects/dom-examples/issues/42",
    pullRequest: "https://github.com/S-AI-Projects/dom-examples/pull/83",
    status: "Open",
    author: "nonsto07",
    submittedAt: "21 Nov 2026",
    categories: ["Responsive", "Browser APIs", "Automated testing"],
  },
  {
    id: "R55-T043",
    shortId: "043",
    title: "Empty and error states",
    technology: "SourceBuffer API",
    example: "sourcebuffer/index.html",
    objective: "Exercise useful recovery paths when a request fails or an asset is missing.",
    scope: "Use controlled empty, unsupported-codec, and failed-request conditions to review feedback and retry behavior.",
    testFile: "tests/course/r55-t043.mjs",
    issue: "https://github.com/S-AI-Projects/dom-examples/issues/43",
    pullRequest: "https://github.com/S-AI-Projects/dom-examples/pull/84",
    status: "Open",
    author: "nonsto07",
    submittedAt: "21 Nov 2026",
    categories: ["Browser APIs", "Automated testing", "Reliability"],
  },
  {
    id: "R55-T044",
    shortId: "044",
    title: "Repeated initialization",
    technology: "Resize Events",
    example: "resize-event/index.html",
    objective: "Catch duplicate listeners, timers, and DOM output after repeated interactions.",
    scope: "Confirm the existing output updates once per resize and repeated viewport changes do not add extra nodes.",
    testFile: "tests/course/r55-t044.mjs",
    issue: "https://github.com/S-AI-Projects/dom-examples/issues/44",
    pullRequest: "https://github.com/S-AI-Projects/dom-examples/pull/85",
    status: "Open",
    author: "nonsto07",
    submittedAt: "21 Nov 2026",
    categories: ["Browser APIs", "Automated testing", "Reliability"],
  },
  {
    id: "R55-T045",
    shortId: "045",
    title: "Deterministic browser checks",
    technology: "Visual Viewport API",
    example: "visual-viewport-api/index.html",
    objective: "Make visual checks repeatable under explicitly controlled browser conditions.",
    scope: "Use fixed viewport and scroll values in fresh contexts to compare rendered output without clock or network dependencies.",
    testFile: "tests/course/r55-t045.mjs",
    issue: "https://github.com/S-AI-Projects/dom-examples/issues/45",
    pullRequest: "https://github.com/S-AI-Projects/dom-examples/pull/86",
    status: "Open",
    author: "nonsto07",
    submittedAt: "21 Nov 2026",
    categories: ["Browser APIs", "Automated testing"],
  },
  {
    id: "R55-T046",
    shortId: "046",
    title: "Browser feature fallback",
    technology: "MediaQueryList",
    example: "mediaquerylist/index.html",
    objective: "Handle browsers that do not provide the feature the demonstration expects.",
    scope: "Check supported narrow and wide states, then provide readable fallback information when matchMedia is missing.",
    testFile: "tests/course/r55-t046.mjs",
    issue: "https://github.com/S-AI-Projects/dom-examples/issues/46",
    pullRequest: "https://github.com/S-AI-Projects/dom-examples/pull/87",
    status: "Open",
    author: "nonsto07",
    submittedAt: "21 Nov 2026",
    categories: ["Browser APIs", "Reliability", "Automated testing"],
  },
  {
    id: "R55-T047",
    shortId: "047",
    title: "A tested technical walkthrough",
    technology: "Reporting API",
    example: "reporting-api/deprecation_report.html",
    objective: "Make the demo understandable from setup through expected browser behavior.",
    scope: "Document the local entry point and setup, provide accessible output, and cover observed, empty, and unsupported-report states.",
    testFile: "tests/course/r55-t047.mjs",
    issue: "https://github.com/S-AI-Projects/dom-examples/issues/47",
    pullRequest: "https://github.com/S-AI-Projects/dom-examples/pull/88",
    status: "Open",
    author: "nonsto07",
    submittedAt: "21 Nov 2026",
    categories: ["Documentation", "Browser APIs", "Automated testing"],
  },
  {
    id: "R55-T048",
    shortId: "048",
    title: "Safe text rendering",
    technology: "WebGL",
    example: "webgl-examples/tutorial/sample1/index.html",
    objective: "Keep HTML-like fixture input as text instead of interpreting it as markup.",
    scope: "Add an isolated companion example and check that tags and event-handler text create no elements or execution.",
    testFile: "tests/course/r55-t048.mjs",
    issue: "https://github.com/S-AI-Projects/dom-examples/issues/48",
    pullRequest: "https://github.com/S-AI-Projects/dom-examples/pull/89",
    status: "Open",
    author: "nonsto07",
    submittedAt: "21 Nov 2026",
    categories: ["Security", "Browser APIs", "Automated testing"],
  },
  {
    id: "R55-T049",
    shortId: "049",
    title: "Reduced motion and focus",
    technology: "Canvas Chroma Keying",
    example: "canvas/chroma-keying/index.html",
    objective: "Respect motion preferences while keeping controls and essential information reachable.",
    scope: "Review narrow layouts, visible keyboard focus, reduced-motion behavior, and the user-controlled start state.",
    testFile: "tests/course/r55-t049.mjs",
    issue: "https://github.com/S-AI-Projects/dom-examples/issues/49",
    pullRequest: "https://github.com/S-AI-Projects/dom-examples/pull/90",
    status: "Open",
    author: "nonsto07",
    submittedAt: "21 Nov 2026",
    categories: ["Accessibility", "Responsive", "Automated testing"],
  },
  {
    id: "R55-T050",
    shortId: "050",
    title: "UI regression detection",
    technology: "CSS Typed Arithmetic",
    example: "css-typed-arithmetic/index.html",
    objective: "Check that a visual assertion catches a plausible styling regression.",
    scope: "Verify the computed responsive overlay, then introduce a temporary broken value to confirm the check detects it.",
    testFile: "tests/course/r55-t050.mjs",
    issue: "https://github.com/S-AI-Projects/dom-examples/issues/50",
    pullRequest: "https://github.com/S-AI-Projects/dom-examples/pull/91",
    status: "Open",
    author: "nonsto07",
    submittedAt: "21 Nov 2026",
    categories: ["Automated testing", "Browser APIs"],
  },
];
