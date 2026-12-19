# Bài 19 — Ảnh trôi (float) và khối viền nét đứt

Chương 3 — CSS3 nâng cao. Trang giới thiệu Mũi Né: ảnh cát trôi sang trái, chữ bọc quanh, tiêu đề đổ bóng và thẻ nội dung viền nét đứt.

## Mục tiêu

- Dựng bố cục cổ điển bằng `float` và hiểu rõ **BFC / chứa float**.
- Dùng `text-shadow` cho tiêu đề.
- Làm nổi bật từ khoá bằng lớp riêng.

## Cấu trúc thư mục

```
ex19/
├── index.html      # figure ảnh + tiêu đề + thẻ giới thiệu
├── css/style.css   # float, viền nét đứt, bóng chữ
├── js/script.js    # nút tô sáng từ khoá + bật/tắt từng từ
└── images/muine.jpg
```

## Cách chạy

Mở `ex19/index.html` bằng trình duyệt. Có JavaScript (không tải thêm thư viện), không cần Internet.

```bash
# Cách 1: phục vụ tĩnh bằng Node
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex19
npx serve .

# Cách 2: mở trực tiếp
# Nháy đúp index.html, hoặc chuột phải → Open with Live Server (VS Code)
```

## Các khối trên trang

| Selector | Vai trò |
| --- | --- |
| `.intro-page` | `main` giới hạn bề rộng, căn giữa |
| `.sand-dune` | `figure` trôi trái: `float: left; width: 300px; margin: 0 42px 26px 0` |
| `.page-title` | "Mũi Né – Huyền bí và quyến rũ", màu `#C9A227` |
| `.intro-card` | Thẻ `border: 2px dashed #E07B00`, hai đoạn văn |
| `.keyword` | Từ khoá đỏ `#C62828` — "Phan Thiết", "Hòn Rơm" |

## Kỹ thuật CSS đáng chú ý

- `overflow: hidden` trên `.page-title` và `.intro-card` tạo BFC, khiến khối **không bị ảnh trôi đè lên** — đây là điểm chính của bài.
- `text-shadow: 3px 3px 7px rgba(0,0,0,.35)` cho tiêu đề.
- `@media (max-width: 768px)`: `float: none; width: 100%` để ảnh chiếm toàn bề rộng trên màn hẹp.

## JavaScript tương tác

`js/script.js` chèn nút **"Tô sáng từ khoá"** (inline style) vào đầu trang và dùng event delegation:

- Bấm nút — bật/tắt nền vàng `#FFF3C4` cho **mọi** `.keyword` cùng lúc.
- Bấm **từng** từ khoá — đảo trạng thái tô sáng riêng lẻ (không cần reload).

Float, BFC và `text-shadow` vẫn thuần CSS; JavaScript chỉ thêm/tắt lớp tô sáng.

## Đối chiếu yêu cầu đề bài

- [x] Ảnh đặt bên trái, văn bản bọc quanh.
- [x] Tiêu đề có bóng đổ.
- [x] Khung viền nét đứt quanh đoạn giới thiệu.
- [x] Từ khoá làm nổi bật bằng màu.

## Ghi chú

- Không dùng `float` để dàn trang toàn bộ bố cục; bài này chỉ dùng float cho ảnh chèn trong bài viết — phần còn lại vẫn là khối ngữ nghĩa.
