
    "use strict";
    /* ============================================================
       ENGINE GAME
       ============================================================ */
    const SAVE_KEY = "sophanvinhan_save_v1";
    const WORLD_W = 2400;
    const GATE_X = [420, 880, 1340, 1800];
    const EXIT_X = 2235;
    const GATE_NAMES = ["Cổng Quyết Định","Cổng Tri Thức","Cổng Đổi Vận","Cổng Sự Kiện"];
    const $ = (s)=>document.querySelector(s);
    const CHAR_LABEL = { hcm:"Hồ Chí Minh", thd:"Trần Hưng Đạo", hbt:"Trưng Trắc", qt:"Nguyễn Huệ", ltk:"Lý Thường Kiệt" };
    /* Khung giờ trong ngày theo chương — như một ngày đời người: chương 1 bình minh → chương 5 đêm khuya.
       Ánh sáng sân khấu, mặt trời / mặt trăng / sao và bảng màu trời đều đổi theo khung giờ này. */
    const TOD = [
      { id:'dawn',    label:'Bình minh' },
      { id:'morning', label:'Buổi sáng' },
      { id:'noon',    label:'Giữa trưa' },
      { id:'dusk',    label:'Hoàng hôn' },
      { id:'night',   label:'Đêm khuya' }
    ];

    /* ============================================================
       NỘI DUNG BỔ SUNG THEO TƯ VẤN THỊ TRƯỜNG (không sửa dữ liệu gốc):
       mỗi chương có thêm — hook: câu bỏ lửng cuối "tập" dẫn sang tập sau;
       fact: tư liệu "Bạn có biết?" (sự thật lịch sử, bám nội dung chương);
       daily: khoảnh khắc đời thường mở đầu chương (kể lại đơn giản hóa).
       Mỗi nhân vật có thêm 1 kết thúc GIẢ ĐỊNH, gắn nhãn rõ ràng để
       người chơi không ghi nhớ sai sự thật lịch sử.
       ============================================================ */
    const EXTRA = {
      hcm:[
        { hook:"Câu hỏi “làm sao cứu được dân” vẫn chưa có lời đáp — và chàng trai trẻ sắp tự mình đi tìm câu trả lời ở một nơi rất xa quê nhà…",
          fact:"Nguyễn Sinh Cung sinh tại Hoàng Trù (quê mẹ) và lớn lên ở Làng Sen, xã Kim Liên, huyện Nam Đàn, tỉnh Nghệ An.",
          daily:"Bữa cơm đạm bạc xứ Nghệ: cơm độn khoai, bát canh rau tập tàng. Cậu bé Cung ăn chậm rãi, lắng nghe cha kể chuyện các bậc tiền nhân giữ nước." },
        { hook:"Con tàu khuất dần sau chân trời. Ba mươi năm bôn ba bắt đầu — và ở Paris xa xôi, một bản yêu sách đang chờ được viết…",
          fact:"Trên tàu Amiral Latouche-Tréville, Nguyễn Tất Thành lấy tên gọi Văn Ba và làm nghề phụ bếp.",
          daily:"Dưới khoang bếp nóng hầm hập, anh phụ bếp trẻ tranh thủ từng phút nghỉ để học tiếng Pháp và hỏi han thủy thủ về thế giới bên ngoài." },
        { hook:"Con đường đã tìm thấy. Nhưng từ Paris đến ngày trở về đứng trên đất quê hương là cả một hành trình dài hơn hai mươi năm nữa…",
          fact:"Năm 1919, Nguyễn Ái Quốc thay mặt những người Việt yêu nước tại Pháp gửi bản Yêu sách 8 điểm tới Hội nghị Versailles.",
          daily:"Căn phòng trọ nhỏ ở Paris: ban ngày làm thợ sửa ảnh kiếm sống, ban đêm chong đèn viết báo và học lý luận cách mạng." },
        { hook:"Lực lượng đã sẵn sàng, thời cơ đang chín muồi. Tháng Tám năm 1945 — khoảnh khắc lịch sử của cả dân tộc — sắp điểm…",
          fact:"Ngày 22/12/1944, Đội Việt Nam Tuyên truyền Giải phóng quân thành lập với 34 chiến sĩ, do Võ Nguyên Giáp chỉ huy.",
          daily:"Trong hang Pác Bó, bữa ăn chỉ có cháo bẹ, rau măng; bàn làm việc là phiến đá bên bờ suối. Gian khổ mà thanh thản lạ thường." },
        { hook:"",
          fact:"Chiều 2/9/1945, tại Quảng trường Ba Đình (Hà Nội), bản Tuyên ngôn Độc lập được đọc trước hàng chục vạn đồng bào.",
          daily:"Những ngày đầu ở Hà Nội, vị Chủ tịch sống giản dị, bữa ăn thanh đạm, dành nhiều thời gian đọc thư và lắng nghe người dân." }
      ],
      thd:[
        { hook:"Giặc Mông Cổ — đạo quân từng chinh phục nửa thế giới — đang lăm le bờ cõi phía Bắc. Tiếng vó ngựa đầu tiên sắp vang lên…",
          fact:"Trần Hưng Đạo tên thật là Trần Quốc Tuấn, con của Trần Liễu, cháu nội của Trần Thái Tổ.",
          daily:"Những buổi luyện võ trong sân phủ: chàng vương tôn trẻ mồ hôi đầm đìa, vừa tập thương vừa nghe giảng binh thư cùng bạn đồng lứa." },
        { hook:"Giặc rút lui, nhưng ai cũng hiểu chúng sẽ quay lại đông hơn, mạnh hơn. Hai mươi bảy năm hòa bình mong manh bắt đầu đếm ngược…",
          fact:"Trận phản công ở Đông Bộ Đầu (bến sông Hồng) năm 1258 buộc quân Mông Cổ tháo chạy — một trong những thất bại hiếm hoi của đế chế này thời đỉnh cao.",
          daily:"Đêm tản cư rời Thăng Long: dân chúng gồng gánh theo triều đình, bếp lửa dã chiến đỏ rực ven đường, trẻ nhỏ ngủ gục trên lưng mẹ." },
        { hook:"Cả nước một lòng quyết đánh — nhưng thử thách lớn nhất còn ở phía trước: một dòng sông mang tên Bạch Đằng đang chờ viết lại lịch sử…",
          fact:"Tại hội nghị Diên Hồng năm 1285, các bô lão cả nước đồng thanh hô “Đánh!” khi được vua Trần hỏi ý về việc chống quân Nguyên.",
          daily:"Trước ngày ra trận, bữa cơm trong doanh trại đạm bạc; vị Quốc công đi từng lán, hỏi han thương binh và chia phần ăn của mình cho lính trẻ." },
        { hook:"Sông nước đã lặng sóng, kẻ thù hùng mạnh nhất thế gian đã quay lưng. Vị lão tướng trở về Vạn Kiếp với một việc cuối cùng dành cho hậu thế…",
          fact:"Kế cọc nhọn dưới lòng sông Bạch Đằng kế thừa chiến thuật của Ngô Quyền trên chính dòng sông này hơn 300 năm trước.",
          daily:"Những đêm trước trận quyết chiến, ngư dân địa phương chèo thuyền nhỏ dẫn đường, chỉ cho quân Trần từng luồng lạch, con nước lên xuống." },
        { hook:"",
          fact:"Trần Hưng Đạo để lại Binh thư yếu lược và áng văn Hịch tướng sĩ; ông qua đời năm 1300 và được nhân dân tôn thờ là Đức Thánh Trần.",
          daily:"Những năm cuối ở Vạn Kiếp: sáng đọc sách, chiều ra thăm đồng ruộng cùng dân làng, chuyện trò như một bậc lão nông giữa quê nhà." }
      ],
      hbt:[
        { hook:"Bầu trời Mê Linh còn yên bình, nhưng ách cai trị của nhà Hán đang siết chặt từng ngày — và một biến cố đau thương sắp thay đổi tất cả…",
          fact:"Hai Bà Trưng quê ở huyện Mê Linh — vùng đất cổ bên bờ sông Hồng, nay thuộc ngoại thành Hà Nội.",
          daily:"Buổi chiều bên sân nhà, hai chị em cùng đám bạn trong làng luyện võ; tối về, bên mâm cơm, nghe cha kể chuyện các Lạc tướng xưa." },
        { hook:"Nợ nước, thù nhà đã đến lúc phải trả. Mùa xuân năm 40, một lá cờ sắp phất lên trên đất Mê Linh…",
          fact:"Thi Sách — chồng của Trưng Trắc, con một Lạc tướng — bị thái thú Tô Định giết hại; đó là giọt nước tràn ly dẫn tới cuộc khởi nghĩa năm 40.",
          daily:"Đêm trước ngày tế cờ, trong nhà họ Trưng đèn sáng thâu đêm: người mài gươm, người may cờ, mẹ già lặng lẽ gói cơm nắm cho nghĩa quân." },
        { hook:"65 thành đã trở về tay người Việt. Nhưng dựng một triều đình độc lập giữa đất nước vừa giành lại mới là thử thách tiếp theo…",
          fact:"Chỉ trong thời gian ngắn, nghĩa quân Hai Bà Trưng giành lại 65 thành lũy khắp Giao Chỉ, Cửu Chân, Nhật Nam và Hợp Phố.",
          daily:"Nghĩa quân đi đến đâu, dân làng mở kho thóc tiếp tế đến đó; bữa ăn dọc đường là cơm nắm muối vừng mà ai cũng thấy ngon lạ thường." },
        { hook:"Ba năm độc lập yên bình — nhưng ở phương Bắc, nhà Hán đang chuẩn bị một đạo quân lớn dưới quyền viên tướng lão luyện Mã Viện…",
          fact:"Sau khi xưng vương và đóng đô ở Mê Linh, Trưng Vương miễn thuế hai năm cho nhân dân Giao Chỉ.",
          daily:"Ở đô Mê Linh, nữ vương dành buổi sáng xử việc triều chính, buổi chiều xuống thăm đồng ruộng, hỏi chuyện mùa màng cùng các cụ già trong làng." },
        { hook:"",
          fact:"Theo truyền thuyết và sử sách, Hai Bà hy sinh ở dòng Hát Giang năm 43; đền Hát Môn (Phúc Thọ, Hà Nội) ngày nay thờ phụng hai Bà.",
          daily:"Những ngày cuối ở Cấm Khê, nghĩa quân chia nhau từng nắm cơm khô trong rừng; hai chị em đi từng tốp lính, động viên như người thân trong nhà." }
      ],
      qt:[
        { hook:"Lá cờ Tây Sơn đã phất. Từ núi rừng Bình Định, phong trào sắp lan như lửa gặp gió — và thử thách đầu tiên đến từ một đội quân ngoại quốc…",
          fact:"Năm 1771, ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ dựng cờ khởi nghĩa ở ấp Tây Sơn (nay thuộc tỉnh Bình Định).",
          daily:"Tuổi thơ ở ấp Tây Sơn: ban ngày theo cha buôn trầu, lội đèo lội suối; buổi tối ba anh em quây quần nghe kể chuyện người anh hùng xưa." },
        { hook:"Miền Nam đã yên. Ở phía Bắc, chúa Trịnh vẫn thao túng triều Lê suốt hai thế kỷ — và một chuyến ra Bắc đang được chuẩn bị…",
          fact:"Đêm 19 rạng 20/1/1785, quân Tây Sơn tiêu diệt gần như toàn bộ 5 vạn quân Xiêm tại Rạch Gầm – Xoài Mút trên sông Tiền.",
          daily:"Đêm phục kích trên sông Tiền, quân Tây Sơn nằm im trong các lùm cây hai bờ, ăn cơm nắm trong lặng lẽ, chờ hiệu lệnh suốt nhiều giờ." },
        { hook:"Đất nước tạm liền một dải — nhưng chỉ hai năm sau, 29 vạn quân Thanh sẽ tràn qua biên giới, và vị tướng áo vải phải làm một việc chưa từng có tiền lệ…",
          fact:"Với danh nghĩa “phù Lê diệt Trịnh”, quân Tây Sơn tiến vào Thăng Long năm 1786, chấm dứt hơn hai thế kỷ thao túng của chúa Trịnh.",
          daily:"Ngày quân Tây Sơn vào Thăng Long, dân Bắc Hà đổ ra đường đón chào; trong hoàng cung, vị vua Lê già yếu vừa mừng vừa lo trước thế lực mới." },
        { hook:"Giặc tan, nước yên. Nhưng vị hoàng đế áo vải hiểu rõ: giữ nước còn khó hơn đánh giặc — một công cuộc cải cách lớn đang chờ ở Phú Xuân…",
          fact:"Rạng sáng mùng 5 Tết Kỷ Dậu 1789, quân Tây Sơn hạ đồn Ngọc Hồi và thắng lớn ở Đống Đa; Thăng Long được giải phóng chỉ sau 5 ngày chiến dịch.",
          daily:"Đêm 30 Tết trên đường hành quân, đại quân ăn Tết sớm bên bếp lửa dã chiến: bánh chưng chia nhau, rồi lại lên đường ngay trong đêm." },
        { hook:"",
          fact:"Quang Trung ban hành nhiều chiếu chỉ bằng chữ Nôm và cho mở trường học đến cấp làng xã; ông qua đời đột ngột năm 1792.",
          daily:"Ở Phú Xuân, vị hoàng đế vẫn giữ nếp sống giản dị của người áo vải: bữa cơm đạm bạc, dành buổi tối đọc tấu chương đến tận khuya." }
      ],
      ltk:[
        { hook:"Tài năng của viên quan trẻ đã lọt vào mắt xanh của nhà vua. Biên giới phía Nam đang dậy sóng — nơi đầu tiên chờ ông thử lửa…",
          fact:"Lý Thường Kiệt vốn họ Ngô, tên Tuấn; vì nhiều công lao, ông được triều Lý ban quốc tính — lấy họ Lý làm họ của mình.",
          daily:"Ở Thăng Long, ngày của viên quan trẻ bắt đầu bằng buổi luyện võ lúc trời chưa sáng, rồi vào triều xử việc giấy tờ đến tận chiều tối." },
        { hook:"Biên giới phía Nam đã yên. Nhưng ở phương Bắc, nhà Tống giàu mạnh đang lăm le — và Đại Việt sắp phải đưa ra quyết định táo bạo nhất của thế kỷ…",
          fact:"Năm 1069, Lý Thường Kiệt bắt sống vua Chiêm Chế Củ; để chuộc mạng, Chế Củ dâng ba châu Địa Lý, Ma Linh, Bố Chính cho Đại Việt.",
          daily:"Trên đường truy kích qua vùng biên nắng gắt, vị tướng chia nước uống của mình cho lính bộ hành, cùng họ lội qua những đoạn đường lầy lội." },
        { hook:"Đòn phủ đầu đã trúng đích. Giờ là lúc trở về nước dựng một phòng tuyến bằng sông nước và ý chí, chờ đại quân Tống kéo sang…",
          fact:"Cuộc tập kích năm 1075 phá hủy lượng lớn lương thảo, vũ khí của nhà Tống và làm chậm kế hoạch xâm lược Đại Việt hơn một năm.",
          daily:"Quân Đại Việt trên đất Tống đóng trại nghiêm cẩn: bảng gỗ treo ở đầu làng tuyên bố chỉ đánh quân xâm lược, tuyệt đối không động đến dân thường." },
        { hook:"Quân Tống đã rút. Một đời trận mạc sắp khép lại — và bốn câu thơ thần sẽ còn vang vọng gần một nghìn năm sau…",
          fact:"Phòng tuyến sông Như Nguyệt (sông Cầu) gồm lũy tre, chiến hào và thủy quân phối hợp, chặn đứng đại quân Tống suốt nhiều tháng.",
          daily:"Những đêm giằng co bên sông, trong đền thờ thần sông khói hương không ngớt; quân sĩ thay nhau đến thắp hương, cầu một đêm yên." },
        { hook:"",
          fact:"Bài thơ “Nam quốc sơn hà” được coi là bản tuyên ngôn độc lập đầu tiên của Việt Nam, gắn liền với cuộc kháng chiến chống Tống (1075 – 1077).",
          daily:"Tuổi già ở Thăng Long, vị Thái úy dành buổi sáng đọc sách, dạy lớp tướng trẻ; buổi chiều thong thả dạo bên hồ, chuyện trò cùng dân chúng." }
      ]
    };
    const ALT_ENDINGS = {
      hcm:{ title:"Nếu Chuyến Tàu Năm Ấy Không Nhổ Neo",
        text:"Hãy tưởng tượng: Nguyễn Tất Thành nhận lời ở lại Sài Gòn làm thuê với đồng lương hậu hĩnh. Không có ba mươi năm bôn ba, không có bản Yêu sách ở Versailles, không có ngày trở về Pác Bó. Con đường cứu nước của dân tộc hẳn đã rẽ sang một hướng khác hẳn — có thể chậm hơn rất nhiều, và cái giá phải trả có thể lớn hơn gấp bội.",
        truth:"Trong lịch sử thật, ngày 5/6/1911 ông đã xuống tàu Amiral Latouche-Tréville rời bến Nhà Rồng — mở đầu hành trình tìm đường cứu nước làm thay đổi vận mệnh dân tộc." },
      thd:{ title:"Nếu Thù Nhà Thắng Vận Nước",
        text:"Hãy tưởng tượng: Trần Quốc Tuấn nghe theo lời trăn trối của cha, nuôi chí rửa hận với triều đình. Nhà Trần có thể rơi vào cảnh huynh đệ tương tàn đúng lúc đế chế Nguyên Mông đang rình rập bờ cõi — và ba cuộc kháng chiến thần thánh hẳn đã không thể xảy ra như chúng ta biết.",
        truth:"Trong lịch sử thật, Trần Hưng Đạo đã gác mối thù nhà, đặt giang sơn xã tắc lên trên hết — và được giao thống lĩnh quân đội trong cả ba lần kháng chiến chống Nguyên Mông." },
      hbt:{ title:"Nếu Mã Viện Không Sang",
        text:"Hãy tưởng tượng: nhà Hán bận việc trong nước và không cử Mã Viện sang đàn áp. Triều đình Trưng Vương sẽ có thêm nhiều năm để vững gốc: mở trường, đắp đê, luyện quân, thông thương. Nền độc lập đầu tiên của người Việt sau Bắc thuộc có thể đã kéo dài hơn ba năm ngắn ngủi rất nhiều.",
        truth:"Trong lịch sử thật, năm 42 Mã Viện mang đại quân sang; năm 43, Hai Bà hy sinh ở Hát Giang — nhưng ngọn lửa khởi nghĩa năm 40 cháy mãi trong truyền thống giữ nước của dân tộc." },
      qt:{ title:"Nếu Quang Trung Sống Thêm Hai Mươi Năm",
        text:"Hãy tưởng tượng: Hoàng đế Quang Trung không ra đi đột ngột ở tuổi 39. Những cải cách dang dở — trường học khắp làng xã, chữ Nôm trong triều chính, thương cảng mở cửa, quân đội chính quy — sẽ có hai thập kỷ để đơm hoa kết trái, và diện mạo đất nước cuối thế kỷ XVIII hẳn đã khác xa.",
        truth:"Trong lịch sử thật, Quang Trung qua đời đột ngột năm 1792, nhiều cải cách còn dang dở; nhưng chiến công và tầm nhìn của ông mãi là niềm tự hào của dân tộc." },
      ltk:{ title:"Nếu Đại Việt Ngồi Yên Chờ Giặc",
        text:"Hãy tưởng tượng: năm 1075, triều Lý chọn bị động phòng thủ trong nước. Nhà Tống sẽ hoàn tất mọi chuẩn bị theo đúng kế hoạch: kho lương đầy ắp ở Ung Châu, đường tiến quân thông suốt — và Đại Việt phải đối mặt với một cuộc xâm lược ở thế mạnh nhất của kẻ địch, thay vì đã bị làm chậm hơn một năm.",
        truth:"Trong lịch sử thật, Lý Thường Kiệt chủ trương “tiên phát chế nhân” — chủ động đánh phủ đầu năm 1075, phá tan căn cứ hậu cần của nhà Tống trước khi chúng kịp sang xâm lược." }
    };
    function extraOf(charId, idx){ const arr = EXTRA[charId]; return (arr && arr[idx]) || {}; }

    /* ---------- Bảo tàng: lưu bền các kết thúc / kỷ vật đã mở (tách khỏi lượt chơi) ---------- */
    const GALLERY_KEY = "sophanvinhan_gallery_v1";
    function loadGallery(){ try{ return JSON.parse(localStorage.getItem(GALLERY_KEY)) || {}; }catch(e){ return {}; } }
    function saveGallery(g){ try{ localStorage.setItem(GALLERY_KEY, JSON.stringify(g)); }catch(e){} }
    function recordGallery(charId, fn){
      const g = loadGallery();
      g[charId] = g[charId] || { endings:[], alt:false, artifacts:0 };
      fn(g[charId]); saveGallery(g);
    }
    /* Kỷ vật trong Bảo tàng ghi theo đúng chương đã hoàn thành, không chỉ đếm
       số lượng (đếm số lượng sẽ hiện nhầm kỷ vật khi chơi chương sau trước,
       và hụt kỷ vật khi đã đổi kỷ vật lấy Vận Mệnh). Dữ liệu cũ chỉ có số
       lượng thì hiểu là các chương đầu, giữ nguyên những gì người chơi đã có. */
    function galleryArtifacts(e){
      if(!e) return [];
      if(Array.isArray(e.artifactChaps))
        return e.artifactChaps.filter((v,i,a)=>Number.isInteger(v) && v >= 0 && v <= 4 && a.indexOf(v) === i).sort((a,b)=>a-b);
      const n = clamp(e.artifacts || 0, 0, 5), out = [];
      for(let i = 0; i < n; i++) out.push(i);
      return out;
    }
    function recordGalleryChapters(g, chaps){
      const done = galleryArtifacts(g);
      (chaps || []).forEach(i=>{ if(Number.isInteger(i) && i >= 0 && i <= 4 && !done.includes(i)) done.push(i); });
      g.artifactChaps = done.sort((a,b)=>a-b);
      g.artifacts = g.artifactChaps.length;
    }
    /* Chương đã hoàn thành của một nhân vật: Bảo tàng + lượt đang chơi/đã lưu.
       Đã có kết thúc nghĩa là đã đi trọn hành trình; ở chế độ Cốt truyện, đứng
       ở chương nào nghĩa là các chương trước đó đã qua. */
    function completedChapters(charId){
      const e = loadGallery()[charId];
      if(e && Array.isArray(e.endings) && e.endings.length) return [0,1,2,3,4];
      const done = galleryArtifacts(e);
      [S, loadSave()].forEach(r=>{
        if(!r || r.charId !== charId) return;
        (r.artifacts || []).forEach(i=>{ if(Number.isInteger(i) && i >= 0 && i <= 4 && !done.includes(i)) done.push(i); });
        if(r.mode === "story") for(let i = 0; i < (r.chapterIdx || 0); i++) if(!done.includes(i)) done.push(i);
      });
      return done.sort((a,b)=>a-b);
    }
    /* Chương mở dần theo thứ tự: không nhảy thẳng chương cuối lấy kết thúc
       và kỹ năng thừa kế khi chưa chơi các chương trước. */
    function chapterUnlocked(charId, idx){
      if(idx <= 0) return true;
      const done = completedChapters(charId);
      return done.includes(idx) || done.includes(idx - 1);
    }
    /* Xáo trộn thứ tự đáp án mỗi lần mở câu hỏi, đáp án đúng được đánh dấu lại
       theo vị trí mới. Có seedKey thì thứ tự cố định theo khóa đó (Sử hôm nay:
       mọi người cùng một câu, cùng một thứ tự trong ngày, xem lại không đổi). */
    function shuffledQuestion(g, seedKey){
      if(!g || !Array.isArray(g.opts) || g.opts.length < 2) return g;
      let rand = Math.random;
      if(seedKey){
        let h = 2166136261;
        for(let i = 0; i < seedKey.length; i++){ h ^= seedKey.charCodeAt(i); h = Math.imul(h, 16777619); }
        let seed = h >>> 0;
        rand = ()=>{ seed = (Math.imul(seed, 1103515245) + 12345) >>> 0; return seed / 4294967296; };
      }
      const order = g.opts.map((_,i)=>i);
      for(let i = order.length - 1; i > 0; i--){
        const j = Math.floor(rand() * (i + 1));
        const t = order[i]; order[i] = order[j]; order[j] = t;
      }
      const copy = Object.assign({}, g);
      copy.opts = order.map(i=>g.opts[i]);
      copy.a = order.indexOf(g.a);
      return copy;
    }
    function normalizeRun(r){
      if(!r) return r;
      if(!Array.isArray(r.decisions)) r.decisions = [];
      if(!r.stats) r.stats = { tri:50, dung:50, nhan:50, van:50 };
      if(!Array.isArray(r.artifacts)) r.artifacts = [];
      if(!Array.isArray(r.gatesDone)) r.gatesDone = [false,false,false,false];
      while(r.gatesDone.length < 4) r.gatesDone.push(false);
      if(typeof ensureRunExtras === "function") ensureRunExtras(r);
      if(!r.incidents || typeof r.incidents !== "object") r.incidents = {};
      return r;
    }
    /* Thanh chỉ số có đánh dấu vùng nguy hiểm: rất thấp (0–15) và chạm đỉnh (93–100) */
    function barHTML(k, val){
      return '<div class="stat"><div class="lab"><span>'+STAT_NAMES[k]+'</span><b class="bv" data-k="'+k+'">'+val+'</b></div>'
        + '<div class="bar"><i class="f-'+k+'" data-k="'+k+'" style="width:'+val+'%"></i><span class="zone lo"></span><span class="zone hi"></span></div></div>';
    }
    function warnChips(d, stats){
      const out = [];
      STAT_KEYS.forEach(k=>{
        if(!d[k]) return;
        const v = clamp(stats[k] + d[k], 0, 100);
        if(v <= 15) out.push('<span class="warn-chip">⚠ ' + STAT_NAMES[k] + ' rơi xuống vùng nguy hiểm (' + v + ')</span>');
        else if(v >= 95) out.push('<span class="warn-chip">⚠ ' + STAT_NAMES[k] + ' chạm vùng căng thẳng (' + v + ')</span>');
      });
      return out.join("");
    }

    let S = null;            // trạng thái lượt chơi hiện tại
    let playerX = 60, camX = 0, facing = 1, keys = {}, rafId = null, modalOpen = false, chapterEnding = false;
    // Trạng thái sprite: hàng 0 đứng yên / 1 chạy / 2 hành động, chạy đủ 4 frame mỗi hàng
    let sprRow = 0, sprFrame = 0, sprAcc = 0, sprKey = "", acting = false;
    const REDUCED_MOTION = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    function clamp(v,a,b){ return Math.max(a, Math.min(b, v)); }
    function charById(id){ return CHARACTERS.find(c=>c.id===id); }
    function curChar(){ return charById(S.charId); }
    function curChapter(){ return curChar().chapters[S.chapterIdx]; }

    function newRun(charId, mode, chapterIdx){
      return { charId, mode, chapterIdx, gatesDone:[false,false,false,false],
               score:0, stats:{tri:50,dung:50,nhan:50,van:50}, artifacts:[], decisions:[], incidents:{},
               merit:20, energy:20, streak:0, cards:{}, battleWins:[],
               legacyId:(typeof validLegacyFor === "function" ? validLegacyFor(charId) : null) };
    }
    function save(){
      try{ localStorage.setItem(SAVE_KEY, JSON.stringify(S)); }catch(e){}
    }
    function loadSave(){
      try{ const raw = localStorage.getItem(SAVE_KEY); return raw ? JSON.parse(raw) : null; }catch(e){ return null; }
    }
    function clearSave(){
      try{ localStorage.removeItem(SAVE_KEY); }catch(e){}
    }

    /* ---------- Điều hướng màn hình ---------- */
    function showScreen(id){
      document.querySelectorAll(".screen").forEach(el=>el.classList.remove("active"));
      $("#screen-"+id).classList.add("active");
      window.scrollTo({top:0});
      if(id !== "game"){ stopLoop(); }
    }
    document.querySelectorAll("[data-nav]").forEach(b=>{
      b.addEventListener("click", ()=>{ const t=b.dataset.nav; if(t==="chars") renderChars(); showScreen(t); refreshHome(); });
    });

    /* ---------- Trang chủ ---------- */
    function refreshHome(){
      const sv = loadSave();
      $("#btn-continue").style.display = sv ? "" : "none";
      $("#btn-delete-save").style.display = sv ? "" : "none";
      renderHomeProgress();
      renderDailyCard();
    }
    function galleryTotals(){
      const g = loadGallery();
      let ends = 0, alts = 0, arts = 0;
      CHARACTERS.forEach(c=>{ const e = g[c.id]; if(e){ ends += (e.endings || []).length; if(e.alt) alts += 1; arts += galleryArtifacts(e).length; } });
      return { ends, alts, arts };
    }
    function renderHomeProgress(){
      const el = $("#home-progress");
      if(!el) return;
      const t = galleryTotals();
      if(t.arts + t.ends + t.alts === 0){ el.style.display = "none"; el.textContent = ""; return; }
      el.style.display = "";
      el.innerHTML = "Tiến độ của bạn: <b>" + t.arts + "/25</b> kỷ vật &nbsp;•&nbsp; <b>" + t.ends + "/20</b> kết thúc theo chỉ số &nbsp;•&nbsp; <b>" + t.alts + "/5</b> kết thúc giả định — xem chi tiết trong Bảo tàng vĩ nhân.";
    }
    $("#btn-new").addEventListener("click", ()=>{ renderChars(); showScreen("chars"); });
    $("#btn-sulieu").addEventListener("click", ()=>{ renderSulieu(); showScreen("sulieu"); });
    $("#btn-museum").addEventListener("click", ()=>{ renderMuseum(); showScreen("museum"); });
    $("#btn-continue").addEventListener("click", ()=>{
      const sv = loadSave(); if(!sv) return;
      S = normalizeRun(sv); enterStage(false);
    });
    $("#btn-delete-save").addEventListener("click", ()=>{
      openConfirm("Xóa lượt chơi đang lưu?", "Chỉ lượt chơi đang dở (điểm số, chỉ số, chương đang đứng) bị xóa và không khôi phục được. Bảo tàng, XP, xu công trạng, shop và nhiệm vụ vẫn được giữ nguyên.", ()=>{
        clearSave(); if(S && !$("#screen-game").classList.contains("active")) S=null; refreshHome();
      });
    });

    /* ---------- Avatar pixel art — mỗi vĩ nhân có 2-3 đặc điểm nhận dạng riêng ----------
       Hồ Chí Minh: trán cao, mặt gầy, râu mép + râu cằm trắng, áo kaki nâu, dép cao su, dáng gầy cao.
       Trần Hưng Đạo: giáp trụ + mũ trụ, râu đen dài, mặt nghiêm, kiếm (theo tượng đài — không có chân dung đương thời).
       Hai Bà Trưng (Trưng Trắc): khăn vấn vàng, tóc dài, áo giáp chiến + khăn choàng đỏ, kiếm (theo tượng đền — không có chân dung đương thời).
       Quang Trung: hoàng bào vàng, khăn vấn vàng, dáng vạm vỡ, kiếm (theo tranh tưởng tượng phổ biến).
       Lý Thường Kiệt: mũ quan hai cánh, áo quan chàm, râu đen, tay cầm chiếu thư.
       Einstein: tóc trắng bù xù, ria trắng, áo len xám. Curie: tóc đen búi thấp, váy tối dài, ống nghiệm.
       Gandhi: đầu hói, kính tròn, ria, khăn/dhoti trắng, gậy. Da Vinci: tóc + râu dài trắng xõa, trán cao (theo tự họa phấn đỏ ~1512). */
    const LOOKS = {
      hcm:     { cloth:'#77603c', color2:'#5d4a2c', build:'thin',  hair:'greyback', beard:'white-goatee', sandals:true },
      thd:     { cloth:'#8e2f28', color2:'#641a15', build:'sturdy', hat:'helmet', beard:'black-long', armor:true, sword:true, stern:true },
      hbt:     { cloth:'#b3402a', color2:'#7e2a1a', build:'normal', hat:'khan-gold', hairLocks:true, armorGold:true, sword:true, sash:true },
      qt:      { cloth:'#d9a441', color2:'#a5762a', build:'sturdy', hat:'khan-gold', sword:true, robe:true },
      ltk:     { cloth:'#2c4a73', color2:'#16283f', build:'normal', hat:'quan', beard:'black-mid', extra:'scroll', robe:true },
      einstein:{ cloth:'#6d6a63', color2:'#55524c', build:'normal', hair:'wild-white', beard:'white-mustache' },
      curie:   { cloth:'#2e2a33', color2:'#211d26', build:'normal', hair:'bun-black', dress:true, extra:'tube' },
      gandhi:  { cloth:'#efe9dc', color2:'#ddd5c2', build:'thin',  hair:'bald', beard:'grey-mustache', glasses:true, extra:'staff', dhoti:true, sandals:true },
      davinci: { cloth:'#4a3b30', color2:'#38291f', build:'normal', hair:'long-white', beard:'white-long' }
    };
    /* ---------- Độ tuổi & vóc dáng theo từng chương (khớp mốc thời gian của chương) ----------
       Mỗi chương nhân vật ở một độ tuổi khác nhau: sprite thu nhỏ + đầu to hơn khi còn nhỏ,
       tóc đen và chưa râu khi trẻ, râu tóc hoa râm ở tuổi trung niên, bạc trắng khi về già.
       s = tỉ lệ toàn thân, hs = tỉ lệ đầu (trẻ con đầu to hơn thân), label = tuổi hiển thị trong game. */
    const AGE_STAGES = {
      hcm: [ { k:'child',  label:'khoảng 10 tuổi', s:.74, hs:1.22, hair:null, beard:null, over:{ cloth:'#6e5133', color2:'#503b21' } },
             { k:'young',  label:'21 tuổi',        s:.93, hs:1.07, hair:null, beard:null, over:{ cloth:'#5f6a72', color2:'#454e55' } },
             { k:'adult',  label:'khoảng 30 tuổi', s:1,   hs:1,    hair:null, beard:'black-goatee' },
             { k:'middle', label:'khoảng 53 tuổi', s:1,   hs:1,    beard:'grey-goatee' },
             { k:'elder',  label:'khoảng 65 tuổi', s:.97, hs:1 } ],
      thd: [ { k:'young',  label:'khoảng 20 tuổi', s:.93, hs:1.07, beard:null, over:{ armor:false, hat:null, cloth:'#54683f', color2:'#3d4f2c' } },
             { k:'adult',  label:'30 tuổi',        s:1,   hs:1,    beard:'black-mid' },
             { k:'middle', label:'57 tuổi',        s:1,   hs:1 },
             { k:'elder',  label:'60 tuổi',        s:1,   hs:1,    beard:'grey-long' },
             { k:'elder',  label:'khoảng 70 tuổi', s:.97, hs:1,    beard:'white-long' } ],
      hbt: [ { k:'teen',   label:'khoảng 15 tuổi', s:.92, hs:1.08, over:{ armorGold:false, sash:false, cloth:'#a86a41', color2:'#7e4e2c' } },
             { k:'adult',  label:'khoảng 26 tuổi', s:1,   hs:1 },
             { k:'adult',  label:'26 tuổi',        s:1,   hs:1 },
             { k:'adult',  label:'khoảng 27 tuổi', s:1,   hs:1 },
             { k:'adult',  label:'khoảng 29 tuổi', s:1,   hs:1 } ],
      qt:  [ { k:'teen',   label:'khoảng 16 tuổi', s:.88, hs:1.12, over:{ hat:null, robe:false, cloth:'#7a5a34', color2:'#5d4526' } },
             { k:'adult',  label:'32 tuổi',        s:1,   hs:1 },
             { k:'adult',  label:'33 tuổi',        s:1,   hs:1 },
             { k:'adult',  label:'36 tuổi',        s:1,   hs:1 },
             { k:'adult',  label:'khoảng 38 tuổi', s:1,   hs:1 } ],
      ltk: [ { k:'young',  label:'khoảng 30 tuổi', s:.97, hs:1.03, beard:null },
             { k:'adult',  label:'50 tuổi',        s:1,   hs:1 },
             { k:'middle', label:'56 tuổi',        s:1,   hs:1,    beard:'grey-mid' },
             { k:'middle', label:'58 tuổi',        s:1,   hs:1,    beard:'grey-mid' },
             { k:'elder',  label:'khoảng 75 tuổi', s:.97, hs:1,    beard:'white-mid' } ]
    };
    function ageLabel(c, chapterIdx){
      const st = (AGE_STAGES[c.id] || [])[chapterIdx];
      return st ? st.label : null;
    }
    function stageLook(c, chapterIdx){
      const base = LOOKS[c.id] || { cloth:'#6b4a2f', color2:'#4c3a22', build:'normal' };
      const st = (AGE_STAGES[c.id] || [])[chapterIdx];
      if(!st) return { L: base, s:1, hs:1, label:null, k:'adult' };
      const L = Object.assign({}, base);
      if('hair' in st){ if(st.hair === null) delete L.hair; else L.hair = st.hair; }
      if('beard' in st){ if(st.beard === null) delete L.beard; else L.beard = st.beard; }
      if(st.build) L.build = st.build;
      // Trang phục / giáp / mũ riêng của từng giai đoạn đời (khớp bối cảnh + thời gian của chương):
      // giá trị null = bỏ hẳn món đó ở giai đoạn này (vd thiếu niên chưa đội khăn, chưa mặc giáp).
      if(st.over){ Object.keys(st.over).forEach(function(k){ const v = st.over[k]; if(v === null) delete L[k]; else L[k] = v; }); }
      return { art: CHAR_CUT[c.id] ? "assets/" + c.id + "-" + (chapterIdx + 1) + ".webp" : null, L: L, s: st.s || 1, hs: st.hs || 1, label: st.label || null, k: st.k || 'adult' };
    }
    /* ---------- Sprite nhân vật: lưới 3 hàng × 4 frame như sprite sheet mẫu ----------
       Hàng 1: đứng yên (4 biến thể nhẹ) • Hàng 2: chạy (4 frame vung tay chân) • Hàng 3: hành động (vung vũ khí / vật phẩm riêng).
       Phong cách pixel sạch: tỉ lệ chibi đầu to đứng thẳng, mắt long lanh + miệng biểu cảm theo frame,
       tóc và quần áo chia khối sáng / tối, viền đậm mềm. Mỗi vĩ nhân giữ đặc điểm nhận dạng riêng đã nghiên cứu. */
    const WEAPON = { hcm:'book', thd:'sword', hbt:'sword', qt:'sword', ltk:'scroll', einstein:'pointer', curie:'tube', gandhi:'staff', davinci:'brush' };
    const PROP = { ltk:'scroll', curie:'tube', gandhi:'staff' };
    const SPR_IDLE = [
      { b:0, aL:5,  aR:-5,  lL:0, lR:0, e:'open',  m:'smile' },
      { b:2, aL:11, aR:-11, lL:0, lR:0, e:'open',  m:'smile' },
      { b:0, aL:5,  aR:-5,  lL:0, lR:0, e:'blink', m:'smile' },
      { b:2, aL:-3, aR:-24, lL:0, lR:0, e:'happy', m:'grin'  }
    ];
    const SPR_RUN = [
      { b:0, aL:-44, aR:40,  lL:38,  lR:-34, e:'focus', m:'open',  d:0 },
      { b:3, aL:-15, aR:13,  lL:12,  lR:4,   e:'focus', m:'smile', d:1 },
      { b:0, aL:40,  aR:-44, lL:-34, lR:38,  e:'focus', m:'open',  d:2 },
      { b:3, aL:13,  aR:-15, lL:4,   lR:12,  e:'focus', m:'smile', d:1 }
    ];
    const SPR_ACT = [
      { b:0, aL:16,  aR:-40,  lL:6, lR:-6, e:'focus', m:'stern', w:-55 },
      { b:1, aL:8,   aR:-108, lL:3, lR:-3, e:'focus', m:'open',  w:-25 },
      { b:0, aL:-10, aR:42,   lL:8, lR:-8, e:'happy', m:'open',  w:20, slash:1 },
      { b:1, aL:2,   aR:-10,  lL:0, lR:0,  e:'open',  m:'smile', w:0 }
    ];
    function shadeC(hex, amt){
      const n = parseInt(hex.slice(1), 16);
      let r = (n >> 16) & 255, gg = (n >> 8) & 255, b = n & 255;
      if(amt >= 0){ r += (255 - r) * amt; gg += (255 - gg) * amt; b += (255 - b) * amt; }
      else { r *= (1 + amt); gg *= (1 + amt); b *= (1 + amt); }
      return '#' + ((1 << 24) + (Math.round(r) << 16) + (Math.round(gg) << 8) + Math.round(b)).toString(16).slice(1);
    }
    function weaponSVG(kind, act){
      const R = function(x, y, w, h, f, o){ return pxB(Math.round(x), Math.round(y), Math.round(w), Math.round(h), f, o); };
      if(kind === 'sword') return R(-2,-4,4.5,10,'#5d3d1c') + R(-8.5,-7,17,4.5,'#b08a2e') + R(-3.2,-42,6.5,35,'#d9dee6') + R(-3.2,-42,2.6,35,'#f5f8fb') + R(-2,-46.5,4,4.5,'#d9dee6');
      if(kind === 'staff') return R(-2.6,-34,5.2,78,'#7a5a34') + R(-2.6,-34,2,78,'rgba(255,255,255,.18)') + R(-4.6,-38,9.2,8,'#5d3d1c');
      if(kind === 'tube') return '<g transform="rotate(14)">' + R(-3.6,-18,7.2,20,'rgba(159,211,222,.78)') + R(-3.6,-7,7.2,9,'#57a8bd') + R(-4.6,-20,9.2,3,'#e8f6f9') + (act === 2 ? R(-1.5,-27,3,3,'#9fd3de') + R(2.2,-32,2.4,2.4,'#9fd3de') : '') + '</g>';
      if(kind === 'scroll'){ const un = act < 0 ? 0 : [2,8,15,15][act]; return R(-5,-7,28,10,'#efe3c2') + R(-5,-7,28,2.5,'rgba(0,0,0,.12)') + R(-7,-8,4.5,12,'#8a6d1f') + R(21,-8,4.5,12,'#8a6d1f') + (un ? R(-2,3,22,un,'#f8efdb') + R(0,3 + un*.45,18,1.6,'rgba(90,60,20,.4)') + R(8,3 + un - 4.5,4.5,4.5,'#9e2b25') : ''); }
      if(kind === 'book') return '<g transform="rotate(-8)">' + R(-13,-15,17,21,'#8e2f28') + R(-10,-13,13,17,'#f6eed9') + R(-10,-13,2.5,17,'rgba(0,0,0,.15)') + R(-7.5,-8,8,1.8,'rgba(90,60,20,.45)') + R(-7.5,-4,8,1.8,'rgba(90,60,20,.45)') + '</g>';
      if(kind === 'pointer') return R(-1.6,-30,3.2,34,'#8a6d1f') + R(-2.6,-33.5,5.2,5,'#d9ab3c');
      if(kind === 'brush') return '<g transform="rotate(10)">' + R(-2.2,-22,4.4,17,'#7a4b26') + R(-2.8,-27,5.6,5.5,'#c8ccd2') + R(-2.2,-33,4.4,6.5,'#31497a') + '</g>';
      return '';
    }
    function spriteSVG(c, row, frame, size, cls, lk){
      const L = (lk && lk.L) ? lk.L : (LOOKS[c.id] || { cloth:'#6b4a2f', color2:'#4c3a22', build:'normal' });
      const P = (row === 1 ? SPR_RUN : row === 2 ? SPR_ACT : SPR_IDLE)[frame % 4];
      const skin = '#f2c894', skinD = '#dda26e', skinL = '#ffd9ae', hairD = '#2b2118', OL = '#38271a';
      // Lưới pixel nguyên như sprite sheet mẫu: mọi tọa độ / kích thước làm tròn về số nguyên,
      // khối thân dùng góc vuông tuyệt đối + viền 2px nguyên — cạnh khớp đúng lưới 96×120 khi
      // hiển thị 1:1, hết vệt mờ nửa pixel do tọa độ thập phân và góc bo tròn.
      const R = function(x, y, w, h, f, o){ return pxB(Math.round(x), Math.round(y), Math.round(w), Math.round(h), f, o); };
      const B = function(x, y, bw, bh, f){ return '<rect x="' + Math.round(x) + '" y="' + Math.round(y) + '" width="' + Math.round(bw) + '" height="' + Math.round(bh) + '" rx="0" fill="' + f + '" stroke="' + OL + '" stroke-width="2"/>'; };
      const build = L.build || 'normal';
      const tw = build === 'thin' ? 30 : (build === 'sturdy' ? 42 : 36);
      const tx = 48 - tw / 2;
      const pants = L.dhoti ? '#e9e2cf' : '#37312b';
      const wpn = WEAPON[c.id];
      let g = R(19, 112, 58, 6, 'rgba(35,25,10,.30)');
      // bụi đất tung sau gót khi chạy
      if(row === 1){
        if(P.d === 0) g += R(5, 106, 8, 5, '#e8e2d4', .65) + R(0, 110, 6, 4, '#e8e2d4', .5);
        else if(P.d === 2) g += R(83, 106, 8, 5, '#e8e2d4', .65) + R(90, 110, 6, 4, '#e8e2d4', .5);
        else g += R(9, 109, 6, 4, '#e8e2d4', .45) + R(81, 109, 6, 4, '#e8e2d4', .45);
      }
      g += '<g transform="translate(' + (row === 1 ? 1.5 : 0) + ' ' + P.b + ')">';
      // ----- chân -----
      const legG = function(side, ang){
        const hx = side < 0 ? 41 : 55;
        let inner;
        if(L.sandals){
          inner = R(hx - 5.5, 88, 11, 18, pants) + R(hx - 6.5, 104, 14, 5, skinD) + R(hx - 6.5, 108, 14, 3.2, '#3a2c1c') + R(hx - 1.2, 102, 3, 5, '#3a2c1c');
        } else {
          inner = R(hx - 5.5, 88, 11, 18, pants) + R(hx - 5.5, 88, 11, 4, shadeC(pants === '#e9e2cf' ? '#cfc5ab' : pants, .22))
            + '<rect x="' + (hx - 7) + '" y="104" width="15" height="8" rx="0" fill="#2a2119" stroke="' + OL + '" stroke-width="2"/>';
        }
        return '<g transform="rotate(' + ang + ' ' + hx + ' 88)">' + inner + '</g>';
      };
      if(!L.dress) g += legG(-1, P.lL) + legG(1, P.lR);
      // ----- tay (trái sau thân, phải trước thân) -----
      const armSVG = function(side, ang, item){
        const sx = side < 0 ? tx - 2 : tx + tw + 2;
        const sw3 = L.robe ? 16 : 12;
        const col = side < 0 ? L.color2 : (L.armor ? '#7d7468' : L.color2);
        let s = '<g transform="rotate(' + ang + ' ' + sx + ' 62)">'
          + '<rect x="' + (sx - sw3/2) + '" y="59" width="' + sw3 + '" height="24" rx="0" fill="' + col + '" stroke="' + OL + '" stroke-width="2"/>'
          + R(sx - sw3/2 + 1.5, 75, sw3 - 3, 3.5, 'rgba(0,0,0,.18)')
          + '<rect x="' + (sx - 5) + '" y="81" width="10" height="10" rx="0" fill="' + skin + '" stroke="' + OL + '" stroke-width="2"/>';
        if(item){
          const wa = row === 2 ? P.w : (item === 'staff' ? -7 : item === 'tube' ? -10 : item === 'scroll' ? 5 : -4);
          s += '<g transform="translate(' + sx + ' 88) rotate(' + wa + ')">' + weaponSVG(item, row === 2 ? frame : -1) + '</g>';
        }
        return s + '</g>';
      };
      const itemL = c.id === 'hcm' ? 'book' : null;
      const itemR = c.id === 'hcm' ? null : (row === 2 ? wpn : (PROP[c.id] ? wpn : null));
      g += armSVG(-1, P.aL, itemL);
      // ----- thân áo: khối sáng trái, tối phải, viền đậm -----
      let torso = B(tx, 58, tw, 32, L.cloth)
        + R(tx + 2.5, 60.5, 4.5, 27, 'rgba(255,255,255,.20)')
        + R(tx + tw - 7, 60.5, 4.5, 27, 'rgba(0,0,0,.16)')
        + R(tx + 1, 84, tw - 2, 5, 'rgba(0,0,0,.14)');
      if(L.robe){ torso += R(tx, 79, tw, 4.5, L.color2) + R(43, 62, 10, 11, c.id === 'ltk' ? '#e8d194' : '#9e2b25') + R(46, 65, 4, 5, c.id === 'ltk' ? '#9e2b25' : '#d9ab3c'); }
      else if(!L.dress && !L.armor && !L.armorGold && !L.dhoti){ torso += R(tx, 80, tw, 5.5, L.color2) + R(45, 79.5, 6, 6.5, '#d9ab3c'); }
      if(c.id === 'hcm'){ torso += R(tx + 4, 67, 7, 7, 'rgba(0,0,0,.18)') + R(tx + tw - 11, 67, 7, 7, 'rgba(0,0,0,.18)') + R(47, 60, 2, 19, 'rgba(0,0,0,.25)'); }
      if(L.dhoti){
        torso = B(tx, 58, tw, 32, skin) + R(tx + tw - 7, 60.5, 4.5, 27, 'rgba(0,0,0,.10)');
        for(let i = 0; i < 5; i++){ torso += R(tx + 1 + i * (tw/5), 59 + i * 5.4, 7, 7, '#efe9dc'); }
        torso += R(tx, 83, tw, 7, '#e6dfcd') + R(tx, 83, tw, 2, 'rgba(0,0,0,.10)');
      }
      if(L.armor){
        torso += B(tx + 2, 60, tw - 4, 21, '#7d7468') + R(tx + 2, 60, tw - 4, 3, '#a39a89');
        [66.5, 72, 77.5].forEach(function(yy){ torso += R(tx + 2, yy, tw - 4, 2, 'rgba(0,0,0,.28)'); });
        torso += B(tx - 4, 55, 11, 11, '#8a6d1f') + B(tx + tw - 7, 55, 11, 11, '#8a6d1f') + R(tx, 81, tw, 5, '#9e2b25');
      }
      if(L.armorGold){
        torso += B(38, 60, 20, 19, '#a87f24') + R(38, 65, 20, 2, 'rgba(0,0,0,.25)') + R(38, 71, 20, 2, 'rgba(0,0,0,.25)') + R(45, 60, 5, 19, '#cfa14a');
      }
      if(L.sash){ torso += R(tx, 78, tw, 5, '#9e2b25'); }
      if(c.id === 'curie'){ torso += R(43, 58, 10, 5, '#e8e2d4'); }
      if(c.id === 'einstein'){ torso += R(43, 58, 10, 7, '#4c4a45') + R(46.5, 65, 3, 9, '#4c4a45'); }
      g += torso;
      // váy dài của Curie (thay chân) + giày nhỏ
      if(L.dress){
        const swy = row === 1 ? (frame % 2 ? 2 : -2) : 0;
        g += B(tx - 3, 76, tw + 6, 13, L.cloth) + B(tx - 6 + swy*.5, 88, tw + 12, 12, L.cloth) + B(tx - 9 + swy, 99, tw + 18, 11, L.cloth)
           + R(tx - 9 + swy, 104.5, tw + 18, 5.5, 'rgba(0,0,0,.20)')
           + '<rect x="34" y="' + (107 + (row === 1 && frame === 2 ? -3 : 0)) + '" width="13" height="7" rx="0" fill="#1d1915" stroke="' + OL + '" stroke-width="2"/>'
           + '<rect x="49" y="' + (107 + (row === 1 && frame === 0 ? -3 : 0)) + '" width="13" height="7" rx="0" fill="#1d1915" stroke="' + OL + '" stroke-width="2"/>';
      }
      // kiếm đeo hông khi chưa rút (hàng đứng yên / chạy)
      if(wpn === 'sword' && row !== 2){
        g += '<g transform="translate(70 84) rotate(34)">' + R(-2,-3,4.5,8,'#5d3d1c') + R(-8,-5.5,16,4,'#b08a2e') + R(-3,-27,6,21,'#c9ced6') + R(-2,-30,4,3.5,'#c9ced6') + '</g>';
      }
      // ----- cổ + đầu chibi: mặt to, mắt long lanh, miệng biểu cảm -----
      let head = R(43, 51, 10, 10, skinD);
      head += R(22.5, 36, 4.5, 10, skin) + R(69, 36, 4.5, 10, skin) + R(23.5, 39, 2.5, 5, skinD) + R(70, 39, 2.5, 5, skinD);
      head += R(30, 13, 36, 5, skin) + R(26, 18, 44, 30, skin) + R(30, 48, 36, 9, skin);
      head += R(63, 18, 7, 30, skinD, .5) + R(30, 52, 36, 5, skinD, .4) + R(28.5, 20, 4, 24, skinL, .55);
      const browC = (L.beard === 'white-mustache') ? '#dcdad2' : 'rgba(43,33,24,.8)';
      if(P.e === 'focus' || P.m === 'stern'){
        head += R(32, 30.5, 5.5, 3, browC) + R(37.2, 32.2, 5.5, 3, browC) + R(53.3, 32.2, 5.5, 3, browC) + R(58.5, 30.5, 5.5, 3, browC);
      } else if(P.e === 'happy'){ head += R(32, 28.8, 10.5, 2.8, browC) + R(53.5, 28.8, 10.5, 2.8, browC); }
      else { head += R(32, 31, 10.5, 2.8, browC) + R(53.5, 31, 10.5, 2.8, browC); }
      const eye = function(ex, mode){
        if(mode === 'blink') return R(ex, 41, 8.5, 2.6, hairD);
        if(mode === 'happy') return R(ex, 39.5, 8.5, 3, hairD) + R(ex, 36.3, 2.6, 3.4, hairD) + R(ex + 5.9, 36.3, 2.6, 3.4, hairD);
        return R(ex, 35.5, 8.5, 11, hairD) + R(ex + 1.2, 36.7, 3.2, 3.2, '#ffffff') + R(ex + 5.2, 43, 2, 2, 'rgba(255,255,255,.8)');
      };
      head += eye(33.5, P.e) + eye(54, P.e);
      if(L.glasses){
        head += '<rect x="31" y="33" width="14" height="14" rx="0" fill="rgba(200,225,240,.16)" stroke="#33302e" stroke-width="2"/>'
          + '<rect x="51" y="33" width="14" height="14" rx="0" fill="rgba(200,225,240,.16)" stroke="#33302e" stroke-width="2"/>'
          + R(45, 38.5, 6, 2.4, '#33302e') + R(26.5, 37, 4, 2.4, '#33302e') + R(65.5, 37, 4, 2.4, '#33302e');
      }
      head += R(46.8, 43.5, 2.6, 4, skinD);
      head += R(28.5, 45, 6.5, 3.4, '#e8907c', .4) + R(61, 45, 6.5, 3.4, '#e8907c', .4);
      if(P.m === 'open') head += R(43.5, 48, 9, 6.5, '#7c2d20') + R(45, 51.8, 6, 2.7, '#d97b6c');
      else if(P.m === 'grin') head += '<rect x="43" y="48" width="11" height="5" rx="0" fill="#ffffff" stroke="' + OL + '" stroke-width="2"/>';
      else if(P.m === 'stern') head += R(43.5, 49.5, 9, 2.4, '#8a4b2a');
      else head += R(44, 48.5, 8, 2.2, '#8a4b2a') + R(42.8, 47.2, 2.2, 2.2, '#8a4b2a') + R(51, 47.2, 2.2, 2.2, '#8a4b2a');
      // râu / ria nhận dạng từng người (vẽ phủ dưới cằm) — màu râu bạc dần theo độ tuổi của chương:
      // dạng "màu-hình": black/grey/white × goatee (chòm cằm) / long (dài) / mid (vừa) / mustache (ria mép)
      (function(){
        const bm = /^(white|black|grey)-(goatee|long|mid|mustache)$/.exec(L.beard || '');
        if(!bm) return;
        const tone = bm[1], shape = bm[2];
        const bc = tone === 'white' ? '#e6e4de' : (tone === 'grey' ? '#a8a296' : hairD);
        const tip = tone === 'white' ? '#cfccc2' : (tone === 'grey' ? '#948e81' : hairD);
        const streak = tone === 'black' ? 'rgba(255,255,255,.13)' : 'rgba(0,0,0,.10)';
        if(shape === 'goatee'){ head += R(40.5, 46.5, 15, 3.6, bc) + R(42.5, 52, 11, 5.5, bc) + R(45, 57.5, 6, 4.5, tip) + R(44.5, 50.8, 7, 2, '#8a4b2a'); }
        else if(shape === 'long'){ head += R(40.5, 46.5, 15, 3.6, bc) + R(35, 51, 26, 8, bc) + R(37.5, 59, 21, 9, bc) + R(41, 68, 14, 8, bc) + R(44, 76, 8, 6, tip) + R(40, 54, 3, 16, streak) + R(53, 54, 3, 14, streak) + (tone === 'white' ? R(44.5, 50.8, 7, 2, '#8a4b2a') : ''); }
        else if(shape === 'mid'){ head += R(40.5, 46.5, 15, 3.6, bc) + R(38, 51, 20, 7, bc) + R(41, 58, 14, 6, bc) + R(43, 54, 3, 8, streak); }
        else if(shape === 'mustache'){ head += tone === 'grey' ? R(40.5, 46.5, 15, 3.2, '#d8d8d2') : R(39, 46.5, 18, 4, bc) + R(41, 50.2, 14, 2.4, bc); }
      })();
      // tóc / mũ nhận dạng
      if(L.hairLocks){ head += R(19.5, 18, 6, 50, hairD) + R(70.5, 18, 6, 50, hairD) + R(19.5, 18, 6, 6, 'rgba(255,255,255,.14)'); }
      if(L.hair === 'long-white'){ head += R(20.5, 14, 7, 46, '#d8d5cc') + R(68.5, 14, 7, 46, '#d8d5cc') + R(23.5, 14, 4, 46, 'rgba(0,0,0,.10)') + R(27, 8, 42, 8, '#d8d5cc') + R(27, 8, 42, 2.6, 'rgba(0,0,0,.10)'); }
      if(L.hair === 'greyback'){ head += R(31, 6.5, 34, 5, '#cfd0cc') + R(27, 11, 42, 6.5, '#cfd0cc') + R(27, 11, 4, 15, '#cfd0cc') + R(65, 11, 4, 15, '#cfd0cc') + R(30, 11, 36, 2.4, 'rgba(0,0,0,.10)'); }
      if(L.hair === 'wild-white'){ head += R(23, 1, 16, 8, '#e8e8e4') + R(39, 0, 18, 9, '#e8e8e4') + R(56, 2, 15, 8, '#e8e8e4') + R(24, 8, 48, 8, '#e8e8e4') + R(19.5, 12, 7, 24, '#e8e8e4') + R(69.5, 12, 7, 24, '#e8e8e4') + R(24, 13, 48, 3, 'rgba(0,0,0,.08)') + R(21.8, 26, 3.4, 9, '#d5d2c8'); }
      if(L.hair === 'bun-black'){ head += R(30, 7, 36, 5, '#241d18') + R(26, 12, 44, 7, '#241d18') + R(26, 12, 4, 18, '#241d18') + R(66, 12, 4, 18, '#241d18') + R(67, 15, 11, 11, '#241d18') + R(70.5, 12.5, 4, 4, '#b08a2e') + R(28, 12, 40, 2.2, 'rgba(255,255,255,.16)'); }
      if(L.hair === 'bald'){ head += R(23.5, 28, 4, 11, '#e8e8e4') + R(68.5, 28, 4, 11, '#e8e8e4') + R(35, 17, 11, 4, '#ffffff', .28); }
      if(L.hat === 'helmet'){ head += R(29, 1.5, 38, 5.5, '#a87f24') + R(24.5, 7, 47, 9, '#a87f24') + R(24.5, 7, 47, 3, '#d9ab3c') + R(21.5, 16, 53, 4.5, '#8a6d1f') + R(24.5, 20, 5, 13, '#8a6d1f') + R(66.5, 20, 5, 13, '#8a6d1f') + R(41, 0, 14, 3.2, '#9e2b25'); }
      if(L.hat === 'khan-gold'){ head += R(25, 5, 46, 8.5, '#c49a35') + R(25, 13.5, 46, 5, '#a5762a') + R(25, 5, 46, 2.6, 'rgba(255,255,255,.22)') + R(42.5, 0, 11, 6, '#a5762a') + R(45, 0, 5, 6, '#c49a35') + R(67.5, 9, 5, 17, '#a5762a'); }
      if(L.hat === 'quan'){ head += R(26.5, 4, 43, 10, '#232030') + R(26.5, 14, 43, 3.6, '#14111d') + R(3.5, 9.5, 23, 5, '#232030') + R(69.5, 9.5, 23, 5, '#232030') + R(1.5, 7.5, 4.5, 9, '#232030') + R(90, 7.5, 4.5, 9, '#232030') + R(45, 0.5, 6, 4.5, '#d9ab3c'); }
      if(!L.hat && !L.hair && !L.hairLocks){ head += R(27, 9, 42, 8, hairD) + R(42.5, 2.5, 11, 7, hairD); }
      // trẻ con / thiếu niên: đầu to hơn so với thân cho đúng vóc dáng độ tuổi
      if(lk && lk.hs && lk.hs !== 1) head = '<g transform="translate(48 58) scale(' + lk.hs + ') translate(-48 -58)">' + head + '</g>';
      g += head;
      g += armSVG(1, P.aR, itemR);
      // vệt chém / nét vẽ ở frame hành động cao trào
      if(row === 2 && P.slash){
        if(wpn === 'sword') g += R(83, 28, 5, 12, '#ffffff', .85) + R(88, 43, 5, 13, '#ffe9a8', .8) + R(85, 59, 5, 11, '#ffffff', .6) + R(79, 20, 4, 8, '#ffe9a8', .7);
        if(wpn === 'brush') g += R(81, 32, 9, 4, '#31497a', .85) + R(85, 42, 10, 4, '#b3402f', .85) + R(80, 52, 8, 4, '#d9ab3c', .85);
        if(wpn === 'staff') g += R(83, 24, 4.5, 10, '#ffffff', .7) + R(88, 39, 4.5, 11, '#ffffff', .55);
      }
      g += '</g>';
      // thu nhỏ toàn thân theo độ tuổi (chân vẫn chạm đất tại y=119), người già hơi thấp hơn thời trẻ
      if(lk && lk.s && lk.s !== 1) g = '<g transform="translate(48 119) scale(' + lk.s + ') translate(-48 -119)">' + g + '</g>';
      const sz = size || [76, 95];
      return '<svg class="spr ' + (cls || "") + '" viewBox="0 0 96 120" width="' + sz[0] + '" height="' + sz[1] + '" shape-rendering="crispEdges" aria-hidden="true">' + g + '</svg>';
    }
    function avatarSVG(c, cls){
      return spriteSVG(c, 0, 0, null, cls);
    }

    function sealSVG(label){
      let star = '';
      [[46,20,8],[42,28,16],[38,36,24],[26,44,48],[34,52,12],[46,52,12],[36,60,8],[48,60,8],[34,68,6],[50,68,6]].forEach(function(b){ star += pxB(b[0], b[1], b[2], 7, '#9e2b25'); });
      return '<svg viewBox="0 0 100 100" width="96" height="96" aria-hidden="true">'
        + pxB(8, 8, 84, 84, 'none')
        + '<rect x="10" y="10" width="80" height="80" fill="rgba(217,171,60,.14)" stroke="#b08a2e" stroke-width="4"/>'
        + '<rect x="19" y="19" width="62" height="62" fill="none" stroke="#b08a2e" stroke-width="2"/>'
        + star + '</svg>';
    }

    /* Voi chiến pixel — biểu tượng của Hai Bà Trưng, đặt trong banner thẻ nhân vật */
    const ELEPHANT_SVG = '<svg viewBox="0 0 96 64" width="96" height="64" aria-hidden="true">'
      + pxB(38, 6, 22, 4, '#d9ab3c') + pxB(40, 10, 18, 9, '#9e2b25') + pxB(46, 2, 6, 5, '#d9ab3c')
      + pxB(28, 19, 46, 25, '#8d929e') + pxB(28, 19, 46, 5, '#a2a8b4')
      + pxB(13, 15, 20, 23, '#8d929e') + pxB(25, 19, 12, 16, '#767c89')
      + pxB(9, 30, 7, 21, '#8d929e') + pxB(9, 47, 10, 5, '#767c89')
      + pxB(15, 35, 7, 3, '#f2ecd8')
      + pxB(18, 24, 3.4, 3.4, '#232030')
      + pxB(31, 44, 8, 16, '#767c89') + pxB(45, 44, 8, 16, '#767c89') + pxB(61, 44, 8, 16, '#767c89')
      + pxB(74, 21, 3, 14, '#767c89')
      + '</svg>';

    /* ---------- Danh sách nhân vật ---------- */
    const DIFF_LEVEL = { "Dễ":1, "Trung bình":2, "Khó":3 };
    /* ---------- Artwork chân dung chi tiết cho 5 vĩ nhân (phong cách pixel-art chibi trong ảnh mẫu) ----------
       Dùng ở banner thẻ chọn nhân vật, đầu trang chi tiết và Bảo tàng (hình đại diện của nhân vật). */
    const CHAR_ART = { hcm:'assets/char-hcm.jpg', thd:'assets/char-thd.jpg', hbt:'assets/char-hbt.jpg', qt:'assets/char-qt.jpg', ltk:'assets/char-ltk.jpg' };
    /* Mô hình Pixel cắt nền (PNG trong suốt) của 5 vĩ nhân — chính là nhân vật pixel chibi
       chi tiết trong ảnh mẫu / banner trang chủ, dùng làm MÔ HÌNH NHÂN VẬT trong game. */
    const CHAR_CUT = { hcm:'assets/char-hcm-cut.webp', thd:'assets/char-thd-cut.webp', hbt:'assets/char-hbt-cut.webp', qt:'assets/char-qt-cut.webp', ltk:'assets/char-ltk-cut.webp' };
    /* Nhân vật khi THAM GIA GAME là mô hình pixel này: đi cảnh trên sân khấu, portrait lớn
       khi thoại, dải mốc tuổi, thẻ chương và thẻ kết thúc đều dùng cùng một mô hình pixel.
       Mốc tuổi từ nhỏ đến lớn (AGE_STAGES + stageLook) thể hiện qua KÍCH THƯỚC mô hình —
       thuở nhỏ mô hình nhỏ nhắn như trẻ con, trưởng thành cao lớn dần tới nguyên cỡ —
       kèm nhãn tuổi của từng chương. Hoạt họa (thở nhẹ khi đứng yên, nhún khi chạy,
       nhảy lên khi mở cổng) chạy bằng CSS trên chính mô hình pixel. */
    function pixelModelHTML(c, lk, baseH){
      const cut = (lk && lk.art) || CHAR_CUT[c.id];
      if(!cut) return spriteSVG(c, 0, 0, [96, 120], "", lk);
      const s = lk && lk.s ? lk.s : 1;
      const h = Math.round((baseH || 120) * s);
      return '<img class="fig-img" src="' + cut + '" alt="" style="height:' + h + 'px">';
    }
    function figureHTML(c, lk){
      const still = pixelModelHTML(c, lk, 120);
      if(!lk || !lk.art) return still;
      const sheet = lk.art.replace("assets/", "assets/walk/");
      return '<span class="walk-model">' + still + '<span aria-hidden="true" class="walk-frames" style="background-image:url(' + sheet + ')"></span></span>';
    }

    function renderChars(){
      const g = $("#char-grid");
      g.innerHTML = CHARACTERS.map(c=>{
        const chaps = c.chapters.map((ch,i)=>'<li><span class="n">'+(i+1)+'.</span><span>'+ch.title+'</span></li>').join("");
        const lv = DIFF_LEVEL[c.diff] || 2;
        const art = CHAR_ART[c.id];
        return '<article class="char-card">'
          + '<div class="char-banner'+(art ? ' has-art' : '')+'" style="background:linear-gradient(120deg,'+c.color+','+c.color2+')">'
          +   (art ? '<img class="char-art" src="'+art+'" alt="" loading="lazy">' : '')
          +   '<span class="years serif">'+c.years+'</span><span class="diff">Độ khó: '+c.diff+'<span class="diff-dots">'+"●".repeat(lv)+"○".repeat(3-lv)+'</span></span>'
          +   (c.id === "hbt" && !art ? '<span style="position:absolute;left:128px;bottom:0;opacity:.95;line-height:0">' + ELEPHANT_SVG + '</span>' : '')
          +   (art ? '' : '<span class="avatar-spot">'+avatarSVG(c)+'</span>')
          + '</div>'
          + '<div class="char-body"><h3>'+c.name+'</h3><p class="desc">'+c.desc+'</p>'
          + '<ul class="char-chaps">'+chaps+'</ul>'
          + '<button class="btn primary" data-char="'+c.id+'">Vào hành trình này</button>'
          + '</div></article>';
      }).join("");
      g.querySelectorAll("[data-char]").forEach(b=>b.addEventListener("click", ()=>{ trackEvent("chon_nhanvat"); renderDetail(b.dataset.char); showScreen("detail"); }));
      renderWorldChars();
    }

    /* ---------- Nhóm Danh nhân Thế giới — thẻ khóa "Sắp có" ---------- */
    function renderWorldChars(){
      const gw = $("#char-grid-world");
      if(!gw || typeof WORLD_CHARACTERS === "undefined") return;
      const lockSVG = '<svg width="11" height="12" viewBox="0 0 12 14" aria-hidden="true"><path d="M2.5 6V4.5a3.5 3.5 0 0 1 7 0V6" fill="none" stroke="#fdf6e3" stroke-width="1.8"/><rect x="1" y="6" width="10" height="7" rx="1.6" fill="#fdf6e3"/></svg>';
      gw.innerHTML = WORLD_CHARACTERS.map(w=>
        '<article class="char-card locked">'
        + '<div class="char-banner" style="background:linear-gradient(120deg,'+w.color+','+w.color2+')">'
        +   '<span class="lock-badge">'+lockSVG+'Sắp có</span>'
        +   '<span class="years serif">'+w.years+'</span>'
        +   '<span class="avatar-spot">'+avatarSVG(w)+'</span>'
        + '</div>'
        + '<div class="char-body"><h3>'+w.name+'</h3>'
        + '<p class="desc" style="font-weight:600;color:var(--gold)">'+w.field+'</p>'
        + '<p class="desc">'+w.desc+'</p>'
        + '<button class="btn soon" disabled aria-disabled="true">Sắp có</button>'
        + '</div></article>'
      ).join("");
    }

    /* ---------- Chi tiết nhân vật + chọn chương ---------- */
    let detailCharId = null;
    function renderDetail(charId){
      detailCharId = charId;
      const c = charById(charId);
      const sv = loadSave();
      const owned = completedChapters(charId);
      const ageStrip = '<div class="age-strip"><h4>Hành trình từ nhỏ đến lớn — 5 mốc đời người</h4>'
        + '<p>Đây là mô hình pixel của nhân vật — đúng hình bạn sẽ gặp khi đi cảnh và trong các hộp thoại. Mô hình lớn lên qua từng chương: thuở nhỏ nhỏ nhắn như trẻ con, rồi cao lớn dần tới nguyên cỡ khi trưởng thành, mỗi mốc kèm nhãn tuổi của chương đó.</p>'
        + '<div class="age-steps">' + c.chapters.map((ch,i)=>'<div class="age-step"><span class="age-art">'+pixelModelHTML(c, stageLook(c, i), 100)+'</span><span class="age-lab">'+(ageLabel(c, i) || '')+'</span><span class="age-chap">Chương '+(i+1)+' — '+ch.title+'</span></div>').join("") + '</div></div>';
      $("#detail-box").innerHTML =
        '<div class="detail-head">' + (CHAR_ART[charId] ? '<img class="detail-art" src="'+CHAR_ART[charId]+'" alt="Chân dung pixel-art của '+c.name+'">' : '') + '<span class="yrs">'+c.years+' &nbsp;•&nbsp; Độ khó: '+c.diff+'</span>'
        + '<h2>'+c.name+'</h2><p>'+c.desc+'</p>'
        + ageStrip
        + '<div class="mode-row"><button class="btn primary" id="btn-story">Chế độ Cốt truyện — từ chương 1</button>'
        + '<button class="btn" id="btn-goto-sulieu">Đọc Sử Liệu về '+c.name.split("—")[0].trim()+'</button></div>'
        + '<p style="margin-top:12px">Hoặc chơi tự do một chương đã mở — chương mở dần theo thứ tự, qua chương trước mới tới chương sau, chương đã qua chơi lại lúc nào cũng được:</p></div>';
      $("#chap-list").innerHTML = c.chapters.map((ch,i)=>{
        const done = owned.includes(i), unlocked = chapterUnlocked(charId, i);
        return '<div class="chap-card"><span class="chap-art">'+pixelModelHTML(c, stageLook(c, i), 92)+'</span><span class="meta">Chương '+(i+1)+' • '+ch.era+' • '+ch.place+(ageLabel(c, i) ? ' • Nhân vật '+ageLabel(c, i) : '')+'</span>'
          + '<h3>'+ch.title+'</h3><p>'+ch.summary+'</p>'
          + '<span class="art">Kỷ vật: <b>'+ch.artifact+'</b>'+(done?' &nbsp;<span class="done-tag">✓ Đã nhận</span>':'')+'</span>'
          + (unlocked ? '<button class="btn small gold" data-chap="'+i+'">' + (done ? 'Chơi lại chương này' : 'Chơi chương này') + '</button>'
                      : '<button class="btn small" disabled>Khóa — qua chương ' + i + ' trước</button>') + '</div>';
      }).join("");
      $("#btn-story").addEventListener("click", ()=>{
        if(loadSave() && loadSave().charId !== charId){
          openConfirm("Bắt đầu lượt chơi mới?", "Bạn đang có một lượt chơi đã lưu của nhân vật khác. Bắt đầu cốt truyện mới sẽ thay thế tiến độ đã lưu đó.", ()=>{
            S = newRun(charId, "story", 0); save(); enterStage(true);
          });
        } else if(loadSave() && loadSave().charId === charId && (loadSave().score>0 || loadSave().chapterIdx>0)){
          openConfirm("Chơi lại cốt truyện từ đầu?", "Tiến độ hiện tại của "+c.name+" sẽ được thay bằng một lượt chơi mới từ chương 1.", ()=>{
            S = newRun(charId, "story", 0); save(); enterStage(true);
          });
        } else {
          S = newRun(charId, "story", 0); save(); enterStage(true);
        }
      });
      $("#btn-goto-sulieu").addEventListener("click", ()=>{ renderSulieu(); showScreen("sulieu"); });
      $("#chap-list").querySelectorAll("[data-chap]").forEach(b=>b.addEventListener("click", ()=>{
        const idx = parseInt(b.dataset.chap, 10);
        if(!chapterUnlocked(charId, idx)) return;
        if(S && S.charId === charId){ S.mode = "free"; S.chapterIdx = idx; S.gatesDone = [false,false,false,false]; S.chapterMistakes = 0; S.skillUsedChapter = -1; S.legacyUsedChapter = -1; S.helperChapter = -1; }
        else { S = newRun(charId, "free", idx); }
        save(); enterStage(true);
      }));
    }

    /* ---------- Sử Liệu ---------- */
    function renderSulieu(){
      $("#sulieu-list").innerHTML = CHARACTERS.map(c=>
        '<article class="sulieu-item"><span class="yrs">'+c.years+'</span><h3>'+c.name+'</h3><p>'+c.sulieu+'</p>'
        + '<div class="fact-list"><h4>Tư liệu theo chương — “Bạn có biết?”</h4>'
        + c.chapters.map((ch,i)=>{
            const f = extraOf(c.id, i).fact;
            return f ? '<p><span class="fact-tag fact">Sự thật</span><b>Chương '+(i+1)+' — '+ch.title+':</b> '+f+'</p>' : '';
          }).join("")
        + '</div>'
        + '<p class="note-line">Nội dung kể lại đơn giản hóa phục vụ giáo dục, không phải văn bản lịch sử nguyên văn. Các đoạn “giả định” trong game luôn được gắn nhãn riêng để tránh nhầm lẫn với sự thật lịch sử.</p></article>'
      ).join("");
    }

    /* ---------- Bảo tàng vĩ nhân: kỷ vật + kết thúc đã mở khóa ---------- */
    function renderMuseum(){
      const g = loadGallery();
      let totEnd = 0, totAlt = 0, totArt = 0;
      CHARACTERS.forEach(c=>{ const e = g[c.id]; if(e){ totEnd += e.endings.length; if(e.alt) totAlt += 1; totArt += galleryArtifacts(e).length; } });
      $("#museum-box").innerHTML =
        '<p class="museum-total">Bạn đã mở <b>'+totEnd+'/20</b> kết thúc theo chỉ số và <b>'+totAlt+'/5</b> kết thúc giả định, sưu tầm <b>'+totArt+'/25</b> kỷ vật. Chơi lại với những lựa chọn khác ở Cổng Quyết Định để mở thêm kết thúc!</p>'
        + CHARACTERS.map(c=>{
          const e = g[c.id] || { endings:[], alt:false, artifacts:0 };
          const chips = STAT_KEYS.map(k=>{
            const has = e.endings.includes(k);
            return '<span class="end-chip'+(has?'':' locked')+'">'+(has ? '✓ ' : '')+c.endings[k].title+'</span>';
          }).join("");
          const alt = ALT_ENDINGS[c.id];
          const arts = c.chapters.map((cc,i)=>'<span class="artifact-chip'+(galleryArtifacts(e).includes(i) ? '' : ' dim')+'">◆ '+cc.artifact+'</span>').join("");
          return '<article class="museum-card"><div class="mhead"><span style="line-height:0">'+(CHAR_ART[c.id] ? '<img class="museum-art" src="'+CHAR_ART[c.id]+'" alt="">' : avatarSVG(c))+'</span>'
            + '<div><h3>'+c.name+'</h3><span class="myrs">'+c.years+' • Kỷ vật: '+galleryArtifacts(e).length+'/5 • Kết thúc: '+e.endings.length+'/4'+(e.alt?' + giả định':'')+'</span></div></div>'
            + '<div class="mrow"><span class="mlab">Kỷ vật đã sưu tầm</span><div class="artifacts">'+arts+'</div></div>'
            + '<div class="mrow"><span class="mlab">Kết thúc theo chỉ số cao nhất</span><div>'+chips+'</div></div>'
            + '<div class="mrow"><span class="mlab">Kết thúc giả định</span><div><span class="end-chip alt'+(e.alt?'':' locked')+'">'+(e.alt ? '✓ ' : '')+alt.title+'</span></div></div>'
            + '</article>';
        }).join("")
        + eventsPanelHTML();
    }

    /* ---------- Vẽ cảnh nền 2D theo loại cảnh ---------- */
    function rng(seed){ let s = seed; return ()=>{ s = (s*1103515245 + 12345) % 2147483648; return s/2147483648; }; }
    /* ---------- Pixel art: mọi hình vẽ bằng ô vuông, cạnh sắc như game 16-bit ---------- */
    function pxB(x, y, w, h, f, o){ return '<rect x="'+(+x).toFixed(1)+'" y="'+(+y).toFixed(1)+'" width="'+(+w).toFixed(1)+'" height="'+(+h).toFixed(1)+'" fill="'+f+'"'+(o ? ' opacity="'+o+'"' : '')+'/>'; }
    function pxMoon(cx, cy, r, f){
      let s = ''; const st = 8;
      for(let y = -r; y < r; y += st){
        const ym = y + st/2, hw = Math.floor(Math.sqrt(Math.max(0, r*r - ym*ym)) / st) * st;
        if(hw > 0) s += pxB(cx - hw, cy + y, hw*2, st, f);
      }
      s += pxB(cx - r*.34, cy - r*.28, 13, 9, 'rgba(122,112,84,.35)');
      s += pxB(cx + r*.20, cy + r*.08, 17, 9, 'rgba(122,112,84,.30)');
      s += pxB(cx + r*.02, cy - r*.55, 9, 9, 'rgba(122,112,84,.28)');
      return s;
    }
    function pxRidge(peaks, base, color, op){
      let d = 'M0 ' + base + ' L0 ' + peaks[0][1];
      for(let i = 0; i < peaks.length; i++){
        const pk = peaks[i];
        if(i > 0){ const pv = peaks[i-1], mx = Math.round((pv[0] + pk[0]) / 2); d += ' L' + mx + ' ' + pv[1] + ' L' + mx + ' ' + pk[1]; }
        d += ' L' + pk[0] + ' ' + pk[1];
      }
      d += ' L2400 ' + peaks[peaks.length-1][1] + ' L2400 ' + base + ' Z';
      return '<path d="' + d + '" fill="' + color + '" opacity="' + op + '"/>';
    }
    function tree(x, base, s, dark){
      const u = 6*s;
      const pal = dark ? ['#2f5529','#3d6b35','#4c7d40','#55853f'] : ['#8a6420','#a5762a','#b98a2e','#cfa14a'];
      const rows = [[-1,0,1],[-2,-1,0,1,2],[-3,-2,-1,0,1,2,3],[-3,-2,-1,0,1,2,3],[-2,-1,0,1,2],[-2,-1,0,1],[-1,0,1]];
      let g = pxB(x - u*.6, base - 5*u, u*1.2, 5*u, '#5d4030') + pxB(x - u*.6, base - 5*u, u*.55, 5*u, '#77563a');
      const topY = base - 12*u;
      rows.forEach(function(row, ri){
        row.forEach(function(dx, ci){
          g += pxB(x + dx*u - u/2, topY + ri*u, u, u, pal[Math.abs(dx*3 + ri*5 + ci) % 4]);
        });
      });
      g += pxB(x - 2.5*u, topY + 7*u, u, u, pal[0], .8) + pxB(x + 1.5*u, topY + 7*u, u, u, pal[0], .8);
      return '<g>' + g + '</g>';
    }
    function pine(x, base, sc){
      const u = 5*sc;
      let g = pxB(x - u*.7, base - 4*u, u*1.4, 4*u, '#5d4530');
      const tiers = [[3,'#476f3e'],[5,'#3a5c33'],[7,'#2f4d2a'],[9,'#476f3e']];
      tiers.forEach(function(t, i){
        g += pxB(x - t[0]*u/2, base - (5 + i*3.4)*u, t[0]*u, 3.6*u, t[1]);
      });
      return '<g>' + g + '</g>';
    }
    function house(x, base, s){
      const u = 4*s;
      let g = pxB(x + u, base - 8*u, 16*u, 8*u, 'rgba(60,40,15,.18)');
      g += pxB(x, base - 8*u, 16*u, 8*u, '#e6d3a3');
      g += pxB(x, base - 8*u, 16*u, 1.4*u, '#cbb483');
      g += pxB(x + 13*u, base - 8*u, 3*u, 8*u, 'rgba(90,60,20,.16)');
      g += pxB(x - u, base - 9.4*u, 18*u, 1.6*u, '#a8542f');
      g += pxB(x + u, base - 11*u, 14*u, 1.6*u, '#a8542f');
      g += pxB(x + 3*u, base - 12.6*u, 10*u, 1.6*u, '#8a3f20');
      g += pxB(x + 5*u, base - 14*u, 6*u, 1.5*u, '#8a3f20');
      g += pxB(x + 6.5*u, base - 5.4*u, 3*u, 5.4*u, '#6b4a2f');
      g += pxB(x + 1.8*u, base - 6*u, 2.6*u, 2.6*u, '#7d5a34') + pxB(x + 2.2*u, base - 5.6*u, 1.8*u, 1.8*u, '#ffe9a8');
      g += pxB(x + 11.6*u, base - 6*u, 2.6*u, 2.6*u, '#7d5a34') + pxB(x + 12*u, base - 5.6*u, 1.8*u, 1.8*u, '#ffe9a8');
      return '<g>' + g + '</g>';
    }
    function cloudG(cx, cy, sc, op){
      const u = 8*sc;
      return '<g opacity="' + op + '">'
        + pxB(cx - 5*u, cy, 10*u, u, '#eef1f6')
        + pxB(cx - 3*u, cy - u, 6*u, u, '#eef1f6')
        + pxB(cx - u, cy - 2*u, 3*u, u, '#eef1f6')
        + pxB(cx - 5*u, cy + u, 10*u, .8*u, '#c3ccdd')
        + '</g>';
    }
    function birdsFlock(r, n, y0){
      let b = '<g opacity=".55">';
      for(let i = 0; i < n; i++){
        const bx = 160 + r()*2050, by = y0 + r()*64;
        b += pxB(bx - 10, by - 3, 6, 3.4, '#454052') + pxB(bx - 3, by, 7, 3.4, '#454052') + pxB(bx + 5, by - 3, 6, 3.4, '#454052');
      }
      return b + '</g>';
    }

    /* Lớp xa — trời, nắng, mây, bóng núi / thành ở chân trời (chạy parallax chậm hơn cảnh gần) */
    /* Lớp xa — trời chạng vạng kẻ dải, trăng pixel, mây khối, bóng núi / thành bậc thang (parallax chậm) */
    function sceneFarSVG(type, chapterIdx, todId){
      todId = todId || 'dusk';
      const r = rng(4321 + chapterIdx*313 + type.length*97);
      const skies = {
        lang: ['#66769c','#8293b4','#a3b0c6','#c6c4ae','#e6d3a0','#f0dfae'],
        song: ['#5d7195','#7e90b1','#9fb0c6','#c2c6b6','#e2d2a2','#eedcae'],
        thanh:['#6d6f92','#8d84a0','#b09484','#d9b183','#eec987','#f2d492'],
        chien:['#6b5f7e','#8a6d80','#ad846e','#d9a56e','#eec987','#f2d492'],
        nui:  ['#5f7a94','#7d95ad','#a2b4bf','#c4c9b2','#e0d2a2','#eedcae']
      };
      /* Bảng màu trời theo khung giờ trong ngày (ghi đè bảng màu theo cảnh):
         bình minh tím-hồng ấm, sáng/trưa xanh sáng, đêm chàm sâu. Hoàng hôn giữ bảng màu gốc theo cảnh. */
      const TOD_SKIES = {
        dawn:['#5d6b9c','#8d84a8','#c09a8d','#e5bb90','#f2cf9c','#f6dfa8'],
        morning:['#5f83b8','#7fa3cc','#a3c0da','#c8d6c2','#e6d9a8','#f2e2ae'],
        noon:['#4f7fc0','#6f9bd2','#93b6de','#bcd0c4','#e8dcae','#f4e6b2'],
        night:['#101a36','#182747','#21345a','#2b4069','#364e77','#415a80']
      };
      const sk = TOD_SKIES[todId] || skies[type] || skies.lang;
      let s = '<svg class="bgfar" viewBox="0 0 2400 470" preserveAspectRatio="none" aria-hidden="true">';
      const bh = [72, 72, 72, 72, 72, 110]; let by = 0;
      for(let i = 0; i < 6; i++){ s += pxB(0, by, 2400, bh[i], sk[i]); by += bh[i]; }
      const starN = todId === 'night' ? 30 : (todId === 'dusk' ? 16 : (todId === 'dawn' ? 7 : 0));
      for(let i = 0; i < starN; i++){ const sx4 = r()*2400, sy4 = r()*120, so = .25 + r()*.4;
        if(i % 3 === 0) s += '<rect class="star" style="animation-delay:' + (r()*2.4).toFixed(1) + 's" x="' + sx4.toFixed(0) + '" y="' + sy4.toFixed(0) + '" width="5" height="5" fill="#ffffff" opacity="' + so.toFixed(2) + '"/>';
        else s += pxB(sx4, sy4, 4, 4, '#ffffff', so);
      }
      /* Thiên thể theo khung giờ: đêm / hoàng hôn là trăng pixel (hoàng hôn trăng thấp, ngả vàng);
         bình minh / sáng / trưa là mặt trời pixel có tia, vị trí cao dần theo giờ */
      if(todId === 'night' || todId === 'dusk'){
        const mx = 1740 + chapterIdx*95, my = todId === 'dusk' ? 118 : 86;
        s += pxB(mx - 66, my - 66, 132, 132, '#f6e7bd', .13) + pxB(mx - 52, my - 52, 104, 104, '#f6e7bd', .15);
        s += pxMoon(mx, my, 42, todId === 'dusk' ? '#f6dcae' : '#f2ecd8');
      } else {
        const sunXY = todId === 'dawn' ? [430, 148] : (todId === 'noon' ? [1240, 56] : [980, 82]);
        const sx = sunXY[0], sy = sunXY[1];
        s += pxB(sx - 58, sy - 58, 116, 116, '#ffd94d', .14) + pxB(sx - 46, sy - 46, 92, 92, '#ffd94d', .16);
        s += pxB(sx - 4, sy - 54, 8, 15, '#ffd94d', .8) + pxB(sx - 4, sy + 39, 8, 15, '#ffd94d', .8) + pxB(sx - 54, sy - 4, 15, 8, '#ffd94d', .8) + pxB(sx + 39, sy - 4, 15, 8, '#ffd94d', .8);
        s += pxB(sx - 30, sy - 30, 60, 60, '#f6c453') + pxB(sx - 22, sy - 22, 44, 44, '#ffd94d') + pxB(sx - 13, sy - 13, 26, 26, '#ffe9a8');
      }
      s += '<g class="driftF">';
      const cloudDim = todId === 'night' ? .45 : 1;
      for(let i = 0; i < 7; i++){ s += cloudG(130 + i*330 + r()*130, 44 + r()*58, .8 + r()*.7, (.45 + r()*.35) * cloudDim); }
      s += '</g>';
      s += birdsFlock(r, 4, 42);
      if(type === "nui" || type === "chien"){
        const c1 = type === "nui" ? "#5f7a68" : "#8a6a58", c2 = type === "nui" ? "#4c6656" : "#75584a";
        s += pxRidge([[0,300],[240,182],[420,262],[700,150],[960,286],[1240,188],[1500,290],[1780,162],[2060,280],[2400,196]], 470, c1, .55);
        s += pxRidge([[0,348],[330,246],[620,346],[960,236],[1300,348],[1660,248],[2020,346],[2400,262]], 470, c2, .68);
        if(type === "chien"){ for(let i = 0; i < 5; i++){ const sx2 = 300 + i*430 + r()*120, sy2 = 168 + r()*30; s += pxB(sx2 - 40, sy2, 84, 10, '#8d8378', .30) + pxB(sx2 - 16, sy2 - 12, 56, 10, '#8d8378', .24); } }
      } else if(type === "thanh"){
        let sky1 = '';
        for(let x = 30; x < 2350; x += 205){ const h = 30 + r()*36, w = 56 + r()*30;
          sky1 += pxB(x, 332 - h, w, h, '#a68d5f', .55) + pxB(x + w*.22, 332 - h - 10, w*.56, 10, '#a68d5f', .55);
        }
        s += sky1;
        s += pxB(1120, 208, 160, 124, '#97825a', .62)
           + pxB(1096, 208, 208, 12, '#97825a', .62)
           + pxB(1140, 178, 120, 30, '#97825a', .62) + pxB(1160, 152, 80, 26, '#97825a', .62)
           + pxB(1184, 268, 32, 64, '#6e5636', .62);
      } else if(type === "song"){
        s += pxRidge([[0,318],[500,282],[1000,312],[1600,286],[2400,306]], 470, '#7d9070', .5);
        s += pxB(1558, 246, 36, 56, '#647d5c', .8) + pxB(1546, 236, 60, 10, '#647d5c', .8) + pxB(1554, 214, 44, 10, '#647d5c', .8) + pxB(1566, 192, 20, 12, '#647d5c', .8);
        for(let i = 0; i < 8; i++){ const tx = 120 + i*290 + r()*90; s += tree(tx, 306, .5, true).replace('<g>', '<g opacity=".55">'); }
      } else {
        s += pxRidge([[0,322],[500,272],[1000,312],[1700,282],[2400,306]], 470, '#86977a', .5);
        s += pxRidge([[0,350],[600,312],[1200,342],[2400,334]], 470, '#75876a', .6);
        // bóng tháp chùa nhiều tầng ở chân trời làng quê
        s += pxB(2010, 252, 52, 56, '#5f6c88', .5) + pxB(2002, 246, 68, 8, '#5f6c88', .5) + pxB(2018, 224, 36, 22, '#5f6c88', .5) + pxB(2012, 218, 48, 7, '#5f6c88', .5) + pxB(2026, 202, 20, 16, '#5f6c88', .5) + pxB(2020, 196, 32, 6, '#5f6c88', .5) + pxB(2033, 186, 6, 10, '#5f6c88', .5);
        for(let i = 0; i < 10; i++){ const tx = 90 + i*235 + r()*80; s += tree(tx, 308, .45, true).replace('<g>', '<g opacity=".6">'); }
      }
      s += pxB(0, 296, 2400, 10, '#ffffff', .16) + pxB(0, 312, 2400, 6, '#ffffff', .09);
      s += '</svg>';
      return s;
    }