/*draws the diagrams with mermaid (12.4.1 from npm, MIT), only when assets/diagrams.py didn't do it during the build*/
const diagramLibrary = "/assets/mermaid.min.js"; // the dutch pages use the same one
const isDiagramNarrow = window.matchMedia("(max-width: 44.984375em)").matches;
let diagramsReady = null;

// the colours are the ones of the page, so they change along with the theme
const diagramStyle = `
.node, .node * { filter: none !important; }
.node :is(rect, circle, path, polygon), .node[data-look] :is(rect, circle, path, polygon) { fill: var(--surface); stroke: var(--line-color); }
.label, .nodeLabel, .edgeLabel, .edgeLabel p { color: var(--foreground); font-family: var(--md-text-font-family); }
.label foreignObject { overflow: visible; line-height: normal; }
.edgeLabel, .edgeLabel p, .labelBkg { background-color: var(--background); }
.flowchart-link { stroke: var(--foreground); }
.marker, .marker path { fill: var(--foreground); stroke: var(--foreground); }`;

function loadDiagrams() {
    diagramsReady = diagramsReady || new Promise(function (resolve, reject) {
        const script = document.createElement("script");
        script.src = diagramLibrary;
        script.addEventListener("load", resolve);
        script.addEventListener("error", reject);
        document.head.append(script);
    }).then(function () {
        mermaid.initialize({ startOnLoad: false, theme: "default", themeCSS: diagramStyle });
    });
    return diagramsReady;
}

// without the library its text stays
function drawDiagram(box, index) {
    // on phones from top to bottom, or the words get too small to read
    const text = box.textContent.replace("flowchart LR", isDiagramNarrow ? "flowchart TB" : "flowchart LR");
    loadDiagrams().then(function () { return mermaid.render("diagram-" + index, text); }).then(function (drawn) {
        const picture = document.createElement("div");
        picture.className = "diagram";
        // apart from the page, so the styles of the text stay out
        picture.attachShadow({ mode: "open" }).innerHTML = drawn.svg;
        box.replaceWith(picture);
    }, function () { });
}

const diagrams = [...document.querySelectorAll("pre.diagram")];
const diagramObserver = new IntersectionObserver(function (entries) {
    entries.filter(function (entry) { return entry.isIntersecting; }).forEach(function (entry) {
        diagramObserver.unobserve(entry.target);
        drawDiagram(entry.target, diagrams.indexOf(entry.target));
    });
}, { rootMargin: "100%" });
diagrams.forEach(function (box) { diagramObserver.observe(box); });
