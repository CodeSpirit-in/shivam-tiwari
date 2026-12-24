import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createServer, type Plugin } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

type Seo = typeof import("./src/lib/seo");
type ProjectsData = typeof import("./src/lib/projects-data");
type Head = ReturnType<Seo["homeHead"]>;

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** `data-seo` lets main.tsx swap these static tags for the router-managed ones. */
function renderTag(name: string, attributes: Record<string, unknown>) {
  const rendered = Object.entries(attributes).map(([k, v]) => `${k}="${escapeHtml(String(v))}"`);
  return `<${name} data-seo ${rendered.join(" ")} />`;
}

function renderHead({ meta, links }: Head) {
  const tags = meta.map((entry) => {
    if ("title" in entry) return `<title data-seo>${escapeHtml(String(entry.title))}</title>`;
    if ("script:ld+json" in entry) {
      const json = JSON.stringify(entry["script:ld+json"]).replace(/</g, "\\u003c");
      return `<script data-seo type="application/ld+json">${json}</script>`;
    }
    return renderTag("meta", entry);
  });
  return [...tags, ...links.map((link) => renderTag("link", link))].join("\n    ");
}

/**
 * The app renders in the browser, so crawlers and link previews that skip JavaScript
 * only see static HTML. This writes one HTML file per route with its own head tags,
 * plus robots.txt and sitemap.xml.
 */
export function seoPlugin(siteUrl: string): Plugin {
  let outDir = "dist";
  let root = process.cwd();

  return {
    name: "portfolio-seo",
    apply: "build",
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(config.root, config.build.outDir);
    },
    async writeBundle() {
      const server = await createServer({
        root,
        configFile: false,
        logLevel: "error",
        appType: "custom",
        plugins: [tsconfigPaths()],
        define: { __SITE_URL__: JSON.stringify(siteUrl) },
        optimizeDeps: { noDiscovery: true },
        server: { middlewareMode: true, hmr: false, ws: false, watch: null },
      });

      try {
        const seo = (await server.ssrLoadModule("/src/lib/seo.ts")) as Seo;
        const { projects } = (await server.ssrLoadModule(
          "/src/lib/projects-data.ts",
        )) as ProjectsData;

        const pages = [
          { route: "/", head: seo.homeHead() },
          { route: "/projects", head: seo.projectsHead() },
          ...projects.map((project) => ({
            route: `/project/${project.slug}`,
            head: seo.projectHead(project),
          })),
        ];

        const template = await readFile(path.join(outDir, "index.html"), "utf8");
        const placeholder = /<!--seo-->[\s\S]*?<!--\/seo-->/;
        if (!placeholder.test(template))
          throw new Error("index.html is missing its <!--seo--> block");

        await Promise.all(
          pages.map(async ({ route, head }) => {
            const file = path.join(outDir, route, "index.html");
            await mkdir(path.dirname(file), { recursive: true });
            await writeFile(
              file,
              template.replace(placeholder, () => renderHead(head)),
            );
          }),
        );

        const robots = ["User-agent: *", "Allow: /"];
        if (siteUrl) {
          robots.push("", `Sitemap: ${siteUrl}/sitemap.xml`);
          const urls = pages.map(({ route }) => `  <url><loc>${siteUrl}${route}</loc></url>`);
          await writeFile(
            path.join(outDir, "sitemap.xml"),
            `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
          );
        } else {
          this.warn("SITE_URL is not set: skipped sitemap.xml, canonical and social image tags.");
        }
        await writeFile(path.join(outDir, "robots.txt"), `${robots.join("\n")}\n`);
      } finally {
        await server.close();
      }
    },
  };
}
