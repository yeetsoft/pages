# Imprint

Design a book cover and export pdf.

Pure web app, just open `index.html` in a browser. Safari, if you want to use HEIC files.


The size menu has a Hardcover template (the default) and a Paperback size: trim width and height in inches, spine in inches, with trim, fold and safe lines drawn over the cover. A link such as `index.html#paperback=6x9&spine=0.7800` opens Imprint at that paperback size. A picture the shape of the whole cover (within 1 %, bleed included) is placed full size under everything else; any other picture is placed at most 70 % of the front.

## A picture handed over

Endpaper's "Open in Imprint" opens `#hand=<id>&paperback=…&spine=…`. Imprint takes the picture from the hand-over (`projects/hand-over`, borrowed through `uses`) and puts it on the cover as a dropped one, and `hand=` leaves the address at once (`src/hand.js`). A picture can be taken once: a reload, or the same address opened again, says so and opens the cover at that size without it. The GitHub Pages mirror has no `../hand-over/hand-over.js`, so Imprint there takes no hand-over and works as before.

## Tests

`node --test` from this folder.
