// Собирает один файл dist/index.html (данные, стили и код внутри) — для публикации одной ссылкой.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const r = (p) => readFileSync(join(root, p), "utf8");
const data = JSON.stringify(JSON.parse(r("data/opportunities.json"))).replace(/</g, "\\u003c");
let html = r("index.html")
  .replace('<link rel="manifest" href="manifest.webmanifest">\n', "")
  .replace('<link rel="icon" href="icon.svg" type="image/svg+xml">', '<link rel="icon" href="data:image/svg+xml,' + encodeURIComponent(r("icon.svg").trim()) + '">')
  .replace('<link rel="stylesheet" href="style.css">', () => "<style>" + r("style.css") + "</style>")
  .replace('<script src="app.js"></script>', () => "<script>window.MUMKIN_DATA=" + data + ";</script>\n<script>" + r("app.js") + "</script>");
mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist/index.html"), html);
console.log("dist/index.html", Buffer.byteLength(html), "bytes");
