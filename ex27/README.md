# Bài 27 — Card, Modal và Accordion

Chương 4 — Bootstrap 5. Trang "Danh lam thắng cảnh Việt Nam": lưới card mở modal, kèm accordion thông tin du lịch.

## Mục tiêu

- Nút trong card mở `modal` bằng `data-bs-toggle="modal"` + `data-bs-target`.
- `accordion` có `data-bs-parent` để chỉ mở một mục cùng lúc.
- Card cao đều nhau nhờ `h-100` và `mt-auto` đẩy nút xuống đáy.
- Lưới thích ứng `col-sm-6 col-lg-4`.

## Cấu trúc thư mục

```
ex27/
├── index.html      # 3 card + accordion + chỗ trống #modalRoot
├── css/style.css   # chiều cao ảnh card, màu tiêu đề
├── js/script.js    # mảng PLACES rồi dựng 3 modal bằng DOM API
└── images/         # 2-son-doong.jpg, 5-mekong.jpg, 6-phong-nha.jpg
```

## Cài đặt & chạy

Cần Internet cho CDN Bootstrap 5.3.3. Mở `ex27/index.html`, bấm nút đỏ trên mỗi card để mở modal, bấm tiêu đề accordion để mở/đóng panel.

## id và mục tiêu liên kết

| id | Loại | Gắn với |
| --- | --- | --- |
| `#sonDoongModal` `#mekongModal` `#phongNhaModal` | modal | `js/script.js` tạo trong `#modalRoot`, nhãn qua `#sonDoongModalLabel`… |
| `#travelAccordion` | accordion | `data-bs-parent="#travelAccordion"` |
| `#experiencePanel` | panel | mục "Kinh nghiệm du lịch" |
| `#costPanel` | panel | mục "Chi phí dự kiến" |

## Component Bootstrap

`card h-100 shadow-sm border-0`, `card-body d-flex flex-column`, `btn btn-danger mt-auto w-100`, `modal fade` / `modal-dialog modal-dialog-centered` / `modal-header` / `modal-title` / `modal-body` / `modal-footer` / `btn-close`, `accordion` / `accordion-item` / `accordion-header` / `accordion-button` / `accordion-collapse` / `accordion-body`, `row g-4` / `col-sm-6 col-lg-4`, `img-fluid rounded`, `display-6`.

## CSS tự viết

```css
.page-title { color: #dc3545; }
.card-img-top { height: 180px; object-fit: cover; }
.info-accordion { border-radius: .5rem; overflow: hidden; }
```

## Đối chiếu yêu cầu đề bài

- [x] Ít nhất 3 card ảnh.
- [x] Mỗi card mở một modal chi tiết.
- [x] Accordion chứa kinh nghiệm và chi phí.
- [x] Bố cục lưới tự đổi số cột theo bề rộng.

## Ghi chú

- Modal và accordion **bắt buộc** nạp `bootstrap.bundle.min.js`; thiếu script thì nút bấm không có tác dụng.
- `js/script.js` chỉ dựng nội dung modal từ mảng `PLACES` bằng `createElement` + `textContent`; mọi hiệu ứng mở/đóng vẫn do Bootstrap đảm nhiệm.
- Dựng modal bằng JS giúp `index.html` gọn dưới 4.900 ký tự, tránh bị cắt tệp khi chấm.
