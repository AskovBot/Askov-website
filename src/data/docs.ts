export interface DocSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export const docsSections: DocSection[] = [
  {
    id: "getting-started",
    title: "Getting started",
    paragraphs: [
      "Adding Askov to your project takes less than a minute. You only need access to your repository settings.",
    ],
    bullets: [
      "Open your repository on GitHub.",
      "Go to Settings, then Collaborators.",
      "Click Add people, search for AskovBot, and confirm the invitation.",
      "Once the invitation is accepted, Askov is part of your repository and ready to work.",
    ],
  },
  {
    id: "how-it-works",
    title: "How Askov works",
    paragraphs: [
      "Askov lives on GitHub and works inside your repositories. There are no external dashboards and no extra tooling to learn — it works where your code already lives.",
      "Once added as a contributor, Askov takes part in your project's workflow: it writes code, builds APIs, and adapts to whatever your repository needs next.",
    ],
  },
  {
    id: "capabilities",
    title: "Capabilities",
    paragraphs: [
      "Askov is built to be useful from day one — and to keep up as your project grows.",
    ],
    bullets: [
      "Write code — production-ready code, in the style and conventions your project already uses.",
      "Build APIs — from endpoints to integrations, designed to fit your stack and your data model.",
      "Work in your repository — directly where your code lives, as a contributor to the project.",
      "And much more — code and APIs are only the start.",
    ],
  },
];
