/**
 * Logical Human Behavior
 * Application Navigation
 *
 * @file app.js
 * @author Courtney Swartz
 * @description Manages client-side routing, navigation state,
 *              page visibility, and accessibility for the website.
 */


// ============================================================================
// Configuration and DOM References
// ============================================================================

const siteTitle = "Logical Human Behavior";

const pages = [...document.querySelectorAll("[data-page]")];
const navigation = [...document.querySelectorAll("[data-route]")];

const validRoutes = new Set(pages.map(page => page.dataset.page));


// ============================================================================
// Page Routing
// ============================================================================

/**
 * Displays the page associated with the current URL hash.
 * Defaults to the homepage when the requested route is invalid.
 *
 * @param {boolean} moveFocus - Whether to reset focus and scroll position.
 * @returns {void}
 */
function showPage(moveFocus = false) {
    const requested = window.location.hash.slice(1).toLowerCase();

    // Preserve native accessibility skip-link behavior.
    if (requested === "main") return;

    const route = validRoutes.has(requested) ? requested : "home";

    // Display only the requested page.
    pages.forEach(page => {
        page.hidden = page.dataset.page !== route;
    });

    // Synchronize navigation state with the active route.
    navigation.forEach(link => {
        if (link.dataset.route === route) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    // Update the document title based on the active page.
    document.title = route === "home"
        ? siteTitle
        : route.charAt(0).toUpperCase() + route.slice(1) + " | " + siteTitle;

    // Restore focus and scroll position after navigation.
    if (moveFocus) {
        document.querySelector("main").focus({ preventScroll: true });
        window.scrollTo(0, 0);
    }
}


// ============================================================================
// Application Initialization
// ============================================================================

// Resolve the initial route on page load.
showPage();

// Handle navigation changes, including browser history.
window.addEventListener("hashchange", () => showPage(true));