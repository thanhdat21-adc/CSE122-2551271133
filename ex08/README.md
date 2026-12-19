# Bài 08 — Trang tin "Ai? Cái gì? Ở đâu?"

Chương 1 — HTML5. Xây dựng trang tin tức nhiều chuyên mục với layout flex, điều hướng bằng anchor link và responsive.

## Mục tiêu
- Sử dụng thẻ ngữ nghĩa HTML5: `header`, `nav`, `main`, `section`, `article`
- Tạo layout hai cột (nav + nội dung) bằng CSS Flexbox
- Liên kết nội bộ qua `id` và `href="#..."` để cuộn tới chuyên mục
- Responsive: tự xếp cột trên màn hình nhỏ và hỗ trợ dark mode

## Cấu trúc thư mục
```
ex08/
├── index.html
├── css/style.css
└── images/
    ├── Am_thuc.jpg
    ├── Nhac_dan_ca.jpg
    ├── Suc_khoe_03.jpg
    ├── comtrua.jpg
    ├── nhac_thieu_nhi.jpg
    ├── nosmoke.jpg
    └── traucau.jpg
```

## Cách chạy
Mở `ex08/index.html` bằng trình duyệt. Không có JavaScript, không cần Internet.
```bash
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex08
npx serve .
# hoặc nháy đúp index.html / Live Server
```

## Các khối trên trang
| Selector / id | Vai trò |
| --- | --- |
| `.page#top` | Bao toàn bộ nội dung, neo về đầu trang |
| `header h1` | Tiêu đề trang, gạch chân màu xanh `#1668C1` |
| `.layout` | Flex container chứa nav và main |
| `nav` | Cột điều hướng trái (190px), mục lục chuyên mục |
| `nav .nav-title` | Nhãn "CHUYÊN MỤC" in hoa, letter-spacing |
| `nav a` | Link tới từng `section` bằng anchor |
| `main` | Vùng nội dung chính, flex: 1 |
| `section#love` | Chuyên mục Tình yêu và gia đình (2 bài) |
| `section#health` | Chuyên mục Sức khỏe (2 bài) |
| `section#travel` | Chuyên mục Du lịch (1 bài, không ảnh) |
| `section#food` | Chuyên mục Ẩm thực (1 bài) |
| `section#music` | Chuyên mục Âm nhạc (2 bài) |
| `h2.cat-bar` | Thanh tiêu đề chuyên mục nền xanh, bo góc |
| `article` | Mỗi bài viết: text trái + ảnh phải, flex gap 14px |
| `.back a` | Link "Về đầu trang" canh phải cuối mỗi article |

## Kỹ thuật CSS đáng chú ý
- Flexbox layout: `.layout` dùng `display: flex`; `nav` cố định `flex: 0 0 190px`, `main` chiếm `flex: 1`
- `article img`: `object-fit: cover` với kích thước `140x100px` giữ tỉ lệ ảnh, `border-radius: 6px`
- Anchor link nội bộ: mỗi section có `id`, nav và `.back` dùng `href="#..."` để cuộn
- `@media (max-width:640px)`: đổi `flex-direction` sang column cho `.layout` và `article`; `article img` mở `width: 100%`
- `@media (prefers-color-scheme: dark)`: nền `body` chuyển `#1A1F26`, nội dung trong `.page` giữ nền trắng

## Đối chiếu yêu cầu đề bài
- [x] Trang tin nhiều chuyên mục (5 section), mỗi section có ít nhất 1 article
- [x] Sử dụng đủ 7 ảnh jpg minh họa trong các bài viết
- [x] Navigation bằng liên kết nội bộ tới từng chuyên mục và về đầu trang
- [x] Layout responsive: co giãn trên desktop, xếp dọc trên mobile

## Ghi chú
- Chuyên mục Du lịch không có ảnh minh họa trong thiết kế gốc; chỉ dùng text.
- Ảnh trong bài đặt bên phải đoạn text nhờ `article { display: flex }` theo hàng ngang.
- Header có `border-bottom: 3px solid` tạo đường phân cách dày với nội dung bên dưới.

## Tác giả & Liên hệ
- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex08/
