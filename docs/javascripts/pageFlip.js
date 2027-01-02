/*the squares that slide over the page when you go to another one, with the ds logo in the middle*/
const coverTime = 260;
const uncoverTime = 380;
const pixelSize = 16;
const looseEdge = 0.2; // how much of the screen the loose squares are
const flipSteps = 24;
const logoDetail = 16; // pixels per square of the logo
const pageDrawn = Promise.resolve(); // nothing here needs time to draw

let pageFlip = null;

// a colour from the stylesheet
function coverColor(name) {
    return getComputedStyle(htmlElement).getPropertyValue(name).trim();
}

function makePicture(className, width, height) {
    const picture = document.createElement("canvas");
    picture.className = className;
    picture.width = width;
    picture.height = height;
    return picture;
}

// a pixel for every square, with loose ones along the side that moves over the page
function makeSheet(columns, rows, edge, square, isLeavingPage) {
    const sheet = makePicture("flip-sheet", columns, rows + edge), context = sheet.getContext("2d");
    context.fillStyle = coverColor("--cover");
    for (let row = 0; row < rows + edge; row++) {
        const depth = isLeavingPage ? row : rows + edge - 1 - row;
        for (let column = 0; column < columns; column++) {
            if (depth >= edge || Math.random() < (depth + 1) / (edge + 1)) context.fillRect(column, row, 1, 1);
        }
    }
    sheet.style.height = (rows + edge) * square + "px";
    return sheet;
}

function makeLogo(columns, rows) {
    const squares = logoSquares(columns, rows);
    const left = squares[0].column, top = squares[0].row, wide = columns - left * 2, tall = squares[squares.length - 1].row - top + 1;
    const logo = makePicture("flip-logo", wide * logoDetail, tall * logoDetail), context = logo.getContext("2d");
    logo.style.cssText = `left: ${left / columns * 100}%; top: ${top / rows * 100}%; width: ${wide / columns * 100}%; height: ${tall / rows * 100}%`;
    context.fillStyle = coverColor("--foreground");
    squares.forEach(function (square) {
        const side = square.side * logoDetail, gap = (logoDetail - side) / 2;
        context.fillRect((square.column - left) * logoDetail + gap, (square.row - top) * logoDetail + gap, side, side);
    });
    return logo;
}

// one sheet slides up over the page or away from it, the logo in it stays in its place
function flipPage(isLeavingPage, time) {
    const logo = makeBox("flip-place"), solid = makeBox("flip-solid", "", logo);
    dropFlip();
    pageFlip = makeBox("page-flip", "", solid);
    document.body.append(pageFlip);
    // the logo and the cover have the same squares, the cover has more of them on a phone
    const columns = Math.ceil(window.innerWidth / pixelSize), logoRows = Math.ceil(logo.offsetHeight / pixelSize), square = logo.offsetHeight / logoRows;
    const rows = Math.ceil(pageFlip.offsetHeight / square), edge = Math.ceil(rows * looseEdge), sheet = makeSheet(columns, rows, edge, square, isLeavingPage);
    logo.append(makeLogo(columns, logoRows));
    solid.style.height = rows * square + "px";
    pageFlip.prepend(sheet);

    // whole squares at a time, fast at once so a press never feels late
    function slide(element, start, side) {
        return element.animate(Array.from({ length: flipSteps + 1 }, function (nothing, step) {
            const left = 1 - step / flipSteps, moved = Math.round((rows + edge) * (1 - left * left));
            return { transform: `translateY(${side * square * (start - moved)}px)`, easing: "step-end" };
        }), { duration: time, fill: "both" }).finished;
    }
    const start = isLeavingPage ? rows + edge : 0;
    return Promise.all([slide(sheet, isLeavingPage ? rows : 0, 1), slide(solid, start, 1), slide(logo, start, -1)]);
}

function dropFlip() {
    if (pageFlip) pageFlip.remove();
    pageFlip = null;
}
