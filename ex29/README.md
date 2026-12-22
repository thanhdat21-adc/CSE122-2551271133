# Bài 29 — Bảng dữ liệu sinh viên & Phân trang

Chương 4 — Bootstrap 6. Trang "Bảng kết quả học tập": bảng có sọc/hover, `badge theme-*` cho cột trạng thái và thanh phân trang đổi trang bằng script module.

## Mục tiêu

- Bảng `table table-striped table-hover align-middle` bọc trong `table-responsive` (ở v6 là container query cho bảng) để cuộn ngang trên màn hẹp.
- Đầu bảng tối bằng `data-bs-theme="dark"` trên `<thead>` (v6 đã bỏ `.table-dark`).
- Cột trạng thái dùng `badge theme-success` / `theme-warning`; badge tổng kích thước lớn `badge badge-lg theme-primary`.
- Phân trang `pagination` chuyển trang bằng một đoạn `<script type="module">` inline.

## Cấu trúc thư mục

```
ex29/
├── index.html      # header + bảng + phân trang + script module inline
└── css/style.css   # padding container, biến màu sọc/hover
```

## Cách chạy

Trang **nạp Bootstrap 6 từ CDN** nên cần Internet. Mở bằng `npx serve` (vào `ex29/`), **Live Server**, hoặc double-click `ex29/index.html`. Thu hẹp ~375px để thấy bảng cuộn ngang; bấm số trang để đổi `.active`.

## Các khối trên trang

| Khối | Selector / class v6 |
| --- | --- |
| Nền / Card | `body.bg-1` > `.container` > `card shadow-sm` > `card-body p-7` |
| Tiêu đề + badge | `d-flex justify-content-between align-items-center mb-5`, `h4 fw-bold mb-0`, `badge badge-lg theme-primary` |
| Bảng | `table-responsive` > `table table-striped table-hover align-middle mb-0` |
| Đầu bảng | `<thead data-bs-theme="dark">` + 6 `th scope="col"` |
| Trạng thái | `span.badge theme-success` / `theme-warning` |
| Phân trang | `nav[aria-label]` > `ul.pagination justify-content-center mb-0`, `li.page-item` (`.disabled`, `.active`) > `a.page-link` |

## Kỹ thuật Bootstrap 6 đáng chú ý

- `<thead data-bs-theme="dark">` thay `.table-dark` đã bị bỏ — chữ đầu bảng tự đảo sáng.
- Badge dùng `theme-*` (tự chọn màu chữ tương phản), phóng to bằng `badge-lg`; bỏ `text-bg-*`/`bg-dark` của v5.
- `align-middle` canh giữa ô, `table-responsive` nay hoạt động như container query.
- Trang đang chọn mang `aria-current="page"`; trang "Trước" bị `disabled` + `tabindex="-1"`.
- Script inline `type="module"` chỉ bật/tắt lớp `active` khi bấm số trang (không tải lại).
- `css/style.css` **đè biến CSS** `--bs-table-striped-bg` / `--bs-table-hover-bg` (=`--bs-bg-2/3`) thay vì viết lại selector.
- Spacing v6: `mb-5` (1rem), `p-7` (1.5rem).

## Đối chiếu yêu cầu đề bài

- [x] Nền `body.bg-1`, nội dung trong `card.card-body.p-7`.
- [x] Thanh tiêu đề + badge "Học kỳ 2 - 2026" (`badge-lg theme-primary`).
- [x] Bảng 6 cột: #, Mã SV, Họ và tên, Lớp, Điểm TB, Trạng thái, có `scope="col"`.
- [x] `thead` tối bằng `data-bs-theme="dark"`; `table-striped` + `table-hover` + `align-middle`.
- [x] 5 sinh viên mẫu; Dũng 4.2 → `theme-warning` "Thi lại", còn lại `theme-success` "Đạt".
- [x] `table-responsive` để cuộn ngang.
- [x] Phân trang Trước (disabled) / 1 (active) / 2 / 3 / Sau.
- [x] Script module chuyển `.active` khi bấm số trang.

## Ghi chú

- Bài không có `js/script.js` riêng cũng không có `images/`; logic phân trang nằm inline trong `index.html`.
- Liên kết trang là `href="#p1..#p3"` — chỉ minh hoạ, dữ liệu không đổi thật.

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt
- **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi
- **Email:** axyz25242@gmail.com
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex29/
