# Bài 05 — Công ty Hoa tươi Nhân Ái

Chương 1 — HTML5. Trang giới thiệu công ty hoa tươi sử dụng CSS Grid hai cột và danh sách kiểu square/circle để phân loại nội dung.

## Mục tiêu
- Dùng thẻ semantic HTML5: `article`, `section`, `h1`–`h2`, `ul`, `img`
- Bố cục hai cột bằng CSS Grid (`grid-template-columns: 220px 1fr`)
- Phân biệt thông tin qua `list-style-type` (square, circle)
- Responsive: @media breakpoint 600px chuyển về một cột

## Cấu trúc thư mục
```
ex05/
├── index.html
├── css/style.css
└── images/   # Rose.gif
```

## Cách chạy
Mở `ex05/index.html` bằng trình duyệt. Không có JavaScript, không cần Internet.
```bash
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex05
npx serve .
# hoặc nháy đúp index.html / Live Server
```

## Các khối trên trang
| Selector / id | Vai trò |
| --- | --- |
| `.newsletter` | Bao toàn bộ nội dung, width 860px, margin auto |
| `h1` | Tiêu đề "Công ty Hoa tươi Nhân Ái", màu #C2185B, canh giữa |
| `.two-columns` | Container grid hai cột: 220px (hình) + 1fr (văn bản) |
| `.rose` | Chứa ảnh Rose.gif, align-self center |
| `.rose img` | max-width 100%, border-radius 8px |
| `.section-label` | Nhãn đề mục (h2), nền hồng #FFC0CB, inline-block |
| `.square-list` | Danh sách giới thiệu công ty, list-style-type square |
| `.circle-list` | Danh sách liên hệ, list-style-type circle |
| `.copyright` | Dòng bản quyền canh giữa, link màu #0000EE |

## Kỹ thuật CSS đáng chú ý
- **CSS Grid 2 cột**: `.two-columns { display: grid; grid-template-columns: 220px 1fr; gap: 24px; }` — cột trái cố định 220px cho hình ảnh, cột phải tự giãn theo 1fr.
- **list-style-type khác nhau**: `.square-list` dùng `square`, `.circle-list` dùng `circle` để phân biệt trực quan hai nhóm thông tin.
- **`.section-label`**: `display: inline-block; background: #FFC0CB; padding: 4px 10px;` — biến thẻ `h2` thành badge nhỏ màu hồng.
- **`align-self: center`** trên `.rose`: canh giữa hình hồng dọc so với khối văn bản bên phải.
- **@media (max-width:600px)**: `.two-columns` đổi thành `grid-template-columns: 1fr` (một cột), `.rose` nhận `width: 60%; margin: 0 auto` để canh giữa hình ảnh.

## Đối chiếu yêu cầu đề bài
- [x] Sử dụng thẻ semantic HTML5 (article, section, h1, h2, ul)
- [x] Bố cục hai cột trái-phải bằng CSS Grid
- [x] Danh sách vuông (square) và tròn (circle) phân loại nội dung
- [x] Trang responsive trên màn hình nhỏ (<= 600px)

## Ghi chú
- Ảnh `Rose.gif` là file GIF động, có sẵn trong thư mục `images/`, không cần tải từ Internet.
- Font mặc định là Times New Roman, không nạp Google Fonts.
- Không có JavaScript; toàn bộ hiển thị thuần HTML + CSS.

## Tác giả & Liên hệ
- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, học kỳ I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex05/
