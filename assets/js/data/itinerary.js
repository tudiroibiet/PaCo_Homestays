/* =========================================================
   DỮ LIỆU CÔNG CỤ "LÊN LỊCH TRÌNH"

   Cách hoạt động:
   - durations : khung lịch trình theo số ngày
   - Trong khung, mục có  focus: "d1pm"  sẽ được thay bằng hoạt động
     tương ứng của "trọng tâm trải nghiệm" khách chọn (focuses).
   - Mục có  market: true  sẽ thay bằng hoạt động chợ phiên
     (nếu khách tích ô Chủ Nhật) hoặc hoạt động thay thế.
   ========================================================= */
window.PACO = window.PACO || {};

PACO.itinerary = {
  fromHanoi: "~165 km",

  durations: {
    "2n1d": {
      label: "2 ngày 1 đêm (Thứ 7 – Chủ Nhật)",
      days: [
        {
          title: "Khám phá thiên nhiên và văn hóa bản Mông",
          items: [
            { time: "07:30", title: "Khởi hành từ Hà Nội đến Pà Cò", desc: "Xuất phát bằng ô tô du lịch từ Hà Nội, có dừng nghỉ ngơi giữa các trạm trên hành trình." },
            { time: "11:00", title: "Đến Pà Cò & ăn trưa đặc sản địa phương", desc: "Thưởng thức mâm cơm bản địa với gà bản, lợn bản, cải mèo và các món ăn truyền thống." },
            { time: "12:30", title: "Nhận phòng homestay và nghỉ ngơi", desc: "Nhận phòng tại homestay cộng đồng (Y Múa, A La, Y Sao hoặc Pà Cò Home) và nghỉ ngơi thư giãn." },
            { time: "13:30", title: "Tham quan bản làng", desc: "Tìm hiểu kiến trúc nhà ở truyền thống và nhịp sống sinh hoạt thường ngày của người dân bản địa." },
            { time: "15:00", title: "Trải nghiệm nghề truyền thống", desc: "Trực tiếp tham gia thêu thổ cẩm, vẽ sáp ong và nhuộm chàm cùng nghệ nhân, tự tay làm sản phẩm lưu niệm mang về." },
            { time: "17:00", title: "Giao lưu & tìm hiểu văn hóa địa phương", desc: "Trò chuyện, kết nối cùng người dân bản địa và tìm hiểu phong tục tập quán người Mông." },
            { time: "18:30", title: "Ăn tối với ẩm thực vùng cao", desc: "Thưởng thức ẩm thực đặc trưng vùng cao như thắng cố, mèn mén, thịt nướng và rượu ngô." },
            { time: "20:00", title: "Giao lưu văn nghệ & đốt lửa trại", desc: "Thưởng thức văn nghệ bản địa, nghe kể chuyện về phong tục tập quán, văn hóa người Mông bên bếp lửa trại." },
            { time: "22:00", title: "Nghỉ ngơi", desc: "Nghỉ đêm tại homestay cộng đồng giữa không gian yên tĩnh của núi rừng." },
          ],
        },
        {
          title: "Trải nghiệm thiên nhiên và bản làng",
          titleMarket: "Trải nghiệm thiên nhiên và chợ phiên Pà Cò",
          items: [
            { time: "05:30", title: "Thức dậy, ngắm bình minh và săn mây", desc: "Lên điểm ngắm cảnh đón bình minh và săn biển mây buổi sớm (tùy điều kiện thời tiết)." },
            { time: "07:00", title: "Ăn sáng tại homestay", desc: "Dùng bữa sáng ấm nóng tại homestay trước khi bắt đầu hành trình buổi sáng." },
            { time: "08:00", market: true },
            { time: "09:30", title: "Tham quan khu vực Cổng trời Pà Cò", desc: "Chụp ảnh lưu niệm, ngắm toàn cảnh núi non trùng điệp và thung lũng Pà Cò." },
            { time: "10:30", title: "Tham quan đồi chè & sản xuất nông nghiệp", desc: "Khám phá cảnh quan đồi chè Shan Tuyết, vườn cây hoặc khu vực sản xuất nông nghiệp phù hợp mùa vụ." },
            { time: "11:30", title: "Ăn trưa và nghỉ ngơi", desc: "Dùng bữa trưa địa phương và thu xếp hành lý tại homestay." },
            { time: "13:00", title: "Mua sắm các sản phẩm thủ công tại địa phương", desc: "Chọn mua sản phẩm thổ cẩm, đồ thủ công và đặc sản địa phương trực tiếp từ người dân." },
            { time: "14:00", title: "Khởi hành trở về Hà Nội", desc: "Lên xe trở về Hà Nội theo tuyến đường Quốc lộ 6." },
            { time: "17:30", title: "Kết thúc chuyến hành trình", desc: "Về đến Hà Nội, kết thúc tour 2 ngày 1 đêm khám phá bản sắc Mông tại Pà Cò." },
          ],
        },
      ],
    },
  },

  focuses: {
    "san-may": {
      label: "Săn mây & Cảnh quan",
      activities: {
        d1pm: { title: "Khảo sát điểm săn mây & hoàng hôn đồi chè", desc: "Di chuyển lên triền đồi cao ngắm toàn cảnh thung lũng đá vôi lúc nắng chiều nghiêng bóng trước khi sương xuống." },
        d2am: { title: "Trekking sống lưng núi Pà Khôm", desc: "Đi bộ 4 km theo đường mòn trên sống núi, ngắm thung lũng Hang Kia từ trên cao." },
        d2pm: { title: "Chinh phục điểm ngắm hoàng hôn Pà Cò Lớn", desc: "Leo lên mỏm đá cao nhất bản, chụp ảnh hoàng hôn và biển mây chiều (nếu có)." },
        d3am: { title: "Săn mây lần hai & chụp ảnh đồi chè", desc: "Thêm một buổi bình minh để tăng cơ hội gặp biển mây dày, sau đó dạo đồi chè Shan Tuyết." },
      },
    },
    "sap-ong": {
      label: "Vẽ sáp ong & Chàm",
      activities: {
        d1pm: { title: "Thăm xưởng vẽ sáp ong xóm Chà Đáy", desc: "Xem quy trình từ se sợi lanh, dệt vải đến vẽ sáp ong, trò chuyện với các nghệ nhân người Mông." },
        d2am: { title: "Workshop: tự vẽ khăn sáp ong", desc: "Ngồi cùng nghệ nhân, dùng bút đồng vẽ hoa văn trên vải lanh — mang về tấm khăn do chính bạn làm." },
        d2pm: { title: "Nhuộm chàm & mặc thử trang phục Mông", desc: "Nhúng vải vào thùng chàm, tìm hiểu ý nghĩa hoa văn và chụp ảnh với trang phục truyền thống." },
        d3am: { title: "Hoàn thiện sản phẩm & tham quan nhà trình tường", desc: "Luộc sáp, phơi vải và ghé thăm những nếp nhà trình tường mái pơ-mu còn sót lại." },
      },
    },
    "nghi-duong": {
      label: "Nghỉ dưỡng & Trà",
      activities: {
        d1pm: { title: "Thưởng trà Shan Tuyết trên hiên đồi chè", desc: "Nghỉ ngơi, nhâm nhi trà cổ thụ và ngắm hoàng hôn từ hiên bungalow." },
        d2am: { title: "Hái chè & sao chè chảo gang", desc: "Cùng gia đình bản địa hái búp chè và sao trên chảo gang bằng bếp củi." },
        d2pm: { title: "Tắm lá thuốc người Mông", desc: "Thư giãn trong bồn gỗ ngâm lá thuốc rừng, giúp ngủ ngon và giảm mệt mỏi." },
        d3am: { title: "Yoga & cà phê buổi sớm giữa mây", desc: "Buổi sáng chậm rãi, tập giãn cơ ngoài trời và thưởng thức bữa sáng nhẹ." },
      },
    },
  },

  market: {
    yes: { title: "Tham quan chợ phiên Pà Cò (Chủ Nhật)", desc: "Tìm hiểu hoạt động mua bán, trao đổi nông sản, hàng thủ công và giao lưu văn hóa đặc sắc của người dân vùng cao." },
    no: { title: "Hoạt động trải nghiệm tại bản làng", desc: "Thay thế bằng tham quan bản làng, đồi chè hoặc giao lưu văn hóa cùng người dân địa phương." },
  },
};
