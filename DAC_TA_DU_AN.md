# Đặc tả dự án: Website du lịch cộng đồng Pà Cò

| | |
|---|---|
| Tên dự án | Pà Cò — Miền mây trắng |
| Loại sản phẩm | Website tĩnh giới thiệu du lịch cộng đồng và kết nối homestay |
| Địa bàn | Xã Pà Cò, tỉnh Phú Thọ (trước đây thuộc huyện Mai Châu, tỉnh Hòa Bình) |
| Công nghệ | HTML, CSS, JavaScript thuần; không backend, không cơ sở dữ liệu |
| Mã nguồn | https://github.com/tudiroibiet/PaCo_Homestays |

## 1. Mục tiêu

Pà Cò có nhiều điểm đến và trải nghiệm văn hóa Mông, nhưng thông tin đang rải rác trên mạng xã hội và báo chí. Khách muốn đặt homestay phải tự tìm số điện thoại của từng nhà.

Website gom các thông tin đó về một nơi và cho khách liên hệ thẳng với chủ nhà qua Zalo:

1. Giới thiệu điểm đến, trải nghiệm, ẩm thực và lễ hội của Pà Cò, kèm chi phí tham khảo và nơi tổ chức.
2. Liệt kê homestay với giá phòng, ảnh và số Zalo của chủ nhà.
3. Giúp khách chọn thời điểm đi (bốn mùa, lịch 12 tháng) và tự tạo lịch trình 2N1Đ hoặc 3N2Đ.
4. Dẫn khách tới nơi bằng bản đồ và nút chỉ đường Google Maps.

Website **không** nhận thanh toán và **không** quản lý phòng trống. Mọi yêu cầu đặt phòng do chủ nhà xác nhận thủ công qua Zalo.

## 2. Người dùng

| Nhóm | Nhu cầu chính |
|---|---|
| Khách du lịch (chủ yếu từ Hà Nội, dùng điện thoại) | Xem nên đi đâu, đi lúc nào, ở đâu, giá bao nhiêu; nhắn Zalo đặt phòng |
| Chủ homestay, nơi tổ chức trải nghiệm | Nhận tin nhắn đặt phòng đã ghi sẵn ngày, số khách, tạm tính |
| Người quản trị nội dung (nhóm dự án) | Sửa số điện thoại, giá, bài viết, ảnh mà không cần biết lập trình sâu |

## 3. Sơ đồ trang

```
Trang chủ (index.html)
├── Điểm đến (pages/di-san.html)
│   └── Chi tiết điểm đến (pages/di-san-chi-tiet.html?id=...)
├── Chợ phiên (pages/cho-phien.html)
├── Bốn mùa (pages/bon-mua.html)
├── Lưu trú (pages/luu-tru.html)
│   └── Chi tiết homestay (pages/homestay.html?id=...)
├── Hành trình (pages/hanh-trinh.html)
└── Bản đồ (pages/ban-do.html)
```

Điều hướng dùng chung cho mọi trang (sinh từ `assets/js/core/layout.js`):

- **Máy tính (trên 1200px):** thanh menu trên đầu đủ 7 mục và nút "Đặt homestay".
- **Điện thoại (≤ 760px):** thanh công cụ dưới đáy gồm Trang chủ · Điểm đến · Lưu trú · Hành trình · Bản đồ · Menu. Nút Menu mở ngăn kéo chứa đủ 7 mục.
- **Đổi ngôn ngữ:** nút **VI | EN** trên header ở mọi trang, cả máy tính và điện thoại. Lựa chọn được nhớ trong trình duyệt. Link thêm `?lang=en` mở thẳng bản tiếng Anh.
- **Mọi trang:** nút Zalo nổi ở góc phải dưới, nhắn tới hotline chung.

## 4. Chức năng từng trang

### 4.1. Trang chủ

- Banner chính với khẩu hiệu và hai nút "Lập kế hoạch chuyến đi", "Tìm homestay".
- 4 thông số nổi bật: độ cao, khoảng cách từ Hà Nội, giờ chợ phiên, mùa săn mây (lấy từ `site.js`).
- 8 ô lối tắt tới các mục.
- 3 homestay nổi bật (homestay có `featured: true`).
- 3 điểm đến đầu danh sách.
- Khối kêu gọi lên lịch trình.

### 4.2. Điểm đến

- Danh sách **17 điểm đến**, chia 4 nhóm lọc: Thiên nhiên, Trải nghiệm văn hóa, Ẩm thực, Lễ hội · Chợ đêm.
- Nhóm đang lọc được ghi lên đường dẫn (`?cat=thien-nhien`) để chia sẻ link đúng nhóm.
- Mỗi thẻ có ảnh bìa, số thứ tự, nhóm, địa điểm, tóm tắt.

### 4.3. Chi tiết điểm đến

- Ảnh lớn và dải ảnh nhỏ, bấm ảnh nhỏ để đổi ảnh lớn.
- Bài viết mô tả và nút "Xem vị trí trên bản đồ".
- Khung **Thông tin chuyến đi**: địa điểm, thời gian, bảng chi phí tham khảo, các điểm phụ (ví dụ các điểm săn mây), danh sách nơi tổ chức kèm số Zalo, nút "Chỉ đường Google Maps".
- 3 homestay gần nhất (tính theo tọa độ) và 3 điểm đến khác.
- `id` không tồn tại thì báo "Không tìm thấy" và có link quay lại.

### 4.4. Chợ phiên

Trang nội dung viết sẵn trong HTML: giới thiệu chợ phiên sáng Chủ nhật, nên mua gì, nên ăn gì, lưu ý khi đi chợ. Số Zalo liên hệ ở cuối trang đang ghi cứng trong HTML.

### 4.5. Bốn mùa

- 4 thẻ mùa: tháng, nhiệt độ, điểm nhấn, mẹo đi.
- Lịch 12 tháng, mỗi tháng có các nhãn hoạt động. Tháng hiện tại được tô viền.

### 4.6. Lưu trú

- Danh sách homestay, lọc theo xóm, sắp xếp theo giá tăng/giảm hoặc đánh giá.
- Mỗi thẻ có ảnh, xóm, kiểu nhà, điểm nổi bật, giá thấp nhất (hoặc "Liên hệ" nếu giá theo ngày), tên chủ nhà, số Zalo, nút gọi điện.

### 4.7. Chi tiết homestay và đặt phòng

- Bộ ảnh, giới thiệu, tiện nghi, bảng phòng và giá, bản đồ vị trí, nút chỉ đường.
- **Form đặt phòng:** chọn loại phòng, ngày nhận, ngày trả, số khách.
  - Ngày nhận mặc định là hôm nay + 7 ngày. Ngày nhận không được trước hôm nay; ngày trả tự lùi ra sau ngày nhận.
  - Phòng tính theo **người**: tiền = giá × số khách × số đêm, và báo lỗi nếu vượt sức chứa.
  - Phòng tính theo **phòng**: số phòng = số khách ÷ sức chứa (làm tròn lên); tiền = giá × số phòng × số đêm.
  - Phòng có giá 0 được hiểu là "giá theo ngày", chỉ hiện "Liên hệ Zalo".
- Bấm **Gửi yêu cầu qua Zalo** sẽ mở hộp thoại tin nhắn soạn sẵn (xem mục 6).

### 4.8. Hành trình

- Chọn thời lượng (2N1Đ hoặc 3N2Đ), trọng tâm (Săn mây & Cảnh quan, Vẽ sáp ong & Chàm, Nghỉ dưỡng & Trà), và tùy chọn đi chợ phiên Chủ nhật.
- Lịch trình được ghép từ khung trong `itinerary.js`. Các mục `focus` thay theo trọng tâm, mục `market` thay theo tùy chọn chợ phiên.
- Gợi ý 3 homestay hợp với trọng tâm (theo trường `suits`).
- Nút **Sao chép** lịch trình dạng văn bản và nút **Gửi qua Zalo** tới hotline.
- Form **Nhận cẩm nang**: họ tên (bắt buộc, tối thiểu 2 ký tự), số người, ngày đi, thời gian; gửi qua Zalo.

### 4.9. Bản đồ

- Danh sách gộp homestay và điểm đến, lọc theo Tất cả / Lưu trú / Điểm đến.
- Bấm một địa điểm thì bản đồ Google Maps nhúng nhảy tới đó. Link `?focus=<id>` mở sẵn một địa điểm.
- Mỗi địa điểm có link Chi tiết, Chỉ đường, và số Zalo nếu có.
- Bản đồ nhúng không cần API key.

## 5. Dữ liệu

Toàn bộ nội dung động nằm trong `assets/js/data/`, dạng mảng hoặc đối tượng JavaScript gắn vào biến toàn cục `window.PACO`.

### 5.1. `site.js`: thông tin chung

| Trường | Ý nghĩa |
|---|---|
| `name`, `slogan`, `address` | Tên, khẩu hiệu, địa chỉ |
| `hotline.name`, `hotline.phone` | Hotline chung, dùng cho nút Zalo nổi và trang Hành trình |
| `center` | Tâm bản đồ mặc định |
| `facts[]` | 4 thông số ở trang chủ (`label`, `value`) |

### 5.2. `homestays.js`: homestay

| Trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id` | có | Mã không dấu, không trùng, dùng trên đường dẫn |
| `name`, `hamlet`, `type`, `host`, `phone` | có | Tên, xóm, kiểu nhà, chủ nhà, số Zalo |
| `image`, `gallery[]` | không | Ảnh bìa và ảnh phụ; để trống thì web tự vẽ ảnh minh họa theo `tone` |
| `tone` | có | `mist`, `indigo`, `tea`, `earth`, `dusk` hoặc `snow` |
| `rating`, `reviews` | không | Điểm và số đánh giá |
| `featured` | không | `true` thì hiện ở trang chủ |
| `summary`, `description[]` | có | Tóm tắt trên thẻ, các đoạn giới thiệu |
| `highlights[]`, `amenities[]` | có | Điểm nổi bật, tiện nghi |
| `rooms[]` | có | `{ name, unit: "người" \| "phòng", price, capacity }`; `price: 0` nghĩa là giá theo ngày |
| `suits[]` | có | `san-may`, `sap-ong`, `nghi-duong`: trọng tâm hành trình phù hợp |
| `coords` | có | `{ lat, lng }` |

### 5.3. `heritage.js`: điểm đến

| Trường | Bắt buộc | Ý nghĩa |
|---|---|---|
| `id` | có | Mã không dấu, không trùng |
| `category` | có | `thien-nhien`, `van-hoa`, `am-thuc` hoặc `le-hoi` |
| `title`, `place`, `schedule`, `summary` | có | Tên, địa điểm, thời gian, tóm tắt |
| `body[]` | có | Các đoạn bài viết |
| `image`, `gallery[]`, `tone` | không | Ảnh bìa, bộ ảnh, màu ảnh minh họa |
| `prices[]` | không | `{ label, value }`: chi phí tham khảo |
| `contacts[]` | không | `{ name, phone }`: nơi tổ chức |
| `glossary[]` | không | `{ term, tag, desc }`: điểm phụ hoặc chú giải |
| `quote` | không | `{ text, source }` |
| `mapQuery` | không | Tên để tìm trên Google Maps; không có thì dùng `coords` |
| `coords` | có | Tọa độ gần đúng, dùng để gợi ý homestay ở gần |

### 5.4. `seasons.js` và `itinerary.js`

- `seasons.js`: 4 mùa (`id`, `name`, `months`, `temp`, `title`, `desc`, `highlights`, `tip`, `tone`, `image`) và `monthCalendar` (12 tháng, mỗi tháng một mảng `tags`).
- `itinerary.js`: `durations` (khung ngày và giờ), `focuses` (hoạt động theo trọng tâm), `market` (hoạt động khi có hoặc không có chợ phiên).

### 5.5. Bản tiếng Anh

Tiếng Việt là bản gốc, bản tiếng Anh nằm trong `assets/js/i18n/`:

- `en-data.js`: bản dịch nội dung của các file trong `data/`, ghép theo `id`; mảng ghép theo thứ tự. Giá, ảnh, số Zalo, tọa độ luôn lấy từ file tiếng Việt.
- `en-ui.js`: bản dịch chữ giao diện và chữ trong HTML, tra theo nguyên câu tiếng Việt.

Câu chưa có bản dịch sẽ hiện tiếng Việt. Khi sửa nội dung tiếng Việt, cần sửa bản tiếng Anh tương ứng.

### 5.6. Ảnh

```
assets/images/
├── logo.jpg
├── seasons/xuan.jpg, ha.jpg, thu.jpg, dong.jpg
├── market/cho-phien-1.jpg, cho-phien-2.jpg
├── homestays/<thư mục từng nhà>/...
└── heritage/<id điểm đến>/1.jpg, 2.jpg, ...   (1.jpg là ảnh bìa)
```

Đường dẫn ảnh trong dữ liệu tính từ thư mục gốc, không có `../` ở đầu. Ảnh điểm đến đã được thu về tối đa 1600px, định dạng JPG.

## 6. Luồng liên hệ qua Zalo

Zalo không cho điền sẵn nội dung tin nhắn qua link, nên web làm như sau:

1. Khách bấm "Gửi yêu cầu qua Zalo", "Gửi qua Zalo" hoặc "Nhận cẩm nang".
2. Hộp thoại hiện tin nhắn soạn sẵn (khách sửa được), gồm tên phòng, ngày, số khách, tạm tính hoặc lịch trình.
3. Khách bấm **Sao chép & mở Zalo**: web chép tin nhắn vào bộ nhớ tạm rồi mở `https://zalo.me/<số>`.
4. Khách dán vào khung chat và gửi.

Ở bản tiếng Anh, tin nhắn soạn sẵn gồm cả tiếng Anh và tiếng Việt để chủ nhà đọc được.

Ngoài ra, mọi số điện thoại hiển thị đều là link mở Zalo, và có nút gọi điện (`tel:`). Tài khoản Zalo của chủ nhà cần cho phép người lạ nhắn tin.

## 7. Yêu cầu phi chức năng

| Mục | Yêu cầu |
|---|---|
| Thiết bị | Ưu tiên điện thoại. Điểm ngắt giao diện: 1100px, 960px, 760px, 480px |
| Trình duyệt | Chrome, Edge, Safari, Firefox bản mới |
| Triển khai | Chạy bằng cách mở `index.html`, hoặc đưa lên bất kỳ hosting tĩnh nào (GitHub Pages, Netlify…) |
| Hiệu năng | Ảnh tải lười (`loading="lazy"`), ảnh điểm đến đã nén |
| Truy cập | Ảnh có `alt`, nút có `aria-label`, đóng menu và hộp thoại bằng phím Esc, danh sách bản đồ dùng được bằng bàn phím |
| Giao diện | Màu, font, bo góc khai báo tập trung ở `assets/css/variables.css`. Font: Playfair Display (tiêu đề), Inter (nội dung) |
| Bảo trì | Sửa nội dung chỉ cần sửa file trong `assets/js/data/`; header, menu, footer viết một lần trong `layout.js` |

## 8. Kiến trúc mã nguồn

```
index.html, pages/*.html     Khung trang; <body data-page="..."> quyết định mục menu đang sáng
assets/css/                  variables → base → layout → components → pages
assets/js/data/              Dữ liệu nội dung
assets/js/i18n/              Bản dịch tiếng Anh
assets/js/core/              Phần dùng chung: utils, i18n, icons, media, zalo, cards, layout
assets/js/pages/             Code riêng từng trang
```

Thứ tự nạp script trên mỗi trang: **data → utils.js → i18n → core còn lại → layout.js → script của trang**. `layout.js` chèn header, menu, thanh công cụ dưới đáy, footer và nút Zalo vào mọi trang.

## 9. Giới hạn và việc còn tồn đọng

- Không có phòng trống thời gian thực, không thanh toán, không tài khoản người dùng.
- Đổi nội dung phải sửa file và đăng lại web; chưa có trang quản trị.
- Homestay "giá theo ngày" (`price: 0`) không có tạm tính tiền; khi sắp xếp theo giá ở trang Lưu trú, các nhà này luôn nằm cuối.
- Tọa độ các điểm đến là gần đúng. Nhiều ảnh lấy từ báo và web, cần ghi nguồn hoặc thay ảnh tự chụp trước khi công khai.
- Trang Chợ phiên viết cứng trong HTML, chưa tách ra file dữ liệu.

## 10. Hướng phát triển

1. Thêm trang quản trị đơn giản, hoặc lấy dữ liệu từ Google Sheets để chủ nhà tự cập nhật giá và phòng.
2. Thêm lịch phòng trống và xác nhận đặt phòng.
3. Nhờ người bản ngữ hiệu đính bản tiếng Anh; thêm ngôn ngữ khác nếu có nhu cầu.
4. Thêm đánh giá của khách sau chuyến đi.
5. Đưa lên hosting có tên miền riêng và gắn công cụ thống kê truy cập.
