/* Login background observer: reapplies the theme image whenever Steam renders its login view. */
(() => {
    const selectors = [
        ".nDeyaiwwOlE-",
        ".VZ6x_grhNkIYJG__jEEyp",
        "._2kR6F-RzxEw-",
        ".KUQRRDck5ss-"
    ];
    // Capture synchronously; document.currentScript is cleared after this script runs.
    const loginScriptUrl = document.currentScript && document.currentScript.src;

    function getImageUrl() {
        // Resolve against the actual theme stylesheet, not Steam's login URL.
        for (const sheet of document.styleSheets) {
            if (sheet.href && /(?:^|\/)login\.css(?:\?|$)/i.test(sheet.href)) {
                return new URL("../imgs/login.png", sheet.href).href;
            }
        }
        // If Millennium exposes the patch script URL, use its companion image path.
        if (loginScriptUrl) return new URL("../imgs/login.png", loginScriptUrl).href;
        return null;
    }

    let lastDiagnostic = "";
    function applyBackground() {
        const imageUrl = getImageUrl();
        const matches = selectors.map(selector => [selector, document.querySelectorAll(selector).length]);
        const diagnostic = JSON.stringify({
            marker: "TsukushiAriaLoginPatch",
            href: location.href,
            readyState: document.readyState,
            imageUrl,
            matches
        });
        if (diagnostic !== lastDiagnostic) {
            console.info("[TsukushiAriaLoginPatch]", diagnostic);
            lastDiagnostic = diagnostic;
        }
        if (!imageUrl) return;
        for (const selector of selectors) {
            for (const element of document.querySelectorAll(selector)) {
                element.style.setProperty("background-image", `url("${imageUrl}")`, "important");
                element.style.setProperty("background-position", "center center", "important");
                element.style.setProperty("background-size", "cover", "important");
                element.style.setProperty("background-repeat", "no-repeat", "important");
            }
        }
    }

    console.info("[TsukushiAriaLoginPatch] script loaded", location.href);
    applyBackground();
    const observer = new MutationObserver(applyBackground);
    if (document.documentElement) {
        observer.observe(document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ["class"]
        });
    } else {
        document.addEventListener("DOMContentLoaded", () => {
            applyBackground();
            observer.observe(document.documentElement, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: ["class"]
            });
        }, { once: true });
    }
    document.addEventListener("DOMContentLoaded", applyBackground, { once: true });
})();
