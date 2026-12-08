export interface Capability {
  title: string;
  description: string;
}

export const capabilities: Capability[] = [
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
      "Askov works directly where your code lives. Add it as a contributor and it takes part in your project's workflow.",
  },
  {
    title: "And much more",
    description:
      "Code and APIs are only the start. Askov adapts to the needs of each repository it joins.",
  },
];
