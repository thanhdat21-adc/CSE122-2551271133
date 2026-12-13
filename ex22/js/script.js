// Bai 22 — Chuyển đổi giao diện Sáng / Tối bằng biến CSS.
(function () {
    "use strict";

    var DARK_CLASS = "dark";

    var toggle = document.getElementById("theme-toggle");
    var note = document.getElementById("status-note");

    if (!toggle) {
        return;
    }

    function render() {
        var isDark = document.body.classList.contains(DARK_CLASS);

        toggle.setAttribute("aria-checked", isDark ? "true" : "false");
        toggle.setAttribute("aria-label", isDark ? "Chuyển sang chế độ sáng" : "Chuyển sang chế độ tối");

        if (note) {
            note.textContent = isDark
                ? "Đây là giao diện ở chế độ TỐI (đang bật)."
                : "Đây là giao diện ở chế độ SÁNG (đang bật).";
        }
    }

    toggle.addEventListener("click", function () {
        document.body.classList.toggle(DARK_CLASS);
        render();
    });

    render();
})();
