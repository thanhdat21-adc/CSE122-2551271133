# Bài 10 — Trang liên hệ (Form HTML)

Chương 1 — HTML5. Xây dựng một trang "Liên hệ" chỉ dùng form HTML thuần (không JavaScript validation — phần đó thuộc bài 17).

## Mục tiêu
- Nắm cấu trúc `<form>` với `action="#"` và `method="post"`.
- Sử dụng các loại điều khiển: `input` (`text`, `email`, `tel`, `checkbox`), `select`/`option`, `textarea`.
- Gắn `label` với `for`/`id` để truy cập được bằng bàn phím và trình đọc màn hình.
- Bố trí ô nhập theo lưới hai cột và nhóm nút gửi/nhập lại bằng `button` (`type="submit"`, `type="reset"`).

## Cấu trúc thư mục
```
ex10/
├── index.html
├── css/style.css
└── images/   # trống (chứa .gitkeep)
```

## Cách chạy
Mở `ex10/index.html` bằng trình duyệt. Không có JavaScript, không cần Internet.
```bash
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex10
npx serve .
# hoặc nháy đúp index.html / Live Server
```

## Các khối trên trang
| Selector / id | Vai trò |
| --- | --- |
| `.form-card` | Thẻ trắng bao quanh toàn bộ form (nội dung của `<article>`). |
| `header` | Dải tiêu đề teal `#0f766e`: `<h1>` + dòng mô tả. |
| `<form>` | Wrapper form, `action="#"` `method="post"`. |
| `#fullname` | `input type="text"` — Họ và tên (giá trị mẫu "Nguyễn Văn An"). |
| `#email` | `input type="email"` — Email. |
| `#phone` | `input type="tel"` — Số điện thoại. |
| `#subject` | `select` — Chủ đề ("Hỏi về khoá học", "Góp ý"). |
| `#message` | `textarea rows="4"` — Nội dung tin nhắn. |
| `#agree` | `input type="checkbox" checked` — Đồng ý nhận email. |
| `.two-column-row` | Hàng lưới hai cột nhóm các `.field`. |
| `.button-group` | Nhóm nút `.submit-button` / `.reset-button`. |

## Kỹ thuật CSS đáng chú ý
- `.form-card`: `width: 660px; max-width: 100%; margin: 0 auto`, `border-radius: 12px`, `box-shadow: 0 14px 34px rgba(0,0,0,.15)`.
- `.two-column-row`: `display: grid; grid-template-columns: 1fr 1fr; gap: 16px`.
- `input, select, textarea`: chiếm `width: 100%`, `padding: 10px`, `border: 1px solid #cbd5e1`, `border-radius: 8px`.
- Checkbox trong hàng hai cột: `width: auto; justify-self: center` để cân với `label` canh phải.
- `header` và `.submit-button` dùng nền teal `#0f766e`; `.reset-button` nền `#e2e8f0`.
- `@media (max-width:600px)`: `.two-column-row` dồn về `grid-template-columns: 1fr` (một cột).
- `@media (prefers-color-scheme: dark)`: chỉ đổi nền `body` sang `#111827`, nội dung trong thẻ giữ nguyên.

## Đối chiếu yêu cầu đề bài
- [x] Form dùng các loại input, select, textarea đa dạng.
- [x] Mỗi điều khiển có `label` liên kết `for`/`id`.
- [x] Bố cục hai cột responsively qua CSS grid + `@media`.
- [x] Thuần HTML/CSS, không JavaScript, không validation phía client.

## Ghi chú
- Giá trị `value`/nội dung `textarea` là dữ liệu mẫu để hiển thị; chúng không gửi đi thật vì `action="#"`.
- Không có kiểm tra ràng buộc (`required`, `pattern`...) ở bài này — để dành cho bài 17.

## Tác giả & Liên hệ
- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex10/
