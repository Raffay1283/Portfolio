/* Writes the work from content.js into index.html as plain HTML.
   Search engines and AI tools (ChatGPT, Perplexity, Claude) often don't run JavaScript,
   so without this they would see empty sections. script.js still builds the interactive
   version in the browser, replacing this markup.
   Run after every change to content.js:   node build.js */
const fs = require("fs");
const vm = require("vm");

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(__dirname + "/content.js", "utf8"), ctx);
const data = ctx.window.PORTFOLIO;

const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const brandIndex = data.graphics.map(b => `<a href="#brand-${slug(b.brand)}">${esc(b.brand)}</a>`).join("");

const projects = data.graphics.map((b, bi) => {
  const pieces = b.pieces.flat();
  const kind = (b.category || "design").split(" · ")[0].toLowerCase();
  return `
        <article class="project" id="brand-${slug(b.brand)}">
          <div class="project-head"><h3><span class="num">${bi + 1}.</span> ${esc(b.brand)}</h3><p class="project-desc">${esc(b.description || "")}</p></div>
          <p class="sr-only">${esc(b.category || "")}. ${pieces.length} pieces${b.tags ? ": " + b.tags.map(esc).join(", ") : ""}.</p>
          <div class="strip">${pieces.map((p, i) => `<figure class="tile"><img src="assets/graphics/thumbs/${p}.webp" alt="${esc(b.brand)} ${esc(kind)} design, ${i + 1} of ${pieces.length}" loading="lazy"></figure>`).join("")}</div>
        </article>`;
}).join("");

const sites = data.websites.map((s, i) => `
        <article class="site">
          <div class="site-text"><h3><span class="num">${i + 1}.</span> ${esc(s.title)}</h3><p>${esc(s.description || "")}</p><p class="tag-list">${(s.tags || []).map(esc).join(" · ")}</p>${s.link ? `<a class="site-link" href="${esc(s.link)}">View project ↗</a>` : ""}</div>
          ${s.src ? `<img src="${esc(s.src)}" alt="${esc(s.title)} website design: ${esc(s.description || "")}" loading="lazy" width="320">` : ""}
        </article>`).join("");

const videos = data.videos.filter(v => v.src).map(v => `
        <figure class="clip"><div class="clip-media"><video src="${esc(v.src)}" poster="${esc(v.poster || "")}" preload="none" controls></video></div><figcaption><b>${esc(v.title)}</b> <span>${esc(v.type || "")}</span></figcaption></figure>`).join("");

let html = fs.readFileSync(__dirname + "/index.html", "utf8");
const put = (name, markup) => {
  const re = new RegExp(`(<!-- build:${name} -->)[^]*?(<!-- /build:${name} -->)`);
  if (!re.test(html)) throw new Error(`marker build:${name} not found in index.html`);
  html = html.replace(re, `$1${markup}\n      $2`);
};
put("brandIndex", brandIndex);
put("projects", projects);
put("sites", sites);
put("videos", videos);
fs.writeFileSync(__dirname + "/index.html", html);
console.log(`index.html updated: ${data.graphics.length} brands, ${data.websites.length} websites, ${data.videos.filter(v => v.src).length} videos`);
