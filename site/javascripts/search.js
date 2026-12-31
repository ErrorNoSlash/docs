/*the look of the search panel, put inside the shadow root of zensical*/
const searchLook = `
    /* the site's own cursor in here too */
    *:not(input) {
        cursor: var(--site-cursor, auto) !important;
    }

    /* the sizes and font of the panel */
    dialog[aria-label="Search"] {
        --font-family: var(--font-display);
        --border-radius-2: 0;
    }

    /* the panel stands where the search button of the page is, its size comes from placePanel */
    dialog {
        transition-duration: 1.2s !important;
    }

    /* a browser may take a closed window away at once (firefox does), it stays until the drop is a button again */
    dialog.is-closing {
        display: flex !important;
        pointer-events: none !important;
    }

    dialog > div:last-child {
        top: var(--panel-top, 12px) !important;
        left: var(--panel-left, 12px) !important;
        width: var(--panel-width, 600px) !important;
        height: auto !important;
        max-height: calc(100dvh - var(--panel-top, 12px) - 16px) !important;
        overflow: visible !important;
        border: 0 !important;
        background: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        box-shadow: none !important;
        opacity: 1 !important;
        transform: none !important;
    }

    /* the shut filters keep a pixel, the row needs it */
    dialog > div:last-child > div:first-child {
        margin-right: -1px;
    }

    /* the row: the button and the field are drawn by the goo */
    .goo-row {
        position: relative;
        flex: none;
        gap: 12px !important;
        height: var(--goo-size);
        padding: 0 !important;
        border: 0 !important;
    }

    /* the drop that pulls apart into a button and the field (goo.js) */
    .goo {
        position: absolute;
        top: 50%;
        right: calc(var(--goo-size) / 2 - 1px);
        width: 1px;
        height: 1px;
        overflow: visible;
        pointer-events: none;
    }

    .goo path {
        fill: var(--md-default-bg-color);
        stroke: var(--foreground);
        stroke-width: var(--line-width);
        stroke-linejoin: round;
    }

    .goo-row > button {
        flex: none;
        width: var(--goo-size) !important;
        height: var(--goo-size) !important;
        padding: 0 !important;
        color: var(--foreground);
    }

    .goo-row > button::before {
        display: none;
    }

    /* the same icon as in the button of the page */
    .goo-row > button svg {
        width: calc(var(--goo-size) / 2);
        height: calc(var(--goo-size) / 2);
        opacity: 1;
    }

    /* the filter stands in the end of the field */
    .goo-row > button:last-child {
        position: absolute !important;
        right: 4px;
    }

    .goo-row input {
        position: relative;
        height: var(--goo-size);
        padding: 0 calc(var(--goo-size) + 4px) 0 calc(var(--goo-size) * 0.4) !important;
    }

    /* the results drop down under it, once there is something to look for */
    .goo-row + div {
        margin-top: 12px;
        border: var(--line-width) solid var(--line-color);
        background-color: rgb(var(--color-background));
        opacity: var(--shown, 0);
        transform: translateY(calc((1 - var(--shown, 0)) * -10px));
    }

    .goo-row:has(input:placeholder-shown) + div {
        display: none;
    }

    /* the filters, next to the results */
    dialog > div:last-child > div:last-child {
        margin-top: calc(var(--goo-size) + 12px);
    }

    /* what you type: mono, like a prompt */
    input {
        font-family: var(--font-mono);
        font-size: 15px;
        letter-spacing: 0;
    }

    /* the close and filter buttons: square, like the cells around them */
    button {
        border-radius: 0;
    }

    /* "5 results": small mono capitals, like the labels on the page */
    [role="status"] {
        font: 700 11px var(--font-mono);
        letter-spacing: 0.08em;
        text-transform: uppercase;
    }

    /* a result: a square row */
    [role="option"],
    [role="option"]::before {
        border-radius: 0;
    }

    /* the picked result: the thin line in the text colour, no fill */
    [role="option"][aria-selected="true"],
    [role="option"]:hover {
        box-shadow: inset 0 0 0 var(--line-width) var(--foreground);
    }

    /* the fill the panel puts behind the picked result: gone, the line says it */
    [role="option"]::before {
        opacity: 0 !important;
    }

    /* a result's title: heavy, like the headings */
    [role="option"] h2 {
        font-weight: 800;
    }

    /* where a result is: small mono, like the breadcrumbs */
    [role="option"] menu {
        font-family: var(--font-mono);
        text-transform: lowercase;
    }

    /* the words you searched for: the text colour with a thin line under them */
    mark {
        color: var(--foreground);
        font-weight: 600;
    }

    /* that line: as thin as the site's */
    u {
        text-decoration-thickness: var(--line-width);
        text-underline-offset: 0.2em;
    }

    /* code in a result: a square chip, like in the text */
    code {
        border-radius: 0;
        font-family: var(--font-mono);
    }
`;

// the round search button of the page is a drop that pulls apart into a button and the field
function makeSearchGoo(root) {
    const dialog = root.querySelector('dialog[aria-label="Search"]');
    const panel = dialog.lastElementChild, input = dialog.querySelector("input");
    const row = input.parentElement.parentElement, lens = row.querySelector("button"), filter = row.lastElementChild;
    const gap = 12;
    let size = 34, travel = 0;
    row.classList.add("goo-row");
    row.insertAdjacentHTML("afterbegin", '<svg class="goo" aria-hidden="true"><path/></svg>');

    const goo = makeGoo([row.querySelector(".goo path")], { size: size, corner: size / 2, gap: gap, left: -300, right: 0 }, function (part) {
        // the word shows once the icon is past it
        const shown = 1 - clamp(travel * (1 - part) / 30);
        lens.style.transform = `translateX(${(travel * (1 - part)).toFixed(2)}px)`;
        input.style.opacity = filter.style.opacity = shown;
        panel.style.setProperty("--shown", shown);
        // the button of the page is away until the drop lies exactly on it
        const isHome = Math.abs(travel * part) < 0.4;
        document.documentElement.classList.toggle("search-open", dialog.open || !isHome);
        if (isHome) dialog.classList.remove("is-closing");
    });

    // over the button of the page, as wide as there is room for
    function placePanel() {
        // phones have a button of their own
        const buttons = [...document.querySelectorAll('.md-search__button, [data-md-component="search-toggle"]')];
        const button = (buttons.find(function (one) { return one.offsetWidth; }) || buttons[0]).getBoundingClientRect();
        const right = button.width ? button.right : window.innerWidth - 12;
        const width = Math.min(680, right - 12);
        size = Math.round(button.height) || 34;
        dialog.style.setProperty("--panel-top", (button.bottom > 0 ? button.top : 8) + "px");
        dialog.style.setProperty("--panel-left", right - width + "px");
        dialog.style.setProperty("--panel-width", width + "px");
        dialog.style.setProperty("--goo-size", size + "px");
        fitGoo();
    }

    function fitGoo() {
        if (!row.offsetWidth) return;
        travel = row.offsetWidth - size;
        goo.resize({ size: size, corner: size / 2, left: -travel });
    }

    function follow() {
        if (dialog.open) placePanel();
        else if (dialog.classList.contains("was-open")) {
            dialog.classList.add("is-closing");
            dialog.firstElementChild.animate([{ opacity: 1 }, { opacity: 0 }], 350);
        }
        dialog.classList.toggle("was-open", dialog.open);
        goo.open(dialog.open);
    }
    new MutationObserver(follow).observe(dialog, { attributes: true, attributeFilter: ["open"] });
    new ResizeObserver(fitGoo).observe(row);
    window.addEventListener("resize", function () { if (dialog.open) placePanel(); });
    follow();
}

// gives every shadow root right under the body (zensical's search) the look, once
function themeSearch() {
    document.querySelectorAll("body > div").forEach(function (host) {
        const root = host.shadowRoot;
        if (!root || !root.querySelector('dialog[aria-label="Search"]') || root.querySelector("style[data-site-look]")) return;
        const style = document.createElement("style");
        style.dataset.siteLook = "";
        style.textContent = searchLook;
        root.append(style);
        makeSearchGoo(root);
    });
}

// zensical can build the panel again, so it is checked before it opens too
if (typeof document$ !== "undefined") document$.subscribe(themeSearch);
else themeSearch();
document.addEventListener("click", themeSearch, true);
document.addEventListener("keydown", themeSearch, true);
