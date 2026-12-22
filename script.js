(() => {
    const root = document.documentElement;
    const themeButton = document.querySelector(".theme-toggle");
    const copyStatus = document.getElementById("copy-status");

    const storage = {
        get(key) {
            try {
                return window.localStorage.getItem(key);
            } catch (_) {
                return null;
            }
        },
        set(key, value) {
            try {
                window.localStorage.setItem(key, value);
            } catch (_) {
                // Ignore storage errors in private browsing or restricted contexts.
            }
        },
    };

    if (themeButton) {
        const syncThemeLabel = () => {
            const isDark = root.dataset.theme === "dark";
            themeButton.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
            themeButton.setAttribute("title", isDark ? "Switch to light theme" : "Switch to dark theme");
        };
        syncThemeLabel();
        themeButton.addEventListener("click", () => {
            const next = root.dataset.theme === "dark" ? "light" : "dark";
            root.dataset.theme = next;
            storage.set("xpt-theme", next);
            syncThemeLabel();
        });
    }

    const copyText = async (text) => {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
    };

    document.querySelectorAll("[data-copy]").forEach((button) => {
        button.addEventListener("click", async () => {
            const block = button.closest(".code-block");
            const code = block ? block.querySelector("code") : null;
            if (!code) {
                return;
            }
            const original = button.textContent;
            try {
                await copyText(code.textContent.trim());
                button.textContent = "Copied";
                if (copyStatus) {
                    copyStatus.textContent = "Command copied to clipboard";
                }
            } catch (_) {
                button.textContent = "Copy failed";
            }
            window.setTimeout(() => {
                button.textContent = original;
            }, 1600);
        });
    });

    const year = document.getElementById("year");
    if (year) {
        year.textContent = String(new Date().getFullYear());
    }
})();
