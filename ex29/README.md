# Bài 29 — Bảng điểm sinh viên (Bootstrap table)

Chương 4 — Bootstrap 5. Bảng "Danh sách sinh viên" có sọc xen kẽ, tô sáng dòng khi rê chuột, badge trạng thái và phân trang.

## Mục tiêu

- `table table-striped table-hover` với `thead` tối.
- `table-responsive` để bảng cuộn ngang trên màn hẹp thay vì vỡ bố cục.
- `badge text-bg-success` / `text-bg-warning` cho cột trạng thái.
- `pagination justify-content-center` với `page-item active` / `disabled`.

## Cấu trúc thư mục

```
ex29/
├── index.html      # tiêu đề + badge tổng + bảng + phân trang
└── css/style.css   # màu sọc, ô điểm, cỡ badge
```

## Cài đặt & chạy

Cần Internet cho CDN Bootstrap 5.3.3. Mở `ex29/index.html`, rê chuột qua từng dòng để thấy tô sáng.

## Bảng gồm 6 cột

`#` · `Mã SV` · `Họ và tên` · `Lớp` · `Điểm` · `Trạng thái`.

Mười dòng mẫu: 2251060001 Nguyễn Văn An (67CNTT1, 8.5, Đạt), 2251060002 Trần Thị Bình (7.0, Đạt), 2251060003 Lê Minh Cường (67CNTT2, 5.5, Thi lại), 2251060004 Phạm Thu Dung (67KTPM1, 9.0, Đạt), 2251060005 Hoàng Gia Hân (6.5, Đạt)… tới 2251060010.

## CSS tự viết

```css
.student-table { --bs-table-striped-bg: #f8f9fa; --bs-table-hover-bg: #e9ecef; }
thead { background: #212529; color: #fff; white-space: nowrap; }
.score-cell { font-weight: 600; }
```

Điểm nổi bật: **đè biến CSS của Bootstrap** (`--bs-table-striped-bg`) thay vì viết lại selector `tbody tr:nth-child(odd)`.

## Đối chiếu yêu cầu đề bài

- [x] Bảng nhiều cột, có sọc và hover.
- [x] Cột trạng thái dùng badge màu.
- [x] Thanh phân trang giữa trang.
- [x] Đầu trang `#` và `scope="col"` cho accessibility.

## Ghi chú

- Badge "Tổng: 42" lấy theo hình `Bai29.png`: 42 sinh viên chia 3 trang, trang này hiển thị một phần nên số dòng ít hơn con số tổng.
- Các nút phân trang là `href="#"` — chưa có logic chia trang.
