import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const hash = (f) => createHash("sha1").update(readFileSync(f)).digest("hex").slice(0, 8);
let html = readFileSync("index.html", "utf8");
html = html.replace(/href="css\/site\.css(\?v=\w+)?"/, `href="css/site.css?v=${hash("css/site.css")}"`);
html = html.replace(/src="js\/app\.js(\?v=\w+)?"/, `src="js/app.js?v=${hash("js/app.js")}"`);
writeFileSync("index.html", html);
