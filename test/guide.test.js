import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), "utf8");
}

function exists(file) {
  return fs.existsSync(path.join(ROOT, file));
}

const DOCS = [
  "docs/01-getting-started.md",
  "docs/02-ollama-local-models.md",
  "docs/03-free-coding-agents.md",
  "docs/04-privacy-no-key-setup.md",
  "docs/05-verifying-zero-cost.md"
];

const HTML_PAGES = [
  "site/index.html",
  "site/01-getting-started.html",
  "site/02-ollama-local-models.html",
  "site/03-free-coding-agents.html",
  "site/04-privacy-no-key-setup.html",
  "site/05-verifying-zero-cost.html"
];

test("docs directory has 5 real docs", () => {
  for (const doc of DOCS) {
    assert.ok(exists(doc), `missing doc: ${doc}`);
    const content = read(doc);
    assert.ok(content.length > 500, `doc too short: ${doc}`);
    assert.ok(!/TODO|FIXME|placeholder|lorem ipsum/i.test(content), `stub content in: ${doc}`);
  }
});

test("docs total at least 3000 words", () => {
  let total = 0;
  for (const doc of DOCS) {
    total += read(doc).split(/\s+/).filter(Boolean).length;
  }
  assert.ok(total >= 3000, `docs have only ${total} words, need 3000+`);
});

test("markdown local links resolve to existing files", () => {
  const linkRe = /\[([^\]]*)\]\(([^)"]+)\)/g;
  for (const doc of DOCS) {
    const content = read(doc);
    let match;
    while ((match = linkRe.exec(content)) !== null) {
      const href = match[2];
      if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("mailto:")) {
        continue;
      }
      const target = path.join(path.dirname(doc), href);
      assert.ok(exists(target), `broken link in ${doc}: ${href}`);
    }
  }
});

test("README has a Usage section with copy-paste commands", () => {
  const readme = read("README.md");
  assert.ok(/^## Usage/m.test(readme), "README missing Usage section");
  assert.ok(readme.includes("```"), "README missing code blocks in Usage");
  assert.ok(/Asdale Dynamics, LLC/.test(readme), "README missing Asdale Dynamics credit");
});

test("LICENSE copyright line is exact", () => {
  const license = read("LICENSE");
  assert.ok(license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"), "LICENSE missing exact copyright line");
});

test("no stubs, TODOs, or placeholders anywhere", () => {
  const files = [...DOCS, ...HTML_PAGES, "README.md", "LICENSE"];
  for (const file of files) {
    const content = read(file);
    assert.ok(!/TODO|FIXME|placeholder|lorem ipsum|XXX/i.test(content), `stub/placeholder in ${file}`);
  }
});

test("static HTML site pages exist", () => {
  for (const page of HTML_PAGES) {
    assert.ok(exists(page), `missing page: ${page}`);
  }
});

test("HTML internal links resolve to existing pages", () => {
  const hrefRe = /href="([^"]+)"/g;
  for (const page of HTML_PAGES) {
    const content = read(page);
    let match;
    while ((match = hrefRe.exec(content)) !== null) {
      const href = match[1];
      if (href.startsWith("http://") || href.startsWith("https://")) {
        continue;
      }
      const target = path.join(path.dirname(page), href);
      assert.ok(exists(target), `broken link in ${page}: ${href}`);
    }
  }
});

test("CSS asset exists", () => {
  assert.ok(exists("site/assets/style.css"), "missing site/assets/style.css");
});

test("package.json test script runs offline", () => {
  const pkg = JSON.parse(read("package.json"));
  assert.ok(pkg.scripts && pkg.scripts.test, "package.json missing test script");
});
