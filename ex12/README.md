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

## Kết quả

![Bài 12 — tờ lịch](../docs/screenshots/ex12-calendar.png)

## Các khối trên trang

| Selector / id | Vai trò |
| --- | --- |
| `.calendar-box` | Thẻ lịch, có `aria-live="polite"` để đọc giả thông báo khi nội dung đổi |
| `#outYear` `#outMonth` `#outDay` `#outWeekday` | Năm, tháng, ngày (cỡ lớn), tên thứ |
| `#outGreeting` | Lời chào theo giờ hiện tại |
| `#notice` | Dòng thông báo ngày không hợp lệ, `role="alert"` + `aria-live="polite"`, ẩn bằng `hidden` |
| `#dateForm` | Form nhập ngày với `novalidate` (tự kiểm tra bằng JS) |
| `#day` `#month` `#year` | Ba ô `input[type=number]` có `inputmode="numeric"` |
| `.print-button` | Nút "In lịch" |

## Kiến thức sử dụng

- **HTML5**: `main` / `section` / `form`, `label for`, `aria-live`, `role="alert"`, `defer`.
- **CSS**: biến CSS trong `:root` (`--red`, `--blue`, `--card-bg`, …), `background: url("../images/Nen.gif") repeat`, `border-radius`, `box-shadow`, `display: flex` + `flex-wrap` + `gap` cho hàng nhập liệu, `@media (max-width: 640px)`, `@media (prefers-color-scheme: dark)`.
- **JavaScript**: `new Date()`, `getFullYear()`, `getMonth()`, `getDate()`; `Intl.DateTimeFormat("vi-VN", { weekday: "long" })` để lấy tên thứ; `addEventListener("submit")`, `preventDefault()`, arrow function.

## Cách script hoạt động

1. IIFE đầu trang — điền sẵn ngày hôm nay vào ba ô nhập rồi vẽ lịch.
2. `weekdayName(date)` — gọi `Intl.DateTimeFormat("vi-VN", { weekday: "long" })`, `capitalize()` viết hoa chữ cái đầu để ra "Thứ năm".
3. `renderCalendar(date)` — viết năm, tháng, ngày, thứ và lời chào.
4. `buildGreeting(hours)` — `< 12h` "Chào buổi sáng!", `12h – 17h` "Chào buổi chiều!", từ `18h` "Chào buổi tối!" (đúng mốc giờ đề bài).
5. `printCalendar()` — nếu ngày không hợp lệ (ví dụ 31/02), JavaScript để trình duyệt tự đẩy sang ngày kế tiếp rồi hiện dòng thông báo qua `showNotice()`.

## Đối chiếu yêu cầu đề bài

- [x] Dùng `Date` để tính thứ trong tuần.
- [x] Có form nhập ngày/tháng/năm và nút bấm.
- [x] Lời chào thay đổi theo thời gian trong ngày.
- [x] CSS tách riêng trong `css/style.css`.

## Ghi chú

- Hình minh hoạ `Bai12.png` ghi 24/12/2026 là "Thứ hai"; thực tế ngày đó là **Thứ năm**. Bài này tính theo `Date` thật nên kết quả đúng.
- Dark mode đổi toàn bộ bảng màu qua biến `:root`, nên thẻ lịch, form và ô nhập đều tối theo nền.

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex12/
