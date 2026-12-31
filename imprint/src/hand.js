// A picture handed over from another page: Endpaper's "Open in Imprint" leaves the cover with the
// hand-over (projects/hand-over), and it goes on the cover here as a dropped picture does. The
// address is read and cleared by the hand-over itself.
//
//   ImprintHandFactory().take(handOver, { add, say, history });   // once, at the start
//
// `handOver` is the page's YeetSoftHandOver, or nothing where its script did not load, as on the
// GitHub Pages mirror. `add` takes a File, `say` a line to show, `history` is the window's.
//
// A reload has no `hand=` left to find, so the history entry is marked when a picture is taken. A
// reload keeps that mark, and says why the picture is no longer there.
// No DOM, no clock, no storage, no randomness; it closes over nothing.
function ImprintHandFactory() {
  'use strict';

  const GONE = 'This was handed over once already, or more than an hour ago. Open the file here instead.';
  const BROKEN = 'This hand-over could not be read. Open the file here instead.';

  /** Resolves once an item, if there is one, has been added or its failure said. */
  async function take(handOver, page) {
    if (!handOver) return;
    const taken = Boolean(page.history.state && page.history.state.handed);
    let item;
    try {
      item = await handOver.take('imprint');
    } catch (err) {
      page.say(err && err.code === 'gone' ? GONE : BROKEN);
      return;
    }
    if (item) {
      page.history.replaceState({ handed: true }, '');
      page.add(new File([item.data], item.name, { type: item.type }));
    } else if (taken) {
      page.say(GONE);
    }
  }

  return { take, GONE, BROKEN };
}

if (typeof module !== 'undefined' && module.exports) module.exports = ImprintHandFactory();
