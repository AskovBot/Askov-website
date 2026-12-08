export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "What is Askov?",
    answer:
      "Askov is a bot on GitHub — your future favorite bot on GitHub. It works directly inside your repositories.",
  },
  {
    question: "What can Askov do?",
    answer:
      "Askov writes code, builds APIs, and much more. It adapts to the needs of each repository it joins.",
  },
  {
    question: "How do I add Askov to my repository?",
    answer:
      "Open your repository on GitHub, go to Settings, then Collaborators, click Add people, search for AskovBot, and confirm the invitation. Once accepted, Askov is part of your repository.",
  },
  {
    question: "Does Askov need any setup or configuration?",
    answer:
      "No setup, no configuration. Adding AskovBot as a contributor is the only step.",
  },
  {
    question: "Where can I find Askov on GitHub?",
    answer:
      "Askov lives at github.com/AskovBot. The source code of this website is at github.com/AskovBot/Askov-website.",
  },
  {
    question: "What is this website built with?",
    answer:
      "The website is built with Astro and TypeScript, and ships with a dependency-free Java API service that serves the same status and capability data shown here.",
  },
];
