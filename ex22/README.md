# Bài 22 — Giao diện Sáng / Tối bằng CSS Variables

Chương 3 — CSS3 nâng cao. Công tắc (switch) đổi toàn bộ bảng màu trang bằng cách bật/tắt một lớp trên `<body>`.

## Mục tiêu

- Khai báo bảng màu bằng custom properties trong `:root`.
- Ghi đè biến trong `body.toi` — chỉ đổi biến, không viết lại từng quy tắc.
- Chuyển màu mượt bằng `transition`.
- Đồng bộ trạng thái cho trình đọc màn hình bằng `role="switch"` + `aria-checked`.

## Cấu trúc thư mục

```
ex22/
├── index.html      # tiêu đề, công tắc, 3 thẻ thông tin, dòng trạng thái
├── css/style.css   # :root + body.toi + style switch
└── js/script.js    # toggle lớp .toi và cập nhật aria/nội dung
```

## Cách chạy

Mở `ex22/index.html` bằng trình duyệt rồi bấm công tắc góc trên. Trang **mặc định ở chế độ TỐI** để khớp hình `Bai22.png`; bấm một lần để sang chế độ SÁNG. Không cần Internet.

```bash
# Cách 1: phục vụ tĩnh bằng Node
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex22
npx serve .

# Cách 2: mở trực tiếp
# Nháy đúp index.html, hoặc chuột phải → Open with Live Server (VS Code)
```

## Bảng biến

| Biến | Sáng (`:root`) | Tối (`body.toi`) |
| --- | --- | --- |
| `--bg` | `#f1f5f9` | `#0f172a` |
| `--text` | `#0f172a` | `#e2e8f0` |
| `--card` | `#ffffff` | `#1e293b` |
| `--border` | `#e2e8f0` | `#334155` |
| `--muted` | `#64748b` | `#94a3b8` |
| `--accent` | `#2563eb` | `#60a5fa` |

## Các khối trên trang

| Selector / id | Vai trò |
| --- | --- |
| `#theme-toggle` / `.switch` / `.switch-knob` | Công tắc dạng pill 66×34 px; knob 26 px, `transform: translateX(32px)` khi tối |
| `.info-card` × 3 | "Biến CSS (CSS Variables)", "Chuyển đổi bằng JavaScript", "Chuyển màu mượt" |
| `#status-note` | Dòng "Đây là giao diện ở chế độ TỐI (đang bật)." / "… SÁNG …" |

## Đối chiếu yêu cầu đề bài

- [x] Dùng CSS custom properties cho bảng màu.
- [x] Một nút đổi sang giao diện tối và quay lại được.
- [x] Màu chuyển có hiệu ứng mượt.
- [x] Trang vẫn đọc được ở cả hai chế độ (tương phản đủ).

## Ghi chú

- Bài này không có thư mục `images/` — toàn bộ là màu và chữ.
- JavaScript bật/tắt lớp `toi` trên `<body>`; mọi thay đổi màu nằm trong CSS.
