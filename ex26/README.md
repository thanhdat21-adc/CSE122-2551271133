# Bài 26 — Form đăng ký CLB (Bootstrap validation)

Chương 4 — Bootstrap 5. Form đăng ký câu lạc bộ dùng cơ chế `needs-validation` của Bootstrap kết hợp JavaScript thuần để chặn gửi và hiện thông báo.

## Mục tiêu

- Dùng `form.needs-validation` + `novalidate` để tự kiểm tra.
- Hiển thị lỗi bằng `invalid-feedback` của Bootstrap.
- Nhóm radio / checkbox với `form-check form-check-inline`.
- Hiện `alert alert-success` khi hợp lệ, ẩn bằng lớp `d-none`.

## Cấu trúc thư mục

```
ex26/
├── index.html      # card header xanh lá + form 7 trường
├── css/style.css   # cỡ chữ label, bo góc card
└── js/script.js    # xử lý submit / reset
```

## Cài đặt & chạy

Cần Internet cho CDN Bootstrap 5.3.3 (`cdn.jsdelivr.net`). Mở `ex26/index.html`, thử gửi khi trống hoặc nhập mã sinh viên sai định dạng.

## Trường dữ liệu

| id | Nhãn | Ràng buộc |
| --- | --- | --- |
| `#fullName` | Họ và tên | `required` |
| `#studentId` | Mã sinh viên | `pattern="[0-9]{8,10}"` — "Mã sinh viên gồm 8 - 10 chữ số." |
| `#email` | Email | `type="email"` `required` |
| `#phone` | Số điện thoại | `pattern="0[0-9]{9}"` |
| `#levelBasic` `#levelGood` `#levelExcellent` | Trình độ | nhóm radio Cơ bản / Khá / Tốt, `required` |
| `#classGroup` | Chọn lớp | `form-select`: 67CNTT1 (mặc định), 67CNTT2, 67KTPM1, 67HTTT1 |
| `#commitment` | Cam kết | checkbox `required` |

## Component Bootstrap

`card shadow`, `card-header bg-success text-white`, `card-body`, `row g-3`, `col-md-6`, `form-label`, `form-control`, `form-select`, `invalid-feedback`, `form-check form-check-inline`, `d-grid gap-2 d-md-flex justify-content-md-end`, `btn btn-outline-secondary`, `btn btn-success`, `alert alert-success d-none`.

## Cách script hoạt động

1. Sự kiện `submit` trên `.needs-validation`: gọi `checkValidity()`.
2. Nếu **không** hợp lệ → `preventDefault()` + `stopPropagation()`, thêm lớp `was-validated` để Bootstrap tô đỏ ô sai, ẩn `#successAlert`.
3. Nếu hợp lệ → vẫn `preventDefault()` (không có backend), bỏ `d-none` để hiện "Đăng ký thành công".
4. Sự kiện `reset` → gỡ `was-validated`, ẩn lại thông báo.

## Đối chiếu yêu cầu đề bài

- [x] Form Bootstrap có label, input, select, radio, checkbox.
- [x] Kiểm tra dữ liệu trước khi gửi.
- [x] Thông báo lỗi riêng cho từng trường.
- [x] CSS tự viết đặt trong `css/style.css`, không inline.

## Ghi chú

- Dữ liệu không gửi đi đâu; `bootstrap.bundle.min.js` được nạp cho đồng bộ nhưng phần kiểm tra là JavaScript thuần.
