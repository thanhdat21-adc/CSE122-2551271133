# Bài 02 — Quảng cáo tour Trung Hoa

Chương 1 — HTML5. Trang quảng cáo một chiều tour Bắc Kinh – Thượng Hải – Hàng Châu do công ty du lịch Hoàn Mỹ tổ chức, sử dụng bố cục nổi (float) và gradient nền.

## Mục tiêu
- Xây dựng trang quảng cáo du lịch một khối (`article.banner`) với heading, ảnh nổi và nhiều đoạn văn.
- Vận dụng CSS: `linear-gradient`, `box-shadow`, `float` kết hợp `overflow: hidden` tạo clearfix.
- Responsive: media query `max-width: 600px` chuyển ảnh từ float sang block full-width.
- Hỗ trợ `prefers-color-scheme: dark` để đổi nền trang khi hệ thống ở chế độ tối.

## Cấu trúc thư mục
```
ex02/
├── index.html      # Trang quảng cáo tour Trung Hoa (article.banner + h1 + img + 3p)
├── css/style.css   # Style gradient vàng đồng, float ảnh, responsive, dark mode
└── images/         # greatwall.jpg — ảnh Vạn Lý Trường Thành (inner-image, float:right, 260px)
```

## Cách chạy
Mở `ex02/index.html` bằng trình duyệt. Không có JavaScript, không cần Internet.

```bash
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex02
npx serve .
# hoặc nháy đúp index.html / Open with Live Server
```

## Các khối trên trang
| Selector / id | Vai trò |
| --- | --- |
| `.banner` | Thẻ `<article>` bao toàn bộ nội dung; nền gradient vàng đồng, max-width 820px, tự căn giữa |
| `h1` | Tiêu đề lớn "Bất đáo Trường Thành phi hảo hán", font-size 26px, text-shadow |
| `.inner-image` | Ảnh `greatwall.jpg` float:right, width 260px, viền trắng mờ, border-radius 4px |
| `p` | Ba đoạn mô tả hành trình: Bắc Kinh, Thượng Hải, Hàng Châu; text-align justify, line-height 1.7 |
| `body` | Nền #f0f0f0, font Times New Roman, padding 40px 16px; dark mode đổi sang #1F2430 |

## Kỹ thuật CSS đáng chú ý
- **Gradient nền**: `linear-gradient(160deg, #C9A227, #A8861B)` — tông vàng đồng sang trọng phù hợp chủ đề Trung Hoa.
- **Box-shadow nổi khối**: `0 10px 24px rgba(0,0,0,0.25)` tạo chiều sâu cho thẻ banner.
- **Float + clearfix**: `.inner-image` dùng `float: right`; `.banner` set `overflow: hidden` để chứa float, không cần clear riêng.
- **Border bán-transparent**: ảnh có `border: 3px solid rgba(255,255,255,0.85)` — viền trắng mờ nổi trên nền gradient.
- **Responsive 600px**: `@media (max-width:600px)` huỷ float, chuyển ảnh thành `display:block; margin:0 auto; width:100%` cho màn hình nhỏ.
- **Dark mode**: `@media (prefers-color-scheme: dark)` chỉ đổi `body` background thành `#1F2430`, giữ nguyên gradient nội dung bên trong.

## Đối chiếu yêu cầu đề bài
- [x] Sử dụng HTML5 semantic: `<article>`, `<h1>`, `<p>`, `<img>` với `alt` mô tả.
- [x] CSS file tách riêng (`css/style.css`), liên kết bằng `<link>`.
- [x] Ảnh chèn từ thư mục `images/`, áp dụng float để văn bản bao quanh.
- [x] Trang hiển thị đúng trên desktop lẫn mobile (viewport meta + media query).

## Ghi chú
- Font mặc định "Times New Roman", serif — phù hợp phong cách quảng cáo cổ điển Trung Hoa.
- `font-weight: bold` đặt trên `.banner` nên toàn bộ text thừa kế in đậm; `h1` và `p` không ghi đè weight.
- Không dùng lớp/id cho `h1` hay `p`: selector thẻ trực tiếp vì trang chỉ có một banner duy nhất.

## Tác giả & Liên hệ
- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex02/
