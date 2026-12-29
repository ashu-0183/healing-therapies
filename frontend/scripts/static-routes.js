// Copies build/index.html into each app route so GitHub Pages serves deep links with a 200.
const fs = require("fs");
const path = require("path");
const posts = require("../src/content/blogs.json");

const build = path.join(__dirname, "..", "build");
const html = fs.readFileSync(path.join(build, "index.html"));
const routes = ["privacy-policy", "terms-and-conditions", ...posts.map((p) => `blog/${p.slug}`)];

routes.forEach((r) => {
  const dir = path.join(build, r);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
});
fs.writeFileSync(path.join(build, "404.html"), html);
console.log(`Static routes written: ${routes.length} (+404.html)`);
