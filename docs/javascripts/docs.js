/*on every page (zensical swaps pages without reloading, document$ says when one is in): the year in the
  footer bar, so the copyright never goes out of date, the file's name in the "on this page" box, which reads
  like the grep that lists a page's headings, and the end of the page in that list*/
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

/* at the very end of a page, the last headings are too short to ever reach the top, so zensical never makes
   them the current one. there, "on this page" shows the last heading as the one you're reading and every
   other one as read (extra.css, ON THIS PAGE) */
function markEnd() {
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    document.querySelectorAll(".md-nav--secondary").forEach(function (toc) {
        const links = toc.querySelectorAll(".md-nav__link[href]");
        links.forEach(function (link, i) {
            link.toggleAttribute("data-last", i === links.length - 1);
        });
        toc.toggleAttribute("data-at-end", atEnd && links.length > 0);
    });
}

/* every page zensical shows, and every scroll and resize */
if (typeof document$ !== "undefined") document$.subscribe(function () { fillPage(); markEnd(); });
else { fillPage(); markEnd(); }
window.addEventListener("scroll", markEnd, { passive: true });
window.addEventListener("resize", markEnd);
