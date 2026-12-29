/*the menu as an outline: an arrow rides the line to the page you point at, or the page you're on and further as you scroll it*/
const outlineList = document.querySelector(".md-nav--primary > .md-nav__list");
const outlineRows = [...outlineList.querySelectorAll("a.md-nav__link, .md-nav__item--section > .md-nav__link")].filter(function (row) { return !row.closest(".md-nav--secondary"); });
const outlinePage = outlineRows.findIndex(function (row) { return row.classList.contains("md-nav__link--active"); });
const outlineKey = "outlinePlace";
const outlineSmooth = 0.18;
const outlineTurn = 0.2;
const outlineReach = 0.7;

outlineList.insertAdjacentHTML("beforeend", `
    <li class="outline-lines-box" role="presentation"><svg class="outline-lines" aria-hidden="true">
        <path class="outline-icon"/><path class="outline-all"/><path class="outline-done"/>
        ${outlineRows.map(function () { return "<rect/>"; }).join("")}
        <polygon points="0,7 6,-7 0,-4 -6,-7"/>
    </svg></li>`);
const outlineSvg = outlineList.querySelector(".outline-lines");
const outlineDone = outlineSvg.querySelector(".outline-done");
const outlineArrow = outlineSvg.querySelector("polygon");
const outlineSquares = [...outlineSvg.querySelectorAll("rect")];

let outlineStops = [];
let outlinePlace = outlinePage;
let outlineAngle = 0;
let isOutlineUp = false;
let hoveredRow = -1;

try {
    const saved = parseFloat(sessionStorage.getItem(outlineKey));
    if (saved >= -1 && saved <= outlineRows.length) outlinePlace = saved;
} catch (error) { }

// draws the line past every row, with a bend where a folder starts or ends
function drawOutline() {
    const box = outlineList.getBoundingClientRect();
    if (!box.width) return;
    const unit = parseFloat(getComputedStyle(outlineList).fontSize) / 13;
    const points = outlineRows.map(function (row) {
        const place = row.getBoundingClientRect();
        const isFile = Boolean(row.closest(".md-nav__item--section .md-nav"));
        return { x: Math.round((isFile ? 22 : 9) * unit) + 0.5, y: Math.round(place.top - box.top + place.height / 2) + 0.5 };
    });
    const last = points[points.length - 1];
    const top = points[0].y - (points[1].y - points[0].y);
    let path = `M${points[0].x} ${points[0].y - 14 * unit}`;
    outlineStops = [];
    points.concat({ x: last.x, y: last.y + 20 * unit }).forEach(function (point, index, all) {
        const before = all[index - 1];
        if (before && before.x !== point.x) path += `L${before.x} ${before.y + 9 * unit}L${point.x} ${point.y - 9 * unit}`;
        path += `L${point.x} ${point.y}`;
        outlineDone.setAttribute("d", path);
        outlineStops.push(outlineDone.getTotalLength());
    });
    outlineSvg.querySelector(".outline-all").setAttribute("d", path);
    outlineSvg.querySelector(".outline-icon").setAttribute("d", [-5, 0, 5].map(function (y) { return `M${3 * unit} ${top + y * unit}h${(y ? 13 : 9) * unit}`; }).join(""));
    outlineSquares.forEach(function (square, index) {
        const side = 6;
        square.setAttribute("x", points[index].x - side / 2);
        square.setAttribute("y", points[index].y - side / 2);
        square.setAttribute("width", side);
        square.setAttribute("height", side);
    });
    outlineLoop.wake();
}

// how far along the line a place is, 1.5 is halfway between the second and the third row
function outlineLength(place) {
    if (place <= 0) return outlineStops[0] * (1 + place);
    const row = Math.min(Math.floor(place), outlineStops.length - 2);
    return outlineStops[row] + (outlineStops[row + 1] - outlineStops[row]) * (place - row);
}

// where the arrow wants to be
function wantedPlace() {
    if (hoveredRow >= 0) return hoveredRow;
    if (outlinePage < 0) return -1;
    const room = document.documentElement.scrollHeight - window.innerHeight;
    return outlinePage + (room > 2 ? clamp(window.scrollY / room) * outlineReach : 0);
}

const outlineLoop = makeLoop(function (now, frames) {
    if (!outlineStops.length) return false;
    const wanted = wantedPlace();
    const isThere = Math.abs(wanted - outlinePlace) < 0.002;
    if (!isThere) isOutlineUp = wanted < outlinePlace;
    outlinePlace = isThere ? wanted : outlinePlace + (wanted - outlinePlace) * glideStep(outlineSmooth, frames);

    const length = outlineLength(outlinePlace);
    const point = outlineDone.getPointAtLength(length);
    const behind = outlineDone.getPointAtLength(length - 3), ahead = outlineDone.getPointAtLength(length + 3);
    const angle = Math.atan2(behind.x - ahead.x, ahead.y - behind.y) * 180 / Math.PI + (isOutlineUp ? 180 : 0);
    const turn = ((angle - outlineAngle + 180) % 360 + 360) % 360 - 180;
    outlineAngle += turn * glideStep(outlineTurn, frames);

    outlineArrow.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${outlineAngle})`);
    outlineDone.style.strokeDasharray = `${length} 9999`;
    outlineSquares.forEach(function (square, index) { square.classList.toggle("is-passed", outlineStops[index] <= length + 0.5); });
    return !isThere || Math.abs(turn) > 0.5;
});

outlineRows.forEach(function (row, index) {
    onMouse(row, "pointerenter", function () { hoveredRow = index; outlineLoop.wake(); });
});
// back to the page you're on once the mouse leaves the menu
onMouse(outlineList, "pointerleave", function () { hoveredRow = -1; outlineLoop.wake(); });

window.addEventListener("scroll", outlineLoop.wake, { passive: true });
// the next page starts the arrow where this one left it
window.addEventListener("pagehide", function () {
    try {
        sessionStorage.setItem(outlineKey, outlinePlace);
    } catch (error) { }
});
pageShown.then(function () {
    new ResizeObserver(drawOutline).observe(outlineList);
    document.fonts.ready.then(drawOutline);
});
