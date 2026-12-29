/*the search panel in the site's look. zensical draws it inside a shadow root, which the site's css can't reach,
  so its look goes in as one style inside that root. it only uses the panel's roles and elements (dialog,
  [role=option], input ...), not zensical's one-letter class names, which change from build to build. the
  site's colours (--foreground, --line-color ...) and fonts reach in on their own*/
const searchLook = `
    /* the site's own cursor in here too */
    *:not(input) {
        cursor: var(--site-cursor, auto) !important;
    }

    /* the panel's own sizes and font, over its defaults (the dialog is more specific than its class) */
    dialog[aria-label="Search"] {
        --font-family: var(--font-display);
        --border-radius-2: 0;
    }

    /* the panel: a solid square box with the site's thin line, no soft shadow (see-through, it went grey in light mode) */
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

    /* a result: a square row; the one picked with the keys or the mouse gets the site's line around it */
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

/* zensical builds the panel when the page loads and may build it again on another page, so on every page;
   and right before it opens, in case it was built after that */
if (typeof document$ !== "undefined") document$.subscribe(themeSearch);
else themeSearch();
document.addEventListener("click", themeSearch, true);
document.addEventListener("keydown", themeSearch, true);
