# Bài 30 — Dashboard lớp học phần

Chương 4 — Bootstrap 5. Trang quản lý có sidebar tối, bốn thẻ thống kê, thanh tiến độ theo chương và danh sách bài tập.

## Mục tiêu

- Kết hợp layout tự viết (`display: flex` cho sidebar + vùng nội dung) với lưới Bootstrap cho thẻ thống kê.
- `progress` / `progress-bar` tô màu theo trạng thái.
- `list-group list-group-flush` cho bảng tiến độ chương.
- Điều khiển chiều rộng thanh tiến độ bằng **class CSS**, không dùng inline `style`.

## Cấu trúc thư mục

```
ex30/
├── index.html      # sidebar + 4 stat card + progress + chapter list
└── css/style.css   # sidebar tối, cỡ số liệu, lớp chiều rộng progress
```

## Cài đặt & chạy

Cần Internet cho CDN Bootstrap 5.3.3. Mở `ex30/index.html`; thu màn hình dưới 768 px để sidebar chuyển thành hàng ngang.

## Số liệu trên trang

| Thẻ | Giá trị |
| --- | --- |
| Sinh viên | 128 |
| Đã nộp | 96 |
| Chưa nộp | 32 |
| Điểm TB | 7.8 |

Tiến độ theo chương: Chương 1 — HTML5 100 %, Chương 2 — JavaScript 82 %, Chương 3 — CSS3 74 %, Chương 4 — Bootstrap 5 45 %.

## CSS tự viết

```css
.dashboard { display: flex; min-height: 100vh; }
.sidebar { width: 230px; background: #212529; }
.stat-value { font-size: 2rem; font-weight: 700; }
.progress-slim { height: 8px; border-radius: 4px; }
.progress-seventy { width: 70%; }      .progress-seventy-five { width: 75%; }
.progress-seventy-eight { width: 78%; } .progress-twenty-five { width: 25%; }
@media (max-width: 767.98px) { /* sidebar xếp thành hàng */ }
```

## Component Bootstrap

`card stat-card border-0 shadow-sm` trong `row g-4` / `col-6 col-md-3`, `progress` + `progress-bar bg-primary|success|danger|warning` có `role="progressbar"`, `card border-0 shadow-sm chapter-card` với `card-header bg-white fw-bold`, `list-group list-group-flush`, `badge text-bg-warning|success|info|secondary`, `nav nav flex-column`.

## Đối chiếu yêu cầu đề bài

- [x] Sidebar điều hướng + vùng nội dung chính.
- [x] Thẻ số liệu thống kê.
- [x] Thanh tiến độ cho từng chương.
- [x] Danh sách bài tập kèm badge trạng thái.

## Ghi chú

- Không có `id` và không có `js/script.js`: dashboard tĩnh, các link sidebar là `href="#"`.
- Chiều rộng `progress` đặt bằng lớp `.progress-*` để tuân thủ quy ước "không inline style".
