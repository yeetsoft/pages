'use strict';
// A picture handed over from another page: src/hand.js against a fake hand-over.
const test = require('node:test');
const assert = require('node:assert/strict');
const Hand = require('../src/hand.js');

// The window's history for one entry: its state, which a reload keeps.
function entry() {
  const history = { state: null, replaceState(state) { history.state = state; } };
  return history;
}

function page(history = entry()) {
  const added = [];
  const said = [];
  return { added, said, history, add: (file) => { added.push(file); }, say: (line) => said.push(line) };
}

const item = { name: 'endpaper-cover-6x9.png', type: 'image/png', data: new Blob([new Uint8Array([137])]) };

const handOver = (take) => ({ take });

test('an item reaches add as a picture file, under its name', async () => {
  const p = page();
  const asked = [];
  const data = new Blob([new Uint8Array([137, 80, 78, 71])], { type: 'image/png' });
  await Hand.take(handOver(async (folder) => {
    asked.push(folder);
    return { name: 'endpaper-cover-6x9.png', type: 'image/png', data };
  }), p);
  assert.deepEqual(asked, ['imprint']);
  assert.equal(p.added.length, 1);
  const file = p.added[0];
  assert.ok(file instanceof File);
  assert.equal(file.name, 'endpaper-cover-6x9.png');
  assert.equal(file.type, 'image/png');
  assert.deepEqual([...new Uint8Array(await file.arrayBuffer())], [137, 80, 78, 71]);
  assert.deepEqual(p.said, []);
});

test('the hand-over is asked before anything is waited for, so the address is cleared at once', () => {
  let asked = false;
  Hand.take(handOver(async () => { asked = true; return null; }), page());
  assert.equal(asked, true);
});

test('with nothing handed over, nothing is added or said', async () => {
  const p = page();
  await Hand.take(handOver(async () => null), p);
  assert.deepEqual(p.added, []);
  assert.deepEqual(p.said, []);
});

test('a reload after a picture was taken says it was handed over already', async () => {
  const history = entry();
  await Hand.take(handOver(async () => item), page(history));
  // The reload: the address has no hand= by now, so there is nothing to take.
  const again = page(history);
  await Hand.take(handOver(async () => null), again);
  assert.deepEqual(again.said, [Hand.GONE]);
  assert.deepEqual(again.added, []);
});

test('a hand-over already taken, or too old, says so', async () => {
  const p = page();
  await Hand.take(handOver(async () => { throw Object.assign(new Error('gone'), { code: 'gone' }); }), p);
  assert.deepEqual(p.said, ['This was handed over once already, or more than an hour ago. Open the file here instead.']);
  assert.deepEqual(p.added, []);
});

test('any other failure says it could not be read', async () => {
  for (const code of ['broken', 'elsewhere']) {
    const p = page();
    await Hand.take(handOver(async () => { throw Object.assign(new Error(code), { code }); }), p);
    assert.deepEqual(p.said, ['This hand-over could not be read. Open the file here instead.'], code);
    assert.deepEqual(p.added, []);
  }
});

test('where the hand-over script did not load, nothing is added or said', async () => {
  const p = page();
  await Hand.take(undefined, p);
  assert.deepEqual(p.added, []);
  assert.deepEqual(p.said, []);
});
