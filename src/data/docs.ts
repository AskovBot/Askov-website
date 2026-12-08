export interface DocSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  code?: {
    title: string;
    language: string;
    code: string;
  };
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
  {
    id: "api-service",
    title: "Java API service",
    paragraphs: [
      "The website ships with a dependency-free Java service that exposes the same status and capability data shown on this site, as JSON. It is the backend companion of the static site: the site renders the content, this service serves it for integrations and health checks.",
      "It requires a JDK (8 or newer). No external dependencies, no build tool needed. The server listens on port 8080 by default — pass a port as an argument or set the ASKOV_PORT environment variable.",
    ],
    code: {
      title: "Check the service status",
      language: "sh",
      code: "javac -d out $(find src -name \"*.java\")\njava -cp out com.askov.AskovServer\n\ncurl http://localhost:8080/api/status\n# {\"status\":\"ok\",\"service\":\"askov\",\"version\":\"0.1.0\",\"uptimeSeconds\":12}",
    },
  },
  {
    id: "endpoints",
    title: "API endpoints",
    paragraphs: [
      "GET / returns a plain-text welcome message. GET /api/status returns the service status, version, and uptime. GET /api/capabilities returns the capabilities listed on this site.",
    ],
  },
];
