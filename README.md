# Pà Cò — Website du lịch cộng đồng

Website tĩnh (chỉ HTML, CSS, JavaScript), **không có backend và cơ sở dữ liệu**.
Giao diện theo phong cách cổng du lịch HanoiGo, gồm nền sương sớm (`#f5f4ee`), màu xanh rừng (`#3f6f52`) kết hợp vàng đất (`#c4954a`) và font `Playfair Display` kết hợp `Inter`.
Đặt phòng được quản lý thủ công: khách bấm vào số điện thoại để nhắn **Zalo** cho chủ nhà.

## Cách chạy

Mở file `index.html` bằng trình duyệt (Chrome hoặc Edge) là chạy được.
Nếu dùng VS Code, có thể cài tiện ích **Live Server**, chuột phải vào `index.html` rồi chọn *Open with Live Server*.

## Cấu trúc thư mục

```
homestayTestForntend/
├── index.html                  Trang chủ
├── pages/
│   ├── di-san.html             Danh sách điểm đến (lọc theo chủ đề)
│   ├── di-san-chi-tiet.html    Chi tiết một điểm đến: chi phí, liên hệ, chỉ đường (?id=...)
│   ├── cho-phien.html          Chợ phiên (nội dung viết thẳng trong HTML)
│   ├── bon-mua.html            Bốn mùa và lịch 12 tháng
│   ├── luu-tru.html            Danh sách homestay
│   ├── homestay.html           Chi tiết homestay, tính tiền, gửi Zalo (?id=...)
│   ├── hanh-trinh.html         Công cụ lên lịch trình
│   └── ban-do.html             Bản đồ các địa điểm
└── assets/
    ├── css/
    │   ├── variables.css       BẢNG MÀU, font, bo góc: đổi màu cả web ở đây
    │   ├── base.css            Reset, chữ, nút bấm
    │   ├── layout.css          Header, menu, thanh tab điện thoại, nút Zalo nổi, footer
    │   ├── components.css      Thẻ, form, bài viết, lịch trình...
    │   └── pages.css           Giao diện riêng từng trang
    ├── js/
    │   ├── data/               DỮ LIỆU: sửa nội dung ở đây
    │   │   ├── site.js         Hotline, địa chỉ, 4 thông số trang chủ
    │   │   ├── homestays.js    Danh sách homestay, số Zalo, giá phòng
    │   │   ├── heritage.js     Điểm đến: thiên nhiên, trải nghiệm, ẩm thực, lễ hội
    │   │   ├── seasons.js      Bốn mùa và lịch 12 tháng
    │   │   └── itinerary.js    Dữ liệu công cụ lên lịch trình
    │   ├── i18n/               BẢN TIẾNG ANH
    │   │   ├── en-data.js      Bản dịch nội dung của thư mục data/ (ghép theo id)
    │   │   └── en-ui.js        Bản dịch menu, nút bấm, chữ trong HTML
    │   ├── core/               Phần dùng chung (thường không cần sửa)
    │   │   ├── utils.js        Hàm tiện ích, sao chép, thông báo
    │   │   ├── i18n.js         Chuyển ngôn ngữ VI / EN
    │   │   ├── icons.js        Bộ icon SVG
    │   │   ├── media.js        Ảnh / ảnh minh họa tự động
    │   │   ├── zalo.js         Link Zalo, gọi điện, gửi tin nhắn
    │   │   ├── cards.js        Mẫu thẻ homestay, thẻ di sản
    │   │   └── layout.js       Header, menu, footer dùng chung cho mọi trang
    │   └── pages/              Code riêng của từng trang (home, stays, stay-detail, heritage-*, seasons, planner, map)
    └── images/                 Để ảnh thật vào đây
```

## Các thao tác chỉnh sửa thường gặp

| Muốn làm gì | Sửa file nào |
|---|---|
| Đổi số Zalo của một homestay | `assets/js/data/homestays.js`, trường `phone` |
| Đổi hotline chung (nút Zalo nổi) | `assets/js/data/site.js`, mục `hotline.phone` |
| Thêm homestay mới | Copy một khối `{ ... }` trong `homestays.js`, đổi `id` thành mã không trùng |
| Đổi giá phòng | `homestays.js`, mục `rooms` |
| Thêm hoặc sửa bài di sản | `assets/js/data/heritage.js` |
| Sửa bản tiếng Anh | `assets/js/i18n/en-data.js` (nội dung) hoặc `en-ui.js` (giao diện) |
| Đổi màu cả website | `assets/css/variables.css` |
| Đổi tên hoặc thứ tự menu | `assets/js/core/layout.js`, mảng `NAV` |
| Sửa nội dung trang Chợ phiên | Sửa thẳng trong `pages/cho-phien.html` (lưu ý mục liên hệ cuối cột phải đang ghi cứng số Zalo) |

## Thêm ảnh thật

1. Chép ảnh vào `assets/images/` (ví dụ `assets/images/homestays/nha-may.jpg`).
2. Trong file dữ liệu, điền đường dẫn vào trường `image`:
   ```js
   image: "assets/images/homestays/nha-may.jpg",
   ```
   Đường dẫn tính từ thư mục gốc, **không** có `../` ở đầu.
3. Trường `image` để trống `""` thì web tự vẽ ảnh minh họa núi và mây.

## Zalo hoạt động thế nào?

- Mỗi số điện thoại là một link `https://zalo.me/<số>`. Trên điện thoại, link này mở app Zalo; trên máy tính, nó mở Zalo PC hoặc Zalo Web.
- Zalo không cho điền sẵn nội dung tin nhắn qua link. Vì vậy, khi khách bấm **"Gửi yêu cầu qua Zalo"** (hoặc **"Gửi qua Zalo"** / **"Nhận cẩm nang qua Zalo"**), trang sẽ mở hộp thoại xem trước tin nhắn, sau đó bấm **"Sao chép & mở Zalo"** để **sao chép sẵn nội dung** (tên phòng, ngày nhận và trả, số khách, tạm tính hoặc lịch trình) rồi mở Zalo. Khách chỉ cần **dán** vào khung chat và gửi.
- Tài khoản Zalo của chủ nhà cần bật cho phép người lạ nhắn tin.

> Toàn bộ số điện thoại, tên chủ nhà và giá trong dữ liệu mẫu là **giả lập**. Hãy thay bằng thông tin thật.
