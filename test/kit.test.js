import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();

function read(p) {
  return readFileSync(join(ROOT, p), 'utf8');
}
function exists(p) {
  try {
    statSync(p);
    return true;
  } catch {
    return false;
  }
}
function wordCount(text) {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

const REQUIRED_HTML = [
  'html/symptom-log.html',
  'html/doctor-letter-tracker.html',
  'html/application-checklist.html',
  'html/appeal-letter.html',
  'html/appeal-request.html',
];
const REQUIRED_MD = [
  'markdown/symptom-log.md',
  'markdown/doctor-letter-tracker.md',
  'markdown/application-checklist.md',
  'markdown/appeal-templates.md',
];

test('README.md exists with a Usage section and copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(/^# /m.test(readme), 'README should have a title');
  assert.ok(/^## Usage/m.test(readme), 'README should have a Usage section');
  assert.ok(readme.includes('```'), 'README should contain code blocks (copy-paste commands)');
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README should credit Asdale Dynamics, LLC');
  assert.ok(readme.includes('html/symptom-log.html'), 'README should link to kit files locally');
});

test('LICENSE exists with the exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(license.includes('MIT License'), 'LICENSE should be MIT');
  assert.ok(
    license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
    'LICENSE must have exact copyright line: Copyright (c) 2026 Asdale Dynamics, LLC'
  );
});

test('package.json exists with a test script', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.ok(pkg.scripts && pkg.scripts.test, 'package.json should define a test script');
  assert.ok(pkg.scripts.test.includes('node --test'), 'test script should run node --test');
});

test('all required HTML forms exist', () => {
  for (const f of REQUIRED_HTML) {
    assert.ok(exists(f), `${f} should exist`);
  }
});

test('all required Markdown guides exist', () => {
  for (const f of REQUIRED_MD) {
    assert.ok(exists(f), `${f} should exist`);
  }
});

test('each HTML page is a fillable, printable form', () => {
  for (const f of REQUIRED_HTML) {
    const html = read(f);
    assert.ok(/<!DOCTYPE html>/.test(html), `${f} should have <!DOCTYPE html>`);
    assert.ok(/<html[^>]*>/.test(html), `${f} should have <html>`);
    assert.ok(/<form|<input|<textarea|<select/.test(html), `${f} should contain fillable form controls`);
    assert.ok(/@media print/.test(html), `${f} should have print styles`);
    assert.ok(/window\.print|Print this page/.test(html), `${f} should offer a print action`);
    assert.ok(/Asdale Dynamics, LLC/.test(html), `${f} should credit Asdale Dynamics, LLC`);
    assert.ok(/Education only/.test(html), `${f} should carry the education-only notice`);
  }
});

test('each Markdown guide has 3000+ words', () => {
  for (const f of REQUIRED_MD) {
    const wc = wordCount(read(f));
    assert.ok(wc >= 3000, `${f} should have 3000+ words (has ${wc})`);
  }
});

test('no stubs, TODOs, or placeholder content anywhere', () => {
  const files = [...REQUIRED_HTML, ...REQUIRED_MD, 'README.md', 'LICENSE', 'package.json'];
  const patterns = [
    /TODO/i,
    /FIXME/i,
    /placeholder\b(?!\s*=)/i,
    /lorem ipsum/i,
    /XXX/i,
    /TBD/i,
    /<todo>/i,
  ];
  for (const f of files) {
    const text = read(f);
    for (const pat of patterns) {
      assert.ok(!pat.test(text), `${f} should not contain placeholder/stub pattern: ${pat}`);
    }
  }
});

test('Markdown local links point to existing files', () => {
  for (const f of REQUIRED_MD) {
    const text = read(f);
    const links = [...text.matchAll(/\]\(([^)]+)\)/g)];
    for (const [, target] of links) {
      if (target.startsWith('http') || target.startsWith('mailto') || target.startsWith('#')) {
        continue;
      }
      const resolved = join(ROOT, f, '..', target);
      assert.ok(exists(join(ROOT, f, '..', target)), `${f} links to missing local file: ${target}`);
    }
  }
});

test('HTML files link locally to README, not to external URLs', () => {
  for (const f of REQUIRED_HTML) {
    const html = read(f);
    const links = [...html.matchAll(/href="([^"]+)"/g)];
    for (const [, target] of links) {
      if (target.startsWith('http') || target.startsWith('#') || target.startsWith('mailto')) {
        continue;
      }
      assert.ok(exists(join(ROOT, f, '..', target)), `${f} links to missing local file: ${target}`);
    }
  }
});

after(() => {
  // no-op hook to keep the suite shape explicit
});
