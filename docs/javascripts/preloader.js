/*the tiles that fill in while the page loads, once per browser*/
const preloaderSeenKey = "tilesSeen";
const tilesShortSide = 7;
const tileFill = 0.04;
const tilesTime = 900;

// every tile knows when it fills, and when it goes: from the bottom left
function makeTiles() {
    const width = window.innerWidth, height = window.innerHeight, ratio = window.devicePixelRatio || 1;
    const cell = Math.min(width, height) / tilesShortSide;
    const columns = Math.max(Math.round(width / cell), 1), rows = Math.max(Math.round(height / cell), 1);
    // whole pixels of the screen, so there are no lines between the tiles
    function edge(number, count, size) { return Math.round(number * size / count * ratio) / ratio; }
    return Array.from({ length: columns * rows }, function (nothing, index) {
        const column = index % columns, row = Math.floor(index / columns);
        const left = edge(column, columns, width), top = edge(row, rows, height);
        const element = makeBox("", `left: ${left}px; top: ${top}px; width: ${edge(column + 1, columns, width) - left}px; height: ${edge(row + 1, rows, height) - top}px`);
        return { element: element, start: Math.random() * (1 - tileFill), wait: (column / Math.max(columns - 1, 1) + (rows - 1 - row) / Math.max(rows - 1, 1)) / 2 * 0.55 };
    });
}

async function playPreloader() {
    const tiles = makeTiles(), cover = makeBox("preloader", "", ...tiles.map(function (tile) { return tile.element; }));
    document.body.append(cover);
    // the page gets ready under it, so nothing has to start when the tiles go
    htmlElement.classList.remove("is-loading");

    await playLoading(function (steps, time, timeOf) {
        const from = steps[0], to = steps[steps.length - 1];
        tiles.forEach(function (tile) {
            if (tile.start < from || tile.start >= to) return;
            const start = timeOf(tile.start);
            playWithin(tile.element, { opacity: 0 }, { opacity: 1 }, time, start, timeOf(tile.start + tileFill) - start, "linear");
        });
    });
    rememberPreloader(preloaderSeenKey);

    const moves = tiles.map(function (tile) {
        return playWithin(tile.element, { transform: "scale(1)" }, { transform: "scale(0)" }, tilesTime, tilesTime * tile.wait, tilesTime * 0.45, "cubic-bezier(0.65, 0, 0.35, 1)");
    });
    cover.classList.add("is-leaving");
    setTimeout(showPage, tilesTime * 0.35);
    await Promise.all(moves);
    cover.remove();
}

if (htmlElement.classList.contains("is-loading")) playPreloader();
else rememberPreloader(preloaderSeenKey);
