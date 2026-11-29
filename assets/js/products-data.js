// Dữ liệu 60 sản phẩm LUNORA
// Thêm/sửa sản phẩm: chỉ cần thêm/sửa một dòng add(...) bên dưới.
(function () {
  "use strict";

  // Số ảnh bạn sẽ có cho mỗi loại (ảnh xoay vòng cho các sản phẩm cùng loại)
  var POOL = {
    ring: 4,
    necklace: 4,
    bracelet: 3,
    earrings: 3,
    anklet: 2,
    "gift-set": 2,
  };
  var FILE = {
    ring: "ring",
    necklace: "necklace",
    bracelet: "bracelet",
    earrings: "earrings",
    anklet: "anklet",
    "gift-set": "giftset",
  };
  var SIZES = {
    ring: ["Size 6", "Size 7", "Size 8", "Size 9", "Size 10"],
    necklace: ["40 cm", "45 cm"],
    bracelet: ["16 cm", "17 cm", "18 cm"],
    earrings: [],
    anklet: ["22 cm", "24 cm"],
    "gift-set": [],
  };

  var list = [];
  var counter = {};

  // flags: b = bán chạy, n = mới, m = bộ sưu tập Moonlight
  function add(cat, name, price, oldPrice, desc, flags) {
    counter[cat] = (counter[cat] || 0) + 1;
    var pic = ((counter[cat] - 1) % POOL[cat]) + 1;
    list.push({
      id: list.length + 1,
      name: name,
      category: cat,
      price: price,
      oldPrice: oldPrice,
      desc: desc,
      material: "Bạc 925",
      sizes: SIZES[cat],
      image: "assets/images/products/" + FILE[cat] + "-0" + pic + ".jpg",
      bestseller: flags.indexOf("b") !== -1,
      isNew: flags.indexOf("n") !== -1,
      moonlight: flags.indexOf("m") !== -1,
    });
  }

  /* ===== NHẪN (18) ===== */
  add(
    "ring",
    "Nhẫn Trăng Khuyết",
    390000,
    0,
    "Thiết kế trăng khuyết mảnh, ôm nhẹ ngón tay, đeo hằng ngày không bị nặng.",
    "bm",
  );
  add(
    "ring",
    "Nhẫn Cánh Ruy Băng",
    350000,
    0,
    "Dáng ruy băng uốn mềm, bề mặt bạc bóng nhẹ, hợp đeo đơn hoặc xếp lớp.",
    "n",
  );
  add(
    "ring",
    "Nhẫn Đôi Luna",
    590000,
    0,
    "Cặp nhẫn đôi đối xứng hình trăng. Giá tính cho cả hai chiếc.",
    "b",
  );
  add(
    "ring",
    "Nhẫn Moonstone Tròn",
    480000,
    0,
    "Mặt đá moonstone tròn ánh xanh nhẹ, viền bạc trơn tinh tế.",
    "m",
  );
  add(
    "ring",
    "Nhẫn Dây Mảnh",
    290000,
    0,
    "Dây bạc mảnh tối giản, dễ phối cùng các kiểu nhẫn khác.",
    "",
  );
  add(
    "ring",
    "Nhẫn Ngôi Sao Nhỏ",
    330000,
    0,
    "Ngôi sao nhỏ xinh trên nền bạc trơn, điểm nhấn nhẹ nhàng cho bàn tay.",
    "b",
  );
  add(
    "ring",
    "Nhẫn Xoắn Bạc",
    370000,
    0,
    "Thân nhẫn xoắn hai sợi, tạo hiệu ứng ánh bạc lấp lánh khi chuyển động.",
    "",
  );
  add(
    "ring",
    "Nhẫn Đính Đá Zircon",
    450000,
    0,
    "Đính đá zircon nhỏ quanh thân, sáng tinh tế mà không phô trương.",
    "n",
  );
  add(
    "ring",
    "Nhẫn Hoa Cúc",
    360000,
    0,
    "Họa tiết hoa cúc nhỏ nổi trên bề mặt bạc, nữ tính và dịu dàng.",
    "",
  );
  add(
    "ring",
    "Nhẫn Vòng Tròn Đôi",
    340000,
    0,
    "Hai vòng tròn đan vào nhau, mang ý nghĩa gắn kết và trọn vẹn.",
    "",
  );
  add(
    "ring",
    "Nhẫn Bản To Tối Giản",
    420000,
    0,
    "Bản nhẫn rộng, mặt bạc mờ, phong cách tối giản cá tính.",
    "",
  );
  add(
    "ring",
    "Nhẫn Trái Tim Nhỏ",
    310000,
    380000,
    "Trái tim nhỏ gọn ở giữa thân nhẫn, món quà dễ thương cho người thân.",
    "b",
  );
  add(
    "ring",
    "Nhẫn Đôi Nguyệt Quế",
    650000,
    790000,
    "Cặp nhẫn đôi dáng nguyệt quế, thích hợp làm quà kỷ niệm. Giá tính cho cả hai chiếc.",
    "",
  );
  add(
    "ring",
    "Nhẫn Lá Olive",
    350000,
    0,
    "Hình lá olive thanh mảnh, biểu tượng của sự bình yên.",
    "",
  );
  add(
    "ring",
    "Nhẫn Sao Băng",
    400000,
    0,
    "Vệt sao băng chạy chéo thân nhẫn, đậm chất Moonlight.",
    "mn",
  );
  add(
    "ring",
    "Nhẫn Chữ Ký",
    380000,
    0,
    "Bề mặt phẳng để khắc tên hoặc chữ cái theo yêu cầu.",
    "",
  );
  add(
    "ring",
    "Nhẫn Kết Nút",
    320000,
    0,
    "Nút thắt mềm mại ở giữa, nhỏ gọn và dễ đeo.",
    "",
  );
  add(
    "ring",
    "Nhẫn Trăng Tròn",
    460000,
    0,
    "Mặt trăng tròn nổi nhẹ trên nền bạc nhám, sang trọng và tinh khôi.",
    "m",
  );

  /* ===== DÂY CHUYỀN (14) ===== */
  add(
    "necklace",
    "Dây Chuyền Moonstone",
    450000,
    0,
    "Mặt đá moonstone ánh xanh, dây bạc mảnh, trọn vẹn tinh thần Moonlight.",
    "bm",
  );
  add(
    "necklace",
    "Dây Chuyền Ngôi Sao Nhỏ",
    420000,
    0,
    "Ngôi sao nhỏ treo trên dây bạc mảnh, nhẹ như không.",
    "b",
  );
  add(
    "necklace",
    "Dây Chuyền Giọt Sương",
    480000,
    560000,
    "Mặt giọt sương trong, bóng nhẹ, hợp trang phục công sở.",
    "",
  );
  add(
    "necklace",
    "Dây Chuyền Trăng Lưỡi Liềm",
    430000,
    0,
    "Mặt trăng lưỡi liềm tối giản, ôm sát xương quai xanh.",
    "m",
  );
  add(
    "necklace",
    "Dây Chuyền Hạt Ngọc Trai",
    520000,
    0,
    "Hạt ngọc trai nhỏ trên dây bạc, nét cổ điển thanh lịch.",
    "n",
  );
  add(
    "necklace",
    "Dây Chuyền Mặt Tròn",
    390000,
    0,
    "Mặt tròn phẳng bóng, có thể khắc chữ, hợp làm quà tặng.",
    "",
  );
  add(
    "necklace",
    "Dây Chuyền Chữ Cái",
    410000,
    0,
    "Chữ cái khởi đầu bằng bạc, cá nhân hóa theo tên của bạn.",
    "b",
  );
  add(
    "necklace",
    "Dây Chuyền Trái Tim Mảnh",
    380000,
    0,
    "Trái tim mảnh nằm gọn giữa xương quai xanh, nhẹ nhàng dễ phối.",
    "",
  );
  add(
    "necklace",
    "Dây Chuyền Lá Bạc",
    400000,
    0,
    "Chiếc lá bạc nhỏ, đường gân tinh xảo, gợi cảm giác tự nhiên.",
    "",
  );
  add(
    "necklace",
    "Dây Chuyền Choker",
    450000,
    0,
    "Dáng choker ôm cổ, chất bạc sáng, hợp áo hở vai.",
    "n",
  );
  add(
    "necklace",
    "Dây Chuyền Hai Tầng",
    560000,
    0,
    "Hai tầng dây dài ngắn khác nhau, tạo chiều sâu cho trang phục.",
    "m",
  );
  add(
    "necklace",
    "Dây Chuyền Cỏ Bốn Lá",
    370000,
    0,
    "Cỏ bốn lá nhỏ xinh, mang ý nghĩa may mắn.",
    "b",
  );
  add(
    "necklace",
    "Dây Chuyền Đá Zircon",
    490000,
    0,
    "Viên zircon tròn lấp lánh, sáng đẹp dưới mọi ánh đèn.",
    "",
  );
  add(
    "necklace",
    "Dây Chuyền Cánh Thiên Thần",
    440000,
    0,
    "Đôi cánh nhỏ thanh mảnh, biểu tượng của sự che chở.",
    "",
  );

  /* ===== VÒNG TAY (12) ===== */
  add(
    "bracelet",
    "Vòng Tay Chuỗi Trăng",
    520000,
    0,
    "Chuỗi trăng nhỏ nối tiếp, mỏng nhẹ, ôm cổ tay.",
    "nm",
  );
  add(
    "bracelet",
    "Vòng Tay Sợi Mảnh",
    380000,
    0,
    "Sợi xích mảnh, có thể đeo đơn hoặc chồng nhiều lớp.",
    "b",
  );
  add(
    "bracelet",
    "Vòng Tay Charm",
    560000,
    0,
    "Vòng xích kèm charm nhỏ, dễ thêm bớt theo sở thích.",
    "",
  );
  add(
    "bracelet",
    "Vòng Tay Xích Vuông",
    490000,
    0,
    "Mắt xích vuông chắc chắn, phong cách hiện đại.",
    "",
  );
  add(
    "bracelet",
    "Vòng Tay Hạt Tròn",
    420000,
    0,
    "Hạt bạc tròn đều đặn, đeo mềm và êm tay.",
    "b",
  );
  add(
    "bracelet",
    "Vòng Tay Lắc Ngôi Sao",
    450000,
    0,
    "Ngôi sao nhỏ lắc nhẹ theo chuyển động cổ tay.",
    "m",
  );
  add(
    "bracelet",
    "Vòng Tay Cứng Trơn",
    540000,
    0,
    "Vòng cứng bề mặt trơn, hoàn thiện bóng gương.",
    "",
  );
  add(
    "bracelet",
    "Vòng Tay Đôi",
    680000,
    800000,
    "Cặp vòng đôi cùng kiểu. Giá tính cho cả hai chiếc.",
    "",
  );
  add(
    "bracelet",
    "Vòng Tay Trái Tim Nhỏ",
    400000,
    0,
    "Trái tim nhỏ treo trên dây mảnh, dịu dàng và dễ thương.",
    "n",
  );
  add(
    "bracelet",
    "Vòng Tay Dây Rút",
    360000,
    0,
    "Dây rút điều chỉnh được độ rộng, vừa nhiều cổ tay.",
    "",
  );
  add(
    "bracelet",
    "Vòng Tay Moonstone",
    590000,
    0,
    "Viên moonstone nhỏ giữa dây bạc, ánh xanh nhẹ nhàng.",
    "m",
  );
  add(
    "bracelet",
    "Vòng Tay Mắt Xích Lớn",
    620000,
    0,
    "Mắt xích lớn, tạo điểm nhấn mạnh mẽ cho cổ tay.",
    "",
  );

  /* ===== BÔNG TAI (10) ===== */
  add(
    "earrings",
    "Bông Tai Trăng Non",
    360000,
    0,
    "Trăng non nhỏ gọn, nhẹ tai, phù hợp đeo cả ngày.",
    "bm",
  );
  add(
    "earrings",
    "Bông Tai Giọt Lệ",
    340000,
    0,
    "Giọt lệ thanh mảnh, rũ nhẹ khi di chuyển.",
    "b",
  );
  add(
    "earrings",
    "Bông Tai Tròn Nhỏ",
    290000,
    0,
    "Khuyên tròn nhỏ, tối giản, dễ phối mọi trang phục.",
    "",
  );
  add(
    "earrings",
    "Bông Tai Ngôi Sao",
    330000,
    0,
    "Ngôi sao nhỏ lấp lánh, ngọt ngào và trẻ trung.",
    "n",
  );
  add(
    "earrings",
    "Bông Tai Ngọc Trai",
    420000,
    0,
    "Viên ngọc trai nhỏ tinh tế, nét cổ điển nhẹ nhàng.",
    "",
  );
  add(
    "earrings",
    "Bông Tai Khuyên Tròn",
    310000,
    0,
    "Khuyên tròn ôm sát tai, thiết kế liền mạch.",
    "b",
  );
  add(
    "earrings",
    "Bông Tai Dài Thả",
    380000,
    0,
    "Dáng dài thả, tôn đường nét cổ và gương mặt.",
    "",
  );
  add(
    "earrings",
    "Bông Tai Zircon",
    350000,
    0,
    "Đá zircon nhỏ lấp lánh, nâng tầm mọi phong cách.",
    "",
  );
  add(
    "earrings",
    "Bông Tai Moonlight",
    450000,
    0,
    "Trăng và sao kết hợp, thiết kế đặc trưng bộ Moonlight.",
    "mn",
  );
  add(
    "earrings",
    "Bông Tai Hoa Nhỏ",
    320000,
    0,
    "Họa tiết hoa nhỏ xinh, nữ tính và nhẹ tai.",
    "",
  );

  /* ===== LẮC CHÂN (3) ===== */
  add(
    "anklet",
    "Lắc Chân Sóng Biển",
    330000,
    0,
    "Họa tiết sóng biển nhẹ nhàng, hợp đi biển và mùa hè.",
    "n",
  );
  add(
    "anklet",
    "Lắc Chân Charm Sao",
    350000,
    0,
    "Dây mảnh kèm charm sao nhỏ, dễ thương và nhẹ chân.",
    "b",
  );
  add(
    "anklet",
    "Lắc Chân Dây Mảnh",
    300000,
    0,
    "Dây bạc mảnh tối giản, đeo thoải mái cả ngày.",
    "",
  );

  /* ===== SET QUÀ TẶNG (3) ===== */
  add(
    "gift-set",
    "Set Quà Moonlight",
    990000,
    1190000,
    "Gồm dây chuyền, bông tai và hộp quà bộ Moonlight, sẵn sàng để tặng.",
    "bm",
  );
  add(
    "gift-set",
    "Set Dây Chuyền Và Bông Tai",
    850000,
    0,
    "Bộ đôi dây chuyền và bông tai cùng mẫu, đóng hộp sang trọng.",
    "b",
  );
  add(
    "gift-set",
    "Set Nhẫn Đôi Và Hộp Quà",
    1250000,
    1450000,
    "Cặp nhẫn đôi kèm hộp quà và thiệp, dành cho dịp kỷ niệm.",
    "",
  );

  window.PRODUCTS = list;
})();
