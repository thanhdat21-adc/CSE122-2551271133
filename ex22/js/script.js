// Bài 22 — Chuyển đổi giao diện Sáng / Tối bằng biến CSS.
(() => {
    "use strict";

    const DARK_CLASS = "toi";
    const toggle = document.getElementById("theme-toggle");
    const note = document.getElementById("status-note");

    if (!toggle) {
        return;
    }

    const render = () => {
        const isDark = document.body.classList.contains(DARK_CLASS);
        toggle.setAttribute("aria-checked", String(isDark));
        toggle.setAttribute(
            "aria-label",
            isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối",
        );

        if (note) {
            note.textContent = isDark
                ? "Đây là giao diện ở chế độ TỐI (đang bật)."
                : "Đây là giao diện ở chế độ SÁNG (đang bật).";
        }
    };

    toggle.addEventListener("click", () => {
        document.body.classList.toggle(DARK_CLASS);
        render();
    });

    render();
})();
