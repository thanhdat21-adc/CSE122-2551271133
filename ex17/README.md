# Bài 17 — Kiểm tra biểu mẫu bằng JavaScript (regex)

Chương 2 — Lập trình JavaScript. Form đăng ký tự kiểm tra từng ô khi gõ và khi bấm gửi, báo lỗi ngay dưới ô sai, đúng như hình `Bai17.png`.

## Mục tiêu

- Dùng biểu thức chính quy kiểm tra email.
- Ràng buộc dữ liệu bằng `addEventListener("input" / "blur")`.
- Chặn `submit` khi dữ liệu chưa hợp lệ, phản hồi bằng khối thông báo.

## Cấu trúc thư mục

```
ex17/
├── index.html        # form 4 trường + vùng kết quả
├── css/style.css     # thẻ kem, viền đỏ khi sai, viền xanh khi đúng
├── js/script.js      # bảng RULES + checkRule / validateForm
└── images/preview.png  # ảnh chụp kết quả (đề yêu cầu thư mục images/)
```

## Cách chạy

Mở `ex17/index.html` bằng trình duyệt. Thử để trống họ tên, nhập `an@example` (thiếu tên miền), mật khẩu dưới 6 ký tự, hoặc xác nhận mật khẩu lệch để xem thông báo lỗi. Không cần Internet.

```bash
# Cách 1 — mở trực tiếp: nhấp đúp vào ex17/index.html

# Cách 2 — chạy bằng Node (cần Node.js đã cài):
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133
npx serve .            # rồi mở http://localhost:3000/ex17/

# Cách 3 — VS Code: cài extension "Live Server",
# chuột phải ex17/index.html → "Open with Live Server"
```

## Các khối trên trang

| Selector / id | Vai trò |
| --- | --- |
| `.form-card` | Thẻ trắng viền `#FED7AA`, tiêu đề `#C2410C` |
| `#registerForm` | Form có `novalidate` — trình duyệt không tự báo lỗi |
| `.field[data-rule]` | Ô bọc từng trường: `name`, `email`, `password`, `confirm` |
| `.feedback` | Dòng chữ báo ✓ / ✗ ngay dưới mỗi ô |
| `#formResult` | Thông báo tổng khi gửi (`role="status"`) |

## Luật kiểm tra

| Trường | Điều kiện hợp lệ | Câu lỗi |
| --- | --- | --- |
| Họ và tên | khác rỗng sau `trim()` | "Họ tên không được để trống" |
| Email | khớp `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` | "Email không hợp lệ (thiếu tên miền)" |
| Mật khẩu | ≥ 6 ký tự | "Mật khẩu phải có ít nhất 6 ký tự" |
| Xác nhận | không rỗng và khớp mật khẩu | "Xác nhận mật khẩu chưa khớp" |

## Cách script hoạt động

1. `checkRule(rule)` — thêm lớp `valid` / `invalid` cho `.field` và ghi `.feedback`.
2. Lớp `checked` đảm bảo ô chưa từng chạm vào thì **không** báo lỗi, tránh đỏ toàn form khi mới tải.
3. `validateForm()` — chạy hết `RULES`, trả về `false` nếu còn ô sai.
4. Sự kiện `submit` — luôn `preventDefault()`; nếu hợp lệ thì in "✓ Đăng ký thành công cho …", `form.reset()` và xoá trạng thái; ngược lại in "✗ Vui lòng sửa các ô được đánh dấu đỏ.".

## Đối chiếu yêu cầu đề bài

- [x] Kiểm tra bằng JavaScript, không dùng báo lỗi mặc định của trình duyệt.
- [x] Báo lỗiay riêng cho từng ô.
- [x] Chỉ gửi khi tất cả trường hợp lệ.
- [x] CSS tách riêng, không inline style.

## Ghi chú

- Trang không gửi dữ liệu đi đâu cả (`preventDefault`), nên không cần backend.

## Kết quả

![Bài 17 — kiểm tra biểu mẫu bằng JavaScript](images/preview.png)

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, HK I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex17/
