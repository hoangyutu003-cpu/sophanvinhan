
    "use strict";
    /* ================================================================
       GÓI CÁCH CHƠI MỚI (2026-12-16)
       1) 4 chỉ số = 4 năng lực có tác dụng thật trong lúc chơi
       2) Mỗi vĩ nhân 1 kỹ năng bị động + 1 chủ động lấy từ tiểu sử
       3) Thừa kế: hoàn thành một vĩ nhân, mang kỹ năng của họ sang lượt sau
       4) Quiz nuôi chỉ số / chuỗi / năng lượng / công trạng / thẻ trợ giúp
       5) sự kiện xếp kim cương xếp kim cương 8x8 (cơ chế gốc, ô = 4 chỉ số)
       Kỹ năng là cơ chế game lấy cảm hứng từ tiểu sử, không phải sự thật lịch sử.
       ================================================================ */
    const ABILITY_ON = 58, ABILITY_MASTER = 75, ABILITY_WEAK = 44, ULT_COST = 60;
    const LEGACY_KEY = "sophanvinhan_legacy_v1";
    const SKILLS = {
      hcm:{ passive:{ name:"Dân vận", desc:"Quyết định tăng Nhân Tâm được cộng thêm +2; gợi ý rẻ hơn một nửa." },
            active:{ name:"Đàm phán", unlock:2, desc:"Trong câu hỏi: lần trả lời sai đầu tiên không mất chuỗi và không mất mức điểm lần đầu. Trong chiến trận: địch ngừng đánh 2 lượt, quân ta hồi máu." } },
      thd:{ passive:{ name:"Hịch tướng sĩ", desc:"Dũng Khí từ 58: điểm Cổng Đổi Vận +15% và ô kiếm trong chiến trận mạnh hơn 15%." },
            active:{ name:"Cọc Bạch Đằng", unlock:3, desc:"Trong câu hỏi: đặt bẫy loại 2 đáp án sai. Trong chiến trận: cọc ngầm gây sát thương lớn và làm địch mất 1 lượt." } },
      hbt:{ passive:{ name:"Khí phách Mê Linh", desc:"Thưởng chuỗi trả lời đúng liên tiếp được nhân đôi." },
            active:{ name:"Phất cờ khởi nghĩa", unlock:2, desc:"Trong câu hỏi: cứu chỉ số thấp nhất +8 và nạp 15 năng lượng. Trong chiến trận: hồi máu lớn kèm phản công." } },
      qt:{ passive:{ name:"Hành quân thần tốc", desc:"Điểm tốc độ khi trả lời đúng nhanh được nhân đôi." },
            active:{ name:"Đánh nhanh thắng nhanh", unlock:3, desc:"Trong câu hỏi: cược 50 điểm để nhân đôi điểm câu này nếu đúng ngay lần đầu. Trong chiến trận: đòn thần tốc sát thương rất lớn." } },
      ltk:{ passive:{ name:"Nam quốc sơn hà", desc:"Nhân Tâm và Dũng Khí cùng từ 56: mọi lựa chọn đặc biệt giảm 6 điểm điều kiện." },
            active:{ name:"Tiên phát chế nhân", unlock:2, desc:"Trong câu hỏi: ra tay trước, loại ngay 1 đáp án sai. Trong chiến trận: đánh phủ đầu và làm địch mất 1 lượt." } }
    };
    const STAT_ABILITY = {
      tri:"Gợi ý trong câu hỏi: từ 58 được gợi ý miễn phí (kể cả mở được gợi ý ở chế độ Sử gia khi đạt 68); 45–57 phải trả công trạng hoặc nhận ít điểm hơn; từ 44 trở xuống gợi ý đắt gấp đôi. Trong chiến trận, ô sách nạp công trạng và năng lượng theo Trí Tuệ.",
      dung:"Điểm Cổng Đổi Vận nhân theo Dũng Khí (mỗi điểm trên 50 là +0,8%, dưới 50 bị trừ tương ứng), mở các lựa chọn táo bạo, và quyết định sát thương của ô kiếm trong chiến trận.",
      nhan:"Từ 58: mỗi chương có người dân trợ giúp loại 1 đáp án sai. Nhân Tâm cũng quyết định máu tối đa và lượng hồi máu của ô lúa trong chiến trận.",
      van:"Cơ hội may mắn khi trả lời đúng (nhân đôi công trạng và năng lượng nhận được), từ 62 có một lần né biến cố giữa đường trong mỗi lượt chơi, và ô xoáy nạp tuyệt chiêu nhanh hơn."
    };
    const CARDS = {
      heal:{ name:"Dân quân tiếp viện", desc:"hồi 260 máu" },
      energy:{ name:"Mưu kế", desc:"nạp 35 năng lượng" },
      strike:{ name:"Thiên thời", desc:"gây 180 sát thương" }
    };
    /* Lựa chọn đặc biệt khóa theo ngưỡng — chương 2 đến 5 của mỗi vĩ nhân */
    const SPECIAL = {
      hcm:[null,
        { stat:"tri", req:56, t:"Tận dụng mọi giờ nghỉ trên tàu để học tiếng Pháp và ghi chép những điều mắt thấy tai nghe.", d:{tri:6,van:3}, r:"Cuốn sổ tay của người phụ bếp dày lên từng ngày — vốn hiểu biết ấy theo ông suốt ba mươi năm bôn ba." },
        { stat:"nhan", req:60, t:"Tập hợp những người Việt xa xứ ở Paris, giúp họ học chữ và hiểu chuyện quê nhà.", d:{nhan:6,tri:3}, r:"Cộng đồng người Việt ở Pháp trở thành điểm tựa của phong trào yêu nước nơi đất khách." },
        { stat:"tri", req:64, t:"Tự tay biên soạn tài liệu và trực tiếp huấn luyện lớp cán bộ đầu tiên ở Pác Bó.", d:{tri:6,dung:3}, r:"Những lớp huấn luyện trong hang núi đã đào tạo hạt giống cán bộ cho cách mạng cả nước." },
        { stat:"nhan", req:68, t:"Đi tận cơ sở, ăn ở và lắng nghe người dân trước mọi quyết định lớn.", d:{nhan:7,van:2}, r:"Lối sống gần dân, hiểu dân trở thành nét đẹp được nhắc mãi về vị lãnh tụ." }],
      thd:[null,
        { stat:"dung", req:56, t:"Xin dẫn quân ra mặt trận Đông Bộ Đầu, trực tiếp đối đầu quân Mông Cổ.", d:{dung:6,van:3}, r:"Người tướng trẻ nhà Trần lập công ngay trong lần đầu đất nước đối mặt đế quốc Mông Cổ." },
        { stat:"tri", req:60, t:"Thực hiện kế “vườn không nhà trống”: sơ tán dân, cất giấu lương thảo, không để địch cướp được gì.", d:{tri:6,nhan:3}, r:"Quân Nguyên vào Thăng Long chỉ thấy một kinh đô trống rỗng — càng ở lâu càng đói và mỏi." },
        { stat:"tri", req:64, t:"Tính đúng con nước thủy triều, bố trí bãi cọc ngầm trên sông Bạch Đằng.", d:{tri:6,dung:4}, r:"Khi nước rút, hàng cọc lim bịt sắt hiện ra — đoàn thuyền của Ô Mã Nhi không còn đường thoát." },
        { stat:"nhan", req:68, t:"Dặn lại hậu thế: “Khoan thư sức dân để làm kế sâu rễ bền gốc.”", d:{nhan:7,tri:2}, r:"Lời dặn cuối đời của Hưng Đạo Vương thành bài học trị nước cho nhiều thế hệ." }],
      hbt:[null,
        { stat:"dung", req:56, t:"Lặng lẽ liên lạc các Lạc tướng, chuẩn bị cho ngày phất cờ.", d:{dung:6,nhan:3}, r:"Mạng lưới các thủ lĩnh địa phương sẵn sàng — chỉ chờ thời cơ." },
        { stat:"nhan", req:60, t:"Hiệu triệu nhân dân khắp các quận huyện cùng đứng lên, không phân biệt sang hèn.", d:{nhan:6,dung:3}, r:"Nghĩa quân lớn nhanh như sóng: người người theo về dưới lá cờ Mê Linh." },
        { stat:"tri", req:64, t:"Sắp xếp việc nước ở đô Mê Linh: xá thuế, cử người cai quản các vùng mới giành được.", d:{tri:6,nhan:3}, r:"Nền độc lập non trẻ được tổ chức lại, dân được xá thuế hai năm." },
        { stat:"dung", req:68, t:"Giữ vững đội hình ở Cấm Khê, che chở cho nghĩa quân rút lui.", d:{dung:7,nhan:2}, r:"Khí phách của hai bà trong những ngày khó khăn nhất được sử sách và đền miếu ghi nhớ mãi." }],
      qt:[null,
        { stat:"tri", req:56, t:"Giấu quân mai phục hai bờ Rạch Gầm — Xoài Mút, chờ đúng lúc nước lên mới đánh.", d:{tri:6,dung:3}, r:"Đoàn thuyền quân Xiêm lọt vào ổ mai phục và tan vỡ chỉ trong một trận." },
        { stat:"dung", req:60, t:"Hành quân không nghỉ ra Bắc, đánh nhanh đến mức đối phương không kịp trở tay.", d:{dung:6,van:3}, r:"Tốc độ Tây Sơn trở thành nỗi kinh hoàng của mọi đối thủ thời bấy giờ." },
        { stat:"dung", req:64, t:"Cho quân ăn Tết sớm rồi hành quân thần tốc, mở màn tấn công đúng đêm giao thừa.", d:{dung:7,van:3}, r:"Chỉ trong năm ngày Tết Kỷ Dậu, Thăng Long được giải phóng." },
        { stat:"tri", req:68, t:"Đưa chữ Nôm vào chiếu chỉ và thi cử, lập Viện Sùng chính dịch sách.", d:{tri:7,nhan:2}, r:"Vị vua áo vải để lại dấu ấn văn hóa lớn: đề cao tiếng nói và chữ viết của dân tộc." }],
      ltk:[null,
        { stat:"dung", req:56, t:"Tự mình dẫn quân giữ biên giới phía Nam, lập công trong chiến dịch năm 1069.", d:{dung:6,van:3}, r:"Uy danh của Lý Thường Kiệt vang khắp triều đình từ những chiến công đầu tiên." },
        { stat:"tri", req:60, t:"Chủ trương “tiên phát chế nhân”: đánh phủ đầu các căn cứ Ung, Khâm, Liêm châu.", d:{tri:6,dung:4}, r:"Kế hoạch xâm lược của nhà Tống bị phá vỡ ngay từ trong trứng nước, chậm lại hơn một năm." },
        { stat:"nhan", req:64, t:"Sau phòng tuyến Như Nguyệt, chủ động giảng hòa để quân dân hai bên bớt đổ máu.", d:{nhan:6,tri:3}, r:"Thắng mà vẫn giữ được hòa hiếu — nét ứng xử được hậu thế ca ngợi của vị Thái úy." },
        { stat:"tri", req:68, t:"Truyền lại kinh nghiệm giữ nước cho lớp tướng lĩnh trẻ của triều Lý.", d:{tri:7,nhan:2}, r:"Bài học “Nam quốc sơn hà” và phòng tuyến Như Nguyệt sống tiếp trong nhiều thế hệ." }]
    };
    /* Chiến trận / thử thách cao trào từng chương: [tên trận, đối thủ riêng, ghi chú].
       Mỗi chương có đúng một đối thủ hoặc thử thách gắn với giai đoạn lịch sử ấy;
       chương học tập và thuyết trình cũng có tên, hình và lời thoại riêng. */
    const BATTLES = {
      hcm:[
        ["Lớp học và gánh sưu thuế","Gánh sưu thuế xứ Nghệ","Thử thách mô phỏng những năm tháng cơ cực ở quê nhà — không phải một trận đánh có thật."],
        ["Con tàu năm 1911","Biển lớn trên tàu Amiral Latouche-Tréville","Thử thách mô phỏng chuyến ra đi từ bến Nhà Rồng với hai bàn tay trắng."],
        ["Tiếng nói ở Versailles","Hội nghị Versailles 1919","Bản Yêu sách của nhân dân An Nam không được Hội nghị Versailles chấp nhận; mục tiêu của mini-game là đưa tiếng nói ấy tới dư luận, không thay đổi sự thật lịch sử."],
        ["Pác Bó — Mùa thu 1945","Bộ máy phát xít Nhật và chính quyền tay sai","Mô phỏng thời cơ Tổng khởi nghĩa tháng Tám năm 1945."],
        ["Bảo vệ nền độc lập non trẻ","Quân viễn chinh Pháp trở lại","Mô phỏng cuộc kháng chiến chống Pháp trở lại sau năm 1945, trong chương bao quát những năm 1945–1969."]],
      thd:[
        ["Gác thù nhà, lo việc nước","Mối hận của Trần Liễu","Thử thách mô phỏng việc Trần Quốc Tuấn gác thù nhà vì việc nước."],
        ["Đông Bộ Đầu 1258","Ngột Lương Hợp Thai và quân Mông Cổ","Mô phỏng cuộc kháng chiến chống Mông Cổ lần thứ nhất năm 1258."],
        ["Kháng Nguyên 1285","Thoát Hoan và đại quân Nguyên","Mô phỏng cuộc kháng chiến lần thứ hai, từ biên giới về sông Hồng."],
        ["Bạch Đằng 1288","Ô Mã Nhi trên sông Bạch Đằng","Mô phỏng trận Bạch Đằng năm 1288 với bãi cọc ngầm và thủy triều."],
        ["Vạn Kiếp — Truyền binh thư","Binh thư yếu lược ở Vạn Kiếp","Thử thách mô phỏng những năm cuối đời tổng kết và truyền lại nghệ thuật quân sự."]],
      hbt:[
        ["Mê Linh dưới ách đô hộ","Bộ máy đô hộ nhà Hán ở Mê Linh","Thử thách mô phỏng tuổi trẻ của hai chị em họ Trưng dưới ách đô hộ."],
        ["Nợ nước thù nhà","Thái thú Tô Định","Mô phỏng biến cố Thi Sách bị sát hại, thôi thúc cuộc khởi nghĩa."],
        ["Khởi nghĩa Mê Linh năm 40","Quân Hán giữ Luy Lâu","Mô phỏng cuộc khởi nghĩa mùa xuân năm 40, đánh đuổi Tô Định và giành lại 65 thành lũy."],
        ["Dựng đô Mê Linh","Sức ép tái chiếm của nhà Đông Hán","Mô phỏng những năm Trưng Vương dựng nước và giữ nền độc lập non trẻ ở Mê Linh."],
        ["Cấm Khê — Hát Giang","Mã Viện và đạo quân viễn chinh","Trong lịch sử, nghĩa quân thất thế trước đại quân Mã Viện. Mini-game chỉ mô phỏng việc giữ vững đội hình — kết quả chơi không thay đổi sự thật ấy."]],
      qt:[
        ["Ngọn lửa Tây Sơn năm 1771","Quyền thần Trương Phúc Loan","Thử thách mô phỏng buổi đầu phong trào Tây Sơn chống bộ máy chúa Nguyễn nhũng nhiễu."],
        ["Rạch Gầm — Xoài Mút 1785","Chiêu Tăng và thủy quân Xiêm","Mô phỏng trận mai phục trên sông Tiền năm 1785."],
        ["Ra Bắc năm 1786","Chúa Trịnh Khải và quân Trịnh","Mô phỏng cuộc hành quân thần tốc ra Thăng Long với danh nghĩa phù Lê diệt Trịnh."],
        ["Ngọc Hồi — Đống Đa 1789","Tôn Sĩ Nghị và quân Thanh","Mô phỏng chiến dịch đại phá quân Thanh Tết Kỷ Dậu 1789."],
        ["Cải cách Phú Xuân","Công cuộc cải cách còn dang dở","Thử thách mô phỏng những cải cách của vua Quang Trung từ năm 1789 đến 1792."]],
      ltk:[
        ["Thăng Long thuở trẻ","Kỷ cương chốn cung đình triều Lý","Thử thách mô phỏng những năm đầu làm quan của Ngô Tuấn."],
        ["Giữ biên phía Nam 1069","Chế Củ và quân Chiêm Thành","Mô phỏng chiến dịch năm 1069 ở biên giới phía Nam."],
        ["Ung Châu 1075","Tô Giám giữ thành Ung Châu","Mô phỏng cuộc tập kích “tiên phát chế nhân” vào Khâm, Liêm và Ung châu."],
        ["Phòng tuyến Như Nguyệt 1077","Quách Quỳ và đại quân Tống","Mô phỏng phòng tuyến sông Như Nguyệt và bài thơ thần “Nam quốc sơn hà”."],
        ["Nam quốc sơn hà","Ba mươi năm giữ vững độc lập","Thử thách mô phỏng gần ba thập kỷ Lý Thường Kiệt phò tá triều Lý sau kháng chiến."]]
    };
    /* Hình, máu, sức phản công và lời thoại riêng của 25 đối thủ. Máu tăng dần
       theo chương trong từng nhân vật; đối thủ chương 5 luôn là thử thách lớn nhất.
       Lời thoại là hư cấu phục vụ trò chơi, không phải trích dẫn lịch sử. */
    const OPPONENTS = {
      hcm:[
        { art:"nghe-tax", hp:1700, atk:0, win:"Vượt qua gánh nặng!",
          intro:"Ở xứ Nghệ cuối thế kỷ XIX, cậu bé Nguyễn Sinh Cung sớm chứng kiến cảnh dân phu và sưu thuế đè nặng lên làng quê.",
          hit:"Sổ sưu còn dày, nhưng ý chí học hỏi không chịu cúi đầu!",
          lose:"Gánh nặng quê nhà trở thành câu hỏi lớn theo người thiếu niên suốt hành trình." },
        { art:"steamship", hp:2100, atk:0, win:"Con tàu ra khơi!",
          intro:"Ngày 5/6/1911, Nguyễn Tất Thành với tên Văn Ba làm phụ bếp trên tàu Amiral Latouche-Tréville rời bến Nhà Rồng.",
          hit:"Sóng lớn và ca bếp dài không dập được khát vọng đi xem thế giới.",
          lose:"Con tàu khuất dần sau đường chân trời; hành trình ba mươi năm đã bắt đầu." },
        { art:"versailles", hp:2550, atk:78, win:"Tiếng nói vang xa!",
          intro:"Năm 1919, bản Yêu sách của nhân dân An Nam được gửi tới Hội nghị Versailles nhưng không được các nước thắng trận chấp nhận.",
          hit:"Cánh cửa hội nghị vẫn khép, nhưng tiếng nói An Nam đã vang ra ngoài.",
          lose:"Yêu sách không được thông qua; người thanh niên hiểu rõ hơn con đường phải tự mình mở lấy." },
        { art:"japan-post", hp:3000, atk:98, win:"Thời cơ đã đến!",
          intro:"Sau cuộc đảo chính ngày 9/3/1945, Nhật nắm quyền ở Đông Dương giữa nạn đói khủng khiếp; Việt Minh chuẩn bị chớp thời cơ tháng Tám.",
          hit:"Bộ máy cai trị rệu rã, lòng dân đang ngả về Việt Minh!",
          lose:"Thời cơ tháng Tám mở ra; chính quyền tay sai không còn đứng vững." },
        { art:"french-expedition", hp:3350, atk:118, win:"Giữ vững độc lập!",
          intro:"Sau Tuyên ngôn Độc lập, quân Pháp trở lại Đông Dương, buộc Việt Nam bước vào cuộc kháng chiến trường kỳ bảo vệ nền độc lập.",
          hit:"Đồn bốt có thể mọc lên, nhưng lòng dân không bị chiếm đóng!",
          lose:"Nền độc lập non trẻ vẫn đứng vững qua những năm tháng chiến tranh." }],
      thd:[
        { art:"tran-lieu", hp:1900, atk:64, win:"Gác thù nhà!",
          intro:"Trần Liễu ôm mối hận với triều đình và trăn trối con rửa hận; Trần Quốc Tuấn phải chọn giữa thù nhà và vận nước.",
          hit:"Thù riêng chưa nguôi, nhưng bờ cõi đang cần một nhà Trần đoàn kết.",
          lose:"Mối hận được gác lại; giang sơn đặt lên trên tình riêng." },
        { art:"ngot-luong", hp:2300, atk:84, win:"Đông Bộ Đầu thắng lớn!",
          intro:"Năm 1258, Ngột Lương Hợp Thai đưa quân Mông Cổ vào Đại Việt, nhưng bị quân Trần phản công ở Đông Bộ Đầu.",
          hit:"Kỵ binh thảo nguyên bắt đầu sa lầy giữa sông nước Đại Việt!",
          lose:"Đoàn quân bách thắng phải rút khỏi Thăng Long." },
        { art:"thoat-hoan", hp:2750, atk:104, win:"Tổng phản công!",
          intro:"Năm 1285, Thoát Hoan chỉ huy đại quân Nguyên xâm lược; nhà Trần rút lui chiến lược rồi tổng phản công.",
          hit:"Thăng Long trống rỗng, lương thảo cạn dần — thế trận đang đảo chiều!",
          lose:"Thoát Hoan tháo chạy; cuộc xâm lược lần thứ hai sụp đổ." },
        { art:"o-ma-nhi", hp:3200, atk:122, win:"Bạch Đằng dậy sóng!",
          intro:"Năm 1288, đoàn thuyền của Ô Mã Nhi lọt vào bãi cọc Bạch Đằng đúng lúc thủy triều rút.",
          hit:"Nước đang rút... những mũi cọc đã hiện dưới đáy thuyền!",
          lose:"Ô Mã Nhi bị bắt; Bạch Đằng khép lại ba lần kháng Nguyên." },
        { art:"binh-thu", hp:3550, atk:0, win:"Binh thư hoàn thành!",
          intro:"Ở Vạn Kiếp, Trần Hưng Đạo tổng kết kinh nghiệm trận mạc trong Binh thư yếu lược để truyền cho hậu thế.",
          hit:"Mỗi trang binh thư là một trận đánh được sống lại.",
          lose:"Binh thư hoàn thành: lấy dân làm gốc, biết chờ đúng thời cơ." }],
      hbt:[
        { art:"han-me-linh", hp:1650, atk:0, win:"Hào kiệt quy tụ!",
          intro:"Mê Linh đầu thế kỷ I nằm dưới ách đô hộ nhà Hán; hai chị em họ Trưng lớn lên giữa thuế khóa và bất công.",
          hit:"Sổ thuế còn đó, nhưng hào kiệt Mê Linh đã bắt đầu quy tụ.",
          lose:"Uy tín của hai chị em lan khắp vùng, chờ ngày phất cờ." },
        { art:"to-dinh", hp:2050, atk:76, win:"Sẵn sàng phất cờ!",
          intro:"Thái thú Tô Định cai trị tham tàn và giết Thi Sách, chồng của Trưng Trắc, làm bùng lên nợ nước thù nhà.",
          hit:"Các Lạc tướng không còn im lặng trước ách cai trị này!",
          lose:"Lời hiệu triệu đã sẵn sàng; Mê Linh chờ buổi tế cờ." },
        { art:"luy-lau", hp:2450, atk:96, win:"Giành lại Luy Lâu!",
          intro:"Mùa xuân năm 40, nghĩa quân Mê Linh đánh đuổi Tô Định và giành lại 65 thành lũy từ tay nhà Hán.",
          hit:"Cờ nghĩa quân đã tới Luy Lâu — thành trì bắt đầu lung lay!",
          lose:"Luy Lâu thất thủ; Tô Định phải trốn chạy về nước." },
        { art:"dong-han", hp:2900, atk:110, win:"Giữ vững Mê Linh!",
          intro:"Trưng Trắc xưng vương, đóng đô ở Mê Linh và xá thuế cho dân, trong khi nhà Đông Hán chuẩn bị tái chiếm.",
          hit:"Đô Mê Linh vẫn đứng vững, lòng dân vẫn hướng về Trưng Vương.",
          lose:"Nền độc lập non trẻ được giữ gìn thêm một mùa nữa." },
        { art:"ma-vien", hp:3300, atk:126, win:"Giữ vững đội hình!",
          intro:"Năm 42–43, Mã Viện mang đại quân sang đàn áp; nghĩa quân chiến đấu dũng cảm nhưng cuối cùng thất thế ở Hát Giang.",
          hit:"Đại quân áp đảo, nhưng đội hình Mê Linh vẫn chưa tan!",
          lose:"Mini-game khép lại ở việc giữ vững đội hình; trong lịch sử, Hai Bà hy sinh và khí tiết còn mãi." }],
      qt:[
        { art:"truong-phuc-loan", hp:1900, atk:66, win:"Ngọn lửa Tây Sơn!",
          intro:"Năm 1771, phong trào Tây Sơn bùng lên chống quyền thần Trương Phúc Loan và bộ máy chúa Nguyễn nhũng nhiễu.",
          hit:"Dân nghèo đang theo về ngọn cờ Tây Sơn!",
          lose:"Ngọn lửa Tây Sơn đã cháy lên từ Bình Định." },
        { art:"chieu-tang", hp:2300, atk:88, win:"Đại thắng sông Tiền!",
          intro:"Năm 1785, Nguyễn Huệ mai phục thủy quân Xiêm của Chiêu Tăng trên sông Tiền, ở Rạch Gầm — Xoài Mút.",
          hit:"Hai bờ sông đồng loạt nổ pháo — đoàn thuyền Xiêm đã lọt ổ phục kích!",
          lose:"Thủy quân Xiêm tan vỡ trên sông Tiền." },
        { art:"trinh-khai", hp:2750, atk:106, win:"Diệt Trịnh, phù Lê!",
          intro:"Năm 1786, quân Tây Sơn ra Bắc với danh nghĩa phù Lê diệt Trịnh, lật đổ chính quyền của chúa Trịnh Khải.",
          hit:"Thăng Long rung chuyển; phủ chúa Trịnh không còn giữ được thế cờ!",
          lose:"Chính quyền chúa Trịnh sụp đổ sau hơn hai thế kỷ thao túng triều Lê." },
        { art:"ton-si-nghi", hp:3200, atk:124, win:"Đại phá quân Thanh!",
          intro:"Tết Kỷ Dậu 1789, Quang Trung hành quân thần tốc, đại phá quân Thanh của Tôn Sĩ Nghị ở Ngọc Hồi — Đống Đa.",
          hit:"Voi chiến và hỏa hổ đã tới trước đồn — quân Thanh trở tay không kịp!",
          lose:"Tôn Sĩ Nghị tháo chạy; Thăng Long được giải phóng trong mùa xuân Kỷ Dậu." },
        { art:"phu-xuan", hp:3550, atk:0, win:"Dựng nước Phú Xuân!",
          intro:"Từ năm 1789, Quang Trung khuyến nông, mở thông thương, chấn hưng giáo dục và đề cao chữ Nôm, nhưng mất sớm năm 1792.",
          hit:"Chiếu khuyến nông và chữ Nôm đang đi vào đời sống.",
          lose:"Cải cách còn dang dở, nhưng khát vọng dựng nước vẫn sáng rõ." }],
      ltk:[
        { art:"ly-court", hp:1750, atk:0, win:"Vững bước quan trường!",
          intro:"Ngô Tuấn vào cung từ trẻ dưới triều Lý, rèn mình giữa kỷ cương, lễ nghi và việc nước ở Thăng Long.",
          hit:"Từng việc nhỏ trong triều đều là một bài học giữ nước.",
          lose:"Người quan trẻ dần trở thành trụ cột của triều Lý." },
        { art:"che-cu", hp:2200, atk:84, win:"Yên bờ cõi phía Nam!",
          intro:"Năm 1069, Lý Thánh Tông thân chinh đánh Chiêm Thành; Lý Thường Kiệt lập công lớn, vua Chiêm Chế Củ bị bắt.",
          hit:"Biên giới phía Nam không còn là nơi quân Chiêm tùy ý quấy nhiễu!",
          lose:"Chế Củ bị bắt; biên cương phía Nam yên ổn trở lại." },
        { art:"to-giam", hp:2650, atk:104, win:"Phá căn cứ Ung Châu!",
          intro:"Cuối năm 1075, Lý Thường Kiệt đánh phủ đầu Khâm, Liêm và Ung châu; Tô Giám cố thủ Ung Châu trước quân Đại Việt.",
          hit:"Căn cứ hậu cần của nhà Tống đang bị phá vỡ ngay từ đầu!",
          lose:"Ung Châu thất thủ; kế hoạch xâm lược của nhà Tống bị chậm lại." },
        { art:"quach-quy", hp:3100, atk:120, win:"Giữ vững Như Nguyệt!",
          intro:"Cuối năm 1076, Quách Quỳ đưa đại quân Tống tới sông Như Nguyệt nhưng bị phòng tuyến của Lý Thường Kiệt chặn đứng.",
          hit:"Sông Như Nguyệt vẫn là bức tường không thể vượt qua!",
          lose:"Quân Tống chấp nhận giảng hòa và rút lui; Nam quốc sơn hà còn vang mãi." },
        { art:"nam-quoc", hp:3500, atk:0, win:"Nam quốc sơn hà!",
          intro:"Sau kháng chiến, Lý Thường Kiệt làm Thái úy gần ba thập kỷ, giữ nền độc lập cho tới khi qua đời năm 1105.",
          hit:"Giữ nước không chỉ là một trận đánh, mà là việc của cả một đời.",
          lose:"Di sản còn lại là nền độc lập vững chắc và bài thơ thần sông núi phương Nam." }]
    };
    /* Tuyệt chiêu riêng của từng đối thủ. Tên chiêu là cơ chế game lấy cảm hứng
       từ nhân vật và giai đoạn, không phải tên gọi hay trích dẫn lịch sử. */
    const OPPONENT_SKILLS = {
      "nghe-tax":{ name:"Sổ sưu đè nặng", color:"#d9ab3c" },
      "steamship":{ name:"Sóng dữ viễn dương", color:"#4fd2ff" },
      "versailles":{ name:"Gạt yêu sách khỏi nghị trình", color:"#8fb6ff" },
      "japan-post":{ name:"Thiết quân luật Đông Dương", color:"#c9c27a" },
      "french-expedition":{ name:"Tái chiếm bằng hỏa lực", color:"#ff7a3c" },
      "tran-lieu":{ name:"Lời trăn trối rửa hận", color:"#d09aff" },
      "ngot-luong":{ name:"Kỵ binh thảo nguyên xung phong", color:"#ff9a5c" },
      "thoat-hoan":{ name:"Đại quân Nguyên vây hãm", color:"#ff6b5c" },
      "o-ma-nhi":{ name:"Thuyền chiến xung phong", color:"#4fd2ff" },
      "binh-thu":{ name:"Thiên biến trận đồ", color:"#7cc9ff" },
      "han-me-linh":{ name:"Ách đô hộ siết chặt", color:"#b8c4d8" },
      "to-dinh":{ name:"Cai trị tham tàn", color:"#ff7a5c" },
      "luy-lau":{ name:"Thành cao hào sâu", color:"#d9ab3c" },
      "dong-han":{ name:"Chiếu lệnh tái chiếm", color:"#d09aff" },
      "ma-vien":{ name:"Đạo quân viễn chinh", color:"#ff4b3f" },
      "truong-phuc-loan":{ name:"Quyền thần lũng đoạn", color:"#e0aaff" },
      "chieu-tang":{ name:"Thủy quân Xiêm nã pháo", color:"#ffd873" },
      "trinh-khai":{ name:"Phủ chúa điều binh", color:"#8fb6ff" },
      "ton-si-nghi":{ name:"Đại quân áp cảnh", color:"#ff6b5c" },
      "phu-xuan":{ name:"Trăm mối cải cách", color:"#7fe08a" },
      "ly-court":{ name:"Kỷ cương cung đình", color:"#ffd873" },
      "che-cu":{ name:"Tượng binh Chiêm Thành", color:"#ffb03a" },
      "to-giam":{ name:"Ung Châu cố thủ", color:"#b8c4d8" },
      "quach-quy":{ name:"Vạn tiễn tề phát", color:"#ffe9b0" },
      "nam-quoc":{ name:"Ba mươi năm giữ nước", color:"#7cc9ff" }
    };
    /* Máu và sát thương gốc trong OPPONENTS đã tăng theo chương, nên ở đây
       KHÔNG nhân thêm hệ số chương lên nữa (bản trước nhân hai lần: chương 5
       máu ×1,5 và sát thương ×1,42 chồng lên số gốc đã cao nhất, xếp hụt
       2 lần là đối thủ đầy tuyệt chiêu). Chương đầu được giảm nhẹ để làm
       quen, học tập giảm thêm vì bị giới hạn số lượt; mọi chỉ số chỉ tăng
       rất nhẹ theo cấp XP. Cân bằng theo mô phỏng bàn 8x8: sát thương trung
       bình mỗi lượt khoảng 200 (chiến trận), 330 (học tập), 380 (đàm phán). */
    function battleDifficultyFor(foe, chapterIdx, mode, playerLevel){
      const level = playerLevel || (xpLevel(loadBMeta().xp || 0) + 1);
      const bonus = Math.max(0, level - 1), ch = Math.max(0, Math.min(4, chapterIdx));
      const hpScale = (mode === "study" ? [.75, .8, .85, .9, .92] : [.85, .9, .95, 1, 1])[ch];
      const atkBase = mode === "study" ? 12 + ch * 7 : (foe.atk || 62 + ch * 14);
      return {
        chapter:ch + 1, playerLevel:level,
        hp:Math.round(foe.hp * hpScale * (1 + bonus * .012) / 10) * 10,
        atk:Math.round(atkBase * (1 + bonus * .015)),
        energyGain:8 + ch * 2 + Math.floor(bonus / 3),
        missBonus:10 + ch * 2 + Math.floor(bonus / 3),
        ultDamage:mode === "study" ? 0 : Math.round((atkBase * 1.6 + 15) * (1 + bonus * .015)),
        doubt:55 + ch * 25 + bonus * 3,
        normalTiles:1 + Math.floor(ch / 2),
        ultTiles:3 + ch,
        ultTurns:ch >= 4 ? 3 : 2
      };
    }
    function skillOf(id){ return SKILLS[id]; }
    function legacyUnlocked(id){
      const g = loadGallery(); const e = g[id];
      return !!(e && Array.isArray(e.endings) && e.endings.length);
    }
    function loadLegacySel(){ try{ return JSON.parse(localStorage.getItem(LEGACY_KEY)) || {}; }catch(e){ return {}; } }
    function setLegacySel(id){ try{ localStorage.setItem(LEGACY_KEY, JSON.stringify({ selected:id || null })); }catch(e){} }
    function validLegacyFor(charId){
      const id = loadLegacySel().selected;
      return (id && id !== charId && SKILLS[id] && legacyUnlocked(id)) ? id : null;
    }
    function ensureRunExtras(r){
      if(!r) return r;
      if(typeof r.merit !== "number") r.merit = 20;
      if(typeof r.energy !== "number") r.energy = 20;
      if(typeof r.streak !== "number") r.streak = 0;
      if(!r.cards || typeof r.cards !== "object") r.cards = {};
      if(!Array.isArray(r.battleWins)) r.battleWins = [];
      if(r.legacyId && (!SKILLS[r.legacyId] || r.legacyId === r.charId)) r.legacyId = null;
      if(typeof initRunWallet === "function") initRunWallet(r);
      return r;
    }
    function addStat(k, n){ S.stats[k] = clamp(S.stats[k] + n, 0, 100); }
    function addEnergy(n){ S.energy = clamp((S.energy || 0) + n, 0, 100); }
    function cardsTotal(){ return Object.keys(CARDS).reduce((a,k)=>a + ((S.cards && S.cards[k]) || 0), 0); }
    function skillsHTML(c, compact){
      const sk = SKILLS[c.id]; if(!sk) return "";
      return '<div class="skill-box"><h4>Kỹ năng theo tiểu sử</h4>'
        + '<div class="skill-line"><span class="skill-tag">Bị động</span><span><b>' + sk.passive.name + ':</b> ' + sk.passive.desc + '</span></div>'
        + '<div class="skill-line"><span class="skill-tag active">Chủ động</span><span><b>' + sk.active.name + '</b> (mở ở chương ' + (sk.active.unlock + 1) + '): ' + sk.active.desc + '</span></div>'
        + (compact ? '' : '<div class="skill-note">Kỹ năng là cơ chế game lấy cảm hứng từ tiểu sử, không phải sự thật lịch sử. Hoàn thành trọn 5 chương của ' + c.name + ' để mở “' + sk.active.name + '” vào kho kỹ năng thừa kế.</div>')
        + '</div>';
    }
    function legacyGridHTML(currentCharId, selectable){
      return '<div class="legacy-grid">' + CHARACTERS.map(c=>{
        const sk = SKILLS[c.id], un = legacyUnlocked(c.id);
        const sel = loadLegacySel().selected === c.id;
        let btn = "";
        if(selectable && un && c.id !== currentCharId){
          btn = sel ? '<button class="btn small gold" type="button" data-legacy-pick="">Đang mang theo — bấm để bỏ</button>'
                    : '<button class="btn small" type="button" data-legacy-pick="' + c.id + '">Mang theo kỹ năng này</button>';
        }
        return '<div class="legacy-card ' + (un ? "unlocked" : "locked") + '">'
          + '<span class="lstate">' + (un ? "✓ Đã mở thừa kế" : "Khóa — hoàn thành " + c.name) + '</span>'
          + '<b>' + sk.active.name + '</b> — của ' + c.name + '<br/>' + sk.active.desc
          + (c.id === currentCharId ? '<br/><i>Đây là kỹ năng của nhân vật đang chọn.</i>' : '')
          + btn + '</div>';
      }).join("") + '</div>';
    }
    function legacyPanelHTML(currentCharId, selectable){
      const n = CHARACTERS.filter(c=>legacyUnlocked(c.id)).length;
      return '<section class="legacy-panel"><h3>Kho kỹ năng thừa kế (' + n + '/5)</h3>'
        + '<p>Chơi hết 5 chương của một vĩ nhân và mở được kết thúc, kỹ năng chủ động của người đó sẽ vào kho thừa kế lưu bền trên máy này. Ở lượt chơi sau với nhân vật khác, bạn được chọn mang theo <b>1 kỹ năng thừa kế</b> dùng thêm bên cạnh kỹ năng của nhân vật đang chơi — mỗi chương dùng 1 lần, như kỹ năng chủ động thường.</p>'
        + legacyGridHTML(currentCharId, selectable) + '</section>';
    }
    function bindLegacyPicks(root, rerender){
      root.querySelectorAll("[data-legacy-pick]").forEach(b=>b.addEventListener("click", ()=>{
        setLegacySel(b.dataset.legacyPick || null); rerender();
      }));
    }

    /* ---------- HUD: công trạng, năng lượng, chuỗi, kỹ năng, huy hiệu chỉ số ---------- */
    const _origCloseC = closeModal;
    closeModal = function(){ const m = $("#modal"); if(m) m.classList.remove("battle-modal"); _origCloseC(); };
    const _origHudC = renderHUD;
    renderHUD = function(){
      ensureRunExtras(S);
      _origHudC();
      const hud = $("#hud"); if(!hud || !S) return;
      hud.querySelectorAll(".stats .stat").forEach((el, i)=>{
        const k = STAT_KEYS[i], v = S.stats[k];
        el.title = "Bấm để xem " + STAT_NAMES[k] + " đang làm gì cho bạn";
        if(v >= ABILITY_MASTER) el.insertAdjacentHTML("beforeend", '<span class="ability-badge master">★ Tinh thông</span>');
        else if(v >= ABILITY_ON) el.insertAdjacentHTML("beforeend", '<span class="ability-badge">Năng lực đang bật</span>');
        else if(v <= ABILITY_WEAK) el.insertAdjacentHTML("beforeend", '<span class="ability-badge weak">Đang suy yếu</span>');
        el.addEventListener("click", ()=>{
          if(modalOpen) return;
          openModal('<span class="kicker">Chỉ số là năng lực</span><h3>' + STAT_NAMES[k] + ' — ' + S.stats[k] + '</h3>'
            + '<p class="ink">' + STAT_ABILITY[k] + '</p>'
            + '<p>Năng lực bật rõ từ <b>' + ABILITY_ON + '</b>, đạt huy hiệu Tinh thông ở <b>' + ABILITY_MASTER + '</b>; từ <b>' + ABILITY_WEAK + '</b> trở xuống sẽ bị thiệt nhẹ nhưng không bao giờ thua game. Trả lời đúng câu hỏi cũng nuôi chỉ số liên quan, nên quiz — chỉ số — kỹ năng — chiến trận là một vòng khép kín.</p>'
            + '<div class="foot"><button class="btn primary" id="stat-close">Đã hiểu</button></div>');
          $("#stat-close").addEventListener("click", closeModal);
        });
      });
      const sk = SKILLS[S.charId];
      const ownState = S.chapterIdx < sk.active.unlock ? ("mở ở chương " + (sk.active.unlock + 1))
        : (S.skillUsedChapter === S.chapterIdx ? "đã dùng chương này" : "sẵn sàng");
      const leg = S.legacyId ? SKILLS[S.legacyId] : null;
      const div = document.createElement("div");
      div.className = "hud-extra";
      div.innerHTML = '<span class="res-chip" title="Tiêu để mua gợi ý, hồi máu hoặc thêm lượt trong chiến trận">Xu công trạng: ' + S.merit + '</span>'
        + '<span class="res-chip" title="Nạp từ câu trả lời đúng và ô xoáy; tuyệt chiêu cần ' + ULT_COST + '">Năng lượng <span class="ebar"><i style="width:' + S.energy + '%"></i></span>' + S.energy + '/100</span>'
        + '<span class="res-chip">Chuỗi đúng: ' + S.streak + '</span>'
        + '<span class="res-chip">Thẻ trợ giúp: ' + cardsTotal() + '</span>'
        + '<span class="res-chip" title="' + sk.passive.desc + '">Bị động: ' + sk.passive.name + '</span>'
        + '<span class="res-chip" title="' + sk.active.desc + '">Chủ động: ' + sk.active.name + ' (' + ownState + ')</span>'
        + (leg ? '<span class="res-chip" title="' + leg.active.desc + '">Thừa kế: ' + leg.active.name + ' (' + (S.legacyUsedChapter === S.chapterIdx ? "đã dùng chương này" : "sẵn sàng") + ')</span>' : '');
      hud.appendChild(div);
    };

    /* ---------- Thẻ nhân vật, chi tiết, Bảo tàng, kết thúc ---------- */
    const _origCharsC = renderChars;
    renderChars = function(){
      _origCharsC();
      const g = $("#char-grid");
      if(g) g.querySelectorAll(".char-card").forEach((card, i)=>{
        const c = CHARACTERS[i]; if(!c) return;
        const btn = card.querySelector("[data-char]");
        if(btn) btn.insertAdjacentHTML("beforebegin", skillsHTML(c, true));
      });
      const old = $("#legacy-home-panel"); if(old) old.remove();
      if(g){
        const d = document.createElement("div"); d.id = "legacy-home-panel";
        d.innerHTML = legacyPanelHTML(null, false);
        g.parentNode.insertBefore(d, g.nextSibling);
      }
    };
    const _origDetailC = renderDetail;
    renderDetail = function(charId){
      document.querySelectorAll("#screen-detail .wrap > .hook-box").forEach(el=>el.remove());
      _origDetailC(charId);
      const c = charById(charId), box = $("#detail-box"); if(!c || !box) return;
      const old = $("#detail-skills"); if(old) old.remove();
      const d = document.createElement("div"); d.id = "detail-skills";
      d.innerHTML = skillsHTML(c, false) + legacyPanelHTML(charId, true)
        + '<p style="font-size:13px;color:var(--ink-soft);line-height:1.6">Kỹ năng thừa kế bạn chọn ở đây sẽ được mang theo khi bắt đầu một lượt chơi mới với ' + c.name + '. Lượt đang chơi dở giữ nguyên kỹ năng đã chọn lúc bắt đầu.</p>';
      box.parentNode.insertBefore(d, box.nextSibling);
      bindLegacyPicks(d, ()=>renderDetail(charId));
    };
    const _origMuseumC = renderMuseum;
    renderMuseum = function(){
      _origMuseumC();
      const box = $("#museum-box"); if(!box) return;
      const g = loadGallery();
      const battleRows = CHARACTERS.map(c=>{
        const e = g[c.id]; const w = (e && Array.isArray(e.battles)) ? e.battles : [];
        return '<div class="mrow"><span class="mlab">' + c.name + '</span><div style="font-size:14px;line-height:1.6;color:var(--ink-soft)">'
          + (w.length ? ("Đã thắng " + w.length + "/5 sự kiện xếp kim cương: " + w.map(i=>BATTLES[c.id][i][0]).join(" • ")) : "Chưa thắng sự kiện xếp kim cương nào — thua cũng không chặn tiến trình, cứ thử lại ở chương sau.")
          + '</div></div>';
      }).join("");
      box.insertAdjacentHTML("beforeend", legacyPanelHTML(null, false)
        + '<article class="museum-card"><div class="mhead"><div><h3>Sự kiện xếp kim cương đã thắng</h3>'
        + '<span class="myrs">Xếp kiếm, sách, lúa và xoáy: bốn loại ô là bốn chỉ số của bạn</span></div></div>' + battleRows + '</article>');
    };
    const _origEndingC = showEnding;
    showEnding = function(){
      const wasUnlocked = S ? legacyUnlocked(S.charId) : false;
      _origEndingC();
      if(!S) return;
      const c = curChar(), sk = SKILLS[c.id];
      const card = $("#ending-box .ending-card"); if(!card) return;
      const d = document.createElement("div");
      d.className = "hook-box"; d.style.textAlign = "left";
      d.innerHTML = (wasUnlocked
        ? "<b>Kỹ năng thừa kế “" + sk.active.name + "” đã có trong kho của bạn.</b> "
        : "<b>★ Mở khóa kỹ năng thừa kế: “" + sk.active.name + "” của " + c.name + "!</b> ")
        + "Từ giờ, khi bắt đầu lượt chơi với một vĩ nhân khác, bạn có thể chọn mang theo kỹ năng này dùng thêm mỗi chương một lần. Càng hoàn thành nhiều vĩ nhân, kho thừa kế càng dày — xem trong Bảo tàng hoặc màn chọn nhân vật.";
      const total = card.querySelector(".end-total");
      if(total) total.parentNode.insertBefore(d, total.nextSibling); else card.appendChild(d);
    };
    /* Vận Mệnh từ 62: một lần né biến cố trong mỗi lượt chơi */
    const _origIncidentC = showIncident;
    showIncident = function(incKey, done){
      _origIncidentC(incKey, done);
      if(!S || S.stats.van < 62 || S.luckUsed) return;
      const choices = $("#modal .choices"); if(!choices) return;
      const b = document.createElement("button");
      b.className = "choice special-choice"; b.type = "button";
      b.innerHTML = "Nhờ vận may xoay chuyển — né hẳn biến cố này.<span class=\"req-line\">Vận Mệnh " + S.stats.van + " • dùng 1 lần trong mỗi lượt chơi</span>";
      b.addEventListener("click", ()=>{ S.luckUsed = true; save(); done(); });
      choices.appendChild(b);
    };

    /* ---------- Cổng Quyết Định: lựa chọn đặc biệt khóa theo ngưỡng ---------- */
    openDecisionGate = function(){
      ensureRunExtras(S);
      const ch = curChapter(), g = ch.g1, c = curChar();
      const choices = g.choices.slice();
      const sp = (SPECIAL[S.charId] || [])[S.chapterIdx];
      let spReq = null, spLocked = false;
      if(sp){
        spReq = sp.req;
        if(S.charId === "ltk" && S.stats.nhan >= 56 && S.stats.dung >= 56) spReq -= 6;
        spLocked = S.stats[sp.stat] < spReq;
        choices.push(sp);
      }
      openModal('<div class="dlg-flex">' + portraitSVG(c, stageLook(c, S.chapterIdx), 0, 0, 'dec-port')
        + '<div class="dlg-main"><span class="kicker k-red">Cổng 1 — Quyết Định</span><h3>Ngã rẽ lịch sử</h3>'
        + '<p class="ink">' + g.q + '</p></div></div>'
        + '<div class="preview-stats" id="pv">' + STAT_KEYS.map(k=>barHTML(k, S.stats[k])).join("") + '</div>'
        + '<div class="pv-delta" id="pv-delta">Di chuột hoặc chạm vào một lựa chọn để xem trước 4 chỉ số sẽ thay đổi thế nào. Chỉ số không chỉ để ngắm: chúng quyết định gợi ý, điểm Đổi Vận, người trợ giúp, may mắn và sức mạnh trong sự kiện xếp kim cương.</div>'
        + '<div class="choices">' + choices.map((c2,i)=>{
            const isSp = sp && i === choices.length - 1;
            return '<button class="choice' + (isSp ? " special-choice" : "") + (isSp && spLocked ? " locked-choice" : "") + '" data-i="' + i + '"' + (isSp && spLocked ? ' disabled aria-disabled="true"' : '') + '>'
              + (isSp ? '<b>Lựa chọn đặc biệt — </b>' : '') + c2.t + warnChips(c2.d, S.stats)
              + (isSp ? '<span class="req-line">' + (spLocked
                  ? ("Khóa: cần " + STAT_NAMES[sp.stat] + " ≥ " + spReq + " (bạn đang có " + S.stats[sp.stat] + "). Chơi lại theo hướng " + STAT_NAMES[sp.stat] + " để mở lựa chọn này.")
                  : ("Đã mở nhờ " + STAT_NAMES[sp.stat] + " " + S.stats[sp.stat] + " ≥ " + spReq + " • thưởng thêm 15 công trạng và 10 năng lượng")) + '</span>' : '')
              + '</button>';
          }).join("") + '</div>'
        + '<div class="feedback" id="fb"></div><div id="gate-foot"></div>');
      const pvSet = (d)=>{
        $("#modal").querySelectorAll("#pv .stat").forEach(st=>{
          const k = st.querySelector("i").dataset.k;
          const v = clamp(S.stats[k] + (d && d[k] ? d[k] : 0), 0, 100);
          st.querySelector("i").style.width = v + "%";
          st.querySelector(".bv").textContent = v;
        });
        $("#pv-delta").innerHTML = d ? ('<b>Nếu chọn:</b> ' + deltaChips(d)) : 'Di chuột hoặc chạm vào một lựa chọn để xem trước 4 chỉ số sẽ thay đổi thế nào.';
      };
      $("#modal").querySelectorAll(".choice").forEach(btn=>{
        const idx = parseInt(btn.dataset.i, 10), c2 = choices[idx];
        if(btn.disabled) return;
        btn.addEventListener("mouseenter", ()=>pvSet(c2.d));
        btn.addEventListener("focus", ()=>pvSet(c2.d));
        btn.addEventListener("mouseleave", ()=>pvSet(null));
        btn.addEventListener("click", ()=>{
          const applied = Object.assign({}, c2.d);
          /* Bị động Dân vận: Nhân Tâm tăng nhanh hơn */
          if(S.charId === "hcm" && applied.nhan > 0) applied.nhan += 2;
          STAT_KEYS.forEach(k=>{ if(applied[k]) addStat(k, applied[k]); });
          const isSp = sp && idx === choices.length - 1;
          if(isSp){ S.merit += 15; addEnergy(10); }
          if(!Array.isArray(S.decisions)) S.decisions = [];
          S.decisions[S.chapterIdx] = { t:c2.t, r:c2.r };
          $("#modal").querySelectorAll(".choice").forEach(b=>b.disabled = true);
          btn.classList.add("right");
          pvSet(null);
          STAT_KEYS.forEach(k=>{
            const st = $("#modal").querySelector('#pv i[data-k="' + k + '"]');
            if(st){ st.style.width = S.stats[k] + "%"; st.closest(".stat").querySelector(".bv").textContent = S.stats[k]; }
          });
          $("#pv-delta").innerHTML = "";
          const fb = $("#fb");
          fb.className = "feedback resultbox show";
          fb.innerHTML = '<b>Hậu quả:</b> ' + c2.r + deltaChips(applied)
            + (isSp ? '<div class="reward-list"><span class="reward-chip">+15 công trạng</span><span class="reward-chip">+10 năng lượng</span></div>' : '')
            + (S.charId === "hcm" && c2.d.nhan > 0 ? '<p style="margin:7px 0 0;font-size:13px">Bị động <b>Dân vận</b> đã cộng thêm +2 Nhân Tâm.</p>' : '');
          $("#gate-foot").innerHTML = gateDoneContinue();
          $("#gate-next").addEventListener("click", ()=>{
            const incKey = pendingIncidentKey();
            if(incKey){ showIncident(incKey, finishGate); } else { finishGate(); }
          });
          renderHUD(); save();
        });
      });
    };

    /* ---------- Cổng hỏi đáp: phần thưởng liên kết vòng chơi ---------- */
    function quizStatFor(kind, g){
      if(kind === 2) return "van";
      const t = (g.q + " " + g.exp).toLowerCase();
      if(/quân|trận|chiến|tướng|xâm lược|phòng tuyến|cọc|khởi nghĩa|mai phục|biên giới|thuyền chiến/.test(t)) return "dung";
      if(/nhân dân|người dân|đoàn kết|sưu thuế|xá thuế|dân làng|đồng bào/.test(t)) return "nhan";
      return "tri";
    }
    openQuizGate = function(kind){
      ensureRunExtras(S);
      const ch = curChapter();
      let g = kind === 1 ? ch.g2 : ch.g3;
      if(kind === 1 && typeof QUIZ_EXTRA !== "undefined"){
        const extras = eligibleQuizExtras(S.charId, S.chapterIdx).slice();
        const pool = [ch.g2];
        for(let i = 0; i < 2 && extras.length; i++) pool.push(extras.splice(Math.floor(Math.random() * extras.length), 1)[0]);
        g = pool[Math.floor(Math.random() * pool.length)];
      }
      g = shuffledQuestion(g);
      const diffMode = (typeof getDiffMode === "function") ? getDiffMode() : "kechuyen";
      const ptsMul = diffMode === "sugia" ? 1.5 : 1;
      const maxPts = Math.round((kind === 1 ? 100 : 200) * ptsMul);
      const secondPts = Math.round((kind === 1 ? 60 : 120) * ptsMul);
      const rewardStat = quizStatFor(kind, g);
      let attempts = 0, hintUsed = false, hintPenalty = 0, shield = false, wager = false, finished = false;
      const startedAt = Date.now();
      const head = '<div class="dlg-flex">' + portraitSVG(curChar(), stageLook(curChar(), S.chapterIdx), 0, 0, 'quiz-port')
        + '<div class="dlg-main">'
        + (kind === 1
          ? '<span class="kicker k-blue">Cổng 2 — Tri Thức</span><h3>Câu hỏi lịch sử</h3><p class="ink">' + g.q + '</p>'
          : '<span class="kicker">Cổng 3 — Đổi Vận</span><h3>Nhìn từ phía bên kia</h3><p class="youare">' + g.role + '</p><p class="ink">' + g.q + '</p>')
        + '</div></div>';
      openModal(head
        + '<p style="font-size:13px;margin:10px 0 0">Đúng câu này sẽ nuôi <b>' + STAT_NAMES[rewardStat] + '</b>, nạp năng lượng tuyệt chiêu và cho công trạng tiêu được trong game'
        + (kind === 2 ? '; đúng Cổng Đổi Vận còn nhận <b>1 thẻ trợ giúp</b> dùng trong sự kiện xếp kim cương' : '')
        + '. Đúng nhanh trong 20 giây có điểm tốc độ, đúng liên tiếp ngay lần đầu thì chuỗi nhân điểm.</p>'
        + '<div class="quiz-tools" id="quiz-tools"></div>'
        + '<div class="speed-note" id="speed-note"></div>'
        + '<div class="feedback" id="tool-msg"></div>'
        + '<div class="choices">' + g.opts.map((o,i)=>'<button class="choice" data-i="' + i + '">' + o + '</button>').join("") + '</div>'
        + '<div class="feedback" id="fb"></div><div id="gate-foot"></div>');

      const speedTimer = setInterval(()=>{
        const el = $("#speed-note");
        if(!el || finished){ clearInterval(speedTimer); return; }
        const left = Math.max(0, 20 - (Date.now() - startedAt) / 1000);
        el.textContent = left > 0 ? ("Điểm tốc độ còn " + Math.ceil(left) + " giây" + (S.charId === "qt" ? " — Hành quân thần tốc nhân đôi điểm tốc độ" : "")) : "Hết thời gian điểm tốc độ — cứ thong thả suy luận, điểm chính vẫn nguyên.";
      }, 250);

      function toolMsg(html){
        const el = $("#tool-msg"); if(!el) return;
        el.className = "feedback hintbox show"; el.innerHTML = html;
      }
      function eliminate(n){
        const wrong = Array.from($("#modal").querySelectorAll(".choice")).filter(b=>!b.disabled && parseInt(b.dataset.i,10) !== g.a);
        wrong.sort(()=>Math.random() - .5).slice(0, n).forEach(b=>{ b.disabled = true; b.classList.add("wrong"); });
      }
      function useSkill(id, isLegacy){
        if(isLegacy) S.legacyUsedChapter = S.chapterIdx; else S.skillUsedChapter = S.chapterIdx;
        const name = SKILLS[id].active.name;
        if(id === "hcm"){ shield = true; toolMsg("<b>" + name + ":</b> lần trả lời sai đầu tiên sẽ được thương lượng lại — không mất chuỗi, không mất mức điểm lần đầu."); }
        else if(id === "thd"){ eliminate(2); toolMsg("<b>" + name + ":</b> bãi cọc ngầm đã loại 2 đáp án sai."); }
        else if(id === "hbt"){
          let low = "tri"; STAT_KEYS.forEach(k=>{ if(S.stats[k] < S.stats[low]) low = k; });
          addStat(low, 8); addEnergy(15);
          toolMsg("<b>" + name + ":</b> " + STAT_NAMES[low] + " +8 (nay " + S.stats[low] + "), năng lượng +15.");
        }
        else if(id === "qt"){ wager = true; toolMsg("<b>" + name + ":</b> đã cược 50 điểm. Đúng ngay lần đầu thì điểm câu này nhân đôi; sai sẽ mất 50 điểm cược."); }
        else if(id === "ltk"){ eliminate(1); toolMsg("<b>" + name + ":</b> ra tay trước, loại ngay 1 đáp án sai."); }
        renderTools(); renderHUD(); save();
      }
      function renderTools(){
        const box = $("#quiz-tools"); if(!box) return;
        let html = "";
        const tri = S.stats.tri;
        if(!hintUsed && !finished){
          if(diffMode === "sugia" && tri < 68){
            html += '<span class="speed-note">Chế độ Sử gia: không gợi ý (Trí Tuệ từ 68 mới tự luận ra được gợi ý).</span>';
          } else {
            let cost = tri <= ABILITY_WEAK ? 20 : 10;
            if(S.charId === "hcm") cost = Math.ceil(cost / 2);
            const label = tri >= ABILITY_ON ? ("Xem gợi ý — miễn phí nhờ Trí Tuệ " + tri)
              : ((typeof SHOP !== "undefined" && SHOP.items.hint > 0) ? ("Dùng cuốn ghi chép gợi ý ×" + SHOP.items.hint) : (S.merit >= cost ? ("Mua gợi ý — " + cost + " xu") : "Xem gợi ý — giảm điểm thưởng"));
            html += '<button class="btn small" type="button" id="btn-hint">' + label + '</button>';
          }
        }
        if(!finished && S.stats.nhan >= ABILITY_ON && S.helperChapter !== S.chapterIdx)
          html += '<button class="btn small gold" type="button" id="btn-helper">Người dân trợ giúp — loại 1 đáp án sai</button>';
        const sk = SKILLS[S.charId];
        if(!finished && S.chapterIdx >= sk.active.unlock && S.skillUsedChapter !== S.chapterIdx)
          html += '<button class="btn small skill-btn" type="button" id="btn-own-skill" title="' + sk.active.desc + '">Kỹ năng: ' + sk.active.name + '</button>';
        if(!finished && S.legacyId && S.legacyUsedChapter !== S.chapterIdx)
          html += '<button class="btn small legacy-btn" type="button" id="btn-legacy-skill" title="' + SKILLS[S.legacyId].active.desc + '">Thừa kế: ' + SKILLS[S.legacyId].active.name + '</button>';
        box.innerHTML = html;
        const hb = $("#btn-hint");
        if(hb) hb.addEventListener("click", ()=>{
          hintUsed = true;
          let cost = tri <= ABILITY_WEAK ? 20 : 10;
          if(S.charId === "hcm") cost = Math.ceil(cost / 2);
          let how = "";
          if(tri >= ABILITY_ON) how = "Trí Tuệ " + tri + " nên gợi ý miễn phí, không giảm điểm.";
          else if(typeof SHOP !== "undefined" && SHOP.items.hint > 0){ SHOP.items.hint--; saveShop(); how = "Đã dùng 1 cuốn ghi chép gợi ý từ shop, điểm thưởng giữ nguyên."; }
          else if(S.merit >= cost){ S.merit -= cost; how = "Đã tiêu " + cost + " xu công trạng, điểm thưởng giữ nguyên."; }
          else { hintPenalty = tri <= ABILITY_WEAK ? 2 : 1; how = "Không đủ công trạng nên điểm thưởng bị giảm" + (hintPenalty === 2 ? " nặng vì Trí Tuệ đang suy yếu." : " xuống mức chọn lại."); }
          toolMsg("<b>Gợi ý:</b> " + g.hint + '<br/><span style="font-size:12.5px">' + how + '</span>');
          renderTools(); renderHUD(); save();
        });
        const hp = $("#btn-helper");
        if(hp) hp.addEventListener("click", ()=>{
          S.helperChapter = S.chapterIdx; eliminate(1);
          toolMsg("<b>Người dân trợ giúp:</b> Nhân Tâm " + S.stats.nhan + " nên có người đứng ra chỉ giúp — đã loại 1 đáp án sai (mỗi chương 1 lần).");
          renderTools(); save();
        });
        const own = $("#btn-own-skill"); if(own) own.addEventListener("click", ()=>useSkill(S.charId, false));
        const leg = $("#btn-legacy-skill"); if(leg) leg.addEventListener("click", ()=>useSkill(S.legacyId, true));
      }
      renderTools();

      $("#modal").querySelectorAll(".choice").forEach(btn=>btn.addEventListener("click", ()=>{
        const i = parseInt(btn.dataset.i, 10), fb = $("#fb");
        if(i === g.a){
          finished = true; clearInterval(speedTimer);
          const firstTry = attempts === 0;
          if(firstTry) S.streak = (S.streak || 0) + 1;
          const elapsed = (Date.now() - startedAt) / 1000;
          let speedBonus = firstTry && elapsed < 20 ? Math.round((20 - elapsed) * 1.5) : 0;
          if(S.charId === "qt") speedBonus *= 2;
          let base = !firstTry ? secondPts : (hintPenalty === 2 ? Math.round(maxPts * .4) : (hintPenalty === 1 ? secondPts : maxPts));
          let dungMult = 1, dungNote = "";
          if(kind === 2){
            dungMult = 1 + (S.stats.dung - 50) * 0.008;
            if(S.charId === "thd" && S.stats.dung >= ABILITY_ON) dungMult *= 1.15;
            dungNote = "Dũng Khí " + S.stats.dung + " → điểm Đổi Vận ×" + dungMult.toFixed(2).replace(".", ",");
          }
          let streakPct = Math.min(40, Math.max(0, (S.streak - 1) * 10));
          if(S.charId === "hbt") streakPct = Math.min(80, streakPct * 2);
          let pts = Math.round(base * dungMult * (1 + streakPct / 100)) + speedBonus;
          const wagerWon = wager && firstTry;
          if(wagerWon) pts *= 2;
          const statGain = firstTry ? 3 : 1;
          addStat(rewardStat, statGain);
          const luckChance = clamp((S.stats.van - 45) * 0.6, 0, 30);
          const lucky = Math.random() * 100 < luckChance;
          let meritGain = Math.max(8, Math.round(pts / 5));
          let energyGain = firstTry ? 12 + S.streak * 3 : 6;
          if(lucky){ meritGain *= 2; energyGain *= 2; }
          S.score += pts; S.merit += meritGain; addEnergy(energyGain); if(typeof questProgress === "function") questProgress("quiz", 1, S.charId + ":" + S.chapterIdx + ":quiz" + kind);
          let cardHtml = "";
          if(kind === 2){
            const type = ["heal","energy","strike"][S.chapterIdx % 3];
            S.cards[type] = (S.cards[type] || 0) + 1;
            cardHtml = '<span class="reward-chip">Thẻ ' + CARDS[type].name + ' (' + CARDS[type].desc + ' trong chiến trận)</span>';
          }
          if(typeof addXP === "function") addXP(kind === 1 ? 10 : 20, S.charId + ":" + S.chapterIdx + ":quiz" + kind);
          if(typeof sting === "function") sting("good");
          if(kind === 2 && typeof recordDVAnswer === "function") recordDVAnswer(g);
          btn.classList.add("right");
          swapPortrait('quiz-port', curChar(), stageLook(curChar(), S.chapterIdx), 0, 3);
          $("#modal").querySelectorAll(".choice").forEach(b=>b.disabled = true);
          renderTools();
          fb.className = "feedback resultbox show";
          fb.innerHTML = '<span class="fact-tag fact">Sự thật lịch sử</span><b>Chính xác! +' + pts + ' điểm.</b><br/>' + g.exp
            + '<div class="reward-box"><b>Phần thưởng liên kết:</b><div class="reward-list">'
            + '<span class="reward-chip">' + STAT_NAMES[rewardStat] + ' +' + statGain + ' (nay ' + S.stats[rewardStat] + ')</span>'
            + '<span class="reward-chip">Chuỗi đúng: ' + S.streak + (streakPct ? ' (+' + streakPct + '% điểm)' : '') + '</span>'
            + '<span class="reward-chip">Năng lượng +' + energyGain + ' (nay ' + S.energy + '/100)</span>'
            + '<span class="reward-chip">Công trạng +' + meritGain + ' (nay ' + S.merit + ')</span>'
            + (speedBonus ? '<span class="reward-chip">Điểm tốc độ +' + speedBonus + '</span>' : '')
            + (dungNote ? '<span class="reward-chip">' + dungNote + '</span>' : '')
            + (wagerWon ? '<span class="reward-chip">Đánh nhanh thắng nhanh: điểm nhân đôi</span>' : '')
            + (lucky ? '<span class="reward-chip luck">Vận Mệnh mỉm cười: công trạng và năng lượng nhân đôi</span>' : '')
            + cardHtml
            + '</div><p style="margin:7px 0 0;font-size:12.5px">Công trạng tiêu được để mua gợi ý, hồi máu hoặc thêm lượt trong sự kiện xếp kim cương; năng lượng đủ ' + ULT_COST + ' là tung được tuyệt chiêu.</p></div>';
          $("#gate-foot").innerHTML = gateDoneContinue();
          $("#gate-next").addEventListener("click", finishGate);
          (function(){
            const foot = $("#gate-foot .foot"); if(!foot) return;
            const b = document.createElement("button");
            b.className = "btn"; b.type = "button"; b.textContent = "Đọc Sử Liệu liên quan";
            b.addEventListener("click", ()=>{ window.__skipEventOnce = true; finishGate(); renderSulieu(); showScreen("sulieu"); if(typeof toastSulieuReturn === "function") toastSulieuReturn(); });
            foot.insertBefore(b, foot.firstChild);
          })();
          floatScore("+" + pts);
          renderHUD(); save();
        } else {
          btn.classList.add("wrong"); btn.disabled = true;
          if(shield){
            shield = false;
            fb.className = "feedback hintbox show";
            fb.innerHTML = "<b>Đàm phán thành công:</b> lần chọn sai này được thương lượng lại — chuỗi và mức điểm lần đầu vẫn nguyên. Hãy chọn lại!";
            return;
          }
          attempts++;
          const lostStreak = S.streak || 0;
          S.streak = 0;
          let wagerHtml = "";
          if(wager){ wager = false; const lost = Math.min(50, S.score); S.score -= lost; wagerHtml = "<br/>Cược “Đánh nhanh thắng nhanh” không thành: mất " + lost + " điểm cược."; }
          S.chapterMistakes = (S.chapterMistakes || 0) + 1;
          if(typeof recordWrong === "function") recordWrong(kind, g);
          if(typeof sting === "function") sting("bad");
          fb.className = "feedback hintbox show";
          fb.innerHTML = '<b>Chưa đúng — không sao cả.</b> Câu chuyện không bao giờ dừng lại vì một lần chọn sai'
            + (lostStreak ? '; chuỗi đúng ' + lostStreak + ' đã mất, nhưng không bị phạt gì thêm' : '') + '. Hãy chọn lại!'
            + wagerHtml
            + (hintUsed ? '<br/>Gợi ý: ' + g.hint : '<br/><span style="font-size:13px">Cần thì mua gợi ý bằng công trạng, nhờ người dân trợ giúp (Nhân Tâm từ 58) hoặc dùng kỹ năng ở hàng nút phía trên.</span>')
            + '<br/><span style="font-size:13px">Câu này đã được ghi vào mục <b>“Ôn lại câu đã sai”</b> trong trang Sử Liệu.</span>';
          renderHUD(); save();
        }
      }));
    };

    /* ---------- Mở chương: báo kỹ năng mới mở + chiến trận cuối chương ---------- */
    const _origIntroC = openChapterIntro;
    openChapterIntro = function(){
      _origIntroC();
      if(!S) return;
      ensureRunExtras(S);
      const foot = $("#modal .foot"); if(!foot) return;
      const sk = SKILLS[S.charId], bt = BATTLES[S.charId][S.chapterIdx];
      const d = document.createElement("div"); d.className = "hook-box";
      d.innerHTML = (S.chapterIdx === sk.active.unlock
          ? "<b>★ Kỹ năng chủ động vừa mở — “" + sk.active.name + "”:</b> " + sk.active.desc + "<br/>"
          : "")
        + "<b>Sự kiện cuối chương — “" + bt[0] + "”</b> (" + (EVENT_TYPES[S.charId][S.chapterIdx] === "war" ? "đánh giặc" : (EVENT_TYPES[S.charId][S.chapterIdx] === "talk" ? "thuyết trình / đàm phán" : "học tập")) + "). Đối thủ của giai đoạn này: <b>" + bt[1] + "</b>. Bàn xếp kim cương chỉ xuất hiện tại sự kiện này; chỉ số, năng lượng, xu và thẻ trợ giúp tích từ ba cổng trước sẽ quyết định kết quả.";
      foot.parentNode.insertBefore(d, foot);
    };

    /* ---------- Trận đấu xếp kim cương: ô pixel, ô đặc biệt, hiệu ứng, âm thanh ----------
       Ô trên bàn mã hoá dạng "dung" | "dung:row" | "tri:col" | "nhan:bomb" | "big:big".
       Xếp 4 -> ô dòng quét hàng/cột; xếp L/T -> ô bom 3x3; xếp 5 -> xoáy lớn quét
       mọi ô cùng loại khi đổi chỗ. Cơ chế gốc, không sao chép hình ảnh của game nào. */
    const TILE_NAMES = { dung:"Kiếm — Dũng Khí", tri:"Sách — Trí Tuệ", nhan:"Lúa — Nhân Tâm", van:"Xoáy — Vận Mệnh", big:"Xoáy lớn" };
    const TILE_COLORS = { dung:"#ff7a5c", tri:"#63b3ff", nhan:"#7fe08a", van:"#d09aff", big:"#ffd873" };
    function BM_typeOf(cell){ return cell ? String(cell).split(":")[0] : null; }
    function BM_specOf(cell){ return cell && String(cell).indexOf(":") >= 0 ? String(cell).split(":")[1] : null; }
    function BM_key(r,c){ return r + "," + c; }
    function BM_parse(k){ return k.split(",").map(Number); }

    function tileIconSVG(t){
      if(t === "dung") return '<g stroke-linejoin="round">'
        + '<path d="M33 2 L46 2 L46 15 L23 38 L10 25 Z" fill="#e9f1fc" stroke="#33415e" stroke-width="2.5"/>'
        + '<path d="M33 2 L46 2 L18 30 L10 25 Z" fill="#b9cbe4"/>'
        + '<path d="M41 6 L17 30" stroke="#7d8aa0" stroke-width="2.5"/>'
        + '<path d="M6 27 L11 22 L26 37 L21 42 Z" fill="#f2c14e" stroke="#6e4d08" stroke-width="2.5"/>'
        + '<circle cx="8" cy="24" r="3.4" fill="#ffd873" stroke="#6e4d08" stroke-width="2"/><circle cx="24" cy="40" r="3.4" fill="#ffd873" stroke="#6e4d08" stroke-width="2"/>'
        + '<path d="M13 35 L5 43 L9 47 L17 39 Z" fill="#5d3418" stroke="#2e1808" stroke-width="2"/>'
        + '<path d="M11 38 L15 42 M8 41 L12 45" stroke="#d9ab3c" stroke-width="2"/>'
        + '<path d="M4 44 L9 44 L9 49 L4 49 Z" fill="#e0342c" stroke="#6e0f1c" stroke-width="1.8" transform="rotate(45 6.5 46.5)"/>'
        + '<path d="M38 22 L40 27 L45 29 L40 31 L38 36 L36 31 L31 29 L36 27 Z" fill="#fff3c4"/></g>';
      if(t === "tri") return '<g stroke-linejoin="round">'
        + '<path d="M24 12 L9 7 L3 9 L3 41 L10 39 L24 44 L38 39 L45 41 L45 9 L39 7 Z" fill="#7c1f1b" stroke="#3d0d0b" stroke-width="2.5"/>'
        + '<path d="M24 10 L11 5 L6 7 L6 37 L12 35 L24 40 Z" fill="#fff6da" stroke="#8a6d3a" stroke-width="2"/>'
        + '<path d="M24 10 L37 5 L42 7 L42 37 L36 35 L24 40 Z" fill="#f3e3bd" stroke="#8a6d3a" stroke-width="2"/>'
        + '<path d="M24 10 L24 40" stroke="#b08a2e" stroke-width="2.5"/>'
        + '<g stroke="#5b7ba8" stroke-width="2.4"><path d="M10 13 L20 15 M10 19 L20 21 M10 25 L18 27 M28 15 L38 13 M28 21 L38 19 M30 27 L38 25"/></g>'
        + '<circle cx="15" cy="32" r="3" fill="none" stroke="#c94a1f" stroke-width="2"/>'
        + '<path d="M31 5 L37 4 L37 18 L34 15 L31 18 Z" fill="#e0342c" stroke="#6e0f1c" stroke-width="1.8"/>'
        + '<path d="M3 41 L10 39 L24 44 L38 39 L45 41 L45 45 L38 43 L24 48 L10 43 L3 45 Z" fill="#d9ab3c" stroke="#6e4d08" stroke-width="1.8"/></g>';
      if(t === "nhan") return '<g stroke-linejoin="round">'
        + '<path d="M22 47 C10 40 4 30 3 18 C12 22 18 30 21 40 Z" fill="#2f7d3c" stroke="#0d3d1e" stroke-width="2"/>'
        + '<path d="M26 47 C38 40 44 30 45 18 C36 22 30 30 27 40 Z" fill="#3e9e52" stroke="#0d3d1e" stroke-width="2"/>'
        + '<path d="M24 48 L24 16 M24 48 L11 22 M24 48 L37 20 M24 48 L16 18 M24 48 L33 16" stroke="#7a5a14" stroke-width="3" fill="none"/>'
        + '<g fill="#f7cf5c" stroke="#8a6208" stroke-width="1.8">'
        + '<ellipse cx="24" cy="8" rx="5.5" ry="8.5"/><ellipse cx="14" cy="11" rx="5" ry="8" transform="rotate(-26 14 11)"/>'
        + '<ellipse cx="34" cy="10" rx="5" ry="8" transform="rotate(26 34 10)"/><ellipse cx="8" cy="20" rx="4.6" ry="7.4" transform="rotate(-42 8 20)"/>'
        + '<ellipse cx="40" cy="19" rx="4.6" ry="7.4" transform="rotate(42 40 19)"/><ellipse cx="17" cy="21" rx="5" ry="8" transform="rotate(-14 17 21)"/>'
        + '<ellipse cx="31" cy="20" rx="5" ry="8" transform="rotate(14 31 20)"/><ellipse cx="24" cy="19" rx="5.5" ry="8.5"/></g>'
        + '<g stroke="#c9962a" stroke-width="1.6"><path d="M24 2 L24 14 M17 14 L17 27 M31 13 L31 26 M24 12 L24 26"/></g>'
        + '<rect x="15" y="36" width="18" height="7" fill="#c22a2a" stroke="#6e0f1c" stroke-width="2"/>'
        + '<path d="M24 36 L24 43 M18 43 L15 48 L21 48 L23 43 M30 43 L33 48 L27 48 L25 43" fill="#e0342c" stroke="#6e0f1c" stroke-width="1.6"/></g>';
      /* xoáy âm dương viền vàng */
      return '<g><circle cx="24" cy="24" r="22" fill="#d9ab3c" stroke="#6e4d08" stroke-width="2.5"/>'
        + '<circle cx="24" cy="24" r="18.5" fill="#f6efff"/>'
        + '<path d="M24 5.5 A18.5 18.5 0 0 1 24 42.5 A9.25 9.25 0 0 1 24 24 A9.25 9.25 0 0 0 24 5.5 Z" fill="#4b1d8f"/>'
        + '<circle cx="24" cy="14.8" r="4.2" fill="#4b1d8f"/><circle cx="24" cy="33.2" r="4.2" fill="#f6efff"/>'
        + '<g fill="#ffe9b0"><rect x="22.5" y="0" width="3" height="4"/><rect x="22.5" y="44" width="3" height="4"/><rect x="0" y="22.5" width="4" height="3"/><rect x="44" y="22.5" width="4" height="3"/></g></g>';
    }
    function tileSVG(cell){
      const t = BM_typeOf(cell), sp = BM_specOf(cell);
      if(t === "big") return '<svg viewBox="0 0 48 48" aria-hidden="true">'
        + '<g fill="#ffd873"><path d="M24 0 L27 7 L21 7 Z M24 48 L21 41 L27 41 Z M0 24 L7 21 L7 27 Z M48 24 L41 27 L41 21 Z M6 6 L12 9 L8 13 Z M42 6 L40 13 L36 9 Z M6 42 L8 35 L12 39 Z M42 42 L36 39 L40 35 Z"/></g>'
        + tileIconSVG("van")
        + '<g stroke="#17092e" stroke-width="1.4"><rect x="3" y="3" width="7" height="7" fill="#ff7a5c"/><rect x="38" y="3" width="7" height="7" fill="#63b3ff"/><rect x="3" y="38" width="7" height="7" fill="#7fe08a"/><rect x="38" y="38" width="7" height="7" fill="#d09aff"/></g></svg>';
      let overlay = "";
      if(sp === "row") overlay = '<path d="M1 24 L11 16 L11 20.5 L37 20.5 L37 16 L47 24 L37 32 L37 27.5 L11 27.5 L11 32 Z" fill="#ffd873" stroke="#6e4d08" stroke-width="2.2" stroke-linejoin="round"/><path d="M14 24 L34 24" stroke="#fff6da" stroke-width="2.6"/>';
      else if(sp === "col") overlay = '<path d="M24 1 L32 11 L27.5 11 L27.5 37 L32 37 L24 47 L16 37 L20.5 37 L20.5 11 L16 11 Z" fill="#ffd873" stroke="#6e4d08" stroke-width="2.2" stroke-linejoin="round"/><path d="M24 14 L24 34" stroke="#fff6da" stroke-width="2.6"/>';
      else if(sp === "bomb") overlay = '<rect x="2.5" y="2.5" width="43" height="43" fill="none" stroke="#ffd873" stroke-width="3" stroke-dasharray="7 5"/>'
        + '<circle cx="35" cy="36" r="11" fill="#232038" stroke="#0c0918" stroke-width="2.5"/><circle cx="31" cy="32" r="3.4" fill="#8f9bb8"/>'
        + '<rect x="31" y="22" width="8" height="5" fill="#8a5a2b" stroke="#4a2a0e" stroke-width="1.8"/>'
        + '<path d="M35 22 C38 17 42 18 43 14" fill="none" stroke="#d9ab3c" stroke-width="2.4"/>'
        + '<path d="M43 7 L45 12 L50 13 L45 15 L44 20 L41 15 L36 14 L41 12 Z" fill="#ffb03a" stroke="#b85e08" stroke-width="1.4"/>';
      return '<svg viewBox="0 0 48 48" aria-hidden="true">' + tileIconSVG(t) + overlay + '</svg>';
    }