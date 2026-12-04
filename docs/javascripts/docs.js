/*the year in the footer bar, on every page (zensical swaps pages without reloading, document$ says when
  one is in), so the copyright never goes out of date, like on the other sites*/
function fillYear() {
    document.querySelectorAll("[data-year]").forEach(function (year) {
        year.textContent = new Date().getFullYear();
    });
}

/* every page zensical shows */
if (typeof document$ !== "undefined") document$.subscribe(fillYear);
else fillYear();
