/* =========================================================
   ẨM THỰC PÀ CÒ
   Mỗi món gồm tên, mô tả và danh sách ảnh.
   ========================================================= */
window.PACO = window.PACO || {};

PACO.cuisine = [
  {
    id: "banh-giay",
    name: "Bánh Giầy",
    tag: "Món truyền thống",
    image: "assets/images/cuisine/banh-giay-1.webp",
    gallery: [
      "assets/images/cuisine/banh-giay-1.webp",
      "assets/images/cuisine/banh-giay-2.webp",
    ],
    description:
      "Bánh giầy là một món ăn truyền thống mang đậm bản sắc văn hóa ẩm thực của đồng bào dân tộc Mông tại Pà Cò, Phú Thọ. Bánh được làm từ gạo nếp nương thơm dẻo, sau khi đồ chín sẽ đem giã nhuyễn trong cối đá cho đến khi tạo thành khối bột mịn, dẻo và có độ kết dính. Bánh thường có hình tròn, màu trắng, tượng trưng cho sự no đủ, sum vầy và gắn bó với thiên nhiên. Không chỉ là món ăn quen thuộc trong đời sống hằng ngày và các dịp lễ, Tết, bánh giầy còn thể hiện sự khéo léo, tinh tế và nét đẹp trong văn hóa truyền thống của người Mông nơi đây.",
  },
  {
    id: "xoi-nep-nuong",
    name: "Xôi nếp nương",
    tag: "Đặc sản nương rẫy",
    image: "assets/images/cuisine/xoi-nep-nuong-1.jpg",
    gallery: [
      "assets/images/cuisine/xoi-nep-nuong-1.jpg",
      "assets/images/cuisine/xoi-nep-nuong-2.jpg",
    ],
    description:
      "Xôi nếp nương là món ăn truyền thống mang đậm nét văn hóa ẩm thực của đồng bào dân tộc Mông tại Pà Cò, Phú Thọ. Xôi được chế biến từ những hạt gạo nếp nương do chính người dân canh tác trên các sườn đồi, nương rẫy. Gạo sau khi ngâm sẽ được đồ chín bằng chõ gỗ, tạo nên những hạt xôi căng bóng, dẻo thơm và có vị ngọt tự nhiên. Xôi nếp nương thường xuất hiện trong các dịp lễ, Tết, lễ hội và những bữa cơm sum họp gia đình. Không chỉ là món ăn dân dã, xôi còn thể hiện sự gắn bó của người Mông với thiên nhiên, nương rẫy và tập quán sản xuất truyền thống.",
  },
  {
    id: "ga-ban-nuong",
    name: "Gà bản nướng",
    tag: "Món nướng đặc trưng",
    image: "assets/images/cuisine/ga-ban-nuong-1.jpg",
    gallery: [
      "assets/images/cuisine/ga-ban-nuong-1.jpg",
      "assets/images/cuisine/ga-ban-nuong-2.jpg",
      "assets/images/cuisine/ga-ban-nuong-3.jpg",
    ],
    description:
      "Gà bản nướng là món ăn đặc trưng trong văn hóa ẩm thực của đồng bào dân tộc Mông tại Pà Cò, Phú Thọ. Gà thường được người dân nuôi thả tự nhiên trên các sườn đồi, vì vậy thịt săn chắc, thơm ngon và có vị ngọt đặc trưng. Sau khi làm sạch, gà được tẩm ướp với các loại gia vị địa phương, sau đó đem nướng trên than hồng cho đến khi lớp da vàng ruộm, giòn thơm, phần thịt bên trong chín mềm. Món ăn không chỉ hấp dẫn bởi hương vị đậm đà mà còn thể hiện nét mộc mạc, gần gũi với thiên nhiên trong đời sống ẩm thực của người Mông. Đây cũng là món ăn thường được dùng để tiếp đãi khách và góp phần tạo nên sức hấp dẫn cho trải nghiệm du lịch ẩm thực tại Pà Cò.",
  },
  {
    id: "lon-ban-nuong",
    name: "Lợn bản nướng",
    tag: "Món nướng núi rừng",
    image: "assets/images/cuisine/lon-ban-nuong-1.jpg",
    gallery: [
      "assets/images/cuisine/lon-ban-nuong-1.jpg",
      "assets/images/cuisine/lon-ban-nuong-2.jpg",
    ],
    description:
      "Lợn bản nướng là món ăn dân dã, mang đậm hương vị núi rừng trong văn hóa ẩm thực của đồng bào dân tộc Mông tại Pà Cò, Phú Thọ. Lợn thường được người dân chăn nuôi theo phương thức truyền thống, vận động tự nhiên nên thịt săn chắc, có vị ngọt và lớp bì giòn đặc trưng. Sau khi sơ chế, thịt được tẩm ướp cùng các loại gia vị địa phương rồi đem nướng trên than hồng cho đến khi vàng đều, dậy mùi thơm hấp dẫn. Món ăn thường xuất hiện trong những dịp lễ, Tết, các bữa cơm sum họp hoặc khi gia đình đón tiếp khách quý. Không chỉ mang giá trị ẩm thực, lợn bản nướng còn góp phần thể hiện nét văn hóa hiếu khách và đời sống sinh hoạt truyền thống của người Mông ở Pà Cò.",
  },
  {
    id: "thang-co",
    name: "Thắng cố",
    tag: "Ẩm thực chợ phiên & lễ hội",
    image: "assets/images/cuisine/thang-co-1.jpg",
    gallery: [
      "assets/images/cuisine/thang-co-1.jpg",
      "assets/images/cuisine/thang-co-2.jpg",
    ],
    description:
      "Thắng cố là món ăn truyền thống mang đậm bản sắc văn hóa ẩm thực của đồng bào dân tộc Mông tại Pà Cò, Phú Thọ. Món ăn thường được chế biến từ thịt và nội tạng gia súc, phổ biến là ngựa hoặc bò, kết hợp với các loại gia vị đặc trưng của vùng núi như thảo quả, quế, hồi và mắc khén. Các nguyên liệu được sơ chế, tẩm ướp rồi ninh trong chảo lớn cho đến khi hòa quyện, tạo nên hương vị béo ngậy, đậm đà và đặc trưng. Thắng cố thường xuất hiện trong các dịp lễ hội, chợ phiên và những buổi gặp gỡ cộng đồng. Không chỉ là món ăn độc đáo, thắng cố còn mang ý nghĩa văn hóa, thể hiện tinh thần cộng đồng, sự gắn kết và nét hiếu khách của người Mông tại Pà Cò.",
  },
  {
    id: "am-thuc-vung-cao",
    name: "Khám phá ẩm thực vùng cao",
    tag: "Mâm cơm đặc sản",
    image: "assets/images/heritage/am-thuc-vung-cao/1.jpg",
    gallery: [
      "assets/images/heritage/am-thuc-vung-cao/1.jpg",
      "assets/images/heritage/am-thuc-vung-cao/2.jpg",
      "assets/images/heritage/am-thuc-vung-cao/3.jpg",
      "assets/images/heritage/am-thuc-vung-cao/4.jpg",
    ],
    description:
      "Quây quần bên bếp lửa hồng giữa tiết trời se lạnh, nhâm nhi chén rượu ngô men lá hay rượu mận tự ủ cùng mâm cơm đặc sản từ nguyên liệu bản địa: gà xương đen, thịt lợn bản nướng giòn bì, cải mèo luộc, măng rừng xào, xôi nếp nương và bát thắng cố nóng hổi (120.000 – 200.000 VNĐ/người/bữa tại chợ Pà Cò hoặc các homestay).",
  },
];
