/* =========================================================
   DANH SÁCH HOMESTAY (dữ liệu mẫu — sửa / thêm / xóa tùy ý)

   Mỗi homestay gồm:
   - id         : mã không dấu, không trùng (dùng trên đường dẫn)
   - name       : tên homestay
   - hamlet     : xóm
   - type       : kiểu nhà
   - host       : tên chủ nhà
   - phone      : số Zalo / điện thoại (bấm vào sẽ mở Zalo)
   - image      : đường dẫn ảnh, ví dụ "assets/images/homestays/nha-may.jpg"
                  để trống "" sẽ hiện ảnh minh họa tự động
   - tone       : màu ảnh minh họa khi chưa có ảnh
                  (mist | indigo | tea | earth | dusk | snow)
   - rooms      : các loại phòng, unit = "người" hoặc "phòng"
   - suits      : hợp với kiểu trải nghiệm nào (dùng ở trang Hành trình)
                  san-may | sap-ong | nghi-duong
   - coords     : tọa độ trên bản đồ
   - featured   : true = hiện ở trang chủ
   ========================================================= */
window.PACO = window.PACO || {};

PACO.homestays = [
  {
    id: "a-la-homestay",
    name: "A La Homestay",
    hamlet: "Pà Khôm",
    type: "Nhà truyền thống dân tộc Thái",
    host: "Gia đình A La",
    phone: "0899577004",
    image: "assets/images/homestays/a-la/ala.jpg",
    gallery: [
      "assets/images/homestays/a-la/ala2.jpg",
      "assets/images/homestays/a-la/ala3.jpg",
      "assets/images/homestays/a-la/ala4.jpg",
      "assets/images/homestays/a-la/ala5.jpg",
      "assets/images/homestays/a-la/ala6.jpg",
      "assets/images/homestays/a-la/ala7.jpg",
      "assets/images/homestays/a-la/ala8.jpg",
    ],
    tone: "earth",
    rating: 4.9,
    reviews: 264,
    featured: true,
    summary:
      "Ngôi nhà truyền thống của người Thái tại xóm Pà Khôm, trải nghiệm làm thảm, dệt vải, cắm trại và ẩm thực Mông (4,9/5 sao · 264 đánh giá).",
    description: [
      "A La Homestay tọa lạc tại vùng Mai Châu, nằm tại xóm Pà Khôm, xã Pà Cò, tỉnh Phú Thọ, miền Bắc Việt Nam. Homestay này là một lựa chọn lý tưởng cho những người muốn trải nghiệm cuộc sống dân dã và tìm hiểu về văn hóa của người dân bản địa Thái.",
      "Tại A La Homestay, du khách sẽ có cơ hội ở trong những ngôi nhà truyền thống của người Thái, trải qua cuộc sống thôn quê, và tham gia vào các hoạt động hàng ngày của gia đình chủ nhà. Bạn có thể tham gia vào việc làm thảm, dệt vải, và thậm chí tham gia vào các lễ hội và nghi lễ dân gian để hiểu rõ hơn về truyền thống và văn hóa của người Thái.",
    ],
    highlights: ["264 đánh giá (4,9★)", "Trải nghiệm văn hóa", "Cắm trại & ẩm thực Mông"],
    amenities: [
      "Wifi miễn phí",
      "Phòng tắm riêng",
      "Ban công",
      "Sân vườn",
      "Chỗ để xe riêng miễn phí",
      "Nhà hàng và dịch vụ phòng",
      "Làm thảm & dệt vải truyền thống",
      "Cắm trại & ẩm thực Mông",
    ],
    rooms: [
      {
        name: "Phòng gia đình 40m² (1 giường đơn, 1 giường đôi, 1 giường đôi lớn · gồm ăn & ngủ)",
        unit: "phòng",
        price: 600000,
        capacity: 5,
      },
    ],
    suits: ["sap-ong", "nghi-duong"],
    coords: { lat: 20.7509865, lng: 104.870383 },
  },
  {
    id: "highland-hmong",
    name: "Homestay Highland Hmong",
    hamlet: "Pà Cò",
    type: "Homestay vùng núi H'Mông",
    host: "Gia đình Highland Hmong",
    phone: "0899577004",
    image: "assets/images/homestays/highland-hmong/HH1.jpg",
    gallery: [
      "assets/images/homestays/highland-hmong/HH2.jpg",
      "assets/images/homestays/highland-hmong/HH3.jpg",
      "assets/images/homestays/highland-hmong/HH4.jpg",
      "assets/images/homestays/highland-hmong/HH5.jpg",
      "assets/images/homestays/highland-hmong/HH6.jpg",
      "assets/images/homestays/highland-hmong/HH7.jpg",
    ],
    tone: "mist",
    rating: 4.7,
    featured: true,
    summary:
      "Homestay mộc mạc giữa vùng núi cao của người H'Mông tại Pà Cò, có bếp chung, sân hiên tắm nắng, khu nướng BBQ, hệ thống sưởi và lễ tân 24 giờ.",
    description: [
      "Homestay Highland Hmong là homestay mộc mạc nằm tại xã Pà Cò, Phú Thọ, giữa vùng núi cao của người H'Mông. Chủ nhà thân thiện và vị trí tuyệt vời gần các điểm ngắm cảnh.",
      "Homestay có bếp chung, sân hiên tắm nắng, vườn xanh và khu nướng BBQ là nơi tụ họp lý tưởng vào buổi tối. Lễ tân 24 giờ, dịch vụ concierge, nhận và trả phòng nhanh, dọn phòng hằng ngày, giặt ủi, giữ hành lý, karaoke và giải trí buổi tối; gia đình có trẻ nhỏ yên tâm với cửa chắn an toàn, suất ăn cho trẻ em và dịch vụ trông trẻ.",
    ],
    highlights: ["Đánh giá 4,7/5 sao", "Giá cả dễ chịu", "Không gian yên tĩnh"],
    amenities: [
      "Wi-Fi miễn phí",
      "Bếp chung",
      "Sân hiên tắm nắng & vườn xanh",
      "Khu nướng BBQ",
      "Hệ thống sưởi",
      "Lễ tân 24 giờ & concierge",
      "Dọn phòng & giặt ủi hằng ngày",
      "Karaoke & giải trí buổi tối",
      "Cửa chắn an toàn & dịch vụ trông trẻ",
    ],
    rooms: [
      { name: "Phòng giường đôi 13m²", unit: "phòng", price: 505000, capacity: 4 },
      { name: "Phòng gia đình", unit: "phòng", price: 505000, capacity: 4 },
    ],
    suits: ["san-may", "nghi-duong"],
    coords: { lat: 20.7380762, lng: 104.8859437 },
  },
  {
    id: "homestay-y-mua",
    name: "Homestay Y Múa",
    hamlet: "Hang Kia",
    type: "Nhà lợp lá cọ truyền thống",
    host: "Cô Y Múa",
    phone: "0899577004",
    image: "assets/images/homestays/y-mua/ymua1.jpg",
    gallery: [
      "assets/images/homestays/y-mua/ymua2.jpg",
      "assets/images/homestays/y-mua/ymua3.jpg",
      "assets/images/homestays/y-mua/ymua4.jpg",
      "assets/images/homestays/y-mua/ymua5.jpg",
      "assets/images/homestays/y-mua/ymua6.jpg",
      "assets/images/homestays/y-mua/ymua7.jpg",
    ],
    tone: "indigo",
    rating: 4.5,
    reviews: 215,
    featured: false,
    summary:
      "Homestay lâu năm mở từ 2012 ở đầu bản Hang Kia, lợp lá cọ gần gũi nhưng sang trọng, rất tiện cho người đi săn mây (4,5/5 · 215 lượt).",
    description: [
      "Là homestay lâu năm, mở từ 2012 ở đầu bản Hang Kia. Rất tiện cho người đi săn mây vì gần đường lên đỉnh Hang Kia. Chủ nhà cho biết hai cơ sở của bà kín chỗ trước cả tháng vào dịp lễ hội Gầu Tào.",
      "Khu Homestay của Múa được làm rất vững chãi và sạch sẽ. Mấy khu phòng đón khách được lợp lá cọ với lối trang trí rất gần gũi, nhưng cũng vô cùng sang trọng — điểm đến lý tưởng cho du khách gần xa khi muốn đến với chốn đẹp như miền cổ tích này.",
    ],
    highlights: ["215 đánh giá (4,5★)", "Mở từ 2012 · Săn mây", "Không gian mộc mạc, gần gũi"],
    amenities: [
      "Wi-Fi miễn phí",
      "Bãi đỗ xe miễn phí",
      "Lễ tân / hỗ trợ 24 giờ",
      "Màn ngủ",
      "Thân thiện với trẻ em",
      "Cho phép mang theo thú cưng",
      "Phục vụ bữa ăn truyền thống địa phương",
      "Hỗ trợ trải nghiệm văn hóa Mông",
    ],
    rooms: [
      {
        name: "Phòng nghỉ nhà lá cọ (giá thay đổi theo ngày, cuối tuần, lễ Tết)",
        unit: "phòng",
        price: 0,
        capacity: 4,
      },
    ],
    suits: ["san-may", "sap-ong"],
    coords: { lat: 20.7481854, lng: 104.8827717 },
  },
  {
    id: "medifarm-mai-chau-retreat",
    name: "Medifarm Mai Châu Retreat",
    hamlet: "Pheo",
    type: "Khu nghỉ dưỡng sinh thái cộng đồng",
    host: "Medifarm Mai Châu Retreat",
    phone: "0899577004",
    image: "assets/images/homestays/medifarm/mmc1.jpg",
    gallery: [
      "assets/images/homestays/medifarm/mmc2.jpg",
      "assets/images/homestays/medifarm/mmc3.jpg",
      "assets/images/homestays/medifarm/mmc6.jpg",
      "assets/images/homestays/medifarm/mmc7.jpg",
      "assets/images/homestays/medifarm/mmc8.jpg",
      "assets/images/homestays/medifarm/mmc9.jpg",
      "assets/images/homestays/medifarm/mmc10.jpg",
      "assets/images/homestays/medifarm/mmc11.jpg",
      "assets/images/homestays/medifarm/mmc12.jpg",
      "assets/images/homestays/medifarm/mmc13.jpg",
      "assets/images/homestays/medifarm/mmc14.jpg",
    ],
    tone: "tea",
    rating: 5.0,
    reviews: 38,
    featured: true,
    summary:
      "Không gian nghỉ dưỡng giữa nét hoang sơ xóm Pheo, kết hợp trải nghiệm nông nghiệp, văn hóa bản địa, hồ bơi ngoài trời và ẩm thực đa dạng (5,0/5 · 38 đánh giá).",
    description: [
      "Nằm giữa khung cảnh thiên nhiên còn giữ được nét hoang sơ của xóm Pheo, xã Pà Cò, Medifarm Mai Châu Retreat mang đến cho du khách không gian nghỉ dưỡng gần gũi với thiên nhiên và văn hóa bản địa.",
      "Sức hút của khu nghỉ dưỡng không chỉ đến từ cảnh quan hay những mẹt cỗ lá đầy sản vật địa phương, mà còn từ ẩm thực dân tộc, câu chuyện bản làng, tiếng khèn, điệu múa và sự chân thành, mến khách của người dân.",
      "Với định hướng kết hợp nghỉ dưỡng, trải nghiệm nông nghiệp và khám phá văn hóa, Medifarm từng bước xây dựng mô hình du lịch gắn với cộng đồng. Trong đó, người dân không chỉ là người gìn giữ, trao truyền bản sắc văn hóa mà còn trực tiếp tham gia các hoạt động dịch vụ, tạo thêm thu nhập từ chính những giá trị của quê hương.",
    ],
    highlights: ["38 đánh giá (5,0★)", "Chủ nhà hiếu khách & cơm nhà", "Nghỉ dưỡng & nông nghiệp"],
    amenities: [
      "Hồ bơi ngoài trời mở theo mùa",
      "Wi-Fi miễn phí",
      "Khu vườn, sân hiên & phòng chờ chung",
      "Phòng tắm riêng, máy sấy tóc & dép đi trong phòng",
      "Bữa sáng buffet / à la carte / kiểu Á",
      "Nhà hàng (pizza, hải sản, bít-tết & món chay)",
      "Câu cá & đi xe đạp gần khu vực",
    ],
    rooms: [
      {
        name: "Phòng nghỉ dưỡng (2 người lớn · khoảng 325.000 – 357.000đ/đêm tùy ngày & kênh đặt)",
        unit: "phòng",
        price: 325000,
        capacity: 2,
      },
    ],
    suits: ["nghi-duong", "sap-ong"],
    coords: { lat: 20.697399, lng: 104.9224814 },
  },
];
