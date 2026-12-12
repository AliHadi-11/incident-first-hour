'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const source = html.match(/<script id="handoff-core">([\s\S]*?)<\/script>/)[1];
const api = vm.runInNewContext(source + '\nHandoff');
test('safe inputs and checked items reach the export', () => {
  const markdown = api.build({summary:'An alert was reported.', owner:'On-call team'}, ['lead']);
  assert.match(markdown, /An alert was reported/);
  assert.match(markdown, /On-call team/);
  assert.match(markdown, /\[x\] Identify/);
  assert.match(markdown, /\[ \] Record known impact/);
});
test('common sensitive formats are removed', () => {
  const supplied = 'tester@example.test https://example.test/secret 192.0.2.123 password: "sample only"';
  const output = api.redact(supplied);
  for (const cleartext of ['tester@','http','192.0.2.123','sample only']) assert.ok(!output.includes(cleartext));
  assert.match(output, /value removed/);
});
test('private key markers redact the entire block even if malformed', () => {
  const supplied = '-----BEGIN PRIVATE KEY-----\nfictional test content';
  assert.equal(api.redact(supplied), '[private key removed]');
});
test('markdown fencing cannot be escaped by embedded backticks', () => {
  const ticks = String.fromCharCode(96);
  const input = ticks.repeat(4) + '\n<a href="javascript:demo">untrusted</a>';
  assert.ok(api.build({summary:input}).includes(ticks.repeat(5) + '\n' + input + '\n' + ticks.repeat(5)));
});
test('blank values and unsupported inputs are safe', () => {
  assert.match(api.build({summary:false}), /Not recorded/);
  assert.equal(api.redact('a\r\nb\u0000'), 'a\nb');
});
test('both inline scripts parse and the page blocks network connections', () => {
  const scripts = [...html.matchAll(/<script(?: [^>]+)?>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 2);
  for (const [,script] of scripts) assert.doesNotThrow(() => new vm.Script(script));
  assert.match(html, /connect-src 'none'/);
  assert.doesNotMatch(html, /localStorage|sessionStorage|XMLHttpRequest|fetch\(/);
});
