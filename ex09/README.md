# Bài 09 — Hồ sơ cá nhân (CV Online)

Chương 1 — HTML5. Trang CV một thẻ dựng bằng HTML ngữ nghĩa và CSS Grid hai cột, hiển thị tốt trên desktop lẫn mobile.

## Mục tiêu
- Dựng layout CV hai cột bằng `display: grid` (`grid-template-columns: 280px 1fr`).
- Sử dụng thẻ ngữ nghĩa HTML5: `article`, `aside`, `section`, `header` ẩn trong khối.
- Nhận biết vùng media query: đổi sang một cột khi hẹp và tối nền theo `prefers-color-scheme`.
- Trình bày kỹ năng dạng "chip" bo tròn và avatar tròn bằng CSS thuần, không dùng ảnh.

## Cấu trúc thư mục
```
ex09/
├── index.html
├── css/style.css
└── images/   # trống — không dùng ảnh (chỉ có .gitkeep)
```

## Cách chạy
Mở `ex09/index.html` bằng trình duyệt. Không có JavaScript, không cần Internet.
```bash
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex09
npx serve .
# hoặc nháy đúp index.html / Live Server
```

## Các khối trên trang
| Selector / id | Vai trò |
| --- | --- |
| `body` | Nền `#eceff3`, font `"Segoe UI"`, `padding: 40px 16px` |
| `.cv-card` | Thẻ bao `article`, rộng `860px`, grid 2 cột, `border-radius: 12px` |
| `.col-left` | Cột trái `aside`, nền gradient xanh `#1565C0 → #0d3f7a`, chữ trắng giữa |
| `.avatar` | Ô tròn `110x110px` (`border-radius: 50%`), hiển thị viết tắt "NA" |
| `.contact` | Danh sách liên hệ `ul`, `list-style: none`, `line-height: 2`, căn trái |
| `.col-right` | Cột phải `section`, `padding: 26px 30px` |
| `.col-right h3` | Tiêu đề mục màu `#1565C0`, gạch chân `2px solid #e3ebf5` |
| `.chips` / `.chip` | Kỹ năng dạng chip: flex wrap `gap: 10px`, nền `#e3f0ff`, `border-radius: 20px` |
| `.links a` | Liên kết Portfolio / Facebook / LinkedIn màu `#1565C0` |

## Kỹ thuật CSS đáng chú ý
- Layout grid hai cột: `.cv-card` dùng `display: grid; grid-template-columns: 280px 1fr`, cột trái cố định, cột phải co giãn.
- Cột trái đổ màu bằng `linear-gradient(180deg, #1565C0, #0d3f7a)`, avatar bo tròn hoàn toàn với `border-radius: 50%` và `display: flex` để căn giữa chữ.
- Khối kỹ năng dùng flexbox: `.chips { display: flex; flex-wrap: wrap; gap: 10px; }` để chip tự xuống dòng.
- Thẻ nổi trên nền nhờ `box-shadow: 0 14px 34px rgba(0, 0, 0, 0.18)` và `overflow: hidden` bo góc gradient.
- Responsive: `@media (max-width: 640px)` đổi `.cv-card` về `grid-template-columns: 1fr` (một cột chồng nhau).
- Dark mode: `@media (prefers-color-scheme: dark)` chỉ đổi nền `body` sang `#111827`, nội dung trong thẻ giữ nguyên.

## Đối chiếu yêu cầu đề bài
- [x] HTML5 ngữ nghĩa, khai báo `<!DOCTYPE html>` và `lang="vi"`, có `meta viewport`.
- [x] Layout CV nhiều khối (thông tin cá nhân, kỹ năng, học vấn, liên kết) dựng bằng CSS Grid.
- [x] CSS tách riêng trong `css/style.css`, có bo góc, đổ bóng, gradient và chip bo tròn.
- [x] Thích ứng mobile (media query) và hỗ trợ giao diện tối, không dùng JavaScript.

## Ghi chú
- Thư mục `images/` trống — không dùng ảnh; avatar thể hiện bằng chữ viết tắt CSS thuần.
- Biểu tượng liên hệ (thư, điện thoại, vị trí, GitHub) dùng ký tự HTML entity, không tải icon bên ngoài.
- Dữ liệu (Nguyễn Văn An, K67, liên hệ) chỉ là ví dụ minh hoạ, có thể thay bằng thông tin thật.

## Tác giả & Liên hệ
- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex09/
