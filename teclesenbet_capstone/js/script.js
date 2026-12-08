
// MOBILE NAVIGATION HAMBURGER

// This function contains the mobile navigation code.
// It runs when the shared JavaScript file loads on each page.
(function () {

    // These variables find the hamburger button and navigation.
    // They allow JavaScript to control the existing HTML elements.
    const btn = document.querySelector('.menu-toggle');
    const nav = document.getElementById('main-navigation');

    // This check stops the script if either element is missing.
    // It prevents JavaScript errors on pages without navigation.
    if (!btn || !nav) return;

    // This function opens or closes the mobile navigation.
    // The menu-open class controls whether the links are visible.
    // aria-expanded tells screen readers the current menu state.
    function setOpen(open) {
        document.body.classList.toggle('menu-open', open);
        btn.setAttribute('aria-expanded', String(open));
    }

    // This event runs when the hamburger button is clicked.
    // It switches between the open and closed menu states.
    btn.addEventListener('click', function () {
        const isOpen = btn.getAttribute('aria-expanded') === 'true';
        setOpen(!isOpen);
    });

    // This block adds a click event to every navigation link.
    // Selecting a link closes the menu before navigating.
    nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            setOpen(false);
        });
    });

    // This keyboard event closes the menu when Escape is pressed.
    // It also returns focus to the hamburger for keyboard users.
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' &&
            btn.getAttribute('aria-expanded') === 'true') {
            setOpen(false);
            btn.focus();
        }
    });

})();
// Creates a back-to-top button on every page.
// This helps visitors return to the navigation quickly.
const backToTop = document.createElement("button");

backToTop.id = "back-to-top";
backToTop.type = "button";
backToTop.textContent = "↑";
backToTop.setAttribute("aria-label", "Back to top");
backToTop.hidden = true;

document.body.appendChild(backToTop);

// Only shows the button after the visitor scrolls down.
window.addEventListener("scroll", () => {
    backToTop.hidden = window.scrollY <= 300;
});

// Returns visitors to the top while respecting motion preferences.
backToTop.addEventListener("click", () => {
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "instant" : "smooth"
    });
});
