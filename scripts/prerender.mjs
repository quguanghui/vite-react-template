import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import react from "@vitejs/plugin-react";
import { createServer } from "vite";

const out = "dist/client";
const template = await readFile(join(out, "index.html"), "utf8");
const loader = await createServer({
  configFile: false,
  envFile: false,
  plugins: [react()],
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: "custom",
});

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

try {
  const { default: App } = await loader.ssrLoadModule("/src/react-app/App.tsx");
  const { pageInfo, pagePaths, site } = await loader.ssrLoadModule("/src/react-app/blog.ts");
  for (const path of pagePaths) {
    const { documentTitle, description } = pageInfo(path);
    const content = renderToString(createElement(App, { path }));
    const canonical = escapeHtml(new URL(path, site.origin).href);
    const html = template
      .replace(/<title>.*?<\/title>/, () => `<title>${escapeHtml(documentTitle)}</title>`)
      .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${escapeHtml(description)}" />`)
      .replace("</head>", () => `<link rel="canonical" href="${canonical}" />\n</head>`)
      .replace('<div id="root"></div>', () => `<div id="root" data-prerendered="${escapeHtml(path)}">${content}</div>`);
    const directory = join(out, path);
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, "index.html"), html);
  }
  console.log(`Generated ${pagePaths.length} blog pages in ${out}.`);
} finally {
  await loader.close();
}
