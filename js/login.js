/* Keep login content containers transparent; login.css owns the shared background. */
(() => {
    const selectors = [
        ".nDeyaiwwOlE-",
        ".VZ6x_grhNkIYJG__jEEyp",
        "._2kR6F-RzxEw-",
        ".KUQRRDck5ss-"
    ];

    function clearContainerBackgrounds() {
        for (const selector of selectors) {
            for (const element of document.querySelectorAll(selector)) {
                element.style.setProperty("background-image", "none", "important");
                element.style.setProperty("background-color", "transparent", "important");
            }
        }
    }

    clearContainerBackgrounds();
    const observer = new MutationObserver(clearContainerBackgrounds);
    if (document.documentElement) {
        observer.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["class"]
        });
    }
    document.addEventListener("DOMContentLoaded", clearContainerBackgrounds, { once: true });
})();
