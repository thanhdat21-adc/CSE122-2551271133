# Bài 14 — 6 kỳ quan thiên nhiên Việt Nam (CSS Grid)

Chương 2 — Lập trình JavaScript/CSS bố cục. Sáu thẻ kỳ quan xếp lưới 3 cột, các thẻ chẵn đẩy thấp hơn để tạo nhịp so le như hình minh hoạ.

## Mục tiêu

- Dựng lưới nhiều cột bằng `display: grid`.
- Kết hợp `figure` + `img` với `object-fit` để ảnh cùng chiều cao.
- Dùng `:nth-child()` để phân biệt thẻ chẵn/lẻ.

## Cấu trúc thư mục

```
ex14/
├── index.html      # header + đoạn giới thiệu + 6 article.wonder-card
├── css/style.css   # màu xanh lá, lưới 3 cột, so le
└── images/         # 1-vinh-ha-long.jpg … 6-phong-nha.jpg
```

## Cách chạy

Mở `ex14/index.html` bằng trình duyệt — không cần server, không cần Internet, không có JavaScript.

## Các khối trên trang

| Selector | Vai trò |
| --- | --- |
| `.page-header` | Dải tiêu đề nền `#2E7D32`, chữ `#FFEB3B` |
| `.intro` | Đoạn dẫn italic màu `#1B5E20` trên nền trắng |
| `.wonder-grid` | Vùng lưới chứa 6 thẻ |
| `.wonder-card` | Mỗi kỳ quan: ảnh + số thứ tự + tên + mô tả ngắn |
| `.wonder-photo` | Viền dưới `4px solid #2E7D32` ngăn ảnh với chữ |

## Kiến thức sử dụng

- **HTML5**: `header` / `section` / `main` / `article` / `figure`, `alt` mô tả cho từng ảnh.
- **CSS**: `grid-template-columns: repeat(3, 1fr)`, `gap`, `.wonder-card:nth-child(even) { transform: translateY(14px) }`, `object-fit: cover` với `height: 185px`, `border-radius`, `box-shadow`.
- **Responsive**: `@media` giảm về 2 cột rồi 1 cột trên màn hẹp.

## Nội dung sáu thẻ

1. Vịnh Hạ Long — gần 2.000 đảo đá vôi, Quảng Ninh.
2. Hang Sơn Đoòng — hang động tự nhiên lớn nhất thế giới.
3. Thác Bản Giốc — Cao Bằng.
4. Fansipan — "Mái nhà Đông Dương", 3.147 m.
5. Đồng bằng sông Cửu Long — vựa lúa miền Nam.
6. Động Phong Nha — Quảng Bình.

## Đối chiếu yêu cầu đề bài

- [x] Bố cục lưới 3 cột, 6 ô.
- [x] Thẻ chẵn/lẻ lệch nhau theo gợi ý "so le".
- [x] Ảnh cắt đều bằng `object-fit`, không biến dạng.
- [x] Không dàn trang bằng `<table>`, không inline style.

## Ghi chú

- Bài này thuần HTML/CSS nên thư mục không có `js/`.
