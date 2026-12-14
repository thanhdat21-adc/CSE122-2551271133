// Bài 13 — Đồng hồ số: mỗi chữ số là một ảnh GIF, cập nhật mỗi giây bằng setInterval.

const clock = document.getElementById("clock");
const greeting = document.getElementById("greeting");
const COLON_IMAGE = "images/haicham.gif";

// Nạp sẵn 10 chữ số + dấu hai chấm vào bộ nhớ đệm để giây nhảy không bị nháy ảnh.
const PRELOADED = [];
for (let digit = 0; digit <= 9; digit++) {
    const image = new Image();
    image.src = "images/0" + digit + ".gif";
    PRELOADED.push(image);
}
const preloadedColon = new Image();
preloadedColon.src = COLON_IMAGE;

// Đổi một số (0-59) thành hai ảnh: hàng chục + hàng đơn vị.
function digitImages(value) {
    const tens = Math.floor(value / 10);
    const units = value % 10;
    return ["images/0" + tens + ".gif", "images/0" + units + ".gif"];
}

function appendImage(src, extraClass) {
    const image = document.createElement("img");
    image.src = src;
    image.alt = "";

    if (extraClass) {
        image.className = extraClass;
    }

    clock.appendChild(image);
}

function buildGreeting(hours) {
    if (hours < 11) {
        return "Chào buổi sáng";
    }
    if (hours < 13) {
        return "Chào buổi trưa";
    }
    if (hours < 18) {
        return "Chào buổi chiều";
    }
    return "Chào buổi tối";
}

function renderClock(now) {
    clock.textContent = "";

    digitImages(now.getHours()).forEach(function (src) {
        appendImage(src);
    });
    appendImage(COLON_IMAGE, "colon");
    digitImages(now.getMinutes()).forEach(function (src) {
        appendImage(src);
    });
    appendImage(COLON_IMAGE, "colon");
    digitImages(now.getSeconds()).forEach(function (src) {
        appendImage(src);
    });

    greeting.textContent = buildGreeting(now.getHours());
}

renderClock(new Date());
setInterval(function () {
    renderClock(new Date());
}, 1000);
