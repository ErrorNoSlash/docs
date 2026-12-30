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

    /* the row with the input: the site's line under it */
    dialog > div:last-child > div > div:first-child {
        border-bottom: var(--line-width) solid var(--line-color);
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

// gives every shadow root right under the body (zensical's search) the look, once
function themeSearch() {
    document.querySelectorAll("body > div").forEach(function (host) {
        const root = host.shadowRoot;
        if (!root || !root.querySelector('dialog[aria-label="Search"]') || root.querySelector("style[data-site-look]")) return;
        const style = document.createElement("style");
        style.dataset.siteLook = "";
        style.textContent = searchLook;
        root.append(style);
    });
}

/*zensical can build the panel again, so it is checked before it opens too*/
if (typeof document$ !== "undefined") document$.subscribe(themeSearch);
else themeSearch();
document.addEventListener("click", themeSearch, true);
document.addEventListener("keydown", themeSearch, true);
