'use strict';
// How index.html takes a handed-over picture: read as text, since the page is one inline script.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const at = (text) => {
  const i = html.indexOf(text);
  assert.notEqual(i, -1, text);
  return i;
};

test('the hand-over and src/hand.js load, in that order, before the inline script', () => {
  const inline = at('<script>');
  assert.ok(at('<script src="../hand-over/hand-over.js"></script>') < at('<script src="src/hand.js"></script>'));
  assert.ok(at('<script src="src/hand.js"></script>') < inline);
});

test('the picture is taken before the address is read for the size', () => {
  assert.ok(at('ImprintHandFactory().take(window.YeetSoftHandOver,') < at('parseFragment(location.hash)'));
  assert.match(html, /add: \(f\) => addImageFromFile\(f\),/);
  assert.match(html, /history: window\.history,/);
});

test('the note is a hidden status line', () => {
  at('<div id="handNote" role="status" hidden></div>');
});

test('the page uses the hand-over only through src/hand.js, which allows for it being missing', () => {
  // The GitHub Pages mirror has no hand-over script, so nothing else may reach into it.
  assert.equal(html.split('YeetSoftHandOver').length - 1, 1);
});
