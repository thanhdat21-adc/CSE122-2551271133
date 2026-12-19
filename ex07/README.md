# Bài 07 — Khuyến mãi Double Rich

Chương 1 — HTML5. Trang khuyến mãi sản phẩm dầu gội Double Rich dựng bằng HTML ngữ nghĩa kết hợp CSS flexbox, có responsive và giao diện tối.

## Mục tiêu
- Luyện dựng bố cục nhiều khối bằng thẻ ngữ nghĩa `article`, `header`, `section`.
- Sử dụng `flexbox` chia hai cột nội dung.
- Thực hành `float` cho ảnh sản phẩm và `::before` cho tiêu đề.
- Phản hồi theo `@media` (mobile) và `prefers-color-scheme: dark`.

## Cấu trúc thư mục
```
ex07/
├── index.html
├── css/style.css
└── images/   # DoubleRich.jpg
```

## Cách chạy
Mở `ex07/index.html` bằng trình duyệt. Không có JavaScript, không cần Internet.
```bash
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex07
npx serve .
# hoặc nháy đúp index.html / Live Server
```

## Kết quả

![Bài 07 — khuyến mãi Double Rich](../docs/screenshots/ex07-promo.png)

## Các khối trên trang
| Selector / id | Vai trò |
| --- | --- |
| `.promo-wrapper` | Thẻ `article` bao toàn bộ nội dung, nền trắng, bo góc, đổ bóng. |
| `header` / `header h1` | Dải tiêu đề đỏ "Công nghệ dầu gội dưỡng tóc mới". |
| `.sub-banner` | Dải phụ "TỎA SÁNG CÙNG DOUBLE RICH" nền hồng nhạt. |
| `.two-columns` | Containers `flex` chia hai cột trái/phải. |
| `.col-left` | Cột trái (có `border-right`) — vùng để trống. |
| `.col-right` | Cột phải: ảnh `DoubleRich.jpg` + danh sách sản phẩm, đối tượng. |
| `.col-right img` | Ảnh sản phẩm `float: right`, rộng 180px. |
| `.how-to-redeem` | Khối "Cách thức nhận giải" ở cuối trang. |
| `h3` / `h3::before` | Tiêu đề đỏ, thêm ký hiệu ô vuông `\25A1` phía trước. |

## Kỹ thuật CSS đáng chú ý
- `body` nền `#ececec`, font `"Segoe UI"`, `padding: 30px 16px`.
- `.promo-wrapper` `width: 860px; max-width: 100%; margin: 0 auto`, bo góc `8px`, `box-shadow: 0 12px 30px rgba(0,0,0,.15)`.
- Tone màu thương hiệu đỏ `#C8102E` (header, `h3`, `.sub-banner`) trên nền hồng `#FBE3E8`.
- `.two-columns { display: flex; }`, hai cột `.col-left/.col-right { flex: 1; }`.
- Ảnh dùng `float: right` kết hợp `margin-left: 16px` để chữ bao quanh.
- `h3::before { content: "\25A1"; margin-right: 8px; }` tạo bullet ô vuông.
- `@media (max-width: 640px)`: `.two-columns` đổi `flex-direction: column`, bỏ `border-right`, `.how-to-redeem` chuyển `width: 100%`.
- `@media (prefers-color-scheme: dark)`: chỉ đổi nền `body` sang `#1F2430`, nội dung trong thẻ giữ nguyên.

## Đối chiếu yêu cầu đề bài
- [x] Bố cục hai cột responsive bằng flexbox.
- [x] Header màu, dải phụ và khối hướng dẫn nhận giải.
- [x] Ảnh sản phẩm float trong cột phải, có `alt` mô tả.
- [x] Hỗ trợ màn hình nhỏ và chế độ tối qua `@media`.

## Ghi chú
- `images/DoubleRich.jpg` là ảnh tĩnh cục bộ, trang chạy hoàn toàn offline.
- `.col-left` để trống theo thiết kế mẫu; khối dưới `.how-to-redeem` chiếm `width: 50%`.

## Tác giả & Liên hệ
- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex07/
