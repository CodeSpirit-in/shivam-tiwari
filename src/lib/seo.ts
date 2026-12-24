import type { Project } from "./projects-data";

/** Set by vite.config.ts. Empty when the live domain is unknown (e.g. local builds). */
declare const __SITE_URL__: string;

export const SITE_URL = __SITE_URL__;
export const SITE_NAME = "Shivam Tiwari - Software Engineer";

const absolute = (path: string) => `${SITE_URL}${path}`;

function truncate(text: string, max = 158) {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(" ", max - 1)).replace(/[\s,;:—-]+$/, "")}…`;
}

function pageHead({
  title,
  description,
  path,
  jsonLd,
}: {
  title: string;
  description: string;
  path: string;
  jsonLd: Record<string, unknown>;
}) {
  const summary = truncate(description);
  return {
    meta: [
      { title },
      { name: "description", content: summary },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:type", content: "website" },
      { property: "og:title", content: title },
      { property: "og:description", content: summary },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: summary },
      // Canonical and image URLs must be absolute, so they need a known domain.
      ...(SITE_URL
        ? [
            { property: "og:url", content: absolute(path) },
            { property: "og:image", content: absolute("/og-image.jpg") },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { property: "og:image:alt", content: SITE_NAME },
            { name: "twitter:image", content: absolute("/og-image.jpg") },
          ]
        : []),
      { "script:ld+json": { "@context": "https://schema.org", ...jsonLd } },
    ],
    links: SITE_URL ? [{ rel: "canonical", href: absolute(path) }] : [],
  };
}

const person = {
  "@type": "Person",
  name: "Shivam Tiwari",
  jobTitle: "Software Engineer",
  ...(SITE_URL ? { url: absolute("/"), image: absolute("/og-image.jpg") } : {}),
  sameAs: ["https://github.com/progressmantraclasses", "https://linkedin.com/in/shivamtiwari13"],
};

export const homeHead = () =>
  pageHead({
    title: "Shivam Tiwari - Software Engineer | Full Stack, App & AI Developer",
    description:
      "Shivam Tiwari is a Software Engineer building scalable web, mobile and AI products like CodeSpirit, ExpertKaro and LearnPrep. See projects and experience.",
    path: "/",
    jsonLd: {
      "@type": "ProfilePage",
      name: SITE_NAME,
      mainEntity: {
        ...person,
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Maharaja Agrasen Institute of Technology, Delhi",
        },
        knowsAbout: [
          "React",
          "React Native",
          "Node.js",
          "TypeScript",
          "AI agents",
          "Cloud and DevOps",
        ],
      },
    },
  });

export const projectsHead = () =>
  pageHead({
    title: "Projects by Shivam Tiwari - Software Engineer",
    description:
      "Apps, websites and AI projects built by Shivam Tiwari, including LearnPrep, CodeSpirit, ExpertKaro, MicroKahani, AccessWay and Vithopia.",
    path: "/projects",
    jsonLd: { "@type": "CollectionPage", name: "Projects by Shivam Tiwari", author: person },
  });

export const projectHead = (project: Project) =>
  pageHead({
    title: `${project.name} - Project by Shivam Tiwari`,
    description: project.summary,
    path: `/project/${project.slug}`,
    jsonLd: {
      "@type": "CreativeWork",
      name: project.name,
      description: project.summary,
      keywords: project.tech.join(", "),
      sameAs: project.links.map((link) => link.href),
      creator: person,
    },
  });
