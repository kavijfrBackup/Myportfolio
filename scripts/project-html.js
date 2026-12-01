import { mkdir, readFile, writeFile, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { interactions } from "../src/data/interactions.js";
import { sandboxProjects } from "../src/data/projects.js";
import { productionSEO, sandboxSEO } from "../src/data/projectSEO.js";

function escapeHTML(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function renderProjectHTML(template, { title, description, canonical, image }) {
  const metadata = {
    description,
    "og:title": title,
    "og:description": description,
    "og:image": image,
    "og:url": canonical,
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": image
  };

  return template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHTML(title)}</title>`)
    .replace(/(<link rel="canonical" href=")[^"]*/g, (_, prefix) => prefix + escapeHTML(canonical))
    .replace(/(<meta\s+(?:name|property)="([^"]+)"\s+content=")[^"]*/g,
      (tag, prefix, key) => Object.hasOwn(metadata, key) ? prefix + escapeHTML(metadata[key]) : tag)
    .replace(/\s*<meta property="og:image:(?:width|height)"[^>]*>/g, "");
}

export function projectHTML() {
  return {
    name: "project-html",
    async writeBundle({ dir }) {
      const template = await readFile(join(dir, "index.html"), "utf8");
      const pages = [...interactions.map(productionSEO), ...sandboxProjects.map(sandboxSEO)];

      await Promise.all(pages.map(async page => {
        const file = join(dir, `${new URL(page.canonical).pathname}.html`);
        await access(join(dir, new URL(page.image).pathname));
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, renderProjectHTML(template, page));
      }));
    }
  };
}
