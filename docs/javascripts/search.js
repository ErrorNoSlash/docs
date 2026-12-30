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

    /* the panel: a solid square box with a thin line */
    dialog > div:last-child {
        background-color: rgb(var(--color-background));
        border: var(--line-width) solid var(--line-color);
        border-radius: 0;
        box-shadow: none;
    }

    /* the row with the input: the site's line under it, room for the goo between the button and the field */
    .goo-row {
        position: relative;
        gap: 14px !important;
        border-bottom: var(--line-width) solid var(--line-color) !important;
    }

    /* the search button that pulls apart into a button and the field (goo.js) */
    .goo {
        position: absolute;
        top: 50%;
        left: 26px;
        width: 1px;
        height: 1px;
        overflow: visible;
        pointer-events: none;
    }

    .goo path {
        fill: rgb(var(--color-background-subtle));
        stroke: var(--line-color);
        stroke-width: var(--line-width);
        stroke-linejoin: round;
        transition: stroke 0.2s;
    }

    .goo-row:focus-within .goo path {
        stroke: var(--foreground);
    }

    .goo-row input {
        position: relative;
        padding: 0 12px;
    }

    .goo-row > button::before {
        display: none;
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

// the button and the field of the panel become one drop that parts when the panel opens
function makeSearchGoo(root) {
    const dialog = root.querySelector('dialog[aria-label="Search"]');
    const input = dialog.querySelector("input");
    const row = input.parentElement.parentElement;
    const size = 36, gap = 14;
    row.classList.add("goo-row");
    row.insertAdjacentHTML("afterbegin", '<svg class="goo" aria-hidden="true"><path/></svg>');
    // in layout sizes: the panel is still zooming in when this is asked
    const way = function () { return Math.max(size + gap, input.parentElement.offsetLeft + input.offsetWidth - 26 - size / 2); };
    const goo = makeGoo([row.querySelector(".goo path")], { size: size, corner: 0, gap: gap, left: 0, right: size + gap }, function (part) {
        input.style.opacity = clamp((part - 0.72) / 0.26);
    });
    const follow = function () {
        if (!dialog.open) return goo.open(false);
        goo.resize({ right: way() });
        goo.open(true);
    };
    // the panel only marks itself closed after its own way out, so it starts shut every time
    new MutationObserver(follow).observe(dialog, { attributes: true, attributeFilter: ["open"] });
    new ResizeObserver(function () { if (dialog.open) goo.resize({ right: way() }); }).observe(input);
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

/*zensical can build the panel again, so it is checked before it opens too*/
if (typeof document$ !== "undefined") document$.subscribe(themeSearch);
else themeSearch();
document.addEventListener("click", themeSearch, true);
document.addEventListener("keydown", themeSearch, true);
