# cse122-2551271133 — Bài tập CSE122 (HTML5, CSS3 & JavaScript)

Bộ bài tập thực hành môn **Lập trình Web (CSE122)** — Trường Đại học Thủy lợi, học kỳ I 2025–2026. 30 bài / 4 chương, viết bằng HTML5 ngữ nghĩa, CSS tách riêng trong `css/style.css`, JavaScript trong `js/script.js`, Responsive và Dark Mode. Mỗi bài từ 12 đến 17 có thêm `README.md` riêng.

Repository đang công khai **ex01–ex17**. Mười ba bài ex18–ex30 đã làm xong nhưng tạm ngừng theo dõi (xem `.gitignore`) trong lúc rà lại hình minh hoạ — vẫn giữ nguyên trên máy và sẽ đăng lại.

## Tác giả & Liên hệ (Author & Contact)

- **Họ và tên:** Vũ Thành Đạt
- **Mã sinh viên:** `2551271133`
- **Email:** [axyz25242@gmail.com](mailto:axyz25242@gmail.com)
- **GitHub:** https://github.com/thanhdat21-adc/CSE122-2551271133
- **Demo (GitHub Pages):** https://thanhdat21-adc.github.io/CSE122-2551271133/

## Cài đặt & Chạy thử (Installation & Usage)

```bash
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133 && npx serve .      # mở http://localhost:3000/ex12/
```

Ba cách chạy: nháy đúp `exNN/index.html` (N = 01…17); hoặc VS Code → chuột phải → **Open with Live Server**; hoặc `npx serve .`. Không có bước build. Bài 1–17 chạy hoàn toàn offline, không cần cài đặt thêm.

Bật GitHub Pages: **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)` → Save**.

## Cấu trúc thư mục

```text
CSE122-2551271133/
├── ex01/ … ex17/   index.html + css/style.css (+ js/script.js, images/, README.md theo bài)
├── docs/screenshots/   ảnh chụp kết quả bài 7 và bài 12–17
├── .gitignore
└── README.md
```

## Ảnh chụp giao diện (Screenshots)

**Chương 2 — JavaScript**

![ex12](docs/screenshots/ex12-calendar.png) ![ex13](docs/screenshots/ex13-digital-clock.png) ![ex14](docs/screenshots/ex14-wonders.png) ![ex15](docs/screenshots/ex15-calculator.png) ![ex16](docs/screenshots/ex16-todo-list.png) ![ex17](docs/screenshots/ex17-form-validation.png)

## Danh sách bài tập

Demo trực tuyến từng bài: `https://thanhdat21-adc.github.io/CSE122-2551271133/exNN/`

| Bài | Chủ đề | Bài | Chủ đề |
|---|---|---|---|
| [ex01](ex01/) | Trang thơ "Bốn mùa" | [ex10](ex10/) | Trang liên hệ (Form HTML) |
| [ex02](ex02/) | Quảng cáo tour Trung Hoa | [ex11](ex11/) | Thư viện ảnh Việt Nam |
| [ex03](ex03/) | Di sản Vịnh Hạ Long | [ex12](ex12/) | In lịch theo Ngày – Tháng – Năm |
| [ex04](ex04/) | Thành phố Đà Nẵng | [ex13](ex13/) | Đồng hồ số bằng ảnh GIF |
| [ex05](ex05/) | Công ty Hoa tươi Nhân Ái | [ex14](ex14/) | 6 kỳ quan thiên nhiên Việt Nam |
| [ex06](ex06/) | Các món ngon Hà Nội | [ex15](ex15/) | Máy tính bỏ túi |
| [ex07](ex07/) | Khuyến mãi Double Rich | [ex16](ex16/) | Danh sách việc cần làm |
| [ex08](ex08/) | Trang tin "Ai? Cái gì? Ở đâu?" | [ex17](ex17/) | Kiểm tra biểu mẫu bằng JS |
| [ex09](ex09/) | Hồ sơ cá nhân (CV Online) | | |

Bài 18–30 thuộc chương 3 (CSS3 nâng cao) và chương 4 (Bootstrap 5) chưa hiển thị trong danh sách này vì đang tạm gỡ.

## Quy ước kỹ thuật

- **Ngữ nghĩa**: `header`/`nav`/`main`/`section`/`article`/`aside`/`figure`/`footer`; không dàn trang bằng `<table>`.
- **Tách tệp**: không `<style>` khối, không inline style; tên lớp tiếng Anh kebab-case.
- **CSS3**: Grid/Flex, custom properties, `@media` responsive + `prefers-color-scheme: dark`.
- **JavaScript**: `'use strict'`, `textContent` (không `innerHTML`, không `eval`), `submit` + `preventDefault()`.
- Màu sắc, cỡ chữ và bố cục lấy theo bảng "Gợi ý giải" và hình minh hoạ trong `DE_BAI_SINH_VIEN.pdf`.

## Nộp bài kèm video OBS

Mỗi bài một video 3–7 phút giải thích HTML → CSS → JavaScript → demo, đăng YouTube chế độ **Unlisted**, tên file `CSE_TLU_2551271133_VuThanhDat_BaiN.mp4`.
