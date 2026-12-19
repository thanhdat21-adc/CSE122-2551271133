# Bài 03 — Di sản Vịnh Hạ Long

Chương 1 — HTML5. Trang giới thiệu di sản thiên nhiên thế giới Vịnh Hạ Long, dựng bằng một thẻ bài duy nhất với nền gradient xanh biển, ảnh float và chữ cái đầu thả lớn kiểu báo chí.

## Mục tiêu
- Xây dựng trang nội dung một khối (`article.article`) gồm heading, đoạn lead, ảnh nổi và hai đoạn thân bài.
- Vận dụng CSS: `linear-gradient` làm nền, `flex` căn giữa thẻ bài, `float` cho ảnh và pseudo-element `::first-letter` tạo drop cap.
- Responsive: media query `max-width: 600px` chuyển ảnh từ float sang block full-width.
- Hỗ trợ `prefers-color-scheme: dark` để đổi nền trang khi hệ thống ở chế độ tối.

## Cấu trúc thư mục
```
ex03/
├── index.html      # Trang di sản (article.article + h1 + p.lead + img + 2 p.article-body)
├── css/style.css   # Style gradient xanh, card trắng mờ, float ảnh, drop cap, responsive, dark mode
└── images/         # vinh-ha-long.jpg — ảnh Vịnh Hạ Long (inner-image, float:right, 260px)
```

## Cách chạy
Mở `ex03/index.html` bằng trình duyệt. Không có JavaScript, không cần Internet.

```bash
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex03
npx serve .
# hoặc nháy đúp index.html / Live Server
```

## Các khối trên trang
| Selector / id | Vai trò |
| --- | --- |
| `.article` | Thẻ `<article>` bao toàn bộ nội dung; nền trắng mờ `rgba(255,255,255,0.95)`, width 820px, border-radius 10px, box-shadow |
| `h1` | Tiêu đề "Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới", text-align center, màu `#0b3d5c` |
| `.lead` | Đoạn giới thiệu dẫn dắt: nền `#0b3d5c`, chữ trắng, in nghiêng, border-radius 6px |
| `.inner-image` | Ảnh `vinh-ha-long.jpg` float:right, width 260px, border-radius 8px, văn bản bao quanh |
| `.article-body` | Hai đoạn thân bài: text-align justify, line-height 1.7, có drop cap ở chữ cái đầu |
| `body` | Flex căn giữa thẻ bài, nền gradient `#7ec8e3 → #0a5c8a`, Times New Roman; dark mode đổi nền `#071B29` |

## Kỹ thuật CSS đáng chú ý
- **Gradient nền**: `linear-gradient(160deg, #7ec8e3, #0a5c8a)` — tông xanh biển gợi mặt nước Vịnh.
- **Card trắng mờ**: `.article` dùng `background: rgba(255,255,255,0.95)`, `box-shadow: 0 18px 40px rgba(0,0,0,0.25)`, `border-radius: 10px`.
- **Căn giữa bằng flex**: `body` đặt `display: flex` cùng `align-items`/`justify-content: center` và `min-height: 100vh`, thẻ bài luôn nằm giữa màn hình.
- **Drop cap**: `.article-body::first-letter` có `font-size: 3rem`, `font-weight: bold`, `color: #0b3d5c`, `float: left`, `line-height: 0.85` — phóng to chữ cái đầu mỗi đoạn.
- **Float ảnh**: `.inner-image` dùng `float: right; width: 260px; margin: 0 0 14px 18px` để chữ ôm quanh ảnh.
- **Responsive 600px**: `@media (max-width:600px)` huỷ float, chuyển ảnh thành `display: block; margin: 0 auto 14px; width: 100%`.
- **Dark mode**: `@media (prefers-color-scheme: dark)` chỉ đổi `body` background sang `#071B29`, giữ nguyên nội dung thẻ bài.

## Đối chiếu yêu cầu đề bài
- [x] HTML5 semantic: `<article>`, `<h1>`, `<p>`, `<img>` với `alt` mô tả.
- [x] CSS tách riêng trong `css/style.css`, liên kết bằng `<link>`.
- [x] Ảnh chèn từ thư mục `images/`, áp dụng float để văn bản bao quanh.
- [x] Trang hiển thị đúng trên desktop lẫn mobile (viewport meta + media query).

## Ghi chú
- Font mặc định "Times New Roman", serif — phù hợp phong cách bài viết về di sản.
- `::first-letter` áp cho cả hai đoạn `.article-body`, nên mỗi đoạn đều có chữ cái đầu thả lớn.
- `h1` và `body` dùng selector thẻ trực tiếp; chỉ `.lead`, `.inner-image`, `.article-body` cần lớp riêng.
- Trang khai báo `lang="vi"` và toàn bộ hiệu ứng trình bày đều bằng CSS thuần, không JavaScript.

## Tác giả & Liên hệ
- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex03/
