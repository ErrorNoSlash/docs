/*runs before the page is drawn: https, preloader or transition, and the saved theme*/
if (location.protocol === "http:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
    location.replace("https://" + location.host + location.pathname + location.search + location.hash);
}

try {
    const html = document.documentElement;
    const pageUrl = new URL(location.href);
    const navigation = performance.getEntriesByType("navigation")[0];

    if (pageUrl.searchParams.get("via") === "curtain") {
        html.classList.add("is-arriving");
        pageUrl.searchParams.delete("via");
        history.replaceState(history.state, "", pageUrl.pathname + pageUrl.search + pageUrl.hash);
    }
    if (navigation && navigation.type === "back_forward") html.classList.add("has-loaded");
    if (window.name === "preloaderSeen" || sessionStorage.getItem("preloaderSeen")) html.classList.add("has-loaded");
    if (sessionStorage.getItem("pageTransition")) html.classList.add("is-arriving");
    if (localStorage.getItem("preloaderSeen")) html.classList.add("has-loaded");
} catch (error) { }

// decides if the page starts covered
{
    const list = document.documentElement.classList;
    if (!list.contains("has-loaded") && !list.contains("is-arriving")) list.add("is-loading");
    if (list.contains("is-loading") || list.contains("is-arriving")) list.add("is-covered");
}

try {
    const saved = JSON.parse(localStorage.getItem(new URL(document.currentScript.dataset.root, location).pathname + ".__palette"));
    if (saved && saved.color.scheme === "default") document.documentElement.dataset.theme = "light";
} catch (error) { }

// the squares of the ds logo in the page transition, smaller towards the bottom
function logoSquares(columns, rows) {
    const blocks = ["1111...1111", "11.11.11...", "11..1.1111.", "11..1..1111", "11..1....11", "1111..1111."];
    const size = Math.max(Math.round(Math.min(columns * 0.25 / 11, rows * 0.26 / 6)), 1);
    const left = Math.round((columns - 11 * size) / 2), top = Math.round((rows - 6 * size) / 2);
    const squares = [];
    for (let row = 0; row < 6 * size; row++) {
        for (let column = 0; column < 11 * size; column++) {
            if (blocks[Math.floor(row / size)][Math.floor(column / size)] !== "1") continue;
            squares.push({ column: left + column, row: top + row, side: 0.94 - 0.5 * row / (6 * size - 1) });
        }
    }
    return squares;
}

// the css shows the logo until pageTransition.js takes over
if (document.documentElement.classList.contains("is-arriving")) {
    const columns = Math.ceil(window.innerWidth / 16), rows = Math.ceil(window.innerHeight / 16);
    const color = document.documentElement.dataset.theme === "light" ? "%231a1a1a" : "%23ececec";
    const path = logoSquares(columns, rows).map(function (square) {
        const gap = (1 - square.side) / 2;
        return `M${(square.column + gap).toFixed(3)} ${(square.row + gap).toFixed(3)}h${square.side.toFixed(3)}v${square.side.toFixed(3)}h-${square.side.toFixed(3)}z`;
    }).join("");
    const picture = `%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${columns} ${rows}' preserveAspectRatio='none'%3E%3Cpath fill='${color}' d='${path}'/%3E%3C/svg%3E`;
    document.documentElement.style.setProperty("--logo", `url("data:image/svg+xml,${picture}")`);
}

// iphones only show a pressed button when something listens for touches
document.addEventListener("touchstart", function () { }, { passive: true });
