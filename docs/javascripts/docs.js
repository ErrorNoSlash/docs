/*on every page (zensical swaps pages without reloading, document$ says when one is in): the year in the
  footer bar, so the copyright never goes out of date, and the file's name in the "on this page" box, which reads
  like the grep that lists a page's headings*/
function fillPage() {
    document.querySelectorAll("[data-year]").forEach(function (year) {
        year.textContent = new Date().getFullYear();
    });

    // the page's file name, as the menu shows it (zensical.toml)
    const page = document.querySelector('[data-md-component="header-topic"] .md-ellipsis');
    if (!page) return;
    const command = "$ grep '^##' " + page.textContent.trim();
    // the box's own words (it also holds an icon), in the sidebar and in the menu on phones
    document.querySelectorAll(".md-nav--secondary > .md-nav__title").forEach(function (title) {
        const words = Array.from(title.childNodes).find(function (node) {
            return node.nodeType === Node.TEXT_NODE && node.textContent.trim();
        });
        if (words) words.textContent = command;
    });
}

/* every page zensical shows */
if (typeof document$ !== "undefined") document$.subscribe(fillPage);
else fillPage();
