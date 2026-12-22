# Bài 26 — Form đăng ký CLB Lập trình Web

Chương 4 — Bootstrap 6. Form đăng ký câu lạc bộ trong một card, dùng cơ chế kiểm dữ liệu `data-bs-validate` của v6 và hiện hộp kết quả bằng `alert`.

## Mục tiêu

- Bọc form trong `card` với header xanh `bg-success` và `fg-contrast-success` (chữ tự đổi tương phản — điểm mới v6).
- Kiểm tra dữ liệu bằng thuộc tính `data-bs-validate` trên `<form>` (thay cho `.was-validated`/`needs-validation` của v5, tô đỏ qua `:user-invalid`).
- Nhóm radio/checkbox đặt class `radio` / `check` **thẳng lên `<input>`** — v6 bỏ `.form-check` bọc ngoài.
- Khi submit hợp lệ, hiện `#ketQua` là `alert theme-success` và bỏ `d-none`.

## Cấu trúc thư mục

```
ex26/
├── index.html      # card header xanh + form 6 hàng + hộp kết quả
├── css/style.css   # chiều rộng card, layout .form-field
└── js/script.js    # xử lý submit / reset
```

## Cách chạy

Trang **nạp Bootstrap 6 từ CDN** nên cần Internet. Mở bằng một trong các cách:

- `npx serve` rồi vào `ex26/`, hoặc
- **Live Server** (Open with Live Server), hoặc
- double-click `ex26/index.html`.

Thử bấm "Đăng ký ngay" khi còn trống để thấy ô bị đỏ, rồi nhập hợp lệ để thấy hộp kết quả hiện ra.

## Các khối trên trang

| Khối | Selector / class v6 |
| --- | --- |
| Nền | `body.bg-1.py-7` > `.container` |
| Card | `card club-card shadow-sm mx-auto`, header `card-header bg-success fg-contrast-success fw-bold fs-lg` |
| Form | `<form id="frmClb" class="row g-5" data-bs-validate>` |
| Ô nhập | cột `md:col-6 form-field`, nhãn `form-label fw-semibold`, điều khiển `form-control` |
| Select | `<select class="form-control">` (v6 bỏ `form-select`) |
| Radio | `d-flex flex-wrap gap-7` > `.form-field` với `input.radio` + `label[for]` |
| Checkbox | `col-12 form-field` > `input.check` + `label` |
| Nút | `btn-solid theme-secondary` (reset) + `btn-solid theme-success` (submit) |
| Kết quả | `#ketQua` `alert theme-success mt-5 mb-0 d-none` |

## Kỹ thuật Bootstrap 6 đáng chú ý

- `data-bs-validate` trên form thay cơ chế `was-validated`; trình duyệt tự tô đỏ qua `:user-invalid`.
- `<select>` dùng luôn class `form-control` — v6 đã bỏ `.form-select`.
- Radio/checkbox không cần `form-check`: đặt class `radio` / `check` trực tiếp lên `<input>`.
- Nút là `btn-solid theme-success` / `btn-solid theme-secondary` — không còn `.btn` + `.btn-success`.
- `fg-contrast-success` + `fs-lg` trên header (utility màu chữ/size kiểu mới).
- Thang spacing v6: `py-7`, `p-7`, `row g-5`, `gap-7`, `mt-5`, `me-3`.
- Script bài nạp SAU bundle: `bootstrap.bundle.min.js` (module) rồi `js/script.js`.

## Đối chiếu yêu cầu đề bài

- [x] `body class="bg-1 py-7"` chứa trong `.container`.
- [x] Card có header xanh "Đăng ký Câu lạc bộ Lập trình Web", `card-body p-7`.
- [x] Form `id="frmClb"` có `data-bs-validate`, lưới `row g-5`.
- [x] Họ và tên + Mã SV + Email (`type="email"`) đều `required`; chọn Lớp bằng `select.form-control`.
- [x] Nhóm 3 radio "Kỹ năng yêu thích" (HTML5/CSS3 mặc định checked).
- [x] Textarea "Mục tiêu tham gia" `rows="3"`.
- [x] Checkbox cam kết `checked required`.
- [x] Nút Nhập lại (reset) + Đăng ký ngay (submit).
- [x] `#ketQua` ẩn bằng `d-none`, JS điền nội dung khi hợp lệ và ẩn lại khi reset.

## Ghi chú

- Dữ liệu không gửi đi đâu; `js/script.js` chỉ chặn `submit`, gọi `checkValidity()` rồi bỏ `d-none` cho hộp `#ketQua`.
- `css/style.css` dùng `:has(.radio)/(.check)` để đổi `.form-field` sang hàng ngang — tiện ích CSS hiện đại đi kèm v6.

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt
- **Mã sinh viên:** `2551271133`
- **Lớp / Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi
- **Email:** axyz25242@gmail.com
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex26/
