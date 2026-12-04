/*the footer bar, on every page (zensical swaps pages without reloading, document$ says when one is in):
  the year never goes out of date, and "top" only shows where there is something to scroll back up from,
  like on the other sites*/
function fillFooter() {
    document.querySelectorAll("[data-year]").forEach(function (year) {
        year.textContent = new Date().getFullYear();
    });
    const top = document.querySelector("[data-top]");
    if (top) top.hidden = document.documentElement.scrollHeight <= window.innerHeight + 1;
}

/* every page zensical shows, and again when the window or the fonts change the page's height */
if (typeof document$ !== "undefined") document$.subscribe(fillFooter);
else fillFooter();
window.addEventListener("resize", fillFooter);
if (document.fonts) document.fonts.ready.then(fillFooter);
