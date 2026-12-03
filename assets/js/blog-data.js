// Dữ liệu bài viết LUNORA
// Thêm bài mới: copy một khối { ... } trong mảng BLOG_POSTS, đổi slug (không dấu, không trùng), nội dung và ảnh.
// products: danh sách ID sản phẩm được nhắc trong bài (ID đánh số theo thứ tự trong products-data.js:
//   nhẫn 1-18, dây chuyền 19-32, vòng tay 33-44, bông tai 45-54, lắc chân 55-57, set quà 58-60).
// Các loại khối nội dung: p (đoạn văn), h2 (tiêu đề phụ), ul (gạch đầu dòng), no (gạch đầu dòng dấu x),
//   ol (đánh số), table (bảng), tip (lưu ý), quote (trích dẫn).
// Trong chữ: **đậm**, [chữ liên kết](trang-noi-bo.html)
(function () {
  "use strict";

  window.BLOG_CATEGORIES = [
    { slug: "guide", label: "Cẩm nang" },
    { slug: "care", label: "Bảo quản" },
    { slug: "style", label: "Phong cách" },
    { slug: "gift", label: "Quà tặng" },
    { slug: "news", label: "Tin LUNORA" },
  ];

  window.BLOG_POSTS = [
    /* ---------- 1. Moonlight (bài nổi bật) ---------- */
    {
      slug: "moonlight-bo-suu-tap-anh-trang",
      title: "Moonlight: câu chuyện phía sau bộ sưu tập ánh trăng",
      excerpt: "Từ vầng trăng khuyết đến viên moonstone ánh xanh dịu, Moonlight được tạo nên để đồng hành cùng những khoảnh khắc yên tĩnh của bạn.",
      category: "news",
      date: "2026-11-28",
      author: "LUNORA",
      image: "assets/images/blog/blog-01.jpg",
      featured: true,
      products: [1, 19, 45, 58],
      content: [
        ["p", "Có những buổi tối, chỉ cần ngước lên và thấy vầng trăng khuyết là mọi bộn bề như lắng xuống. Moonlight bắt đầu từ cảm giác ấy: một bộ sưu tập nhẹ nhàng, yên tĩnh và đủ tinh tế để đeo mỗi ngày."],
        ["h2", "Cảm hứng từ vầng trăng"],
        ["p", "LUNORA tinh giản hình ảnh mặt trăng thành những đường cong mềm: trăng khuyết ôm lấy ngón tay, trăng non nằm gọn nơi vành tai, trăng tròn nổi nhẹ trên nền bạc nhám. Không chi tiết thừa, không phô trương, chỉ còn lại hình dáng cốt lõi."],
        ["h2", "Moonstone và ánh xanh dịu"],
        ["p", "Moonstone nổi tiếng với ánh xanh nhẹ lướt trên bề mặt khi viên đá chuyển động dưới ánh sáng, gợi liên tưởng đến mặt trăng phản chiếu trên mặt nước. Vì vậy, đây là viên đá được chọn làm điểm nhấn cho dây chuyền, nhẫn và vòng tay trong bộ sưu tập."],
        ["h2", "Bạc 925, hoàn thiện kỹ từng chi tiết"],
        ["p", "Toàn bộ sản phẩm Moonlight làm từ bạc 925, bề mặt bóng mờ để ôm sát và êm trên da. Các đường hoàn thiện được kiểm tra kỹ nhằm giữ cảm giác nhẹ nhàng khi đeo cả ngày."],
        ["p", "Moonlight hiện có 13 thiết kế:"],
        ["ul", [
          "**Nhẫn:** Trăng Khuyết, Moonstone Tròn, Sao Băng, Trăng Tròn",
          "**Dây chuyền:** Moonstone, Trăng Lưỡi Liềm, Hai Tầng",
          "**Vòng tay:** Chuỗi Trăng, Lắc Ngôi Sao, Moonstone",
          "**Bông tai:** Trăng Non, Moonlight",
          "**Set quà:** Set Quà Moonlight",
        ]],
        ["tip", "Moonlight hợp nhất với trang phục màu trung tính như trắng, be, xám và xanh nhạt. Bạn có thể xem toàn bộ thiết kế tại [Bộ sưu tập Moonlight](collections.html)."],
      ],
    },

    /* ---------- 2. Quà tặng ---------- */
    {
      slug: "goi-y-qua-tang-trang-suc-bac",
      title: "Gợi ý quà tặng trang sức bạc cho từng dịp",
      excerpt: "Sinh nhật, kỷ niệm hay chỉ để nói lời cảm ơn: cách chọn món trang sức bạc vừa ý người nhận mà không lo chọn sai.",
      category: "gift",
      date: "2026-11-22",
      author: "LUNORA",
      image: "assets/images/blog/blog-02.jpg",
      products: [58, 59, 60, 25],
      content: [
        ["p", "Trang sức bạc là món quà dễ tặng vì giá hợp lý, thiết kế tối giản dễ phối và mang ý nghĩa lâu dài. Điều quan trọng là chọn đúng món cho đúng dịp và đúng người."],
        ["h2", "Nguyên tắc chọn quà không sai"],
        ["ul", [
          "Chưa rõ size của người nhận thì ưu tiên dây chuyền, bông tai hoặc vòng tay dây rút vì không phụ thuộc size.",
          "Chưa nắm rõ gu của họ thì chọn thiết kế tối giản, dễ phối với mọi trang phục.",
          "Quan sát xem họ thường đeo kiểu mảnh hay bản to để chọn cho hợp.",
          "Ưu tiên set quà có sẵn hộp để khỏi phải gói lại.",
        ]],
        ["h2", "Gợi ý theo từng dịp"],
        ["ul", [
          "**Sinh nhật:** dây chuyền chữ cái hoặc dây chuyền mặt tròn khắc tên tạo cảm giác riêng tư.",
          "**Kỷ niệm:** cặp nhẫn đôi hoặc vòng tay đôi, mỗi người giữ một chiếc.",
          "**Tốt nghiệp, thăng chức:** bông tai tối giản hoặc vòng tay sợi mảnh, dễ đeo đi làm.",
          "**Tặng mẹ, tặng chị:** dây chuyền hoặc bông tai ngọc trai cho nét thanh lịch.",
          "**Cảm ơn, quà nhỏ:** nhẫn dây mảnh hoặc lắc chân charm sao.",
        ]],
        ["h2", "Món quà dễ chọn nhất: set quà tặng"],
        ["p", "Set quà đã có hộp đóng gói sẵn, hai món phối cùng mẫu nên không lo lệch phong cách. Bạn xem thêm tại mục [Set quà tặng](products.html?category=gift-set)."],
        ["tip", "Sản phẩm khắc tên cần thêm thời gian hoàn thiện và chỉ được đổi khi lỗi kỹ thuật, nên đặt trước dịp tặng ít nhất vài ngày."],
      ],
    },

    /* ---------- 3. Phối đồ ---------- */
    {
      slug: "cach-phoi-trang-suc-bac-toi-gian",
      title: "Cách phối trang sức bạc tối giản cho ngày thường",
      excerpt: "Không cần nhiều món, chỉ cần một điểm nhấn và vài nguyên tắc nhỏ là bạn đã có set trang sức tinh tế cho cả tuần.",
      category: "style",
      date: "2026-11-15",
      author: "LUNORA",
      image: "assets/images/blog/blog-03.jpg",
      products: [34, 5, 20, 47],
      content: [
        ["p", "Phối trang sức tối giản không có nghĩa là đơn điệu. Đó là biết chọn ít món nhưng đúng chỗ, để tổng thể gọn gàng mà vẫn có dấu ấn riêng."],
        ["h2", "Quy tắc một điểm nhấn"],
        ["p", "Chọn một món làm trung tâm, ví dụ dây chuyền mặt moonstone. Các món còn lại giữ thật mảnh và đơn giản để không tranh sự chú ý."],
        ["h2", "Phối dây chuyền nhiều lớp"],
        ["ol", [
          "Chọn hai dây có độ dài chênh nhau khoảng 5 cm, ví dụ 40 cm và 45 cm.",
          "Một dây trơn, một dây có mặt nhỏ để tạo chiều sâu.",
          "Tránh đeo hai dây có mặt lớn cùng lúc vì dễ vướng và rối.",
        ]],
        ["h2", "Chồng nhẫn và vòng tay"],
        ["ul", [
          "Đeo 2 đến 3 nhẫn mảnh ở các ngón khác nhau, hoặc chồng hai nhẫn trên cùng một ngón.",
          "Vòng tay sợi mảnh có thể đeo hai chiếc cùng lúc.",
          "Giữ cùng một tông bạc để tổng thể hài hòa.",
        ]],
        ["h2", "Gợi ý theo trang phục"],
        ["ul", [
          "**Áo trắng, sơ mi:** dây chuyền mặt nhỏ và bông tai tròn nhỏ.",
          "**Áo cổ cao:** dây chuyền dài và bông tai dài thả.",
          "**Áo hở vai, áo hai dây:** choker hoặc dây chuyền ngắn.",
        ]],
        ["tip", "Nếu phân vân, hãy bỏ bớt một món trước khi ra khỏi nhà. Trang sức tối giản đẹp nhất khi vẫn còn khoảng thở."],
      ],
    },

    /* ---------- 4. Bảo quản ---------- */
    {
      slug: "7-thoi-quen-giu-bac-luon-sang",
      title: "7 thói quen giúp trang sức bạc luôn sáng đẹp",
      excerpt: "Bạc xỉn dần là điều tự nhiên, nhưng vài thói quen nhỏ mỗi ngày sẽ giúp trang sức của bạn sáng lâu hơn rất nhiều.",
      category: "care",
      date: "2026-11-08",
      author: "LUNORA",
      image: "assets/images/blog/blog-04.jpg",
      products: [34, 45, 20],
      content: [
        ["p", "Bạc phản ứng với không khí, độ ẩm và mồ hôi nên có thể xỉn dần theo thời gian. Đó là hiện tượng tự nhiên, không phải dấu hiệu hàng kém. Chỉ cần giữ vài thói quen dưới đây, trang sức bạc sẽ sáng bền hơn."],
        ["h2", "7 thói quen nên có"],
        ["ol", [
          "**Đeo trang sức sau cùng:** mặc quần áo, trang điểm, xịt nước hoa xong mới đeo.",
          "**Tháo ra khi tắm, bơi hoặc tập thể thao:** nước biển, clo và mồ hôi làm bạc xỉn nhanh hơn.",
          "**Lau nhẹ bằng khăn mềm** sau mỗi lần đeo để loại bỏ mồ hôi và dầu da.",
          "**Cất trong túi vải hoặc hộp kín,** tránh nơi ẩm như nhà tắm.",
          "**Cất riêng từng món** để tránh trầy xước lẫn nhau.",
          "**Tránh hóa chất** như thuốc tẩy, nước rửa chén, kem dưỡng đặc.",
          "**Đeo thường xuyên:** dầu tự nhiên trên da giúp bạc giữ độ sáng.",
        ]],
        ["tip", "LUNORA đánh bóng và làm sạch miễn phí trọn đời. Nếu món trang sức xỉn nhiều, bạn cứ mang đến hoặc [liên hệ](contact.html) để được hỗ trợ. Xem thêm [hướng dẫn bảo quản bạc](about.html#care)."],
      ],
    },

    /* ---------- 5. Bạc 925 ---------- */
    {
      slug: "bac-925-la-gi",
      title: "Bạc 925 là gì? Vì sao được chuộng làm trang sức",
      excerpt: "Con số 925 đóng dấu trên trang sức bạc nói lên điều gì, và vì sao bạc 925 bền hơn bạc nguyên chất.",
      category: "guide",
      date: "2026-10-30",
      author: "LUNORA",
      image: "assets/images/blog/blog-05.jpg",
      products: [19, 4, 18],
      content: [
        ["p", "Khi mua trang sức bạc, bạn thường thấy con số 925 được đóng dấu trên sản phẩm. Đây là ký hiệu cho độ tinh khiết của bạc và là thông tin đầu tiên nên kiểm tra."],
        ["h2", "Bạc 925 gồm những gì?"],
        ["p", "Bạc 925 (sterling silver) chứa 92,5% bạc nguyên chất và 7,5% kim loại khác, thường là đồng. Phần hợp kim này giúp bạc đủ cứng để giữ hình dáng khi đeo hằng ngày."],
        ["h2", "So với bạc nguyên chất"],
        ["p", "Bạc nguyên chất (999) rất mềm, dễ trầy và biến dạng nên ít dùng làm trang sức đeo thường xuyên. Bạc 925 cân bằng giữa độ sáng và độ bền, vì vậy trở thành tiêu chuẩn phổ biến."],
        ["h2", "Vì sao bạc bị xỉn, có đáng lo không?"],
        ["p", "Bạc phản ứng với lưu huỳnh trong không khí và mồ hôi, tạo thành lớp xỉn mỏng. Đây là hiện tượng tự nhiên và có thể làm sáng lại dễ dàng. Một số mẫu được phủ lớp xi mỏng để sáng bền và chậm xỉn hơn."],
        ["h2", "Mẹo khi chọn mua"],
        ["ul", [
          "Có dấu 925 rõ nét trên sản phẩm hoặc trên móc cài.",
          "Giá thấp bất thường so với mặt bằng chung là dấu hiệu cần cân nhắc.",
          "Mua ở nơi có chính sách đổi trả và bảo hành rõ ràng.",
        ]],
        ["tip", "Xem thêm [chất liệu bạc 925 tại LUNORA](about.html#material)."],
      ],
    },

    /* ---------- 6. Đo size nhẫn ---------- */
    {
      slug: "cach-do-size-nhan-tai-nha",
      title: "Cách đo size nhẫn tại nhà chỉ trong 3 phút",
      excerpt: "Chọn sai size là lý do phổ biến nhất khiến khách phải đổi nhẫn. Bạn có thể tự đo chính xác với một sợi chỉ và cây thước.",
      category: "guide",
      date: "2026-10-22",
      author: "LUNORA",
      image: "assets/images/blog/blog-06.jpg",
      products: [5, 11, 16],
      content: [
        ["p", "Chỉ cần một sợi chỉ và cây thước, bạn có thể tự tìm ra size nhẫn của mình mà không cần đến cửa hàng."],
        ["h2", "Bạn cần chuẩn bị"],
        ["ul", [
          "Một sợi chỉ hoặc dải giấy mỏng dài khoảng 15 cm.",
          "Thước kẻ có chia mm.",
          "Một cây bút để đánh dấu.",
        ]],
        ["h2", "Các bước đo"],
        ["ol", [
          "Quấn sợi chỉ quanh gốc ngón tay định đeo, vừa khít nhưng không siết.",
          "Đánh dấu điểm hai đầu chỉ gặp nhau.",
          "Trải thẳng sợi chỉ và đo chiều dài từ đầu chỉ đến điểm đánh dấu bằng mm. Đó là chu vi ngón tay.",
          "Đối chiếu với bảng dưới đây để chọn size.",
        ]],
        ["table", ["Size", "Chu vi ngón tay (mm)"], [
          ["Size 6", "51,9"],
          ["Size 7", "54,4"],
          ["Size 8", "57,0"],
          ["Size 9", "59,5"],
          ["Size 10", "62,1"],
        ]],
        ["h2", "Lưu ý để đo chuẩn hơn"],
        ["ul", [
          "Đo vào buổi chiều, khi ngón tay không quá lạnh hoặc quá nóng.",
          "Đo 2 đến 3 lần và lấy kết quả trung bình.",
          "Số đo nằm giữa hai size thì chọn size lớn hơn.",
          "Nhẫn bản to ôm hơn nhẫn bản mảnh, nên cân nhắc chọn lớn hơn một chút.",
        ]],
        ["tip", "Chưa chắc chắn? [Liên hệ LUNORA](contact.html), chúng tôi tư vấn miễn phí và hỗ trợ đổi size một lần."],
      ],
    },

    /* ---------- 7. Size vòng tay, dây chuyền, lắc chân ---------- */
    {
      slug: "chon-size-vong-tay-day-chuyen-lac-chan",
      title: "Chọn size vòng tay, dây chuyền và lắc chân đúng chuẩn",
      excerpt: "Bảng độ dài gợi ý cho vòng tay, dây chuyền, choker và lắc chân để bạn chọn đúng ngay từ lần đầu.",
      category: "guide",
      date: "2026-10-15",
      author: "LUNORA",
      image: "assets/images/blog/blog-07.jpg",
      products: [34, 42, 28, 55],
      content: [
        ["p", "Ngoài nhẫn, các món trang sức dạng dây cũng cần chọn độ dài phù hợp để đeo thoải mái và lên dáng đẹp."],
        ["h2", "Vòng tay"],
        ["p", "Đo chu vi cổ tay rồi cộng thêm khoảng 2 cm để vòng đeo thoải mái."],
        ["table", ["Size", "Chu vi cổ tay phù hợp"], [
          ["16 cm", "Khoảng 13,5 – 14,5 cm"],
          ["17 cm", "Khoảng 14,5 – 15,5 cm"],
          ["18 cm", "Khoảng 15,5 – 16,5 cm"],
        ]],
        ["h2", "Dây chuyền và choker"],
        ["table", ["Sản phẩm", "Độ dài", "Vị trí khi đeo"], [
          ["Dây chuyền", "40 cm", "Ôm cổ, ngay trên xương quai xanh"],
          ["Dây chuyền", "45 cm", "Ngay dưới xương quai xanh"],
          ["Choker", "35 cm", "Ôm sát cổ"],
          ["Choker", "38 cm", "Ôm cổ, hơi thoáng"],
        ]],
        ["h2", "Lắc chân"],
        ["table", ["Size", "Chu vi cổ chân phù hợp"], [
          ["22 cm", "Khoảng 20 – 21 cm"],
          ["24 cm", "Khoảng 22 – 23 cm"],
        ]],
        ["tip", "Vòng Tay Dây Rút là free size, điều chỉnh được độ rộng nên rất hợp để làm quà khi chưa biết số đo. Xem thêm [hướng dẫn chọn size](about.html#size)."],
      ],
    },

    /* ---------- 8. Làm sạch bạc ---------- */
    {
      slug: "3-cach-lam-sang-trang-suc-bac-bi-xin",
      title: "3 cách làm sáng trang sức bạc bị xỉn tại nhà",
      excerpt: "Khăn lau bạc, nước ấm xà phòng hay baking soda: mỗi cách phù hợp với một loại trang sức khác nhau.",
      category: "care",
      date: "2026-10-06",
      author: "LUNORA",
      image: "assets/images/blog/blog-08.jpg",
      products: [33, 49, 23],
      content: [
        ["p", "Trang sức bạc bị xỉn không có nghĩa là hỏng. Với vài cách đơn giản tại nhà, bạn có thể lấy lại độ sáng, miễn là chọn đúng cách cho đúng loại trang sức."],
        ["h2", "Cách 1: Khăn lau bạc"],
        ["p", "Nhanh và an toàn nhất. Lau theo một chiều cho đến khi bề mặt sáng lại. Mỗi hộp LUNORA đều có kèm khăn lau bạc."],
        ["h2", "Cách 2: Nước ấm và xà phòng dịu nhẹ"],
        ["ol", [
          "Pha vài giọt xà phòng dịu nhẹ vào bát nước ấm (không dùng nước nóng).",
          "Ngâm trang sức khoảng 5 đến 10 phút.",
          "Chải nhẹ bằng bàn chải mềm, xả sạch và lau khô hoàn toàn.",
        ]],
        ["h2", "Cách 3: Baking soda cho bạc trơn"],
        ["p", "Trộn baking soda với một ít nước thành hỗn hợp sệt, thoa nhẹ lên bạc bằng khăn mềm, xả sạch và lau khô. Chỉ dùng cho món bạc trơn, không gắn đá và không phủ xi."],
        ["h2", "Những điều nên tránh"],
        ["no", [
          "Dùng kem đánh răng hoặc vật cứng chà mạnh vì dễ làm xước bề mặt.",
          "Ngâm lâu các món có đá moonstone hoặc ngọc trai.",
          "Chà mạnh món được phủ xi vì có thể làm mòn lớp xi.",
          "Cất bạc khi còn ẩm.",
        ]],
        ["tip", "Nếu bạc xỉn nhiều hoặc bạn không chắc nên dùng cách nào, hãy mang đến LUNORA: đánh bóng và làm sạch miễn phí trọn đời."],
      ],
    },

    /* ---------- 9. Khuôn mặt, dáng cổ ---------- */
    {
      slug: "chon-bong-tai-day-chuyen-hop-khuon-mat",
      title: "Chọn bông tai và dây chuyền hợp với khuôn mặt, dáng cổ",
      excerpt: "Vài gợi ý nhỏ để bạn chọn nhanh món trang sức tôn lên nét riêng của mình.",
      category: "style",
      date: "2026-09-27",
      author: "LUNORA",
      image: "assets/images/blog/blog-09.jpg",
      products: [46, 51, 22, 28],
      content: [
        ["p", "Đây chỉ là gợi ý để bạn dễ chọn, không phải quy tắc cứng. Món nào khiến bạn tự tin nhất mới là món hợp nhất."],
        ["h2", "Chọn bông tai theo khuôn mặt"],
        ["ul", [
          "**Mặt tròn:** bông tai dài thả hoặc dáng giọt lệ giúp khuôn mặt trông thanh hơn.",
          "**Mặt dài:** khuyên tròn, bông tai ôm sát tai để cân đối chiều ngang.",
          "**Mặt vuông:** đường cong mềm như giọt lệ hay trăng non làm dịu đường nét.",
          "**Mặt trái xoan:** hợp với hầu hết kiểu, bạn thoải mái lựa chọn.",
        ]],
        ["h2", "Chọn dây chuyền theo dáng cổ"],
        ["ul", [
          "**Cổ dài:** choker hoặc dây chuyền ngắn 35 đến 40 cm tôn dáng cổ.",
          "**Cổ ngắn:** dây chuyền dài hơn như 45 cm, mặt dây hình giọt hoặc trăng lưỡi liềm tạo cảm giác kéo dài.",
          "**Xương quai xanh rõ:** dây chuyền mảnh 40 cm để tôn điểm nhấn tự nhiên.",
        ]],
        ["tip", "Cách nhanh nhất là thử trước gương và chụp ảnh ở khoảng cách xa, vì bạn sẽ thấy rõ tổng thể hơn khi nhìn gần."],
      ],
    },

    /* ---------- 10. Ý nghĩa biểu tượng ---------- */
    {
      slug: "y-nghia-bieu-tuong-tren-trang-suc",
      title: "Ý nghĩa các biểu tượng trăng, sao, cỏ bốn lá trên trang sức",
      excerpt: "Mỗi họa tiết trên trang sức thường mang một ý nghĩa quen thuộc, và đó là gợi ý hay khi chọn quà.",
      category: "style",
      date: "2026-09-18",
      author: "LUNORA",
      image: "assets/images/blog/blog-10.jpg",
      products: [30, 32, 14, 10],
      content: [
        ["p", "Mỗi họa tiết trên trang sức thường gắn với một ý nghĩa quen thuộc, và đó cũng là lý do nhiều người chọn quà theo biểu tượng. Dưới đây là những ý nghĩa phổ biến."],
        ["ul", [
          "**Trăng khuyết, trăng tròn:** sự dịu dàng, bình yên và những khởi đầu mới.",
          "**Ngôi sao, sao băng:** niềm hy vọng và điều ước.",
          "**Cỏ bốn lá:** may mắn.",
          "**Lá olive:** hòa bình, bình yên.",
          "**Trái tim:** tình yêu và sự gắn kết.",
          "**Cánh thiên thần:** sự che chở.",
          "**Hai vòng đan:** sự gắn kết, trọn vẹn.",
        ]],
        ["tip", "Ý nghĩa mang tính tham khảo và có thể khác nhau theo văn hóa. Điều quan trọng nhất là món trang sức có ý nghĩa với chính người nhận."],
      ],
    },
  ];
})();