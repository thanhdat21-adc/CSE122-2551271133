# Bài 12 — In lịch bằng JavaScript (`Date`)

Chương 2 — Lập trình JavaScript. Trang hiển thị lịch của một ngày người dùng nhập và lời chào theo giờ hiện tại.

## Mục tiêu

- Dùng đối tượng `Date` để lấy ngày / tháng / năm / thứ.
- Bắt sự kiện `submit` của form, kiểm tra dữ liệu bằng JavaScript.
- Cập nhật nội dung trang bằng `textContent` (không dùng `innerHTML`).

## Cấu trúc thư mục

```
ex12/
├── index.html      # khung trang: ô lịch, lời chào, form nhập ngày
├── css/style.css   # toàn bộ giao diện, không có inline style
├── js/script.js    # logic Date + xử lý form
└── images/Nen.gif  # ảnh nền lặp lại của trang
```

## Cách chạy

Mở `ex12/index.html` bằng Chrome / Edge (nháy đúp hoặc kéo thả vào cửa sổ trình duyệt). Không cần server, không cần Internet.

Gõ ngày – tháng – năm rồi bấm **In lịch**, ví dụ `24 / 12 / 2026`.

## Các khối trên trang

| Selector / id | Vai trò |
| --- | --- |
| `.calendar-box` | Thẻ lịch, có `aria-live="polite"` để đọc giả thông báo khi nội dung đổi |
| `#outYear` `#outMonth` `#outDay` `#outWeekday` | Năm, tháng, ngày (cỡ lớn), tên thứ |
| `#outGreeting` | Lời chào theo giờ hiện tại |
| `#dateForm` | Form nhập ngày với `novalidate` (tự kiểm tra bằng JS) |
| `#day` `#month` `#year` | Ba ô `input[type=number]` |
| `.print-button` | Nút "In lịch" |

## Kiến thức sử dụng

- **HTML5**: `main` / `section` / `form`, `label for`, `aria-live`.
- **CSS**: `background: url("../images/Nen.gif") repeat`, `border-radius`, `box-shadow`, `display: flex` + `flex-wrap` + `gap` cho hàng nhập liệu, `@media (max-width: 768px)`.
- **JavaScript**: `new Date()`, `getFullYear()`, `getMonth()`, `getDate()`; `Intl.DateTimeFormat("vi-VN", { weekday: "long" })` để lấy tên thứ; `addEventListener("submit")`, `preventDefault()`.

## Cách script hoạt động

1. `useTodayAsDefault()` — IIFE điền sẵn ngày hôm nay vào ba ô nhập.
2. `weekdayName(date)` — gọi `Intl.DateTimeFormat("vi-VN", { weekday: "long" })`, `capitalize()` viết hoa chữ cái đầu để ra "Thứ năm".
3. `renderCalendar(date)` — viết năm, tháng, ngày, thứ và tô màu ô lịch.
4. `buildGreeting(hours)` — `<11` buổi sáng, `<13` buổi trưa, `<18` buổi chiều, còn lại buổi tối.
5. `printCalendar()` — nếu ngày không hợp lệ (ví dụ 31/02), JavaScript để trình duyệt tự đẩy sang ngày kế tiếp rồi hiện dòng thông báo qua `showNotice()`.

## Đối chiếu yêu cầu đề bài

- [x] Dùng `Date` để tính thứ trong tuần.
- [x] Có form nhập ngày/tháng/năm và nút bấm.
- [x] Lời chào thay đổi theo thời gian trong ngày.
- [x] CSS tách riêng trong `css/style.css`.

## Ghi chú

- Hình minh hoạ `Bai12.png` ghi 24/12/2026 là "Thứ hai"; thực tế ngày đó là **Thứ năm**. Bài này tính theo `Date` thật nên kết quả đúng.
