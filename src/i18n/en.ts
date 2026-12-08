import type { LocaleStrings } from "./index.js";

export const en: LocaleStrings = {
  lang: "en",
  hreflang: "en",
  switcherLabel: "Language",
  nav: {
    home: "Home",
    capabilities: "Capabilities",
    docs: "Docs",
    faq: "FAQ",
    changelog: "Changelog",
    add: "Add Askov",
    github: "GitHub",
    main: "Main navigation",
    brand: "Askov — home",
  },
  footer: {
    tagline: "Your future favorite bot on GitHub.",
    product: "Product",
    resources: "Resources",
    askovOnGithub: "Askov on GitHub",
    websiteSource: "Website source",
    copyright: "© 2026 Askov — Your future favorite bot on GitHub.",
  },
  hero: {
    title: "Your future favorite bot on GitHub.",
    lead: "Askov writes code, builds APIs, and much more — directly in your repository.",
    addButton: "Add Askov to your repository",
    githubButton: "View on GitHub",
    avatarAlt: "Askov, a wolf in a black hoodie on a pink background",
  },
  home: {
    title: "Askov — Your future favorite bot on GitHub",
    description:
      "Askov writes code, builds APIs, and much more. Install the Askov GitHub App on your repositories.",
    whatTitle: "What Askov does",
    whatIntro: "A bot built for real repositories — it works where your code already lives.",
    getStartedTitle: "Get started in minutes",
    getStartedIntro: "No setup, no configuration. One step is all it takes.",
    steps: [
      {
        title: "Install the Askov GitHub App",
        text: "Open the install page and choose the repositories where Askov should work.",
      },
      {
        title: "Askov joins your project",
        text: "Once added, Askov has access to your repository and its workflow.",
      },
      {
        title: "Start building",
        text: "Put Askov to work on code, APIs, and whatever your project needs next.",
      },
    ],
    seeGuide: "See the full guide",
    ctaTitle: "Bring Askov to your repository",
    ctaText: "Install the Askov GitHub App and let it get to work on your code.",
  },
  features: {
    title: "Capabilities",
    description: "What Askov can do for your repository: write code, build APIs, and much more.",
    heading: "Capabilities",
    intro: "Askov is built to be useful from day one — and to keep up as your project grows.",
    builtTitle: "Built for GitHub",
    builtIntro:
      "Askov lives on GitHub and works inside your repositories — no external dashboards, no extra tooling to learn.",
    visitGithub: "Visit Askov on GitHub",
    ctaTitle: "Put Askov to work",
    ctaText: "Install the Askov GitHub App and start building.",
  },
  add: {
    title: "Add Askov",
    description: "How to install the Askov GitHub App on your repositories, step by step.",
    heading: "Add Askov to your repository",
    intro: "Adding Askov takes less than a minute. Install the GitHub App on the repositories where you want it to work.",
    steps: [
      {
        title: "Open the install page",
        text: "Click the button below to open the Askov App install page on GitHub.",
      },
      {
        title: "Choose your repositories",
        text: "Pick the account and the repositories where Askov should work, then confirm the installation.",
      },
      {
        title: "Configure Askov (optional)",
        text: "Add an askov.yml to your repository to choose commands, language and labels.",
      },
      {
        title: "Done",
        text: "Askov is installed and ready to work — mention @askovbot in an issue or pull request to start.",
      },
    ],
    visitGithub: "Install Askov on GitHub",
    ctaTitle: "Questions about adding Askov?",
    ctaText: "Check the docs and the FAQ for the full walkthrough.",
    ctaButton: "Read the docs",
  },
  docs: {
    title: "Docs",
    description: "Documentation for Askov: how to add it to your repository and how it works.",
    heading: "Documentation",
    intro: "Everything you need to put Askov to work in your repository.",
    ctaTitle: "Ready to add Askov?",
    ctaText: "One step is all it takes — install the Askov GitHub App on your repositories.",
  },
  faq: {
    title: "FAQ",
    description:
      "Frequently asked questions about Askov: what it is, what it can do, and how to add it to your repository.",
    heading: "Frequently asked questions",
    intro: "Short answers to the questions people ask most about Askov.",
    ctaTitle: "Still have questions?",
    ctaText: "Visit Askov on GitHub to learn more about the project.",
    ctaButton: "Visit Askov on GitHub",
  },
  changelog: {
    title: "Changelog",
    description: "Release history for Askov and its website.",
    heading: "Changelog",
    intro: "Release history for Askov and this website.",
    entries: [
      {
        version: "0.2.0",
        date: "December 8, 2026",
        datetime: "2026-12-08",
        items: [
          "Askov is now a GitHub App — install it from the Add page.",
          "Complete professional redesign of the whole site.",
        ],
      },
      {
        version: "0.1.0",
        date: "December 7, 2026",
        datetime: "2026-12-07",
        items: [
          "Initial release of the Askov website.",
          "Home, Capabilities, and Add Askov pages.",
          "Java API service with status and capabilities endpoints.",
        ],
      },
    ],
    ctaTitle: "Follow the project",
    ctaText: "Watch the repository to keep up with future releases.",
    ctaButton: "Visit Askov on GitHub",
  },
  notFound: {
    title: "Page not found",
    description: "The page you are looking for does not exist on the Askov website.",
    heading: "Page not found",
    lead: "This page does not exist — or it may have moved.",
    homeButton: "Back to home",
    githubButton: "Visit Askov on GitHub",
  },
  capabilities: [
    {
      title: "Write code",
      description:
        "Askov writes production-ready code for your repository, in the style and conventions your project already uses.",
    },
    {
      title: "Build APIs",
      description:
        "From endpoints to integrations, Askov designs and implements APIs that fit your stack and your data model.",
    },
    {
      title: "Work in your repository",
      description:
        "Askov works directly where your code lives. Install the GitHub App and it takes part in your project's workflow.",
    },
    {
      title: "And much more",
      description:
        "Code and APIs are only the start. Askov adapts to the needs of each repository it joins.",
    },
  ],
  docsSections: [
    {
      id: "getting-started",
      title: "Getting started",
      paragraphs: [
        "Adding Askov to your project takes less than a minute. Install the GitHub App on the repositories where you want it to work.",
      ],
      bullets: [
        "Open the Askov App install page.",
        "Choose the account and the repositories where Askov should work.",
        "Confirm the installation.",
        "Askov is installed and ready to work.",
      ],
    },
    {
      id: "how-it-works",
      title: "How Askov works",
      paragraphs: [
        "Askov lives on GitHub and works inside your repositories. There are no external dashboards and no extra tooling to learn — it works where your code already lives.",
        "Once installed, Askov takes part in your project's workflow: it writes code, builds APIs, and adapts to whatever your repository needs next.",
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
        "Work in your repository — directly where your code lives, as a GitHub App installed on the project.",
        "And much more — code and APIs are only the start.",
      ],
    },
  ],
  faqItems: [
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
        "Open the Askov App install page, choose the repositories where Askov should work, and confirm the installation. Once installed, Askov is ready to work in your repositories.",
    },
    {
      question: "Does Askov need any setup or configuration?",
      answer: "No setup, no configuration. Installing the Askov GitHub App is the only step.",
    },
    {
      question: "Where can I find Askov on GitHub?",
      answer:
        "Askov lives at github.com/AskovBot. The source code of this website is at github.com/AskovBot/Askov-website.",
    },
    {
      question: "What is this website built with?",
      answer: "The website is built with TypeScript and Vite.",
    },
  ],
};
