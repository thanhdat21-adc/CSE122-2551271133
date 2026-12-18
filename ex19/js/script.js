// Bai 19 — Bật/tắt tô sáng từ khoá (float + BFC demo).
(function () {
    "use strict";

    var page = document.querySelector(".intro-page");
    var head = document.querySelector(".intro-page > *");
    if (!page) {
        return;
    }

    var bar = document.createElement("div");
    bar.style.cssText = "display:flex;gap:10px;align-items:center;margin:0 0 16px";

    var toggle = document.createElement("button");
    toggle.type = "button";
    toggle.textContent = "Tô sáng từ khoá";
    toggle.style.cssText = "padding:8px 16px;border:2px dashed #C9A227;border-radius:8px;" +
        "background:#fff;color:#8E6B00;font-weight:700;cursor:pointer";

    var count = document.createElement("span");
    count.style.cssText = "color:#64748b;font-size:.95rem";

    var on = false;

    function setHighlight(state) {
        on = state;
        Array.prototype.forEach.call(document.querySelectorAll(".keyword"), function (k) {
            k.style.background = on ? "#FFF3C4" : "";
            k.style.borderRadius = on ? "4px" : "";
            k.style.padding = on ? "0 3px" : "";
        });
        toggle.textContent = on ? "Tắt tô sáng" : "Tô sáng từ khoá";
        count.textContent = on ? "Đang bật" : "Đang tắt";
    }

    toggle.addEventListener("click", function () {
        setHighlight(!on);
    });

    // Bấm từng từ khoá để đảo trạng thái riêng lẻ.
    page.addEventListener("click", function (e) {
        var k = e.target.closest(".keyword");
        if (!k) {
            return;
        }
        var lit = k.style.background !== "";
        k.style.background = lit ? "" : "#FFF3C4";
        k.style.borderRadius = lit ? "" : "4px";
        k.style.padding = lit ? "" : "0 3px";
    });

    bar.appendChild(toggle);
    bar.appendChild(count);
    if (head) {
        page.insertBefore(bar, head);
    } else {
        page.appendChild(bar);
    }
    setHighlight(false);
})();
