# Bài 16 — Danh sách việc cần làm (DOM CRUD)

Chương 2 — Lập trình JavaScript. Thêm / đánh dấu xong / xoá công việc ngay trên trang, kèm dòng tổng kết số việc còn lại.

## Mục tiêu

- Tạo và xoá phần tử DOM bằng `createElement`, `append`, `remove`.
- Dùng checkbox thật nhưng vẽ lại giao diện bằng CSS (`appearance: none`).
- Event delegation cho danh sách thay vì gắn listener cho từng dòng.
- Ghi và đọc trạng thái bằng `localStorage` kèm `JSON.parse`/`JSON.stringify` có kiểm tra dữ liệu.

## Cấu trúc thư mục

```
ex16/
├── index.html        # header, ô nhập, danh sách rỗng, footer tổng kết
├── css/style.css     # thẻ tím, gạch ngang khi xong
├── js/script.js      # thêm / toggle / xoá + lưu localStorage
└── images/preview.png  # ảnh chụp kết quả (đề yêu cầu thư mục images/)
```

## Cách chạy

Mở `ex16/index.html` bằng trình duyệt. Gõ nội dung vào ô "Nhập việc cần làm..." rồi bấm **Thêm** (hoặc phím Enter), tick để hoàn thành, bấm nút xoá ở cuối dòng. Không cần Internet.

```bash
# Cách 1 — mở trực tiếp: nhấp đúp vào ex16/index.html

# Cách 2 — chạy bằng Node (cần Node.js đã cài):
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133
npx serve .            # rồi mở http://localhost:3000/ex16/

# Cách 3 — VS Code: cài extension "Live Server",
# chuột phải ex16/index.html → "Open with Live Server"
```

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
- **JavaScript**: `createElement`, `appendChild`, `closest`, `addEventListener` trên `change` và `click`, `filter` để đếm, `localStorage.getItem`/`setItem`, `JSON.parse`/`JSON.stringify`.

## Lưu trữ localStorage

| Khoá | Nội dung |
| --- | --- |
| `cse122.ex16.tasks` | Mảng JSON `[{ id, text, done }]` |

- `loadTasks()` đọc khoá trên; nếu trống, JSON hỏng, không phải mảng, hoặc phần tử thiếu một trong ba trường `id`/`text`/`done` thì quay về ba công việc mẫu trong `DEFAULT_TASKS`.
- `nextId` tính từ `Math.max` của id đã lưu nên không trùng khoá sau khi tải lại.
- Mọi lần thêm / tick / xoá đi qua `persist()`: ghi `localStorage` rồi `render()`.
- `setItem` bọc `try/catch`; khi trình duyệt chặn lưu (chế độ ẩn danh) dòng tổng kết đổi thành "không lưu được".
- Ba công việc mẫu: "Đọc chương HTML5 cơ bản" (đã xong), "Làm bài tập CSS Grid", "Quay video OBS nộp bài".

## Đối chiếu yêu cầu đề bài

- [x] Thêm công việc mới từ ô nhập.
- [x] Đánh dấu hoàn thành / bỏ đánh dấu.
- [x] Xoá từng công việc.
- [x] Hiển thị số việc còn lại.
- [x] Nội dung động được chèn bằng `textContent`, không nối chuỗi vào `innerHTML`.
- [x] Danh sách vẫn còn sau khi tải lại trang nhờ `localStorage`.

## Ghi chú

- Đề bài không bắt buộc `localStorage`; thêm để danh sách không mất khi tải lại và có nội dung demo trong video OBS.
- Muốn xoá sạch dữ liệu: DevTools → Application → Local storage → bỏ khoá `cse122.ex16.tasks`.

## Kết quả

![Bài 16 — danh sách việc cần làm](images/preview.png)

## Tác giả & Liên hệ

- **Họ và tên:** Vũ Thành Đạt — **Mã sinh viên:** `2551271133`
- **Môn:** CSE122 — Phát triển ứng dụng Web cơ bản, Đại học Thủy lợi, HK I 2025–2026
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo:** https://thanhdat21-adc.github.io/CSE122-2551271133/ex16/
