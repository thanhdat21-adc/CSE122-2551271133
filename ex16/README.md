# Bài 16 — Danh sách việc cần làm (DOM CRUD)

Chương 2 — Lập trình JavaScript. Thêm / đánh dấu xong / xoá công việc ngay trên trang, kèm dòng tổng kết số việc còn lại.

## Mục tiêu

- Tạo và xoá phần tử DOM bằng `createElement`, `append`, `remove`.
- Dùng checkbox thật nhưng vẽ lại giao diện bằng CSS (`appearance: none`).
- Event delegation cho danh sách thay vì gắn listener cho từng dòng.

## Cấu trúc thư mục

```
ex16/
├── index.html      # header, ô nhập, danh sách rỗng, footer tổng kết
├── css/style.css   # thẻ tím, gạch ngang khi xong
└── js/script.js    # thêm / toggle / xoá + cập nhật tổng kết
```

## Cách chạy

Mở `ex16/index.html` bằng trình duyệt. Gõ nội dung vào ô "Nhập việc cần làm..." rồi bấm **Thêm** (hoặc phím Enter), tick để hoàn thành, bấm nút xoá ở cuối dòng. Không cần Internet.

## Các khối trên trang

| Selector / id | Vai trò |
| --- | --- |
| `.todo-card` / `.todo-header` | Thẻ tím `#6D28D9` chứa tiêu đề và mô tả |
| `#taskInput` | Ô nhập nội dung công việc |
| `#addButton` | Nút "Thêm" |
| `#taskList` | `<ul>` chứa các `li.task-item` do JavaScript sinh ra |
| `#taskSummary` | Dòng "Còn N việc chưa hoàn thành" |
| `.task-check` | Checkbox tuỳ biến, `::after { content: "✓" }` |
| `.task-item.done` | Dòng đã xong: chữ xám `#9CA3AF` gạch ngang |
| `.task-delete` | Nút xoá nền `#FDE2E2`, chữ `#B91C1C` |

## Kiến thức sử dụng

- **HTML5**: `main` / `header` / `section` / `ul` / `footer`, `label.visually-hidden` cho ô nhập.
- **CSS**: `appearance: none`, `:checked`, `border-bottom: 1px dashed`, `transition`.
- **JavaScript**: `createElement`, `appendChild`, `classList.toggle`, `closest`, `addEventListener` trên `change` và `click`, `filter` để đếm.

## Dữ liệu mẫu khởi đầu

Ba công việc được cài sẵn theo hình minh hoạ: "Đọc chương HTML5 cơ bản" (đã xong), "Làm bài tập CSS Grid", "Quay video OBS nộp bài".

## Đối chiếu yêu cầu đề bài

- [x] Thêm công việc mới từ ô nhập.
- [x] Đánh dấu hoàn thành / bỏ đánh dấu.
- [x] Xoá từng công việc.
- [x] Hiển thị số việc còn lại.
- [x] Nội dung động được chèn bằng `textContent`, không nối chuỗi vào `innerHTML`.

## Ghi chú

- Danh sách chỉ lưu trong bộ nhớ: tải lại trang sẽ quay về 3 công việc mẫu (đề bài không yêu cầu `localStorage`).
