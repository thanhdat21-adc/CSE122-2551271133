// Bài 12 — In lịch: đọc Ngày/Tháng/Năm, dựng đối tượng Date rồi hiển thị kết quả.

const WEEKDAY_FORMAT = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

const outYear = document.getElementById("outYear");
const outMonth = document.getElementById("outMonth");
const outDay = document.getElementById("outDay");
const outWeekday = document.getElementById("outWeekday");
const outGreeting = document.getElementById("outGreeting");
const form = document.getElementById("dateForm");
const dayInput = document.getElementById("day");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");

function buildGreeting(hours) {
    if (hours < 11) {
        return "Chào buổi sáng!";
    }
    if (hours < 13) {
        return "Chào buổi trưa!";
    }
    if (hours < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

function weekdayName(date) {
    return capitalize(WEEKDAY_FORMAT.format(date));
}

function renderCalendar(date) {
    outYear.textContent = date.getFullYear();
    outMonth.textContent = "Tháng " + (date.getMonth() + 1);
    outDay.textContent = date.getDate();
    outWeekday.textContent = weekdayName(date);
    outGreeting.textContent = buildGreeting(new Date().getHours());
}

function showNotice(text) {
    let notice = document.getElementById("notice");

    if (!notice) {
        notice = document.createElement("p");
        notice.id = "notice";
        notice.className = "message";
        form.parentNode.insertBefore(notice, form);
    }

    notice.textContent = text;
}

function printCalendar() {
    const day = Number(dayInput.value);
    const month = Number(monthInput.value);
    const year = Number(yearInput.value);
    const date = new Date(year, month - 1, day);

    if (!day || !month || !year || Number.isNaN(date.getTime())) {
        showNotice("Vui lòng nhập đủ Ngày, Tháng, Năm hợp lệ.");
        return;
    }

    if (date.getDate() !== day || date.getMonth() !== month - 1 || date.getFullYear() !== year) {
        showNotice("Ngày " + day + "/" + month + "/" + year + " không tồn tại — lịch chuyển sang " +
            date.getDate() + "/" + (date.getMonth() + 1) + "/" + date.getFullYear() + ".");
    } else {
        showNotice("");
    }

    renderCalendar(date);
}

// Mở trang: lấy ngày hiện tại làm giá trị mặc định.
(function useTodayAsDefault() {
    const today = new Date();
    dayInput.value = today.getDate();
    monthInput.value = today.getMonth() + 1;
    yearInput.value = today.getFullYear();
    renderCalendar(today);
})();

form.addEventListener("submit", function (event) {
    event.preventDefault();
    printCalendar();
});
