/*the tiles that fill in while the page loads, once per browser*/
const htmlElement = document.documentElement;
const cover = document.querySelector("#cover");
const coverContext = cover.getContext("2d");
const uncoverTime = 900;
let tellPageShown = null;
const pageShown = new Promise(function (resolve) { tellPageShown = resolve; });

const coverNumber = document.querySelector("#cover-number");
const coverDigits = coverNumber.querySelector("span");
const preloaderSeenKey = "preloaderSeen";
const loadTime = 2200;
const maximumTime = 4000;
const tilesShortSide = 7;
const tileFillTime = 0.04;
let tileOrder = [];
let isPageLoaded = document.readyState === "complete";

window.addEventListener("load", function () { isPageLoaded = true; });

// never shows it again in this browser
function rememberPreloader() {
    window.name = preloaderSeenKey;
    try {
        sessionStorage.setItem(preloaderSeenKey, "true");
    } catch (error) { }
    try {
        localStorage.setItem(preloaderSeenKey, "true");
    } catch (error) { }
}

// makes the canvas as sharp as the screen
function sizeCover() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(window.innerWidth * ratio), height = Math.round(window.innerHeight * ratio);
    if (cover.width !== width || cover.height !== height) {
        cover.width = width;
        cover.height = height;
    }
    return { width: width, height: height };
}

// a colour from the stylesheet
function coverColor(name) {
    return getComputedStyle(htmlElement).getPropertyValue(name).trim();
}

// takes the cover away, then tells the other scripts that the page can be seen
function uncoverPage(draw) {
    draw(0);
    htmlElement.classList.remove("is-loading");
    playFor(uncoverTime, draw, function () { cover.classList.remove("is-covering"); });
    setTimeout(tellPageShown, uncoverTime * 0.35);
}

// how far a value is between two others, 0 to 1
function part(value, from, to) {
    return clamp((value - from) / (to - from));
}

// one moment of the tiles: how many are filled and how far they are gone
function drawTiles(filled, gone, ink, paper) {
    const size = sizeCover(), width = size.width, height = size.height;
    const cell = Math.min(width, height) / tilesShortSide;
    const columns = Math.max(Math.round(width / cell), 1), rows = Math.max(Math.round(height / cell), 1);
    if (tileOrder.length !== columns * rows) {
        tileOrder = Array.from({ length: columns * rows }, function () { return Math.random() * (1 - tileFillTime); });
    }

    coverContext.globalAlpha = 1;
    coverContext.clearRect(0, 0, width, height);
    if (paper) {
        coverContext.fillStyle = paper;
        coverContext.fillRect(0, 0, width, height);
    }
    coverContext.fillStyle = ink;
    tileOrder.forEach(function (own, index) {
        const alpha = part(filled, own, own + tileFillTime);
        if (!alpha) return;
        const column = index % columns, row = Math.floor(index / columns);
        const wait = (column / Math.max(columns - 1, 1) + (rows - 1 - row) / Math.max(rows - 1, 1)) / 2 * 0.55;
        const side = 1 - easeInOut(part(gone, wait, wait + 0.45));
        const left = Math.round(column * width / columns), right = Math.round((column + 1) * width / columns);
        const top = Math.round(row * height / rows), bottom = Math.round((row + 1) * height / rows);
        coverContext.globalAlpha = alpha;
        coverContext.fillRect(left + (right - left) * (1 - side) / 2, top + (bottom - top) * (1 - side) / 2, (right - left) * side, (bottom - top) * side);
    });
}

// loading comes in pieces: size, start and length
const loadPieces = [[0.9, 0, 0.2], [0.5, 0.12, 0.1], [1.4, 0.24, 0.22], [0.6, 0.42, 0.12], [1.2, 0.5, 0.2], [0.8, 0.68, 0.14], [0.6, 0.88, 0.12]];
const loadTotal = loadPieces.reduce(function (sum, piece) { return sum + piece[0]; }, 0);

// how much is loaded at a moment, 0 to 1
function loadedAt(time) {
    if (time >= 1) return 1;
    return loadPieces.reduce(function (sum, piece) {
        return sum + piece[0] * easeInOut(part(time, piece[1], piece[1] + piece[2]));
    }, 0) / loadTotal;
}

// counts to 100 and waits at 95 until the page is loaded
function playPreloader() {
    const start = performance.now();
    const ink = coverColor("--foreground"), paper = coverColor("--background");
    let progress = 0;

    const loop = makeLoop(function (now, frames) {
        const isReady = isPageLoaded || now - start >= maximumTime;
        const wanted = Math.min(loadedAt((now - start) / loadTime), isReady ? 1 : 0.95);
        progress = Math.max(progress, Math.min(wanted, progress + frames * 0.03));
        drawTiles(progress, 0, ink, paper);
        coverDigits.textContent = Math.round(progress * 100);
        if (progress < 1) return true;
        rememberPreloader();
        coverNumber.classList.remove("is-counting");
        uncoverPage(function (amount) { drawTiles(1, amount, ink); });
        return false;
    });

    drawTiles(0, 0, ink, paper);
    cover.classList.add("is-covering");
    coverNumber.classList.add("is-counting");
    loop.wake();
}

if (!htmlElement.classList.contains("is-loading")) {
    rememberPreloader();
    tellPageShown();
} else {
    playPreloader();
}
