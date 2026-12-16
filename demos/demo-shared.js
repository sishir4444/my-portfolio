/* Shared utilities for all ePortfolio live demo pages */

document.addEventListener("DOMContentLoaded", function () {
    const yearEl = document.getElementById("demoYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // Highlight active nav link based on current filename
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".demo-navbar .nav-link[data-page]").forEach(function (link) {
        if (link.getAttribute("data-page") === currentPage) {
            link.classList.add("active");
        }
    });
});

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}
