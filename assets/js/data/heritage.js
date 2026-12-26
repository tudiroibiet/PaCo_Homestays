/* =========================================================
   ĐIỂM ĐẾN · THAM QUAN · VUI CHƠI · KHÁM PHÁ
   Mỗi mục là 1 thẻ ở trang Điểm đến và 1 trang chi tiết.
   - category : thien-nhien | van-hoa | am-thuc | le-hoi
   - body     : các đoạn văn của bài viết
   - prices   : (tùy chọn) bảng chi phí tham khảo { label, value }
   - contacts : (tùy chọn) nơi tổ chức / liên hệ — bấm số sẽ mở Zalo
   - mapQuery : tên địa điểm để tìm trên Google Maps (bản đồ & chỉ đường)
   - coords   : tọa độ gần đúng, dùng để gợi ý homestay ở gần
   - quote / glossary : (tùy chọn) trích dẫn, chú giải
   ========================================================= */
window.PACO = window.PACO || {};

PACO.heritageCategories = [
  { key: "all", label: "Tất cả" },
  { key: "thien-nhien", label: "Thiên nhiên" },
  { key: "van-hoa", label: "Trải nghiệm văn hóa" },
  { key: "am-thuc", label: "Ẩm thực" },
  { key: "le-hoi", label: "Lễ hội · Chợ đêm" },
];

// Nơi tổ chức các workshop trải nghiệm (dùng chung nhiều mục)
const MONG_SPACE = { name: "Mông Space", phone: "0369947995" };
const A_PAO = { name: "A Páo Homestay", phone: "0352576808" };
const Y_SAO = { name: "Homestay Y Sao", phone: "0977378288" };

PACO.heritage = [
  {
    id: "bien-may",
    category: "thien-nhien",
    title: "Camping, check-in biển mây kỳ ảo",
    place: "Cổng Trời Hang Kia · Đỉnh Sảm Thà · Pà Khôm – Thung Mài",
    schedule: "Đẹp nhất tháng 10 – tháng 4 · lúc bình minh",
    tone: "mist",
    image: "assets/images/heritage/bien-may/1.jpg",
    gallery: [
      "assets/images/heritage/bien-may/1.jpg",
      "assets/images/heritage/bien-may/2.jpg",
      "assets/images/heritage/bien-may/3.jpg",
      "assets/images/heritage/bien-may/4.jpg",
      "assets/images/heritage/bien-may/5.jpg",
    ],
    summary:
      "Dựng lều trên sườn núi hơn 1.200 m, đốt lửa trại dưới trời sao và thức dậy giữa biển mây trắng bồng bềnh.",
    body: [
      "Nằm ở độ cao hơn 1.200 m so với mực nước biển, Pà Cò không chỉ níu chân du khách bởi nét văn hóa bản địa mộc mạc của đồng bào người Mông, mà còn là “thiên đường săn mây” hoang sơ bậc nhất vùng Tây Bắc.",
      "Hãy tạm gác lại những ồn ào phố thị để dựng một chiếc lều nhỏ trên sườn núi, đốt lửa trại bập bùng dưới bầu trời đầy sao và lắng nghe tiếng gió ngàn thì thầm.",
      "Khi bình minh vừa ló rạng, chỉ cần kéo nhẹ khóa lều, cả một biển mây trắng xóa, bồng bềnh sẽ ùa vào tầm mắt. Từng lớp mây cuồn cuộn trôi qua những triền đồi, ôm ấp lấy bản làng ẩn hiện phía xa, tạo nên một khung cảnh kỳ vĩ tựa chốn bồng lai tiên cảnh.",
    ],
    glossary: [
      { term: "Cổng Trời Hang Kia", tag: "Điểm săn mây", desc: "Khu vực săn mây có bán vé vào cổng, khoảng 30.000 VNĐ/người, đã gồm đồ uống đơn giản." },
      { term: "Đỉnh núi Sảm Thà", tag: "Điểm săn mây", desc: "Đỉnh núi cao, tầm nhìn rộng bao quát thung lũng." },
      { term: "Cung đường Pà Khôm – Thung Mài", tag: "Điểm săn mây", desc: "Cung đường đẹp, có điểm săn mây bản Thung Mài." },
    ],
    prices: [{ label: "Vé Cổng Trời Hang Kia", value: "~30.000 VNĐ/người (kèm đồ uống)" }],
    mapQuery: "Săn Mây Hang Kia",
    coords: { lat: 20.7462, lng: 104.8862 },
  },
  {
    id: "bao-ton-hang-kia",
    category: "thien-nhien",
    title: "Khu bảo tồn thiên nhiên Hang Kia – Pà Cò",
    place: "Hang Kia – Pà Cò",
    schedule: "Quanh năm · mây đẹp tháng 10 – tháng 4",
    tone: "tea",
    image: "assets/images/heritage/bao-ton-hang-kia/1.jpg",
    gallery: [
      "assets/images/heritage/bao-ton-hang-kia/1.jpg",
      "assets/images/heritage/bao-ton-hang-kia/2.jpg",
      "assets/images/heritage/bao-ton-hang-kia/3.jpg",
    ],
    summary:
      "“Viên ngọc xanh” giữa núi rừng Tây Bắc: rừng nguyên sinh trên núi đá vôi, lan rừng quý hiếm và những cung trekking xanh mướt.",
    body: [
      "Nằm ở độ cao hơn 1.000 m so với mực nước biển, Khu bảo tồn thiên nhiên Hang Kia – Pà Cò là một “viên ngọc xanh” hoang sơ và đầy mê hoặc giữa núi rừng Tây Bắc.",
      "Không chỉ sở hữu hệ sinh thái rừng nguyên sinh trên núi đá vôi đa dạng với nhiều loài động, thực vật và lan rừng quý hiếm, nơi đây còn là điểm hẹn lý tưởng cho những tín đồ yêu thiên nhiên và đam mê khám phá.",
      "Ghé thăm vào những buổi sớm mai từ tháng 10 đến tháng 4 năm sau, du khách sẽ được chiêm ngưỡng biển mây bồng bềnh ôm trọn những dãy núi trùng điệp, chinh phục đỉnh núi hùng vĩ hay trekking xuyên qua những cung đường mòn ngập tràn sắc xanh.",
      "Khí hậu se lạnh, trong lành quanh năm cùng vẻ đẹp nguyên bản, tĩnh lặng biến nơi đây thành trạm dừng chân hoàn hảo để tạm gác lại nhịp sống ồn ào và hòa mình trọn vẹn vào thiên nhiên.",
    ],
    mapQuery: "Khu bảo tồn thiên nhiên Hang Kia Pà Cò",
    coords: { lat: 20.7435, lng: 104.8975 },
  },
  {
    id: "thac-tat-nang",
    category: "thien-nhien",
    title: "Thác Tạt Nàng",
    place: "Km 17.5 QL6 cũ, giáp ranh Pà Cò và xã Chiềng Yên (Vân Hồ, Sơn La)",
    schedule: "Quanh năm",
    tone: "snow",
    image: "assets/images/heritage/thac-tat-nang/1.jpg",
    gallery: [
      "assets/images/heritage/thac-tat-nang/1.jpg",
      "assets/images/heritage/thac-tat-nang/2.jpg",
      "assets/images/heritage/thac-tat-nang/3.jpg",
    ],
    summary:
      "Dòng thác trắng xóa giữa đại ngàn xanh thẳm — vẻ đẹp hoang sơ, thơ mộng và mát lành quanh năm.",
    body: [
      "Ẩn mình giữa đại ngàn xanh thẳm thuộc vùng giáp ranh Pà Cò và Vân Hồ, Thác Tạt Nàng hiện lên đầy hùng vĩ với dòng nước từ trên cao đổ xuống, tạo thành một màn bọt trắng xóa tung bay giữa không gian núi rừng tĩnh lặng.",
      "Âm thanh thác đổ ào ào hòa quyện cùng tiếng chim rừng ríu rít tạo nên một bản giao hưởng tự nhiên sống động, đánh thức mọi giác quan của du khách ngay từ những bước chân đầu tiên.",
      "Không chỉ gây ấn tượng bởi vẻ đẹp nguyên bản, không gian quanh chân thác còn trong lành, mát mẻ quanh năm — điểm dừng chân lý tưởng để thả hồn thư giãn và lưu lại những khung hình check-in đầy chất thơ.",
    ],
    mapQuery: "Thác Tạt Nàng",
    coords: { lat: 20.7705, lng: 104.8650 },
  },
  {
    id: "vuon-man",
    category: "thien-nhien",
    title: "Vườn mận của người dân bản địa",
    place: "Thung lũng Tà Xông A, Tà Xồ, Thung A Láng",
    schedule: "Hoa: tháng 1 – 2 · Quả chín: tháng 5 – 6",
    tone: "snow",
    image: "assets/images/heritage/vuon-man/1.jpg",
    gallery: [
      "assets/images/heritage/vuon-man/1.jpg",
      "assets/images/heritage/vuon-man/2.jpg",
      "assets/images/heritage/vuon-man/3.jpg",
      "assets/images/heritage/vuon-man/4.jpg",
      "assets/images/heritage/vuon-man/5.jpg",
    ],
    summary:
      "Vườn mận cổ thụ gốc rêu phong, sắc hoa đào và nương chè quanh nếp nhà sàn gỗ — góc Pà Cò tĩnh lặng, ít người biết.",
    body: [
      "Rời xa sự ồn ào của những điểm du lịch đông đúc, các thung lũng Tà Xông A, Tà Xồ và Thung A Láng mang đến một góc nhìn hoàn toàn khác biệt và tĩnh lặng của vùng cao Pà Cò.",
      "Nơi đây sở hữu những vườn mận cổ thụ gốc rêu phong, đan xen cùng sắc hồng hoa đào và những nương chè xanh mướt quanh nếp nhà sàn gỗ của đồng bào người Mông.",
      "Dù ghé thăm vào mùa hoa nở trắng xóa dịp đầu xuân (tháng 1 – tháng 2) hay mùa thu hoạch trĩu quả đầu hạ (tháng 5 – tháng 6), du khách đều có thể chậm rãi dạo bước giữa thiên nhiên thuần khiết, hít thở không khí se lạnh và tận hưởng nhịp sống bản địa mộc mạc nhất.",
      "Đường đi: các thung lũng nằm sâu trong vùng lõi giáp ranh Hang Kia – Pà Cò. Từ UBND xã Pà Cò và chợ Pà Cò, đi theo trục đường chính hướng về Hang Kia khoảng 2 – 3 km là tới lối rẽ vào các thung lũng mận.",
    ],
    prices: [
      { label: "Vào vườn mùa hoa", value: "Miễn phí hoặc 10.000 – 20.000 VNĐ" },
      { label: "Vào vườn mùa quả chín", value: "20.000 – 30.000 VNĐ (ăn mận tại vườn)" },
      { label: "Tự hái mận mang về", value: "20.000 – 40.000 VNĐ/kg" },
      { label: "Thuê trang phục Mông", value: "50.000 – 100.000 VNĐ/bộ" },
    ],
    mapQuery: "Chợ Pà Cò",
    coords: { lat: 20.7405, lng: 104.8960 },
  },
  {
    id: "suoi-nuoc-nong",
    category: "thien-nhien",
    title: "Tắm suối nước nóng Bò Ấm",
    place: "Suối khoáng Bò Ấm",
    schedule: "Quanh năm",
    tone: "earth",
    image: "assets/images/heritage/suoi-nuoc-nong/1.jpg",
    gallery: [
      "assets/images/heritage/suoi-nuoc-nong/1.jpg",
      "assets/images/heritage/suoi-nuoc-nong/2.jpg",
      "assets/images/heritage/suoi-nuoc-nong/3.jpg",
    ],
    summary:
      "Suối khoáng tự nhiên 35–40°C chảy thẳng từ trong núi — ngâm mình giữa trời xanh, xua tan mệt mỏi sau hành trình.",
    body: [
      "Sau hành trình khám phá núi rừng Tây Bắc, không gì tuyệt vời hơn được thả mình vào làn nước ấm áp tại suối nước nóng Bò Ấm.",
      "Khác với nhiều khu du lịch thương mại hóa, suối khoáng nơi đây vẫn giữ trọn nét mộc mạc, hoang sơ với dòng nước đầu nguồn chảy trực tiếp từ trong núi ra nên vô cùng trong vắt và tinh khiết. Nhiệt độ nước luôn ở mức lý tưởng 35–40°C, giúp xua tan mọi mệt mỏi tức thì.",
      "Trong không gian mở giữa thiên nhiên, bạn có thể ngâm mình thư giãn không giới hạn thời gian, lắng nghe tiếng chim hót, tiếng gió ngàn và ngắm bầu trời xanh ngắt — điểm dừng chân bình yên để tái tạo năng lượng.",
    ],
    prices: [{ label: "Vé tắm suối", value: "30.000 VNĐ/người" }],
    mapQuery: "Bo Am Hot Springs",
    coords: { lat: 20.7300, lng: 104.9050 },
  },
  {
    id: "ve-sap-ong",
    category: "van-hoa",
    title: "Vẽ sáp ong trên vải lanh",
    place: "Mông Space · A Páo Homestay",
    schedule: "Quanh năm",
    tone: "indigo",
    image: "assets/images/heritage/ve-sap-ong/1.jpg",
    gallery: [
      "assets/images/heritage/ve-sap-ong/1.jpg",
      "assets/images/heritage/ve-sap-ong/2.jpg",
      "assets/images/heritage/ve-sap-ong/3.jpg",
      "assets/images/heritage/ve-sap-ong/4.jpg",
    ],
    summary:
      "Ngồi bên bếp than hồng, tự tay chấm từng nét sáp ong nóng chảy lên vải lanh cùng nghệ nhân người Mông.",
    body: [
      "Giữa tiết trời se lạnh đặc trưng của vùng cao Pà Cò, ngồi bên bếp than hồng và tự tay chấm từng nét sáp ong nóng chảy lên tấm vải lanh mộc mạc là trải nghiệm văn hóa thủ công đầy tinh tế mà du khách không nên bỏ lỡ.",
      "Dưới sự hướng dẫn tận tình của các nghệ nhân bản địa, bạn sẽ dùng bút đồng vẽ những họa tiết truyền thống như hình xoáy ốc, chân chim lên vải.",
      "Sau đó tấm vải được nhuộm chàm và luộc sôi để lớp sáp tan chảy, để lộ ra những đường hoa văn trắng ngà sắc nét nổi bật trên nền vải xanh chàm độc bản.",
    ],
    prices: [
      { label: "Gói vẽ sáp ong cơ bản", value: "100.000 – 200.000 VNĐ/người" },
      { label: "Combo trọn gói (nhuộm chàm, luộc sáp, mang sản phẩm về)", value: "200.000 – 350.000 VNĐ/người" },
    ],
    contacts: [MONG_SPACE, A_PAO],
    mapQuery: "Mông Space Pà Cò",
    coords: { lat: 20.7428, lng: 104.9048 },
  },
  {
    id: "nhuom-cham",
    category: "van-hoa",
    title: "Nhuộm chàm vải",
    place: "Mông Space · A Páo Homestay",
    schedule: "Quanh năm",
    tone: "indigo",
    image: "assets/images/heritage/nhuom-cham/1.jpg",
    gallery: [
      "assets/images/heritage/nhuom-cham/1.jpg",
      "assets/images/heritage/nhuom-cham/2.jpg",
      "assets/images/heritage/nhuom-cham/3.jpg",
      "assets/images/heritage/nhuom-cham/4.jpg",
    ],
    summary:
      "Khám phá bí quyết tạo sắc xanh thẫm bền bỉ trên váy lanh Mông — từ ủ lá chàm đến nhúng, phơi và luộc sáp.",
    body: [
      "Hành trình khám phá văn hóa bản địa tại Pà Cò sẽ thêm phần trọn vẹn khi du khách trực tiếp trải nghiệm nghề nhuộm chàm thủ công truyền thống của đồng bào Mông — bí quyết tạo nên sắc xanh thẫm bền bỉ và đặc trưng trên từng nếp váy lanh.",
      "Dưới sự hướng dẫn của các nghệ nhân địa phương, bạn sẽ tận mắt tìm hiểu quy trình ủ lá chàm tươi với nước vôi tạo cao chàm tự nhiên, tự tay nhúng từng tấm vải vào chum nước chàm nhiều lần rồi đem phơi nắng để sắc xanh dần lên màu sâu thẳm.",
      "Bạn cũng được khám phá công đoạn luộc sôi giúp hoa văn vẽ sáp ong hiện lên sắc nét trên nền vải chàm.",
    ],
    prices: [
      { label: "Nhuộm chàm cơ bản", value: "150.000 – 250.000 VNĐ/người" },
      { label: "Combo vẽ sáp ong + nhuộm chàm hoàn thiện", value: "200.000 – 350.000 VNĐ/người" },
    ],
    contacts: [MONG_SPACE, A_PAO],
    mapQuery: "Mông Space Pà Cò",
    coords: { lat: 20.7428, lng: 104.9048 },
  },
  {
    id: "giay-giang",
    category: "van-hoa",
    title: "Làm giấy giang thủ công",
    place: "Mông Space · A Páo Homestay",
    schedule: "Quanh năm",
    tone: "earth",
    image: "assets/images/heritage/giay-giang/1.jpg",
    gallery: [
      "assets/images/heritage/giay-giang/1.jpg",
      "assets/images/heritage/giay-giang/2.jpg",
      "assets/images/heritage/giay-giang/3.jpg",
      "assets/images/heritage/giay-giang/4.jpg",
    ],
    summary:
      "Tự tay seo tờ giấy giang — loại “giấy thiêng” gắn với đời sống tín ngưỡng lâu đời của đồng bào Mông.",
    body: [
      "Đến với vùng cao Pà Cò, du khách còn có cơ hội khám phá nghề làm giấy giang thủ công — loại “giấy thiêng” gắn liền với đời sống tín ngưỡng và văn hóa lâu đời của đồng bào Mông.",
      "Dưới sự hướng dẫn tỉ mỉ của các nghệ nhân bản địa, bạn sẽ tìm hiểu quy trình kỳ công: chọn những cây giang bánh tẻ, chẻ nhỏ nấu cùng tro bếp và nước vôi rồi ủ mềm, đập dập thành bột mịn.",
      "Tiếp đó bạn trực tiếp dùng khung lưới gỗ seo giấy trong bể nước và đem phơi khô dưới nắng vùng cao để tạo ra những tờ giấy mộc mạc, dẻo dai và thơm mùi tự nhiên.",
    ],
    prices: [{ label: "Workshop trọn gói", value: "100.000 – 200.000 VNĐ/người" }],
    contacts: [MONG_SPACE, A_PAO],
    mapQuery: "Mông Space Pà Cò",
    coords: { lat: 20.7428, lng: 104.9048 },
  },
  {
    id: "gia-banh-day",
    category: "van-hoa",
    title: "Giã bánh dày",
    place: "Mông Space · A Páo Homestay",
    schedule: "Quanh năm · rộn ràng nhất dịp Tết Mông",
    tone: "dusk",
    image: "assets/images/heritage/gia-banh-day/1.jpg",
    gallery: [
      "assets/images/heritage/gia-banh-day/1.jpg",
      "assets/images/heritage/gia-banh-day/2.jpg",
      "assets/images/heritage/gia-banh-day/3.jpg",
    ],
    summary:
      "Cầm chày gỗ giã xôi nếp nương, nặn bánh tròn đầy và thưởng thức ngay khi còn nóng với mật ong rừng.",
    body: [
      "Trải nghiệm giã bánh dày truyền thống tại Pà Cò mang đến không khí sinh hoạt cộng đồng rộn ràng và đậm đà bản sắc của đồng bào người Mông vùng cao.",
      "Dưới sự hướng dẫn của người dân bản địa, bạn sẽ tự tay cầm chày gỗ giã nhuyễn những mẻ xôi nếp nương đồ chín thơm lừng trong chiếc cối làm từ thân cây khoét rỗng.",
      "Sau đó nặn thành từng chiếc bánh tròn đầy — biểu tượng cho mặt trăng, mặt trời và sự ấm no — rồi thưởng thức ngay khi còn nóng hổi, chấm cùng mật ong rừng hoặc đường mật ngọt thanh.",
    ],
    prices: [
      { label: "Theo mẻ (nhóm 5 – 10 người)", value: "300.000 – 500.000 VNĐ/mẻ" },
      { label: "Theo đầu người", value: "50.000 – 80.000 VNĐ/người" },
    ],
    contacts: [MONG_SPACE, A_PAO],
    mapQuery: "Mông Space Pà Cò",
    coords: { lat: 20.7428, lng: 104.9048 },
  },
  {
    id: "am-thuc-vung-cao",
    category: "am-thuc",
    title: "Khám phá ẩm thực vùng cao",
    place: "Chợ Pà Cò · A Páo Homestay · Homestay Y Sao",
    schedule: "Chợ: sáng Chủ nhật hằng tuần · Homestay: quanh năm",
    tone: "dusk",
    image: "assets/images/heritage/am-thuc-vung-cao/1.jpg",
    gallery: [
      "assets/images/heritage/am-thuc-vung-cao/1.jpg",
      "assets/images/heritage/am-thuc-vung-cao/2.jpg",
      "assets/images/heritage/am-thuc-vung-cao/3.jpg",
      "assets/images/heritage/am-thuc-vung-cao/4.jpg",
    ],
    summary:
      "Quây quần bên bếp lửa với rượu ngô men lá, gà xương đen, lợn bản nướng, cải mèo và bát thắng cố nóng hổi.",
    body: [
      "Hành trình khám phá Pà Cò sẽ trọn vẹn hơn khi du khách thưởng thức ẩm thực vùng cao mộc mạc nhưng đậm đà bản sắc của đồng bào người Mông.",
      "Giữa tiết trời se lạnh trên độ cao hơn 1.000 m, không gì ấm áp bằng việc quây quần bên bếp lửa hồng, nhâm nhi chén rượu ngô men lá thơm nồng hay rượu mận tự ủ.",
      "Mâm cơm đặc sản từ nguyên liệu bản địa tươi sạch: gà xương đen chắc thịt, thịt lợn bản nướng giòn bì, cải mèo luộc ngọt thanh, măng rừng xào, xôi nếp nương dẻo thơm và bát thắng cố nóng hổi nghi ngút khói.",
      "Bạn có thể ăn tại các gian hàng bình dân ở chợ Pà Cò vào sáng Chủ nhật hằng tuần, hoặc đặt mâm tại homestay.",
    ],
    prices: [{ label: "Mâm cơm đặc sản", value: "120.000 – 200.000 VNĐ/người/bữa (tùy thực đơn)" }],
    contacts: [A_PAO, Y_SAO],
    mapQuery: "Chợ Pà Cò",
    coords: { lat: 20.7375, lng: 104.9144 },
  },
  {
    id: "ngam-chan-la-thuoc",
    category: "van-hoa",
    title: "Ngâm chân lá thuốc thảo dược",
    place: "Mông Space · A Páo Homestay",
    schedule: "Quanh năm · hợp nhất buổi tối",
    tone: "tea",
    image: "assets/images/heritage/ngam-chan-la-thuoc/1.jpg",
    gallery: [
      "assets/images/heritage/ngam-chan-la-thuoc/1.jpg",
      "assets/images/heritage/ngam-chan-la-thuoc/2.jpg",
      "assets/images/heritage/ngam-chan-la-thuoc/3.jpg",
    ],
    summary:
      "Nước lá rừng nấu từ hàng chục loại thảo mộc — làm ấm cơ thể, phục hồi sức khỏe sau ngày dài leo núi.",
    body: [
      "Sau hành trình chinh phục những cung đường đèo núi hay đi bộ khám phá bản làng, ngâm chân lá thuốc thảo dược của đồng bào người Mông là liệu pháp thư giãn tuyệt vời giúp phục hồi sức khỏe và xua tan mệt mỏi.",
      "Nước ngâm được đun nấu cầu kỳ từ hàng chục loại lá rừng, rễ cây thảo mộc quý hái trên núi cao, tỏa hương thơm dịu nhẹ giúp lưu thông khí huyết, làm ấm cơ thể giữa tiết trời se lạnh và mang lại giấc ngủ sâu hơn.",
    ],
    prices: [
      { label: "Ngâm chân", value: "50.000 – 100.000 VNĐ/lượt" },
      { label: "Kết hợp tắm lá thuốc trọn gói", value: "120.000 – 150.000 VNĐ/lượt" },
    ],
    contacts: [MONG_SPACE, A_PAO],
    mapQuery: "Mông Space Pà Cò",
    coords: { lat: 20.7428, lng: 104.9048 },
  },
  {
    id: "hoa-da-quy",
    category: "thien-nhien",
    title: "Check-in ngắm hoa dã quỳ",
    place: "Chiềng Đi · Đỉnh Pa Phách",
    schedule: "Tháng 10 – tháng 12",
    tone: "earth",
    image: "assets/images/heritage/hoa-da-quy/1.jpg",
    gallery: [
      "assets/images/heritage/hoa-da-quy/1.jpg",
      "assets/images/heritage/hoa-da-quy/2.jpg",
      "assets/images/heritage/hoa-da-quy/3.jpg",
    ],
    summary:
      "Dải dã quỳ vàng rực dọc đường đèo, hòa cùng sắc xanh bạt ngàn của đồi chè Shan tuyết cổ thụ.",
    body: [
      "Mỗi độ thu – đông (khoảng tháng 10 đến tháng 12), vùng cao Pà Cò khoác lên mình vẻ đẹp rực rỡ khi những dải hoa dã quỳ nở vàng rực dọc các cung đường đèo, hòa quyện cùng sắc xanh mướt của những đồi chè cổ thụ và chè Shan tuyết.",
      "Trong tiết trời se lạnh, nắng hanh vàng nhẹ, du khách có thể thong thả dạo bước giữa các luống chè uốn lượn theo triền núi để săn những bức ảnh check-in thơ mộng.",
      "Kết hợp trải nghiệm tự tay hái chè và sao chè thủ công cùng đồng bào người Mông bản địa.",
    ],
    mapQuery: "Đỉnh Pa Phách",
    coords: { lat: 20.7520, lng: 104.9300 },
  },
  {
    id: "det-vai-theu",
    category: "van-hoa",
    title: "Dệt vải lanh & thêu thổ cẩm",
    place: "Mông Space · A Páo Homestay",
    schedule: "Quanh năm",
    tone: "indigo",
    image: "assets/images/heritage/det-vai-theu/1.jpg",
    gallery: [
      "assets/images/heritage/det-vai-theu/1.jpg",
      "assets/images/heritage/det-vai-theu/2.jpg",
    ],
    summary:
      "Từ tước sợi lanh, se sợi đến ngồi bên khung cửi gỗ — tinh hoa được phụ nữ Mông truyền qua nhiều thế hệ.",
    body: [
      "Đến với vùng cao Pà Cò, du khách có thể trực tiếp trải nghiệm nghề dệt vải lanh và thêu thổ cẩm truyền thống — nét đẹp tinh hoa được phụ nữ Mông gìn giữ và truyền lại qua nhiều thế hệ.",
      "Dưới sự hướng dẫn tận tình của các nghệ nhân bản địa, bạn sẽ tìm hiểu quy trình kỳ công từ khâu tước sợi lanh, giã mềm, luộc trắng, se sợi trên guồng.",
      "Rồi ngồi bên khung cửi gỗ tự tay đưa thoi dệt từng thớ vải mộc mạc và học cách thêu các họa tiết hình học, xoáy ốc đặc trưng bằng chỉ màu rực rỡ.",
    ],
    prices: [{ label: "Workshop thêu & dệt cơ bản", value: "100.000 – 200.000 VNĐ/người" }],
    contacts: [MONG_SPACE, A_PAO],
    mapQuery: "Mông Space Pà Cò",
    coords: { lat: 20.7428, lng: 104.9048 },
  },
  {
    id: "che-shan-tuyet",
    category: "van-hoa",
    title: "Hái chè Shan tuyết cổ thụ & tự tay sao chè",
    place: "Đồi chè Pà Cò · Mông Space · A Páo Homestay",
    schedule: "Vụ thu hái: tháng 3 – tháng 9",
    tone: "tea",
    image: "assets/images/heritage/che-shan-tuyet/1.jpg",
    gallery: [
      "assets/images/heritage/che-shan-tuyet/1.jpg",
      "assets/images/heritage/che-shan-tuyet/2.jpg",
      "assets/images/heritage/che-shan-tuyet/3.jpg",
    ],
    summary:
      "Hơn 1.400 gốc chè Shan tuyết trăm tuổi trên sườn núi đá — đeo gùi hái búp, sao chè chảo gang bên bếp củi.",
    body: [
      "Nằm ở độ cao hơn 1.000 m quanh năm mây phủ, vùng cao Pà Cò sở hữu quần thể hơn 1.400 gốc chè Shan tuyết cổ thụ hàng trăm năm tuổi mọc tự nhiên trên các sườn núi đá và đồi chè xanh mướt.",
      "Bạn sẽ dạo bước dưới tán rừng chè cổ thụ phủ sương sớm (đẹp nhất vào vụ thu hái từ tháng 3 đến tháng 9 dương lịch), đeo gùi cùng đồng bào người Mông học cách chọn hái những búp chè một tôm hai lá phủ lông tơ trắng mịn.",
      "Sau đó trực tiếp đứng bên chảo gang nóng để tự tay vò chè, sao chè thủ công bằng củi lửa cho đến khi dậy hương, rồi thưởng thức chén trà Shan tuyết tiền chát hậu ngọt ngay tại bản.",
    ],
    prices: [{ label: "Chi phí tham khảo", value: "100.000 – 150.000 VNĐ/người" }],
    contacts: [MONG_SPACE, A_PAO],
    mapQuery: "Mông Space Pà Cò",
    coords: { lat: 20.7352, lng: 104.9251 },
  },
  {
    id: "cho-dem",
    category: "le-hoi",
    title: "Phiên chợ đêm giao lưu văn hóa Mông",
    place: "Trung tâm xóm Chà Đáy",
    schedule: "Tối thứ Bảy hằng tuần · 18:00 – 24:00",
    tone: "dusk",
    image: "assets/images/heritage/cho-dem/1.jpg",
    gallery: [
      "assets/images/heritage/cho-dem/1.jpg",
      "assets/images/heritage/cho-dem/2.jpg",
      "assets/images/heritage/cho-dem/3.jpg",
    ],
    summary:
      "Khèn Mông, múa ô, hát giao duyên và những gian hàng mái cọ bày thắng cố, xôi ngũ sắc, rượu ngô, thổ cẩm.",
    body: [
      "Mỗi tối thứ Bảy hằng tuần (từ 18h00 đến 24h00) và các dịp lễ, sự kiện đặc biệt, vùng cao Pà Cò lại rộn ràng với Phiên chợ đêm giao lưu văn hóa dân tộc Mông — không gian sinh hoạt cộng đồng đặc sắc mang đậm hơi thở núi rừng Tây Bắc.",
      "Trong ánh đèn ấm áp giữa tiết trời se lạnh, du khách được hòa mình vào bầu không khí lễ hội với những màn trình diễn khèn Mông, sáo Mông, múa ô uyển chuyển và các tiết mục hát giao duyên mộc mạc do chính bà con bản địa biểu diễn.",
      "Dạo quanh những gian hàng lợp mái cọ, dựng bằng tre nứa bày bán đặc sản địa phương như thắng cố, thịt nướng ướp mắc khén, xôi ngũ sắc, rượu ngô men lá cùng váy áo, túi ví thổ cẩm thủ công tinh xảo.",
    ],
    mapQuery: "Xóm Chà Đáy Pà Cò",
    coords: { lat: 20.7428, lng: 104.9048 },
  },
  {
    id: "gau-tao",
    category: "le-hoi",
    title: "Lễ hội Gầu Tào",
    place: "Trung tâm xã Pà Cò (các bãi đất rộng)",
    schedule: "Khoảng mùng 3 – mùng 10 tháng Giêng âm lịch",
    tone: "earth",
    image: "assets/images/heritage/gau-tao/1.jpg",
    gallery: [
      "assets/images/heritage/gau-tao/1.jpg",
      "assets/images/heritage/gau-tao/2.jpg",
    ],
    summary:
      "Lễ hội lớn nhất của người Mông: dựng cây nêu, thi khèn, ném pao, đánh tu lu, đẩy gậy, bắn nỏ.",
    body: [
      "Mỗi dịp đầu xuân năm mới (thường khoảng mùng 3 đến mùng 10 tháng Giêng âm lịch), vùng cao Pà Cò lại tưng bừng mở hội với Lễ hội Gầu Tào — lễ hội truyền thống lớn nhất và mang đậm bản sắc tâm linh của đồng bào người Mông nơi đây.",
      "Trong tiếng Mông, “Gầu Tào” có nghĩa là “chơi ngoài trời” hay “hội chơi đồi”, là dịp để bà con cúng tạ trời đất, cầu phúc, cầu lộc, cầu mưa thuận gió hòa và mùa màng bội thu.",
      "Đến với lễ hội, du khách được chiêm ngưỡng nghi thức dựng cây nêu trang trọng đầu bản, hòa mình vào sắc màu rực rỡ của những bộ váy áo thổ cẩm mới và cổ vũ các trò chơi dân gian như thi thổi khèn Mông, ném pao giao duyên, đánh tu lu (đánh cù), đẩy gậy, kéo co hay bắn nỏ.",
    ],
    mapQuery: "UBND xã Pà Cò",
    coords: { lat: 20.7375, lng: 104.9144 },
  },
  {
    id: "tet-mong",
    category: "le-hoi",
    title: "Tết cổ truyền của người Mông",
    place: "Xóm Chà Đáy",
    schedule: "Từ mùng 1 tháng Chạp âm lịch (≈ 8/1/2027), kéo dài cả tháng",
    tone: "dusk",
    image: "assets/images/heritage/tet-mong/1.jpg",
    gallery: [
      "assets/images/heritage/tet-mong/1.jpg",
      "assets/images/heritage/tet-mong/2.jpg",
      "assets/images/heritage/tet-mong/3.jpg",
    ],
    summary:
      "Sớm hơn Tết Nguyên đán một tháng: giấy bạc dán nông cụ, tiếng chày giã bánh dày, hoa đào hoa mận nở sớm.",
    body: [
      "Diễn ra sớm hơn Tết Nguyên đán của người Kinh đúng một tháng (bắt đầu từ mùng 1 tháng Chạp âm lịch, tương đương ngày 8/1/2027 và kéo dài suốt cả tháng), Tết cổ truyền của người Mông là thời điểm vùng cao Pà Cò rực rỡ sắc xuân và đậm đà bản sắc nhất trong năm.",
      "Đến bản làng dịp này, du khách được tận mắt chứng kiến những phong tục độc đáo như cắt giấy bạc dán lên bàn thờ và toàn bộ nông cụ sản xuất để “cho công cụ nghỉ ngơi ăn Tết”, nghe tiếng chày giã bánh dày (“Pé”) vang rộn khắp bản chiều cuối năm.",
      "Thưởng thức mâm cỗ thịt lợn đen, gà đồi, rượu ngô men lá (cùng tục kiêng ăn rau xanh trong 3 ngày Tết chính để cầu mùa màng không bị cỏ dại), hòa mình vào không khí trẩy hội với sắc hoa đào, hoa mận nở sớm, những phiên chợ cuối năm rực rỡ váy áo thổ cẩm và các trò chơi dân gian như ném pao, đánh tu lu, thổi khèn Mông.",
    ],
    mapQuery: "Xóm Chà Đáy Pà Cò",
    coords: { lat: 20.7428, lng: 104.9048 },
  },
  {
    id: "banh-giay",
    category: "am-thuc",
    title: "Bánh Giầy",
    place: "Pà Cò, Phú Thọ",
    schedule: "Quanh năm · Lễ, Tết & chợ phiên",
    tone: "earth",
    image: "assets/images/cuisine/banh-giay-1.webp",
    gallery: [
      "assets/images/cuisine/banh-giay-1.webp",
      "assets/images/cuisine/banh-giay-2.webp",
    ],
    summary:
      "Làm từ gạo nếp nương đồ chín giã nhuyễn trong cối đá thành khối bột mịn dẻo, hình tròn trắng tượng trưng cho sự no đủ, sum vầy.",
    body: [
      "Bánh giầy là một món ăn truyền thống mang đậm bản sắc văn hóa ẩm thực của đồng bào dân tộc Mông tại Pà Cò, Phú Thọ. Bánh được làm từ gạo nếp nương thơm dẻo, sau khi đồ chín sẽ đem giã nhuyễn trong cối đá cho đến khi tạo thành khối bột mịn, dẻo và có độ kết dính.",
      "Bánh thường có hình tròn, màu trắng, tượng trưng cho sự no đủ, sum vầy và gắn bó với thiên nhiên. Không chỉ là món ăn quen thuộc trong đời sống hằng ngày và các dịp lễ, Tết, bánh giầy còn thể hiện sự khéo léo, tinh tế và nét đẹp trong văn hóa truyền thống của người Mông nơi đây.",
    ],
    mapQuery: "Chợ Pà Cò",
    coords: { lat: 20.7375, lng: 104.9144 },
  },
  {
    id: "xoi-nep-nuong",
    category: "am-thuc",
    title: "Xôi nếp nương",
    place: "Pà Cò, Phú Thọ",
    schedule: "Quanh năm · Lễ, Tết & bữa cơm sum họp",
    tone: "earth",
    image: "assets/images/cuisine/xoi-nep-nuong-1.jpg",
    gallery: [
      "assets/images/cuisine/xoi-nep-nuong-1.jpg",
      "assets/images/cuisine/xoi-nep-nuong-2.jpg",
    ],
    summary:
      "Chế biến từ gạo nếp nương canh tác trên sườn đồi, đồ bằng chõ gỗ cho hạt xôi căng bóng, dẻo thơm và ngọt tự nhiên.",
    body: [
      "Xôi nếp nương là món ăn truyền thống mang đậm nét văn hóa ẩm thực của đồng bào dân tộc Mông tại Pà Cò, Phú Thọ. Xôi được chế biến từ những hạt gạo nếp nương do chính người dân canh tác trên các sườn đồi, nương rẫy. Gạo sau khi ngâm sẽ được đồ chín bằng chõ gỗ, tạo nên những hạt xôi căng bóng, dẻo thơm và có vị ngọt tự nhiên.",
      "Xôi nếp nương thường xuất hiện trong các dịp lễ, Tết, lễ hội và những bữa cơm sum họp gia đình. Không chỉ là món ăn dân dã, xôi còn thể hiện sự gắn bó của người Mông với thiên nhiên, nương rẫy và tập quán sản xuất truyền thống.",
    ],
    mapQuery: "Chợ Pà Cò",
    coords: { lat: 20.7375, lng: 104.9144 },
  },
  {
    id: "ga-ban-nuong",
    category: "am-thuc",
    title: "Gà bản nướng",
    place: "Pà Cò, Phú Thọ",
    schedule: "Quanh năm · Tiếp đãi khách & homestay",
    tone: "dusk",
    image: "assets/images/cuisine/ga-ban-nuong-1.jpg",
    gallery: [
      "assets/images/cuisine/ga-ban-nuong-1.jpg",
      "assets/images/cuisine/ga-ban-nuong-2.jpg",
      "assets/images/cuisine/ga-ban-nuong-3.jpg",
    ],
    summary:
      "Gà nuôi thả tự nhiên trên sườn đồi, tẩm ướp gia vị địa phương rồi nướng than hồng đến khi da vàng ruộm giòn thơm, thịt mềm ngọt.",
    body: [
      "Gà bản nướng là món ăn đặc trưng trong văn hóa ẩm thực của đồng bào dân tộc Mông tại Pà Cò, Phú Thọ. Gà thường được người dân nuôi thả tự nhiên trên các sườn đồi, vì vậy thịt săn chắc, thơm ngon và có vị ngọt đặc trưng. Sau khi làm sạch, gà được tẩm ướp với các loại gia vị địa phương, sau đó đem nướng trên than hồng cho đến khi lớp da vàng ruộm, giòn thơm, phần thịt bên trong chín mềm.",
      "Món ăn không chỉ hấp dẫn bởi hương vị đậm đà mà còn thể hiện nét mộc mạc, gần gũi với thiên nhiên trong đời sống ẩm thực của người Mông. Đây cũng là món ăn thường được dùng để tiếp đãi khách và góp phần tạo nên sức hấp dẫn cho trải nghiệm du lịch ẩm thực tại Pà Cò.",
    ],
    mapQuery: "Chợ Pà Cò",
    coords: { lat: 20.7375, lng: 104.9144 },
  },
  {
    id: "lon-ban-nuong",
    category: "am-thuc",
    title: "Lợn bản nướng",
    place: "Pà Cò, Phú Thọ",
    schedule: "Quanh năm · Lễ, Tết & sum họp",
    tone: "dusk",
    image: "assets/images/cuisine/lon-ban-nuong-1.jpg",
    gallery: [
      "assets/images/cuisine/lon-ban-nuong-1.jpg",
      "assets/images/cuisine/lon-ban-nuong-2.jpg",
    ],
    summary:
      "Lợn chăn nuôi tự nhiên thịt săn chắc, bì giòn, tẩm ướp gia vị bản địa và nướng trên than hồng vàng đều, dậy mùi thơm hấp dẫn.",
    body: [
      "Lợn bản nướng là món ăn dân dã, mang đậm hương vị núi rừng trong văn hóa ẩm thực của đồng bào dân tộc Mông tại Pà Cò, Phú Thọ. Lợn thường được người dân chăn nuôi theo phương thức truyền thống, vận động tự nhiên nên thịt săn chắc, có vị ngọt và lớp bì giòn đặc trưng. Sau khi sơ chế, thịt được tẩm ướp cùng các loại gia vị địa phương rồi đem nướng trên than hồng cho đến khi vàng đều, dậy mùi thơm hấp dẫn.",
      "Món ăn thường xuất hiện trong những dịp lễ, Tết, các bữa cơm sum họp hoặc khi gia đình đón tiếp khách quý. Không chỉ mang giá trị ẩm thực, lợn bản nướng còn góp phần thể hiện nét văn hóa hiếu khách và đời sống sinh hoạt truyền thống của người Mông ở Pà Cò.",
    ],
    mapQuery: "Chợ Pà Cò",
    coords: { lat: 20.7375, lng: 104.9144 },
  },
  {
    id: "thang-co",
    category: "am-thuc",
    title: "Thắng cố",
    place: "Pà Cò, Phú Thọ",
    schedule: "Chợ phiên Chủ nhật & các dịp lễ hội",
    tone: "dusk",
    image: "assets/images/cuisine/thang-co-1.jpg",
    gallery: [
      "assets/images/cuisine/thang-co-1.jpg",
      "assets/images/cuisine/thang-co-2.jpg",
    ],
    summary:
      "Ninh trong chảo lớn từ thịt và nội tạng gia súc cùng thảo quả, quế, hồi, mắc khén — hương vị béo ngậy đậm đà của chợ phiên và lễ hội.",
    body: [
      "Thắng cố là món ăn truyền thống mang đậm bản sắc văn hóa ẩm thực của đồng bào dân tộc Mông tại Pà Cò, Phú Thọ. Món ăn thường được chế biến từ thịt và nội tạng gia súc, phổ biến là ngựa hoặc bò, kết hợp với các loại gia vị đặc trưng của vùng núi như thảo quả, quế, hồi và mắc khén. Các nguyên liệu được sơ chế, tẩm ướp rồi ninh trong chảo lớn cho đến khi hòa quyện, tạo nên hương vị béo ngậy, đậm đà và đặc trưng.",
      "Thắng cố thường xuất hiện trong các dịp lễ hội, chợ phiên và những buổi gặp gỡ cộng đồng. Không chỉ là món ăn độc đáo, thắng cố còn mang ý nghĩa văn hóa, thể hiện tinh thần cộng đồng, sự gắn kết và nét hiếu khách của người Mông tại Pà Cò.",
    ],
    mapQuery: "Chợ Pà Cò",
    coords: { lat: 20.7375, lng: 104.9144 },
  },
];
