/*the dot in "on this page" is thrown to the heading you're reading*/
const tabsBar = document.querySelector(".md-sidebar--secondary");
const tabLinks = tabsBar ? [...tabsBar.querySelectorAll(".md-nav--secondary .md-nav__list .md-nav__link[href]")] : [];
const tabFlightTime = 420;
const tabLandTime = 190;
const tabArc = 0.42;
const tabGap = 14;

if (tabLinks.length) startDotTabs();

function startDotTabs() {
    const headings = tabLinks.map(function (link) { return document.getElementById(decodeURIComponent(link.hash.slice(1))); });
    const labels = tabLinks.map(function (link) { return link.querySelector(".md-ellipsis") || link; });
    const scroller = tabsBar.querySelector(".md-sidebar__scrollwrap");
    const popup = tabsBar.querySelector(".md-sidebar__inner");
    const dot = document.createElement("span");
    let slots = tabLinks.map(function (link, index) { return index ? 0 : 1; });
    let headingTops = [], places = [], pageEnd = 0, dotSize = 0;
    let current = 0, clicked = -1, flight = null, landed = -Infinity, dotX = 0, dotY = 0, isPlaced = false;
    dot.className = "tab-dot";

    // the last heading above the top of the window, or the last one at the end of the page
    function readingTab() {
        if (clicked >= 0) return clicked;
        if (window.scrollY > 0 && window.scrollY >= pageEnd) return tabLinks.length - 1;
        const line = window.scrollY + window.innerHeight * 0.2;
        let reading = 0;
        headingTops.forEach(function (top, index) { if (top <= line) reading = index; });
        return reading;
    }

    // where everything stands, only when the page or the list changes size
    function measureTabs() {
        const host = dot.parentElement, box = host.getBoundingClientRect();
        const scrolled = host === popup ? popup.scrollTop : scroller.scrollTop;
        pageEnd = document.documentElement.scrollHeight - window.innerHeight - 2;
        headingTops = headings.map(function (heading) { return heading ? heading.getBoundingClientRect().top + window.scrollY : Infinity; });
        dotSize = dot.offsetWidth;
        places = tabLinks.map(function (link) {
            const place = link.getBoundingClientRect(), style = getComputedStyle(link);
            return { x: place.left - box.left - host.clientLeft + parseFloat(style.paddingLeft) * 0.65, y: place.top - box.top - host.clientTop + scrolled + parseFloat(style.paddingTop) + parseFloat(style.lineHeight) / 2 };
        });
    }

    // where the dot belongs next to a heading
    function tabPlace(index) {
        return { x: places[index].x, y: places[index].y - (dot.parentElement === popup ? 0 : scroller.scrollTop) };
    }

    function pickTab() {
        const next = readingTab();
        if (next === current) return;
        const goal = tabPlace(next);
        const room = dot.parentElement === popup ? 8 : 34;
        flight = { start: performance.now(), x: dotX, y: dotY, height: clamp(Math.abs(goal.y - dotY) * tabArc, 8, room), slots: slots.slice() };
        current = next;
        showCurrent();
        tabLoop.wake();
    }

    function showCurrent() {
        tabLinks.forEach(function (link, index) { link.classList.toggle("is-current", index === current); });
    }

    const tabLoop = makeLoop(function (now) {
        const goal = tabPlace(current);
        // hidden with its heading when the list itself is scrolled, read before anything moves
        const isInList = goal.y > scroller.offsetTop && goal.y < scroller.offsetTop + scroller.clientHeight;
        const size = dotSize;
        const amount = flight ? clamp((now - flight.start) / tabFlightTime) : 1;
        let wide = 1, high = 1;
        dotX = goal.x;
        dotY = goal.y;
        if (amount < 1) {
            // up and down is steady, sideways is a throw
            dotX = flight.x + (goal.x - flight.x) * amount - 4 * flight.height * amount * (1 - amount);
            dotY = flight.y + (goal.y - flight.y) * amount;
            const pull = clamp(Math.min(amount, 1 - amount) / 0.15) * clamp(flight.height / (size * 3)) * 0.45;
            wide = 1 + pull;
            high = 1 - pull * 0.6;
        } else if (flight) {
            landed = now;
            flight = null;
        }
        const sinceLanding = (now - landed) / tabLandTime;
        if (amount === 1 && sinceLanding < 1) {
            const squash = 0.3 * (1 - sinceLanding) * (1 - sinceLanding) * Math.cos(sinceLanding * Math.PI * 1.5);
            wide = 1 - squash;
            high = 1 + squash;
        }
        slots.forEach(function (slot, index) {
            const wanted = index === current ? 1 : 0;
            const next = flight ? flight.slots[index] + (wanted - flight.slots[index]) * easeInOut(amount) : wanted;
            if (next === slot && isPlaced) return;
            slots[index] = next;
            labels[index].style.transform = next ? `translateX(${next * tabGap}px)` : "";
        });
        isPlaced = true;
        dot.style.transform = `translate(${dotX}px, ${dotY - size / 2}px) scale(${wide}, ${high})`;
        dot.style.visibility = dot.parentElement === popup || isInList ? "" : "hidden";
        return Boolean(flight) || sinceLanding < 1;
    });

    // on phones the list is a popup, there the dot goes inside it
    function layoutTabs() {
        const isPopup = getComputedStyle(popup).position === "absolute";
        (isPopup ? popup : tabsBar).append(dot);
        flight = null;
        measureTabs();
        tabLoop.wake();
    }

    tabLinks.forEach(function (link, index) {
        link.addEventListener("click", function () { clicked = index; pickTab(); });
    });
    // your own scrolling takes over from a click
    ["wheel", "touchmove", "keydown", "pointerdown"].forEach(function (type) {
        window.addEventListener(type, function () { clicked = -1; }, { passive: true });
    });
    window.addEventListener("scroll", pickTab, { passive: true });
    scroller.addEventListener("scroll", tabLoop.wake, { passive: true });
    layoutTabs();
    current = readingTab();
    slots = slots.map(function (slot, index) { return index === current ? 1 : 0; });
    showCurrent();
    const tabSizes = new ResizeObserver(layoutTabs);
    tabSizes.observe(popup);
    tabSizes.observe(document.body);
}
