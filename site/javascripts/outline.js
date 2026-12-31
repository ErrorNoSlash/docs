/*an arrow rides the line of the menu to the page you point at*/
const outlineList = document.querySelector(".md-nav--primary > .md-nav__list");
const outlineRows = [...outlineList.querySelectorAll("a.md-nav__link, .md-nav__item--section > .md-nav__link")].filter(function (row) { return !row.closest(".md-nav--secondary"); });
const outlinePage = outlineRows.findIndex(function (row) { return row.classList.contains("md-nav__link--active"); });
const outlineKey = "outlinePlace";
const outlineSmooth = 0.18;
const outlineTurn = 0.2;
const outlineRest = 350;
const outlineSquare = 6;

outlineList.insertAdjacentHTML("beforeend", `
    <li class="outline-lines-box" role="presentation"><svg class="outline-lines" aria-hidden="true">
        <path class="outline-icon"/><path class="outline-all"/><path class="outline-done"/><g></g>
    </svg><span class="outline-arrow" aria-hidden="true"></span></li>`);
const outlineBox = outlineList.querySelector(".outline-lines-box");
const outlineSvg = outlineBox.querySelector(".outline-lines");
const outlineDone = outlineSvg.querySelector(".outline-done");
const outlineArrow = outlineBox.querySelector(".outline-arrow");

let outlineSquares = [];
let outlineStops = [];
let outlineCorners = [];
let outlinePassed = -1;
let drawnLength = -1;
let drawnAngle = 0;
let outlinePlace = outlinePage;
let outlineAngle = 0;
let isOutlineUp = false;
let hoveredRow = -1;
let isPointing = false;
let pointTimer = 0;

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
    const top = points[0].y - (points[1].y - points[0].y);
    outlineCorners = [{ x: points[0].x, y: points[0].y - 14 * unit, length: 0 }];
    outlineStops = [];
    function addCorner(x, y) {
        const before = outlineCorners[outlineCorners.length - 1];
        outlineCorners.push({ x: x, y: y, length: before.length + Math.hypot(x - before.x, y - before.y) });
    }
    points.forEach(function (point, index, all) {
        const before = all[index - 1];
        if (before && before.x !== point.x) {
            addCorner(before.x, before.y + 9 * unit);
            addCorner(point.x, point.y - 9 * unit);
        }
        addCorner(point.x, point.y);
        outlineStops.push(outlineCorners[outlineCorners.length - 1].length);
    });
    const path = "M" + outlineCorners.map(function (corner) { return `${corner.x} ${corner.y}`; }).join("L");
    outlineDone.setAttribute("d", path);
    outlinePassed = -1;
    drawnLength = -1;
    outlineSvg.querySelector(".outline-all").setAttribute("d", path);
    outlineSvg.querySelector(".outline-icon").setAttribute("d", [-5, 0, 5].map(function (y) { return `M${3 * unit} ${top + y * unit}h${(y ? 13 : 9) * unit}`; }).join(""));
    outlineSvg.lastElementChild.innerHTML = points.map(function (point) { return `<rect x="${point.x - outlineSquare / 2}" y="${point.y - outlineSquare / 2}" width="${outlineSquare}" height="${outlineSquare}"/>`; }).join("");
    outlineSquares = [...outlineSvg.querySelectorAll("rect")];
    outlineLoop.wake();
}

// how far along the line a place is, 1.5 is halfway between the second and the third row
function outlineLength(place) {
    if (place <= 0) return outlineStops[0] * (1 + place);
    const row = Math.min(Math.floor(place), outlineStops.length - 2);
    return outlineStops[row] + (outlineStops[row + 1] - outlineStops[row]) * (place - row);
}

// a point on the line
function outlinePoint(length) {
    let index = outlineCorners.findIndex(function (corner) { return corner.length >= length; });
    if (index < 1) index = index ? outlineCorners.length - 1 : 1;
    const from = outlineCorners[index - 1], to = outlineCorners[index];
    const amount = clamp((length - from.length) / (to.length - from.length));
    return { x: from.x + (to.x - from.x) * amount, y: from.y + (to.y - from.y) * amount };
}

function pointAtRow() {
    isPointing = true;
    outlineLoop.wake();
}

const outlineLoop = makeLoop(function (now, frames) {
    if (!outlineStops.length) return false;
    const wanted = hoveredRow >= 0 ? hoveredRow : outlinePage;
    const isThere = Math.abs(wanted - outlinePlace) < 0.008;
    if (!isThere) {
        isOutlineUp = wanted < outlinePlace;
        // it points at the name once it has been still for a moment
        isPointing = false;
        clearTimeout(pointTimer);
        pointTimer = setTimeout(pointAtRow, outlineRest);
    }
    outlinePlace = isThere ? wanted : outlinePlace + (wanted - outlinePlace) * glideStep(outlineSmooth, frames);

    const length = outlineLength(outlinePlace);
    const point = outlinePoint(length);
    const behind = outlinePoint(length - 3), ahead = outlinePoint(length + 3);
    const angle = isPointing ? -90 : Math.atan2(behind.x - ahead.x, ahead.y - behind.y) * 180 / Math.PI + (isOutlineUp ? 180 : 0);
    const turn = ((angle - outlineAngle + 180) % 360 + 360) % 360 - 180;
    const isTurned = Math.abs(turn) < 2;
    outlineAngle += isTurned ? turn : turn * glideStep(outlineTurn, frames);

    // smaller steps than this are not visible
    if (Math.abs(length - drawnLength) < 0.3 && outlineAngle === drawnAngle) return !isThere;
    drawnLength = length;
    drawnAngle = outlineAngle;
    outlineArrow.style.transform = `translate(${point.x}px, ${point.y}px) rotate(${outlineAngle}deg)`;
    outlineDone.style.strokeDasharray = `${length} 9999`;
    const passed = outlineStops.filter(function (stop) { return stop <= length + 0.5; }).length;
    if (passed !== outlinePassed) {
        outlinePassed = passed;
        outlineSquares.forEach(function (square, index) { square.classList.toggle("is-passed", index < passed); });
    }
    return !isThere || !isTurned;
});

outlineRows.forEach(function (row, index) {
    onMouse(row, "pointerenter", function () { hoveredRow = index; outlineLoop.wake(); });
});
// back to the page you're on once the mouse leaves the menu
onMouse(outlineList, "pointerleave", function () { hoveredRow = -1; outlineLoop.wake(); });

// the next page starts the arrow where this one left it
window.addEventListener("pagehide", function () {
    try {
        sessionStorage.setItem(outlineKey, outlinePlace);
    } catch (error) { }
});
pageShown.then(function () {
    new ResizeObserver(drawOutline).observe(outlineList);
    document.fonts.ready.then(drawOutline);
    pointTimer = setTimeout(pointAtRow, outlineRest);
});
