/* =========================================================
   BỐN MÙA Ở PÀ CÒ
   - months   : các tháng thuộc mùa (1–12)
   - image    : ảnh của mùa; để trống "" sẽ hiện ảnh minh họa theo "tone"
   - calendar : điểm nhấn từng tháng, hiện ở "Lịch 12 tháng"
   ========================================================= */
window.PACO = window.PACO || {};

PACO.seasons = [
  {
    id: "xuan",
    name: "Mùa xuân",
    months: [1, 2, 3],
    temp: "8 – 18°C",
    tone: "dusk",
    image: "assets/images/seasons/xuan.jpg",
    title: "Hoa mận trắng, hoa đào hồng & Tết Mông",
    desc: "Cả bản khoác áo mới, hoa mận nở trắng sườn đồi. Đây là mùa lễ hội đông vui nhất trong năm.",
    highlights: ["Hoa mận, hoa đào nở rộ", "Tết Mông: ném pao, khèn Mông", "Biển mây vẫn xuất hiện sáng sớm"],
    tip: "Đặt homestay sớm trước 2–3 tuần vì dịp Tết và cuối tuần rất đông.",
  },
  {
    id: "ha",
    name: "Mùa hạ",
    months: [4, 5, 6],
    temp: "20 – 28°C",
    tone: "tea",
    image: "assets/images/seasons/ha.jpg",
    title: "Nương ngô xanh & mùa chè búp",
    desc: "Không khí mát mẻ hơn hẳn đồng bằng. Nương ngô lên xanh, đồi chè cho lứa búp đẹp nhất.",
    highlights: ["Hái và sao chè Shan Tuyết", "Mận chín (tháng 5 – 6)", "Thời tiết dễ chịu để đi bộ"],
    tip: "Mang áo mưa mỏng vì chiều tối có thể có mưa rào.",
  },
  {
    id: "thu",
    name: "Mùa thu",
    months: [7, 8, 9],
    temp: "18 – 26°C",
    tone: "earth",
    image: "assets/images/seasons/thu.jpg",
    title: "Lúa nương chín vàng & mây chiều",
    desc: "Ruộng bậc thang và nương lúa chuyển vàng, mây chiều trôi ngang lưng núi.",
    highlights: ["Lúa nương chín (tháng 9)", "Hoàng hôn đẹp trên đồi chè", "Lễ mừng cơm mới"],
    tip: "Đường đèo có thể trơn sau mưa, nên đi ô tô gầm cao hoặc xe khách.",
  },
  {
    id: "dong",
    name: "Mùa đông",
    months: [10, 11, 12],
    temp: "3 – 15°C",
    tone: "snow",
    image: "assets/images/seasons/dong.jpg",
    title: "Mùa biển mây dày nhất",
    desc: "Trời hanh khô, chênh lệch nhiệt độ lớn — điều kiện hoàn hảo cho biển mây sáng sớm.",
    highlights: ["Săn mây gần như mỗi sáng", "Hoa cải vàng, hoa dã quỳ", "Có thể gặp sương muối"],
    tip: "Mang áo phao, găng tay. Đêm có thể xuống dưới 5°C.",
  },
];

PACO.monthCalendar = [
  { month: 1, tags: ["Hoa mận", "Tết Mông"] },
  { month: 2, tags: ["Hoa đào", "Lễ hội"] },
  { month: 3, tags: ["Hoa mận", "Biển mây"] },
  { month: 4, tags: ["Chè búp", "Biển mây"] },
  { month: 5, tags: ["Mận chín"] },
  { month: 6, tags: ["Mận chín", "Nương ngô"] },
  { month: 7, tags: ["Mây chiều"] },
  { month: 8, tags: ["Lúa xanh"] },
  { month: 9, tags: ["Lúa chín"] },
  { month: 10, tags: ["Biển mây", "Dã quỳ"] },
  { month: 11, tags: ["Biển mây", "Hoa cải"] },
  { month: 12, tags: ["Biển mây", "Sương muối"] },
];
