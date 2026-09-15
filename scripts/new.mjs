#!/usr/bin/env node
// Usage: bun scripts/new.mjs blog "My Title"
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// Overridable content root (used by scripts/new.test.mjs to target a temp dir).
const ROOT = process.env.NEW_CONTENT_BASE ?? '.';

const [kind, ...rest] = process.argv.slice(2);
const title = rest.join(' ').trim();
if (!['blog', 'note', 'project', 'reading'].includes(kind) || !title) {
  console.error('Usage: bun scripts/new.mjs <blog|note|project|reading> "Title"');
  process.exit(1);
}
const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const today = new Date().toISOString().slice(0, 10);
const templates = {
  blog: { dir: 'src/content/blog', file: `${today}-${slug}.mdx`,
    body: `---\ntitle: "${title}"\ndate: ${today}\ndescription: "One-line description."\ntags: []\ndraft: true\nfeatured: false\n---\n\nWrite here.\n` },
  note: { dir: 'src/content/notes', file: `${today}-${slug}.md`,
    body: `---\ntitle: "${title}"\ndate: ${today}\ntags: []\ndraft: true\n---\n\nTIL body.\n` },
  project: { dir: 'src/content/projects', file: `${slug}.md`,
    body: `---\ntitle: "${title}"\nyear: ${new Date().getFullYear()}\nstatus: ongoing\ndescription: "One-line outcome."\ntags: []\nfeatured: false\ndraft: true\n---\n\nProject writeup.\n` },
  reading: { dir: 'src/content/reading', file: `${slug}.md`,
    body: `---\ntitle: "${title}"\nauthor: "Author Name"\ndateFinished: ${today}\nkind: book\ntopics: []\ntakeaway: "Useful when..."\n---\n` },
};
const t = templates[kind];
const dir = join(ROOT, t.dir);
mkdirSync(dir, { recursive: true });
const path = join(dir, t.file);
if (existsSync(path)) { console.error(`Exists: ${path}`); process.exit(1); }
writeFileSync(path, t.body);
console.log(`Created ${path}`);
