export type Project = {
  slug: string;
  title: string;
  /** One line for the home page card. */
  summary: string;
  /** Second line of the card: the stack, or the state of the work. */
  note: string;
  lead: string;
  meta: { label: string; value: string }[];
  links: { label: string; href: string }[];
  /** Friday has no single screenshot, so it gets its own arrangement of screens. */
  shot: { src: string; width: number; height: number; alt: string } | null;
  points: { title: string; text: string }[];
};

export const projects: Project[] = [
  {
    slug: "boringtools",
    title: "BoringTools",
    summary: "101 small tools that run inside your browser, built in 100 days. Files stay on your device.",
    note: "Next.js, TypeScript, WebAssembly, Groq",
    lead: "I gave myself 100 days to build a useful tool every day, and finished with 101. They convert, count, compress and calculate without a signup.",
    meta: [
      { label: "Role", value: "Solo developer" },
      { label: "Built with", value: "Next.js, TypeScript, Tailwind CSS, WebAssembly, Groq" },
      { label: "Commits", value: "295+" },
    ],
    links: [
      { label: "Open BoringTools", href: "https://boringtoolsai.com" },
      { label: "View the code", href: "https://github.com/ius-sharma/boring-tools" },
    ],
    shot: {
      src: "/work/boringtools.webp",
      width: 2160,
      height: 1048,
      alt: "BoringTools home page with the line: Micro-tools for everyday tasks",
    },
    points: [
      {
        title: "Word to PDF in a tab",
        text: "LibreOffice runs as WebAssembly in the browser. It needs cross-origin isolation, so I scoped the COOP and COEP headers to where it runs.",
      },
      {
        title: "Files stay with you",
        text: "Core tools process everything on the device. Only the AI tools call an outside API, through Groq.",
      },
      {
        title: "One site, 101 tools",
        text: "Dynamic imports and route-based code splitting mean a visitor loads the tool they opened, not all of them.",
      },
    ],
  },
  {
    slug: "friday",
    title: "Friday",
    summary: "A voice assistant for Android and Windows that understands Hinglish.",
    note: "Kotlin, C#, Sherpa-ONNX, Gemini",
    lead: "Say “Friday” and she calls, replies, reminds you, and locks the apps that distract you. She talks Hinglish.",
    meta: [
      { label: "Role", value: "Solo developer" },
      { label: "Android", value: "Kotlin, Sherpa-ONNX, Gemini" },
      { label: "Windows", value: "C#, WPF, .NET 9" },
    ],
    links: [
      { label: "Android code", href: "https://github.com/ius-sharma/Friday-Andriod" },
      { label: "Windows code", href: "https://github.com/ius-sharma/Friday-Desktop" },
    ],
    shot: null,
    points: [
      {
        title: "Hears her name offline",
        text: "The wake word is spotted on the device. No audio leaves the phone before you say it.",
      },
      {
        title: "Refuses private screens",
        text: "Banking, UPI and password screens are off limits, even when you ask.",
      },
      {
        title: "Tests without a phone",
        text: "Parsing and wording live outside Android code, so unit tests run on any computer.",
      },
    ],
  },
  {
    slug: "leetlove",
    title: "LeetLove",
    summary: "Interactive walkthroughs that show why a LeetCode solution works, step by step.",
    note: "Next.js, Supabase, E2B, Playwright",
    lead: "Reading a solution rarely teaches you to find one. LeetLove lets you move the pointers yourself and see why each step is allowed.",
    meta: [
      { label: "Role", value: "Solo developer" },
      { label: "Built with", value: "Next.js, TypeScript, Supabase, E2B, Groq" },
      { label: "Status", value: "Private beta, five lessons" },
    ],
    links: [{ label: "View the code", href: "https://github.com/ius-sharma/Leet-Love" }],
    shot: {
      src: "/work/leetlove.webp",
      width: 1440,
      height: 900,
      alt: "LeetLove landing page with an interactive Two Sum II walkthrough",
    },
    points: [
      {
        title: "You make the move",
        text: "Hands-on mode asks which value comes next, and tells you when the choice is wrong.",
      },
      {
        title: "Code and picture agree",
        text: "Each lesson replays a fixed trace of the algorithm, so the pointers and the Python code stay in step.",
      },
      {
        title: "Answers are checked",
        text: "Tests compare each algorithm’s results with an independent solution.",
      },
    ],
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
