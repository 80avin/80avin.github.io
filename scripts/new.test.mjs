// Minimal tests for scripts/new.mjs — zero new dependencies (bun:test only).
// Run: bun test scripts/new.test.mjs
import { describe, test, expect, beforeEach, afterEach } from 'bun:test';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const SCRIPT = new URL('./new.mjs', import.meta.url).pathname;
const today = new Date().toISOString().slice(0, 10);
const year = String(new Date().getFullYear());

function run(args, base) {
  return Bun.spawnSync(['bun', SCRIPT, ...args], {
    env: { ...process.env, NEW_CONTENT_BASE: base },
    stdout: 'pipe',
    stderr: 'pipe',
  });
}

function frontmatter(path) {
  const text = readFileSync(path, 'utf8');
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  expect(m).not.toBeNull();
  const keys = new Set(
    m[1].split('\n').map((l) => l.split(':')[0].trim()),
  );
  return { text, keys };
}

let base;
beforeEach(() => {
  base = mkdtempSync(join(tmpdir(), 'new-mjs-'));
});
afterEach(() => {
  rmSync(base, { recursive: true, force: true });
});

const cases = [
  {
    kind: 'blog',
    dir: 'src/content/blog',
    file: `${today}-hello-world.mdx`,
    keys: ['title', 'date', 'description', 'tags', 'draft', 'featured'],
  },
  {
    kind: 'note',
    dir: 'src/content/notes',
    file: `${today}-hello-world.md`,
    keys: ['title', 'date', 'tags', 'draft'],
  },
  {
    kind: 'project',
    dir: 'src/content/projects',
    file: 'hello-world.md',
    keys: ['title', 'year', 'status', 'description', 'tags', 'featured', 'draft'],
  },
  {
    kind: 'reading',
    dir: 'src/content/reading',
    file: 'hello-world.md',
    keys: ['title', 'author', 'dateFinished', 'kind', 'topics', 'takeaway'],
  },
];

describe('new.mjs scaffolder', () => {
  for (const c of cases) {
    test(`${c.kind} creates correctly-named file with valid frontmatter`, () => {
      const proc = run([c.kind, 'Hello World'], base);
      expect(proc.exitCode).toBe(0);
      const path = join(base, c.dir, c.file);
      const { text, keys } = frontmatter(path);
      for (const k of c.keys) expect(keys.has(k)).toBe(true);
      expect(text).toContain('Hello World');
      if (c.kind === 'project') expect(text).toContain(`year: ${year}`);
    });
  }

  test('refuses to overwrite an existing file (exit 1)', () => {
    expect(run(['blog', 'Dupe Post'], base).exitCode).toBe(0);
    const second = run(['blog', 'Dupe Post'], base);
    expect(second.exitCode).toBe(1);
    expect(second.stderr.toString()).toContain('Exists:');
  });

  test('bad kind exits 1', () => {
    const proc = run(['podcast', 'Hello'], base);
    expect(proc.exitCode).toBe(1);
    expect(proc.stderr.toString()).toContain('Usage:');
  });

  test('missing title exits 1', () => {
    const proc = run(['blog'], base);
    expect(proc.exitCode).toBe(1);
    expect(proc.stderr.toString()).toContain('Usage:');
  });
});
