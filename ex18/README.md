# Bài 18 — Drop cap và danh sách nhiều cột

Chương 3 — CSS3 nâng cao. Bài tập CSS3 (kèm JavaScript): chữ cái đầu khổ lớn kiểu báo chí, danh sách món ăn xếp 2 cột, ảnh minh hoạ bo góc, và nút đổi cỡ chữ bài đọc.

## Mục tiêu

- Dùng `::first-letter` tạo chữ cái đầu (drop cap).
- Chia một khối danh sách thành nhiều cột bằng `columns`.
- Thay bullet mặc định bằng ảnh bằng `list-style-image`.

## Cấu trúc thư mục

```
ex18/
├── index.html          # bài viết + hộp "Hương vị miền Nam"
├── css/style.css       # drop cap, multi-column, lưới 2 vùng
├── js/script.js        # nút tăng/giảm cỡ chữ bài đọc
└── images/
    ├── Diendien.jpg        # ảnh bông điên điển
    └── icon_list_c.gif     # bullet xanh dùng cho danh sách
```

## Cách chạy

Mở `ex18/index.html` bằng trình duyệt. Có JavaScript (không tải thêm thư viện), không cần Internet.

```bash
# Cách 1: phục vụ tĩnh bằng Node
git clone https://github.com/thanhdat21-adc/CSE122-2551271133.git
cd CSE122-2551271133/ex18
npx serve .

# Cách 2: mở trực tiếp
# Nháy đúp index.html, hoặc chuột phải → Open with Live Server (VS Code)
```


## Các khối trên trang

| Selector | Vai trò |
| --- | --- |
| `.article-page` | `main` nền `#fffdf5`, căn giữa, giới hạn bề rộng |
| `.article` | `article` chứa tiêu đề và nội dung |
| `.article-title` / `.article-subtitle` | "Bông điên điển" / "Món ngon mùa nước nổi" |
| `.article-layout` | Lưới `grid-template-columns: 1fr 200px; gap: 34px` |
| `.article-text` | Hai đoạn văn canh lề `justify` |
| `.article-figure` | `figure` + ảnh `Diendien.jpg` bo góc |
| `.flavor-box` / `.flavor-list` | `aside` xanh `#f4fbf4` với `h2` "Hương vị miền Nam" |

## Kỹ thuật CSS đáng chú ý

- `.article-text p:first-of-type::first-letter { float: left; font-size: 4.4rem; line-height: 0.8; padding: 6px 14px 0 0 }` — drop cap.
- `.flavor-list { columns: 2; column-gap: 56px }` kèm `li { break-inside: avoid }` để không cắt đôi món ăn.
- `list-style-image: url("../images/icon_list_c.gif")` — bullet ảnh.
- `@media (max-width: 768px)`: lưới về 1 cột, `columns: 1`, ảnh thu còn 70%.

## Bảy món trong danh sách

Bánh tráng Mỹ Lồng – bánh phồng Sơn Đốc, Dồi lươn rim nước cốt dừa, Bún mắm, Bún nước lèo Sóc Trăng, Nem lai Vung, Cốm dẹp, Bưởi Tân Triều.

## JavaScript tương tác

`js/script.js` chèn một thanh công cụ vào đầu `.article-page` với ba nút tự dựng (inline style, không cần thêm CSS):

- **A− / A+** — giảm/tăng cỡ chữ `.article-text` qua mảng mức `[0.9, 1.0, 1.15, 1.3]` rem.
- **Mặc định** — trả về mức 1.0 rem.

Drop cap (`::first-letter`) và danh sách nhiều cột (`columns`) vẫn thuần CSS; JavaScript chỉ đổi `font-size` để minh hoạ DOM API.

## Đối chiếu yêu cầu đề bài

- [x] Chữ cái đầu tiên lớn, nổi màu `#E65100`.
- [x] Danh sách nhiều cột.
- [x] Bullet bằng ảnh.
- [x] HTML ngữ nghĩa: `article`, `section`, `figure`, `aside` — không dùng bảng dàn trang.

## Ghi chú

- Đường dẫn `../images/…` trong CSS tính từ thư mục `css/`, không phải từ gốc bài.
