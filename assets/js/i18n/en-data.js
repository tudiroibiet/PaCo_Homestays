/* =========================================================
   BẢN TIẾNG ANH CỦA NỘI DUNG (assets/js/data/*.js)
   - Ghép theo id; chỉ cần ghi những trường có chữ. Giá, ảnh, số Zalo,
     tọa độ luôn lấy từ file dữ liệu tiếng Việt.
   - Mảng (body, amenities, rooms...) ghép theo THỨ TỰ: thêm / xóa / đổi chỗ
     bên tiếng Việt thì làm tương tự ở đây.
   - Mục nào chưa dịch sẽ tự hiện tiếng Việt.
   ========================================================= */
window.PACO = window.PACO || {};

PACO.EN_DATA = {
  site: {
    slogan: "Land of white clouds",
    address: "Pà Cò Commune, Phú Thọ Province",
    hotline: { name: "Pà Cò Community Tourism Team" },
    facts: [
      { label: "Average elevation", value: "1,100 – 1,400 m" },
      { label: "Distance from Hanoi", value: "~165 km · Highway 6" },
      { label: "Local market", value: "Sundays · 05:30" },
      { label: "Best cloud season", value: "October – April" },
    ],
  },

  heritageCategories: [
    { label: "All" },
    { label: "Nature" },
    { label: "Cultural experiences" },
    { label: "Food" },
    { label: "Festivals · Night market" },
  ],

  /* =============== HOMESTAY =============== */
  homestays: {
    "a-la-homestay": {
      type: "Traditional Thai house",
      host: "A La family",
      summary:
        "A traditional Thai house in Pà Khôm hamlet, with mat making, weaving, camping and Hmong food (4.9/5 stars · 264 reviews).",
      description: [
        "A La Homestay is in the Mai Châu area, in Pà Khôm hamlet, Pà Cò Commune, Phú Thọ Province, northern Vietnam. It is an ideal choice for travellers who want to experience rural life and learn about the culture of the local Thai people.",
        "Guests stay in traditional Thai houses, share village life and join the host family's daily activities. You can try mat making and weaving, and even take part in local festivals and folk rituals to better understand Thai traditions and culture.",
      ],
      highlights: ["264 reviews (4.9★)", "Cultural experiences", "Camping & Hmong food"],
      amenities: [
        "Free Wi-Fi",
        "Private bathroom",
        "Balcony",
        "Garden",
        "Free private parking",
        "Restaurant and room service",
        "Traditional mat making & weaving",
        "Camping & Hmong food",
      ],
      rooms: [{ name: "Family room 40 m² (1 single, 1 double, 1 large double bed · meals & stay included)" }],
    },
    "highland-hmong": {
      type: "Hmong mountain homestay",
      host: "Highland Hmong family",
      summary:
        "A rustic homestay in the Hmong highlands of Pà Cò, with a shared kitchen, sun terrace, BBQ area, heating and 24-hour reception.",
      description: [
        "Homestay Highland Hmong is a rustic homestay in Pà Cò Commune, Phú Thọ, set in the Hmong highlands. The hosts are friendly and the location is close to the area's viewpoints.",
        "The shared kitchen, sun terrace, garden and BBQ area make a great place to gather in the evening. Services include 24-hour reception, concierge, express check-in and check-out, daily housekeeping, laundry, luggage storage, karaoke and evening entertainment. Families with young children will appreciate the safety gates, children's meals and babysitting service.",
      ],
      highlights: ["Rated 4.7/5 stars", "Good value", "Peaceful setting"],
      amenities: [
        "Free Wi-Fi",
        "Shared kitchen",
        "Sun terrace & garden",
        "BBQ area",
        "Heating",
        "24-hour reception & concierge",
        "Daily housekeeping & laundry",
        "Karaoke & evening entertainment",
        "Safety gates & babysitting service",
      ],
      rooms: [{ name: "Double room 13 m²" }, { name: "Family room" }],
    },
    "homestay-y-mua": {
      type: "Traditional palm-thatched house",
      host: "Ms. Y Múa",
      summary:
        "A long-running homestay opened in 2012 at the entrance to Hang Kia village, palm-thatched, cosy yet elegant, and very handy for cloud hunters (4.5/5 · 215 reviews).",
      description: [
        "This long-running homestay opened in 2012 at the entrance to Hang Kia village. It is very convenient for cloud hunting, as it is close to the path up Hang Kia peak. The owner says her two properties are fully booked a month ahead for the Gầu Tào festival.",
        "Y Múa's homestay is sturdy and spotless. The guest rooms are thatched with palm leaves and decorated in a way that feels homely yet elegant: an ideal base for visitors to this fairy-tale corner of the mountains.",
      ],
      highlights: ["215 reviews (4.5★)", "Open since 2012 · Cloud hunting", "Rustic, homely setting"],
      amenities: [
        "Free Wi-Fi",
        "Free parking",
        "24-hour reception / support",
        "Mosquito nets",
        "Child-friendly",
        "Pets allowed",
        "Traditional local meals",
        "Help arranging Hmong cultural experiences",
      ],
      rooms: [{ name: "Palm-thatched room (price varies by day, weekends and holidays)" }],
    },
    "medifarm-mai-chau-retreat": {
      type: "Community eco-retreat",
      summary:
        "A retreat in unspoilt Pheo hamlet combining farm experiences, local culture, an outdoor pool and varied food (5.0/5 · 38 reviews).",
      description: [
        "Set in the still unspoilt landscape of Pheo hamlet, Pà Cò Commune, Medifarm Mai Châu Retreat offers a place to rest close to nature and local culture.",
        "Its appeal lies not only in the scenery and the leaf-lined trays of local produce, but also in the ethnic cuisine, village stories, the sound of the khèn pipes, the dances and the sincere hospitality of the people.",
        "By combining relaxation, farm experiences and cultural discovery, Medifarm is gradually building a community-based tourism model. Local people not only preserve and pass on their culture but also work directly in its services, earning extra income from the heritage of their homeland.",
      ],
      highlights: ["38 reviews (5.0★)", "Warm hosts & home cooking", "Retreat & farm life"],
      amenities: [
        "Seasonal outdoor pool",
        "Free Wi-Fi",
        "Garden, terrace & shared lounge",
        "Private bathroom, hairdryer & slippers",
        "Buffet / à la carte / Asian breakfast",
        "Restaurant (pizza, seafood, steak & vegetarian dishes)",
        "Fishing & cycling nearby",
      ],
      rooms: [{ name: "Retreat room (2 adults · about 325,000 – 357,000 VND/night depending on date & booking channel)" }],
    },
  },

  /* =============== ĐIỂM ĐẾN =============== */
  heritage: {
    "bien-may": {
      title: "Camping above a sea of clouds",
      place: "Hang Kia Sky Gate · Sảm Thà Peak · Pà Khôm – Thung Mài",
      schedule: "Best October – April · at sunrise",
      summary: "Pitch a tent on a mountainside above 1,200 m, light a campfire under the stars and wake up to a drifting sea of white clouds.",
      body: [
        "At more than 1,200 m above sea level, Pà Cò draws visitors not only with the simple, authentic culture of the Hmong people but also as one of the wildest “cloud-hunting paradises” in Vietnam's Northwest.",
        "Leave the noise of the city behind, pitch a small tent on the mountainside, light a campfire under a sky full of stars and listen to the whisper of the mountain wind.",
        "As dawn breaks, just unzip your tent and a vast sea of white clouds fills the view. Layer upon layer rolls across the slopes and wraps around the distant villages, creating a scene that feels almost otherworldly.",
      ],
      glossary: [
        { term: "Hang Kia Sky Gate", tag: "Cloud-viewing spot", desc: "A cloud-viewing area with an entrance fee of about 30,000 VND/person, including a simple drink." },
        { term: "Sảm Thà Peak", tag: "Cloud-viewing spot", desc: "A high peak with wide views over the valley." },
        { term: "Pà Khôm – Thung Mài road", tag: "Cloud-viewing spot", desc: "A scenic road with a cloud-viewing spot at Thung Mài village." },
      ],
      prices: [{ label: "Hang Kia Sky Gate ticket", value: "~30,000 VND/person (drink included)" }],
    },
    "bao-ton-hang-kia": {
      title: "Hang Kia – Pà Cò Nature Reserve",
      schedule: "All year · best clouds October – April",
      summary: "A “green gem” of the Northwest: primary forest on limestone mountains, rare wild orchids and lush trekking trails.",
      body: [
        "More than 1,000 m above sea level, Hang Kia – Pà Cò Nature Reserve is a wild and captivating “green gem” in the mountains of the Northwest.",
        "Its primary forest on limestone mountains shelters a rich variety of animals, plants and rare wild orchids, making it an ideal destination for nature lovers and explorers.",
        "Come in the early morning between October and April to see a sea of clouds embracing range after range of mountains, climb majestic peaks or trek along trails deep in greenery.",
        "With cool, fresh air all year round and a quiet, unspoilt beauty, it is the perfect stop to leave the rush of daily life behind and immerse yourself in nature.",
      ],
    },
    "thac-tat-nang": {
      title: "Tạt Nàng Waterfall",
      place: "Km 17.5, old Highway 6, between Pà Cò and Chiềng Yên Commune (Vân Hồ, Sơn La)",
      schedule: "All year",
      summary: "A white cascade in deep green forest: wild, poetic and refreshingly cool all year round.",
      body: [
        "Hidden in deep green forest on the border between Pà Cò and Vân Hồ, Tạt Nàng Waterfall plunges from high above, sending a veil of white spray across the quiet mountain landscape.",
        "The roar of the falls blends with birdsong into a living natural symphony that awakens every sense from your very first steps.",
        "Beyond its unspoilt beauty, the air around the foot of the falls stays fresh and cool all year: an ideal place to unwind and take some truly poetic photos.",
      ],
    },
    "vuon-man": {
      title: "Local plum orchards",
      place: "Tà Xông A, Tà Xồ and Thung A Láng valleys",
      schedule: "Blossom: January – February · Ripe fruit: May – June",
      summary: "Old, moss-covered plum trees, peach blossom and tea fields around wooden stilt houses: a quiet, little-known corner of Pà Cò.",
      body: [
        "Far from the crowds, the valleys of Tà Xông A, Tà Xồ and Thung A Láng show a completely different, quieter side of the Pà Cò highlands.",
        "Here, old moss-covered plum trees mingle with pink peach blossom and lush tea fields around the wooden stilt houses of the Hmong.",
        "Whether you come for the white blossom of early spring (January – February) or the heavy harvest of early summer (May – June), you can stroll slowly through pure nature, breathe the cool air and enjoy the simple rhythm of local life.",
        "Getting there: the valleys lie deep in the core area between Hang Kia and Pà Cò. From the Pà Cò People's Committee and Pà Cò Market, follow the main road towards Hang Kia for about 2 – 3 km to reach the turn-off to the plum valleys.",
      ],
      prices: [
        { label: "Orchard entry, blossom season", value: "Free or 10,000 – 20,000 VND" },
        { label: "Orchard entry, fruit season", value: "20,000 – 30,000 VND (eat plums in the orchard)" },
        { label: "Pick-your-own plums to take home", value: "20,000 – 40,000 VND/kg" },
        { label: "Hmong costume rental", value: "50,000 – 100,000 VND/outfit" },
      ],
    },
    "suoi-nuoc-nong": {
      title: "Bò Ấm Hot Spring",
      place: "Bò Ấm mineral spring",
      schedule: "All year",
      summary: "Natural 35–40°C spring water straight from the mountain: soak under the open sky and wash away the fatigue of the road.",
      body: [
        "After exploring the mountains of the Northwest, nothing beats sinking into the warm water of Bò Ấm Hot Spring.",
        "Unlike many commercial resorts, this spring has kept its simple, wild character. The water flows directly out of the mountain, crystal clear and pure, and stays at an ideal 35–40°C that melts tiredness away.",
        "In this open-air setting you can soak for as long as you like, listen to the birds and the mountain wind and gaze at the blue sky: a peaceful stop to recharge.",
      ],
      prices: [{ label: "Entry ticket", value: "30,000 VND/person" }],
    },
    "ve-sap-ong": {
      title: "Beeswax batik on linen",
      schedule: "All year",
      summary: "Sit by a charcoal fire and draw with hot beeswax on linen alongside Hmong artisans.",
      body: [
        "In the crisp highland air of Pà Cò, sitting by a charcoal fire and drawing hot beeswax lines on rustic linen is a refined craft experience you should not miss.",
        "Guided by local artisans, you will use a copper pen to draw traditional motifs such as spirals and bird footprints.",
        "The cloth is then dyed with indigo and boiled to melt away the wax, revealing crisp ivory patterns on a one-of-a-kind indigo background.",
      ],
      prices: [
        { label: "Basic beeswax drawing", value: "100,000 – 200,000 VND/person" },
        { label: "Full package (indigo dyeing, wax removal, take your piece home)", value: "200,000 – 350,000 VND/person" },
      ],
    },
    "nhuom-cham": {
      title: "Indigo dyeing",
      schedule: "All year",
      summary: "Discover the secret behind the deep, lasting blue of Hmong linen skirts, from fermenting indigo leaves to dipping, drying and removing the wax.",
      body: [
        "Your cultural journey in Pà Cò would not be complete without trying the traditional Hmong craft of indigo dyeing, the secret behind the deep, lasting blue of every linen skirt.",
        "With local artisans, you will see how fresh indigo leaves are fermented with lime water to make natural indigo paste, then dip the cloth into the vat again and again and dry it in the sun as the blue slowly deepens.",
        "You will also discover the boiling stage, which brings out crisp beeswax patterns on the indigo cloth.",
      ],
      prices: [
        { label: "Basic indigo dyeing", value: "150,000 – 250,000 VND/person" },
        { label: "Beeswax drawing + indigo dyeing package", value: "200,000 – 350,000 VND/person" },
      ],
    },
    "giay-giang": {
      title: "Handmade giang bamboo paper",
      schedule: "All year",
      summary: "Make your own sheet of giang paper, the “sacred paper” long tied to Hmong spiritual life.",
      body: [
        "In the Pà Cò highlands you can also discover the craft of making paper from giang bamboo, a “sacred paper” closely tied to the long-standing beliefs and culture of the Hmong.",
        "With careful guidance from local artisans, you will learn the painstaking process: choosing giang stems that are neither too young nor too old, splitting and boiling them with kitchen ash and lime water, leaving them to soften, then pounding them into a fine pulp.",
        "You then use a wooden-framed screen to form the sheets in a water basin and dry them in the highland sun, producing rustic, supple paper with a natural scent.",
      ],
      prices: [{ label: "Full workshop", value: "100,000 – 200,000 VND/person" }],
    },
    "gia-banh-day": {
      title: "Pounding sticky rice cakes (bánh dày)",
      schedule: "All year · liveliest at Hmong New Year",
      summary: "Pound upland sticky rice with a wooden pestle, shape round cakes and eat them warm with wild honey.",
      body: [
        "Pounding traditional bánh dày in Pà Cò is a lively community activity, rich in the identity of the highland Hmong.",
        "Guided by local people, you will take up a wooden pestle and pound fragrant steamed upland sticky rice in a mortar carved from a tree trunk.",
        "Then shape the dough into full, round cakes, symbols of the moon, the sun and prosperity, and enjoy them while still hot with wild honey or sweet molasses.",
      ],
      prices: [
        { label: "Per batch (groups of 5 – 10)", value: "300,000 – 500,000 VND/batch" },
        { label: "Per person", value: "50,000 – 80,000 VND/person" },
      ],
    },
    "am-thuc-vung-cao": {
      title: "Highland food",
      place: "Pà Cò Market · A Páo Homestay · Homestay Y Sao",
      schedule: "Market: Sunday mornings · Homestays: all year",
      summary: "Gather round the fire with corn wine, black-boned chicken, grilled village pork, Hmong mustard greens and a steaming bowl of thắng cố.",
      body: [
        "A trip to Pà Cò is richer still when you taste the simple but distinctive highland cooking of the Hmong.",
        "In the cool air above 1,000 m, nothing is cosier than gathering round a glowing fire with a cup of fragrant corn wine made with forest-leaf yeast, or home-made plum wine.",
        "The feast uses fresh local ingredients: firm black-boned chicken, crisp-skinned grilled village pork, sweet boiled Hmong mustard greens, stir-fried wild bamboo shoots, fragrant upland sticky rice and a steaming bowl of thắng cố (a traditional meat and offal stew).",
        "You can eat at the simple stalls of Pà Cò Market on Sunday mornings, or order a feast at a homestay.",
      ],
      prices: [{ label: "Local set meal", value: "120,000 – 200,000 VND/person/meal (depending on menu)" }],
    },
    "ngam-chan-la-thuoc": {
      title: "Herbal foot bath",
      schedule: "All year · best in the evening",
      summary: "Forest leaves simmered from dozens of herbs to warm the body and help you recover after a long day in the mountains.",
      body: [
        "After mountain passes and village walks, a Hmong herbal foot bath is a wonderful way to relax, recover and ease tiredness.",
        "The water is carefully simmered with dozens of forest leaves and precious roots gathered high in the mountains. Its gentle fragrance is traditionally said to help circulation, warm the body in the cool air and bring deeper sleep.",
      ],
      prices: [
        { label: "Foot bath", value: "50,000 – 100,000 VND/session" },
        { label: "With full herbal bath", value: "120,000 – 150,000 VND/session" },
      ],
    },
    "hoa-da-quy": {
      title: "Wild sunflower season",
      place: "Chiềng Đi · Pa Phách Peak",
      schedule: "October – December",
      summary: "Bands of golden wild sunflowers along the mountain passes, set against the endless green of ancient Shan tea hills.",
      body: [
        "Every autumn and winter (around October to December), the Pà Cò highlands glow as wild sunflowers bloom bright gold along the mountain passes, blending with the green of ancient Shan Tuyết tea hills.",
        "In the cool air and soft golden sunlight, you can wander between rows of tea winding along the slopes and take some dreamy photos.",
        "Combine it with picking tea and roasting it by hand alongside local Hmong people.",
      ],
    },
    "det-vai-theu": {
      title: "Linen weaving & brocade embroidery",
      schedule: "All year",
      summary: "From stripping flax and spinning yarn to sitting at a wooden loom: an art passed down by Hmong women for generations.",
      body: [
        "In Pà Cò you can try traditional linen weaving and brocade embroidery for yourself, an art that Hmong women have preserved and passed down through many generations.",
        "With dedicated guidance from local artisans, you will learn each painstaking step: stripping the flax, pounding it soft, boiling it white and spinning the yarn on a wheel.",
        "Then sit at a wooden loom, pass the shuttle yourself to weave rustic cloth, and learn to embroider the characteristic geometric and spiral motifs in brightly coloured thread.",
      ],
      prices: [{ label: "Basic embroidery & weaving workshop", value: "100,000 – 200,000 VND/person" }],
    },
    "che-shan-tuyet": {
      title: "Picking ancient Shan Tuyết tea & roasting it by hand",
      place: "Pà Cò tea hills · Mông Space · A Páo Homestay",
      schedule: "Harvest: March – September",
      summary: "More than 1,400 century-old Shan Tuyết tea trees on rocky slopes: carry a basket, pick the buds and roast them over a wood fire.",
      body: [
        "Above 1,000 m and wrapped in cloud all year, the Pà Cò highlands are home to more than 1,400 ancient Shan Tuyết tea trees, hundreds of years old, growing naturally on rocky slopes and lush tea hills.",
        "Walk beneath the misty canopy of old tea trees (at their best during the March to September harvest), carry a basket alongside Hmong pickers and learn to choose tender shoots of one bud and two leaves covered in fine white down.",
        "Then stand at a hot cast-iron pan to roll and roast the tea by hand over a wood fire until its aroma rises, and enjoy a cup of Shan Tuyết tea, slightly bitter at first with a sweet finish, right there in the village.",
      ],
      prices: [{ label: "Reference price", value: "100,000 – 150,000 VND/person" }],
    },
    "cho-dem": {
      title: "Hmong cultural night market",
      place: "Centre of Chà Đáy hamlet",
      schedule: "Every Saturday night · 18:00 – 24:00",
      summary: "Khèn pipes, umbrella dances, love songs and palm-roofed stalls selling thắng cố, five-colour sticky rice, corn wine and brocade.",
      body: [
        "Every Saturday night (18:00 to 24:00) and on holidays and special occasions, Pà Cò comes alive with the Hmong cultural night market, a distinctive community space full of the spirit of the Northwest mountains.",
        "Under warm lights in the cool night air, join a festive atmosphere of khèn pipes, Hmong flutes, graceful umbrella dances and simple love duets performed by the villagers themselves.",
        "Browse bamboo stalls with palm-leaf roofs selling local specialities such as thắng cố, grilled meat with mắc khén wild pepper, five-colour sticky rice and corn wine, along with finely handmade brocade clothes, bags and purses.",
      ],
    },
    "gau-tao": {
      title: "Gầu Tào Festival",
      place: "Centre of Pà Cò Commune (open grounds)",
      schedule: "Around the 3rd – 10th day of the 1st lunar month",
      summary: "The biggest Hmong festival: raising the ceremonial pole, khèn contests, pao throwing, spinning tops, pole pushing and crossbow shooting.",
      body: [
        "At the start of each spring (usually around the 3rd to 10th day of the first lunar month), Pà Cò celebrates the Gầu Tào Festival, the largest traditional festival of the local Hmong and one of deep spiritual meaning.",
        "In the Hmong language, “Gầu Tào” means “playing outdoors” or “hill festival”. It is when people give thanks to heaven and earth and pray for blessings, good fortune, kind weather and a plentiful harvest.",
        "Visitors can watch the solemn raising of the ceremonial pole at the village entrance, enjoy the brilliant colours of new brocade outfits and cheer on folk games such as khèn contests, pao ball throwing, tu lu (spinning tops), pole pushing, tug of war and crossbow shooting.",
      ],
    },
    "tet-mong": {
      title: "Hmong New Year",
      place: "Chà Đáy hamlet",
      schedule: "From the 1st day of the 12th lunar month (≈ 8 January 2027), lasting a month",
      summary: "A month before Vietnamese Tết: silver paper on farm tools, the sound of rice cakes being pounded, and early peach and plum blossom.",
      body: [
        "Held exactly one month before the Kinh people's Lunar New Year (from the 1st day of the 12th lunar month, which falls on 8 January 2027, and lasting the whole month), Hmong New Year is when Pà Cò is at its most colourful and culturally rich.",
        "You can witness unique customs such as sticking cut silver paper on the altar and on all the farm tools so that “the tools can rest and enjoy the New Year”, and hear the pounding of bánh dày (“Pé”) ring through the village on the last afternoon of the year.",
        "Enjoy a feast of black pork, free-range chicken and corn wine (green vegetables are avoided during the three main days so that the crops will be free of weeds), and join the spring celebrations among early peach and plum blossom, colourful year-end markets and folk games such as pao throwing, spinning tops and khèn playing.",
      ],
    },
    "banh-giay": {
      title: "Bánh Giầy (Pounded Sticky Rice Cake)",
      place: "Pà Cò, Phú Thọ",
      schedule: "All year · Festivals, Tết & market days",
      summary: "Made from steamed upland sticky rice pounded in a stone mortar into smooth, chewy white cakes symbolising abundance and togetherness.",
      body: [
        "Bánh giầy is a traditional dish deeply rooted in the culinary identity of the Hmong people in Pà Cò, Phú Thọ. Made from fragrant upland sticky rice, the steamed rice is pounded in a stone mortar until it forms a smooth, elastic and cohesive dough.",
        "The cakes are usually round and white, symbolising abundance, family reunion and harmony with nature. Beyond everyday meals and festive occasions such as Tết, bánh giầy also reflects the skill, subtlety and beauty of local Hmong traditions.",
      ],
    },
    "xoi-nep-nuong": {
      title: "Xôi nếp nương (Upland Sticky Rice)",
      place: "Pà Cò, Phú Thọ",
      schedule: "All year · Festivals, Tết & family meals",
      summary: "Grown on hillside terraces and steamed in a wooden steamer until the grains are glossy, fragrant and naturally sweet.",
      body: [
        "Upland sticky rice is a signature traditional dish of the Hmong community in Pà Cò, Phú Thọ. It is made from upland glutinous rice cultivated by local villagers on hillside fields.",
        "After soaking, the rice is steamed in a wooden steamer to produce glossy, chewy grains with a natural sweetness. Often served during festivals, Tết and family gatherings, it also reflects the close bond between the Hmong people, their hillside fields and traditional farming.",
      ],
    },
    "ga-ban-nuong": {
      title: "Gà bản nướng (Grilled Free-Range Village Chicken)",
      place: "Pà Cò, Phú Thọ",
      schedule: "All year · Hosting guests & homestays",
      summary: "Free-range hill chicken marinated with local mountain spices and charcoal-grilled until the skin is crisp and golden and the meat tender.",
      body: [
        "Grilled village chicken is a signature dish in Hmong cuisine in Pà Cò, Phú Thọ. Chickens roam freely on the hillsides, giving the meat a firm texture and naturally sweet flavour.",
        "After cleaning, the chicken is marinated with local spices and grilled over glowing charcoal until the skin turns crisp and golden brown while the inside stays tender. Often served to welcome guests, it is a highlight of Pà Cò's culinary experience.",
      ],
    },
    "lon-ban-nuong": {
      title: "Lợn bản nướng (Grilled Local Pork)",
      place: "Pà Cò, Phú Thọ",
      schedule: "All year · Festivals, Tết & gatherings",
      summary: "Traditionally raised local pork with firm meat and crisp crackling, marinated in local herbs and roasted over charcoal.",
      body: [
        "Grilled local pork is a rustic dish rich in mountain flavour from Hmong cuisine in Pà Cò, Phú Thọ. Raised in the traditional free-roaming way, the pork is firm, naturally sweet and known for its crisp skin.",
        "Marinated with local spices and grilled over charcoal until evenly golden and aromatic, it is commonly served at festivals, Tết, family meals or when welcoming honoured guests, reflecting Hmong hospitality.",
      ],
    },
    "thang-co": {
      title: "Thắng cố (Highland Traditional Stew)",
      place: "Pà Cò, Phú Thọ",
      schedule: "Sunday market & festivals",
      summary: "Slow-simmered in a large wok with meat, offal and mountain spices such as cardamom, cinnamon, star anise and mắc khén pepper.",
      body: [
        "Thắng cố is an iconic traditional dish of Hmong culture in Pà Cò, Phú Thọ. Typically prepared from horse or beef meat and offal, it is seasoned with signature mountain spices including black cardamom, cinnamon, star anise and mắc khén wild pepper.",
        "All ingredients are marinated and simmered together in a large wok until rich and aromatic. Served at festivals, Sunday markets and community gatherings, thắng cố embodies community spirit, connection and Hmong hospitality.",
      ],
    },
  },

  /* =============== ẨM THỰC =============== */
  cuisine: {
    "banh-giay": {
      name: "Bánh Giầy (Pounded Sticky Rice Cake)",
      tag: "Traditional dish",
      description:
        "Bánh giầy is a traditional dish deeply rooted in the culinary identity of the Hmong people in Pà Cò, Phú Thọ. Made from fragrant upland sticky rice, the steamed rice is pounded in a stone mortar until it forms a smooth, elastic dough. Round and white, the cakes symbolise abundance, family reunion and harmony with nature, and are a staple of everyday life and Tết celebrations.",
    },
    "xoi-nep-nuong": {
      name: "Xôi nếp nương (Upland Sticky Rice)",
      tag: "Hillside speciality",
      description:
        "Upland sticky rice is made from glutinous rice grown by local Hmong farmers on hillside terraces in Pà Cò, Phú Thọ. After soaking, it is steamed in a wooden steamer until glossy, chewy and naturally sweet. Often served during festivals, Tết and family meals, it reflects the people's close bond with their hillside fields and traditional farming.",
    },
    "ga-ban-nuong": {
      name: "Gà bản nướng (Grilled Village Chicken)",
      tag: "Signature grill",
      description:
        "Chickens roam freely on the hillsides of Pà Cò, giving the meat a firm texture and sweet flavour. Marinated with local spices and grilled over glowing charcoal until the skin is crisp and golden while the meat inside stays tender, it is a rustic favourite often prepared to welcome guests.",
    },
    "lon-ban-nuong": {
      name: "Lợn bản nướng (Grilled Local Pork)",
      tag: "Mountain grill",
      description:
        "Raised in the traditional free-roaming way, local pork in Pà Cò has firm meat, natural sweetness and crisp crackling. Marinated with local herbs and roasted over charcoal until golden and fragrant, it is a centerpiece of festivals, Tết and warm family gatherings.",
    },
    "thang-co": {
      name: "Thắng cố (Highland Traditional Stew)",
      tag: "Market & festival dish",
      description:
        "Prepared from horse or beef meat and offal simmered in a large wok with mountain spices like black cardamom, cinnamon, star anise and mắc khén pepper, thắng cố offers a rich, unmistakable highland flavour. Commonly shared at markets, festivals and community gatherings, it symbolises togetherness and Hmong hospitality.",
    },
    "am-thuc-vung-cao": {
      name: "Explore highland cuisine",
      tag: "Speciality feast",
      description:
        "Gather around a glowing fire in the cool mountain air to sip leaf-fermented corn wine or homemade plum wine alongside a feast of local specialities: black-bone chicken, crispy grilled pork, boiled Hmong mustard greens, stir-fried forest bamboo shoots, upland sticky rice and steaming hot thắng cố (120,000 – 200,000 VND/person at Pà Cò market or local homestays).",
    },
  },

  /* =============== BỐN MÙA =============== */
  seasons: {
    xuan: {
      name: "Spring",
      title: "White plum, pink peach & Hmong New Year",
      desc: "The whole village puts on new clothes and plum blossom turns the hillsides white. This is the liveliest festival season of the year.",
      highlights: ["Plum and peach in full bloom", "Hmong New Year: pao throwing, khèn pipes", "Seas of clouds still appear at dawn"],
      tip: "Book your homestay 2–3 weeks ahead, as New Year and weekends get very busy.",
    },
    ha: {
      name: "Summer",
      title: "Green cornfields & fresh tea buds",
      desc: "Much cooler than the lowlands. The corn grows green and the tea hills give their finest buds.",
      highlights: ["Picking and roasting Shan Tuyết tea", "Ripe plums (May – June)", "Pleasant weather for walking"],
      tip: "Bring a light raincoat, as showers are possible in the late afternoon.",
    },
    thu: {
      name: "Autumn",
      title: "Golden upland rice & evening clouds",
      desc: "Terraces and upland rice fields turn gold while evening clouds drift across the mountainsides.",
      highlights: ["Ripe upland rice (September)", "Beautiful sunsets over the tea hills", "New rice festival"],
      tip: "Mountain roads can be slippery after rain, so take a high-clearance car or a coach.",
    },
    dong: {
      name: "Winter",
      title: "The thickest seas of clouds",
      desc: "Dry weather and big temperature swings create perfect conditions for early-morning clouds.",
      highlights: ["Clouds almost every morning", "Yellow mustard flowers, wild sunflowers", "Possible frost"],
      tip: "Bring a down jacket and gloves. Nights can drop below 5°C.",
    },
  },

  monthCalendar: [
    { tags: ["Plum blossom", "Hmong New Year"] },
    { tags: ["Peach blossom", "Festivals"] },
    { tags: ["Plum blossom", "Clouds"] },
    { tags: ["Tea buds", "Clouds"] },
    { tags: ["Ripe plums"] },
    { tags: ["Ripe plums", "Cornfields"] },
    { tags: ["Evening clouds"] },
    { tags: ["Green rice"] },
    { tags: ["Ripe rice"] },
    { tags: ["Clouds", "Wild sunflowers"] },
    { tags: ["Clouds", "Mustard flowers"] },
    { tags: ["Clouds", "Frost"] },
  ],

  /* =============== HÀNH TRÌNH ===============
     {} = mục lấy từ focuses / market, không cần dịch ở đây */
  itinerary: {
    durations: {
      "2n1d": {
        label: "2 days 1 night (Sat – Sun)",
        days: [
          {
            title: "Explore nature and Hmong village culture",
            items: [
              { title: "Depart from Hanoi to Pà Cò", desc: "Travel by tour coach from Hanoi with rest stops along the way." },
              { title: "Arrive in Pà Cò & local lunch", desc: "Enjoy a local lunch with village chicken, local pork, Hmong mustard greens and traditional dishes." },
              { title: "Check in to homestay & rest", desc: "Check in to a community homestay (Y Múa, A La, Y Sao or Pà Cò Home) and relax." },
              { title: "Village walk", desc: "Explore traditional house architecture and daily life in the community." },
              { title: "Traditional craft workshop", desc: "Try brocade embroidery, beeswax batik and indigo dyeing with local artisans and make a souvenir to take home." },
              { title: "Cultural exchange", desc: "Meet and talk with local residents to learn about Hmong customs and traditions." },
              { title: "Highland dinner", desc: "Savor highland specialties such as thắng cố, mèn mén, grilled pork and corn wine." },
              { title: "Cultural night & campfire", desc: "Enjoy local performances and hear stories about Hmong customs around the campfire." },
              { title: "Rest", desc: "Overnight at the community homestay in the quiet mountain air." },
            ],
          },
          {
            title: "Nature & village life",
            titleMarket: "Nature & Pà Cò Sunday market",
            items: [
              { title: "Sunrise & cloud hunting", desc: "Head to the viewpoint for sunrise and morning clouds (weather permitting)." },
              { title: "Breakfast at the homestay", desc: "Have a warm breakfast before the morning activities." },
              {},
              { title: "Visit Pà Cò Heaven's Gate", desc: "Take photos and admire the panoramic mountain ridges and valley." },
              { title: "Tea hills & local farming", desc: "Visit Shan Tuyết tea hills, orchards or seasonal farming areas." },
              { title: "Lunch & rest", desc: "Enjoy a local lunch and pack up at the homestay." },
              { title: "Shop for local handicrafts", desc: "Buy handmade brocade, crafts and local specialties directly from villagers." },
              { title: "Depart for Hanoi", desc: "Return to Hanoi along Highway 6." },
              { title: "End of tour", desc: "Arrive back in Hanoi, concluding the 2-day 1-night Hmong heritage tour in Pà Cò." },
            ],
          },
        ],
      },
    },
    focuses: {
      "san-may": {
        label: "Clouds & scenery",
        activities: {
          d1pm: { title: "Scout the cloud viewpoints & sunset on the tea hills", desc: "Head up to the high slopes for a panorama of the limestone valley in the late sun before the mist comes down." },
          d2am: { title: "Trek the Pà Khôm ridge", desc: "Walk 4 km along a ridge trail with views over the Hang Kia valley from above." },
          d2pm: { title: "Climb to the Pà Cò Lớn sunset point", desc: "Climb the highest rocky outcrop in the village to photograph the sunset and, if you are lucky, evening clouds." },
          d3am: { title: "Second cloud hunt & tea hill photos", desc: "Another sunrise gives you a better chance of thick clouds, followed by a walk in the Shan Tuyết tea hills." },
        },
      },
      "sap-ong": {
        label: "Beeswax batik & indigo",
        activities: {
          d1pm: { title: "Visit the batik workshop in Chà Đáy hamlet", desc: "See the whole process from spinning flax and weaving to drawing with beeswax, and chat with Hmong artisans." },
          d2am: { title: "Workshop: make your own batik scarf", desc: "Sit with an artisan, draw patterns on linen with a copper pen and take home a scarf you made yourself." },
          d2pm: { title: "Indigo dyeing & trying on Hmong dress", desc: "Dip cloth in the indigo vat, learn what the motifs mean and take photos in traditional dress." },
          d3am: { title: "Finish your piece & visit rammed-earth houses", desc: "Boil off the wax, dry the cloth and visit the remaining rammed-earth houses with cypress-wood roofs." },
        },
      },
      "nghi-duong": {
        label: "Relaxation & tea",
        activities: {
          d1pm: { title: "Shan Tuyết tea on a tea hill terrace", desc: "Rest, sip tea from ancient trees and watch the sunset from the bungalow terrace." },
          d2am: { title: "Pick tea & roast it in a cast-iron pan", desc: "Pick tea buds with a local family and roast them in a cast-iron pan over a wood fire." },
          d2pm: { title: "Hmong herbal bath", desc: "Relax in a wooden tub of forest herbs, said to help you sleep well and ease tiredness." },
          d3am: { title: "Morning yoga & coffee in the clouds", desc: "A slow morning with outdoor stretching and a light breakfast." },
        },
      },
    },
    market: {
      yes: { title: "Explore Pà Cò Sunday market", desc: "Learn about local trading, handmade crafts and cultural exchange in the highlands." },
      no: { title: "Village cultural activities", desc: "Visit the village, tea hills or join local cultural activities." },
    },
  },
};
