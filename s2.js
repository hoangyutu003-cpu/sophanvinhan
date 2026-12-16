
    "use strict";
    /* ============================================================
       NHÓM B — tính năng làm vừa (theo nghiên cứu thị trường 10/12/2026)
       B2 sự kiện ngẫu nhiên + ngân hàng câu hỏi Tri Thức + ôn câu đã sai
       B3 XP + danh hiệu + kỷ vật hiếm + kết thúc gần nhất
       B4 PWA: manifest + thêm vào màn hình chính (trang tĩnh 1 file
          không đăng ký được service worker ở thư mục gốc, nên chưa
          có chế độ offline đầy đủ — xem ghi chú trong panel trang chủ)
       B5 nhạc chiptune tự sinh bằng Web Audio, mặc định TẮT
       B6 nối Sử Liệu với game + xem lại câu Đổi Vận trong Bảo tàng
       B7 chế độ khó Sử gia / Kể chuyện + cơ chế ẩn mở ở chương 3
       Tất cả lưu trên máy người chơi, không cần server.
       ============================================================ */

    /* ---------- Cài đặt: chế độ khó + nhạc ---------- */
    const BSET_KEY = "sophanvinhan_settings_v1";
    function loadBSettings(){ try{ return Object.assign({ mode:"kechuyen", music:false }, JSON.parse(localStorage.getItem(BSET_KEY)) || {}); }catch(e){ return { mode:"kechuyen", music:false }; } }
    function saveBSettings(s){ try{ localStorage.setItem(BSET_KEY, JSON.stringify(s)); }catch(e){} }
    function getDiffMode(){ return loadBSettings().mode === "sugia" ? "sugia" : "kechuyen"; }
    function setDiffMode(m){ const s = loadBSettings(); s.mode = m; saveBSettings(s); renderMetaPanel(); }

    /* ---------- B3: XP, cấp bậc và danh hiệu ---------- */
    const BMETA_KEY = "sophanvinhan_meta_v1";
    const XP_LEVELS = [0, 100, 250, 450, 700, 1000, 1400, 1900, 2500, 3200];
    const XP_TITLES = ["Người mới vào sử", "Người nghe kể sử", "Người kể chuyện", "Bạn đồng hành của vĩ nhân", "Người giữ lửa", "Sử gia trẻ", "Sử gia", "Bậc thầy kể sử", "Đại sử gia", "Huyền thoại sống cùng sử"];
    const STYLE_TITLES = { tri:"Trí giả — người mở đường bằng trí tuệ", dung:"Người giữ lửa — không lùi bước", nhan:"Người gieo nhân — được lòng người", van:"Người nắm thời cơ — đọc được vận mệnh" };
    function loadBMeta(){ try{ return Object.assign({ xp:0 }, JSON.parse(localStorage.getItem(BMETA_KEY)) || {}); }catch(e){ return { xp:0 }; } }
    function saveBMeta(m){ try{ localStorage.setItem(BMETA_KEY, JSON.stringify(m)); }catch(e){} }
    function xpLevel(xp){ let lv = 0; XP_LEVELS.forEach((t,i)=>{ if(xp >= t) lv = i; }); return lv; }
    /* XP có sổ ghi theo mốc: mỗi cổng / chương / sự kiện / kết thúc chỉ cho XP
       lần đầu, chơi lại cùng một chương không cày XP được nữa. Không có
       uniqueId thì cộng như cũ. Trả về số XP thật sự đã cộng. */
    function addXP(n, uniqueId){
      const m = loadBMeta(); const before = xpLevel(m.xp);
      if(uniqueId){
        if(!Array.isArray(m.xpAwarded)) m.xpAwarded = [];
        if(m.xpAwarded.includes(uniqueId)) return 0;
        m.xpAwarded.push(uniqueId);
      }
      m.xp += n; saveBMeta(m);
      if(xpLevel(m.xp) > before && typeof floatScore === "function"){ /* lên cấp được thông báo ở panel trang chủ */ }
      renderMetaPanel();
      return n;
    }
    function styleTitle(){
      const g = loadGallery(); const counts = { tri:0, dung:0, nhan:0, van:0 };
      CHARACTERS.forEach(c=>{ const e = g[c.id]; if(e && Array.isArray(e.endings)) e.endings.forEach(k=>{ if(counts[k] !== undefined) counts[k]++; }); });
      let best = null, bn = 0;
      STAT_KEYS.forEach(k=>{ if(counts[k] > bn){ bn = counts[k]; best = k; } });
      return (best && bn >= 2) ? STYLE_TITLES[best] : null;
    }
    function recordLastRun(c, key){
      const sorted = STAT_KEYS.slice().sort((a,b)=>S.stats[b] - S.stats[a]);
      const second = sorted[1];
      recordGallery(c.id, (g)=>{ g.lastRun = { key:key, second:second, gap:(S.stats[key] - S.stats[second]), date:new Date().toISOString().slice(0,10) }; });
    }
    function nearMissHTML(c, key){
      const sorted = STAT_KEYS.slice().sort((a,b)=>S.stats[b] - S.stats[a]);
      const second = sorted[1], gap = S.stats[key] - S.stats[second];
      if(gap <= 0) return '<p class="end-progress">Kết thúc này thắng sát nút — ' + STAT_NAMES[second] + ' bằng điểm với ' + STAT_NAMES[key] + '.</p>';
      return '<p class="end-progress">Suýt nữa: bạn đã ở rất gần kết thúc “' + c.endings[second].title + '” — ' + STAT_NAMES[second] + ' đạt ' + S.stats[second] + ' điểm, chỉ kém ' + STAT_NAMES[key] + ' đúng ' + gap + ' điểm. Chơi lại và dồn thêm vài lựa chọn theo hướng ' + STAT_NAMES[second] + ' là mở được kết thúc đó.</p>';
    }

    /* ---------- B5: Nhạc chiptune tự sinh (Web Audio) + tiếng báo hiệu ---------- */
    let BAudio = null, BMusicTimer = null, BMusicStep = 0;
    const BMEL = [440,0,523.25,0,587.33,0,659.25,0,783.99,0,659.25,587.33,523.25,0,440,0,392,0,440,0,523.25,0,587.33,0,659.25,587.33,523.25,440,392,0,440,0];
    function bAudioCtx(){
      if(!BAudio){ try{ BAudio = new (window.AudioContext || window.webkitAudioContext)(); }catch(e){ BAudio = null; } }
      if(BAudio && BAudio.state === "suspended") BAudio.resume();
      return BAudio;
    }
    function bTone(freq, t0, dur, type, vol){
      const ctx = BAudio; if(!ctx || !freq) return;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type || "square"; o.frequency.value = freq;
      g.gain.setValueAtTime(vol, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(t0); o.stop(t0 + dur + 0.02);
    }
    function sting(kind){
      if(!loadBSettings().music) return;
      const ctx = bAudioCtx(); if(!ctx) return;
      const t = ctx.currentTime + 0.01;
      if(kind === "good"){ [523.25, 659.25, 783.99].forEach((f,i)=>bTone(f, t + i*0.09, 0.16, "square", 0.05)); }
      else if(kind === "bad"){ [196, 146.83].forEach((f,i)=>bTone(f, t + i*0.13, 0.18, "sawtooth", 0.035)); }
      else { [392, 523.25].forEach((f,i)=>bTone(f, t + i*0.1, 0.2, "triangle", 0.06)); }
    }
    function bMusicStart(){
      const ctx = bAudioCtx(); if(!ctx || BMusicTimer) return;
      BMusicStep = 0;
      BMusicTimer = setInterval(()=>{
        if(!loadBSettings().music){ bMusicStop(); return; }
        const t = ctx.currentTime + 0.02;
        bTone(BMEL[BMusicStep % BMEL.length], t, 0.19, "square", 0.028);
        if(BMusicStep % 4 === 0) bTone(BMusicStep % 8 === 0 ? 110 : 164.81, t, 0.3, "triangle", 0.04);
        BMusicStep++;
      }, 215);
    }
    function bMusicStop(){ if(BMusicTimer){ clearInterval(BMusicTimer); BMusicTimer = null; } }
    function setMusic(on){
      const s = loadBSettings(); s.music = !!on; saveBSettings(s);
      if(on){ bMusicStart(); } else { bMusicStop(); }
      document.querySelectorAll("#hud-music").forEach(b=>{ b.textContent = "Nhạc: " + (on ? "Bật" : "Tắt"); });
      renderMetaPanel();
    }

    /* ---------- B2a: Ngân hàng câu hỏi Cổng Tri Thức ----------
       Mỗi lần mở cổng, bốc 1 trong 3 câu: câu gốc của chương + 2 câu
       trong ngân hàng riêng của nhân vật đó (3 câu/nhân vật dưới đây). */
    const QUIZ_EXTRA = {
      hcm:[
        { q:"Bản Yêu sách của nhân dân An Nam năm 1919 được Nguyễn Ái Quốc gửi tới hội nghị quốc tế nào?", opts:["Hội nghị Versailles (Pháp)","Hội nghị Genève (Thụy Sĩ)","Hội nghị Potsdam (Đức)","Hội nghị Bandung (Indonesia)"], a:0, hint:"Hội nghị của các nước thắng trận sau Chiến tranh thế giới thứ nhất, họp tại Pháp.", exp:"Năm 1919, Nguyễn Ái Quốc thay mặt những người Việt yêu nước tại Pháp gửi bản Yêu sách 8 điểm tới Hội nghị Versailles, đòi các quyền tự do, bình đẳng cho nhân dân An Nam." },
        { q:"Năm 1920, Nguyễn Ái Quốc là một trong những người sáng lập đảng nào tại Pháp?", opts:["Đảng Cộng sản Pháp","Đảng Xã hội Pháp","Đảng Cộng hòa Pháp","Đảng Công nhân Pháp"], a:0, hint:"Đảng ra đời từ Đại hội Tours tháng 12/1920.", exp:"Tại Đại hội Tours (12/1920), Nguyễn Ái Quốc bỏ phiếu tán thành Quốc tế Cộng sản và trở thành một trong những người sáng lập Đảng Cộng sản Pháp." },
        { q:"Tác phẩm “Bản án chế độ thực dân Pháp” của Nguyễn Ái Quốc xuất bản lần đầu vào năm nào?", opts:["1925","1919","1930","1945"], a:0, hint:"Xuất bản tại Paris, giữa thập niên 1920.", exp:"“Bản án chế độ thực dân Pháp” xuất bản tại Paris năm 1925, tố cáo tội ác của thực dân Pháp ở Đông Dương và các thuộc địa, thức tỉnh nhiều người đọc trong và ngoài nước." } ],
      thd:[
        { q:"“Hịch tướng sĩ” của Trần Hưng Đạo ra đời trong bối cảnh nào?", opts:["Trước cuộc kháng chiến chống Nguyên – Mông lần thứ hai","Sau chiến thắng Bạch Đằng năm 1288","Khi ông về nghỉ ở Vạn Kiếp cuối đời","Trong cuộc kháng chiến chống Tống"], a:0, hint:"Bài hịch nhằm khích lệ tướng sĩ trước khi quân Nguyên – Mông sang xâm lược lần hai (1285).", exp:"Hịch tướng sĩ (khoảng 1284–1285) được viết để răn dạy, khích lệ tướng sĩ trước cuộc kháng chiến chống Nguyên – Mông lần thứ hai, nổi tiếng với câu “ta thường tới bữa quên ăn, nửa đêm vỗ gối”." },
        { q:"Trận Bạch Đằng năm 1288 — chiến thắng quyết định trước quân Nguyên – Mông — do ai chỉ huy phía Đại Việt?", opts:["Trần Hưng Đạo","Trần Quang Khải","Phạm Ngũ Lão","Trần Nhật Duật"], a:0, hint:"Vị Quốc công tiết chế thống lĩnh quân đội cả ba lần kháng chiến.", exp:"Năm 1288, Trần Hưng Đạo chỉ huy trận Bạch Đằng, dùng cọc ngầm và thủy triều tiêu diệt đoàn thuyền của Ô Mã Nhi, kết thúc thắng lợi cuộc kháng chiến lần thứ ba." },
        { q:"Trần Hưng Đạo sinh ra ở phủ Thiên Trường, nay thuộc tỉnh nào?", opts:["Nam Định","Hải Dương","Hưng Yên","Thái Bình"], a:0, hint:"Quê cha của ông ở phía nam đồng bằng sông Hồng.", exp:"Trần Hưng Đạo (Trần Quốc Tuấn) sinh tại phủ Thiên Trường, nay thuộc tỉnh Nam Định. Cuối đời ông về sống ở Vạn Kiếp (Hải Dương) và mất tại đó năm 1300." } ],
      hbt:[
        { q:"Cuộc khởi nghĩa Hai Bà Trưng bùng nổ vào năm nào?", opts:["Năm 40","Năm 128","Năm 248","Năm 938"], a:0, hint:"Ngay trong thế kỷ I sau Công nguyên, dưới ách đô hộ nhà Đông Hán.", exp:"Mùa xuân năm 40, hai chị em Trưng Trắc và Trưng Nhị phất cờ khởi nghĩa ở Hát Giang, được các Lạc tướng và nhân dân khắp nơi hưởng ứng, đánh đuổi thái thú Tô Định." },
        { q:"Sau khi khởi nghĩa thắng lợi, Hai Bà Trưng đóng đô ở đâu?", opts:["Mê Linh","Cổ Loa","Hoa Lư","Thăng Long"], a:0, hint:"Quê hương của hai bà, nay thuộc Hà Nội.", exp:"Thắng lợi năm 40, Trưng Trắc được tôn làm vương (Trưng Vương), đóng đô tại Mê Linh — quê hương của hai bà — và xá thuế hai năm cho dân." },
        { q:"Trưng Trắc và Trưng Nhị là con gái của ai?", opts:["Một Lạc tướng ở huyện Mê Linh","Vua An Dương Vương","Thái thú Tô Định","Một thủ lĩnh người Hán"], a:0, hint:"Cha của hai bà giữ chức danh thủ lĩnh địa phương thời Hùng Vương để lại.", exp:"Hai bà là con gái của một Lạc tướng huyện Mê Linh. Trưng Trắc có chồng là Thi Sách — cũng là con một Lạc tướng — người bị thái thú Tô Định sát hại, càng thôi thúc cuộc khởi nghĩa." } ],
      qt:[
        { q:"Nguyễn Huệ lên ngôi hoàng đế, lấy niên hiệu Quang Trung, vào năm nào?", opts:["1788","1778","1789","1802"], a:0, hint:"Cuối năm đó, trước khi ra Bắc đại phá quân Thanh.", exp:"Tháng 11 âm lịch năm 1788, Nguyễn Huệ lên ngôi hoàng đế tại núi Bân (Phú Xuân), lấy niên hiệu Quang Trung, rồi lập tức hành quân ra Bắc đánh quân Thanh." },
        { q:"Chiến thắng đại phá quân Thanh của Quang Trung diễn ra vào dịp nào?", opts:["Tết Nguyên đán Kỷ Dậu 1789","Tết Trung thu 1788","Rằm tháng bảy 1789","Tết Đoan ngọ 1790"], a:0, hint:"Đại quân ăn Tết sớm rồi hành quân thần tốc, đánh vào đúng những ngày đầu năm mới.", exp:"Đêm 30 Tết Kỷ Dậu (1789), Quang Trung mở đầu cuộc tấn công; chỉ trong 5 ngày, quân Tây Sơn thắng lớn ở Ngọc Hồi – Đống Đa, giải phóng Thăng Long." },
        { q:"Vua Quang Trung chủ trương dùng loại chữ nào trong văn bản hành chính và thi cử để đề cao văn hóa dân tộc?", opts:["Chữ Nôm","Chữ Hán phồn thể","Chữ Quốc ngữ","Chữ Phạn"], a:0, hint:"Loại chữ ghi âm tiếng Việt, do người Việt sáng tạo trên cơ sở chữ Hán.", exp:"Quang Trung cho dùng chữ Nôm trong chiếu chỉ, văn bản nhà nước và thi cử, lập Viện Sùng chính dịch sách ra chữ Nôm — một nỗ lực lớn nhằm khẳng định văn hóa dân tộc." } ],
      ltk:[
        { q:"Bài thơ “Nam quốc sơn hà” gắn liền với cuộc kháng chiến chống quân xâm lược nào?", opts:["Nhà Tống (1075 – 1077)","Nhà Nguyên (1285)","Nhà Minh (1407)","Nhà Thanh (1789)"], a:0, hint:"Cuộc chiến mà Lý Thường Kiệt là nhân vật trung tâm, với phòng tuyến sông Như Nguyệt.", exp:"“Nam quốc sơn hà” được coi là bản tuyên ngôn độc lập đầu tiên của Việt Nam, gắn với cuộc kháng chiến chống Tống (1075–1077) do Lý Thường Kiệt lãnh đạo." },
        { q:"Năm 1075, Lý Thường Kiệt chủ động đưa quân sang đất Tống theo chủ trương nào?", opts:["“Ngồi yên đợi giặc không bằng đánh trước để chặn thế mạnh của giặc”","Đánh nhanh thắng nhanh rồi rút về trong một ngày","Chỉ phòng thủ, tuyệt đối không ra khỏi biên giới","Nhờ nước khác đánh hộ"], a:0, hint:"Chủ trương này thường được gọi là “tiên phát chế nhân”.", exp:"Lý Thường Kiệt chủ trương “tiên phát chế nhân”: chủ động tấn công các căn cứ Ung châu, Khâm châu, Liêm châu của nhà Tống để phá thế chuẩn bị xâm lược, rồi rút về lập phòng tuyến Như Nguyệt." },
        { q:"Phòng tuyến Như Nguyệt của Lý Thường Kiệt nằm bên bờ con sông nào ngày nay?", opts:["Sông Cầu","Sông Hồng","Sông Đuống","Sông Thương"], a:0, hint:"Con sông chảy qua vùng Bắc Ninh – Bắc Giang.", exp:"Phòng tuyến Như Nguyệt được đắp dọc bờ nam sông Như Nguyệt — tức sông Cầu ngày nay — chặn đứng quân Tống trong nhiều tháng cho tới khi chúng phải rút lui năm 1077." } ]
    };
    /* Câu phụ chỉ xuất hiện từ chương mà nội dung của câu đã tới (chỉ số chương
       tính từ 0, cùng thứ tự với QUIZ_EXTRA) — không lộ chuyện của chương sau:
       vd câu Bạch Đằng 1288 chỉ từ chương 4, câu chữ Nôm chỉ từ chương 5. */
    const QUIZ_EXTRA_MIN = { hcm:[2,2,3], thd:[2,3,0], hbt:[2,3,0], qt:[3,3,4], ltk:[3,2,3] };
    function eligibleQuizExtras(charId, chapterIdx){
      return (QUIZ_EXTRA[charId] || []).filter((q,i)=>chapterIdx >= ((QUIZ_EXTRA_MIN[charId] || [])[i] || 0));
    }
    const _origQuizGateB = openQuizGate;
    openQuizGate = function(kind){
      if(kind === 1 && typeof curChapter === "function" && S){
        const ch = curChapter();
        const extras = eligibleQuizExtras(S.charId, S.chapterIdx).slice();
        const pool = [ch.g2];
        for(let i = 0; i < 2 && extras.length; i++){ pool.push(extras.splice(Math.floor(Math.random() * extras.length), 1)[0]); }
        const pick = pool[Math.floor(Math.random() * pool.length)];
        const orig = ch.g2;
        ch.g2 = pick;
        _origQuizGateB(kind);
        ch.g2 = orig;
        return;
      }
      _origQuizGateB(kind);
    };

    /* ---------- B2b: Sự kiện ngẫu nhiên giữa các cổng ---------- */
    const RAND_EVENTS = [
      { title:"Cơn mưa bất chợt", text:"Mưa lớn đổ xuống giữa đường, {name} cùng đoàn người trú dưới mái hiên một nhà dân. Bà chủ nhà mang ra ấm nước nóng và kể chuyện làng quê những năm khó khăn.", choices:[
        { t:"Ở lại trò chuyện, nghe cho hết câu chuyện của dân làng.", d:{nhan:4}, r:"Những câu chuyện đời thường ấy giúp bạn hiểu lòng dân hơn bất cứ bản báo cáo nào." },
        { t:"Cảm ơn rồi đi ngay khi mưa ngớt, việc đang chờ phía trước.", d:{dung:3, van:-2}, r:"Bạn giữ được nhịp hành trình, dù bỏ lỡ một buổi chuyện trò ấm áp." } ] },
      { title:"Người lạ xin đi nhờ", text:"Một người lạ mặt xin đi nhờ một đoạn đường và một bữa cơm. Người quanh bạn tỏ ý dè chừng — thời buổi này, tin ai cũng phải cẩn thận.", choices:[
        { t:"Cho đi nhờ và chia phần cơm — giúp người trước, cẩn thận sau.", d:{nhan:4, van:-2}, r:"Người lạ cảm ơn rối rít. Lòng tốt luôn có rủi ro, nhưng cũng là thứ làm nên uy tín của bạn." },
        { t:"Từ chối khéo, giữ an toàn cho cả đoàn là trên hết.", d:{tri:3}, r:"Bạn chọn sự thận trọng. Người lạ lặng lẽ rời đi, và đoàn tiếp tục hành trình an toàn." } ] },
      { title:"Lá thư từ phương xa", text:"Một lá thư tay đến sau nhiều tháng chờ đợi: vài dòng ngắn ngủi từ một người bạn cũ ở phương xa, kể rằng nơi ấy người ta sống và nghĩ khác hẳn quê nhà.", choices:[
        { t:"Đọc đi đọc lại, ghi chép những điều mới lạ vào sổ tay.", d:{tri:4}, r:"Mỗi trang ghi chép là một viên gạch cho những quyết định lớn sau này." },
        { t:"Cất thư đi, để dành niềm vui ấy cho một đêm yên tĩnh.", d:{van:3}, r:"Tin vui từ xa như một điềm lành cho chặng đường sắp tới." } ] },
      { title:"Lời đồn trong chợ", text:"Ở khu chợ đông người, bạn nghe một lời đồn không hay về chính mình. Người kể nói rất quả quyết, dù chẳng ai kiểm chứng được điều gì.", choices:[
        { t:"Điềm nhiên như không — việc mình làm sẽ tự trả lời thay.", d:{dung:3, nhan:2}, r:"Sự điềm tĩnh của bạn khiến lời đồn mất dần đất sống." },
        { t:"Tìm hiểu ngọn ngành xem lời đồn bắt đầu từ đâu.", d:{tri:4, dung:-2}, r:"Bạn lần ra được nguồn tin sai lệch — mất chút thời gian, nhưng rõ được lòng người." } ] },
      { title:"Mùa màng trước mắt", text:"Đi qua cánh đồng, bạn thấy lúa năm nay trĩu bông hơn hẳn mọi năm. Nông dân cười nói rộn ràng, trẻ con chạy theo người lớn ra đồng.", choices:[
        { t:"Dừng lại hỏi thăm mùa màng và đời sống của bà con.", d:{nhan:4}, r:"Niềm vui của người dân là thước đo thật nhất cho những việc bạn đang làm." },
        { t:"Ghi nhớ hình ảnh này làm động lực cho chặng đường dài.", d:{van:3}, r:"Một mùa vàng trong ký ức — thứ sẽ níu bạn đứng vững trong những ngày giông bão." } ] },
      { title:"Người bạn cũ", text:"Giữa đường, bạn bất ngờ gặp lại một người bạn thuở thiếu thời. Hai người chỉ kịp uống với nhau một chén nước và nhắc vài chuyện xưa.", choices:[
        { t:"Hỏi thăm kỹ cuộc sống của bạn, hứa sẽ tìm cách giúp đỡ.", d:{nhan:4}, r:"Tình bạn cũ được nối lại — thêm một người thân tín trên đường đời." },
        { t:"Chia sẻ với bạn những điều mình đang ấp ủ cho tương lai.", d:{tri:3, van:2}, r:"Nói ra được điều ấp ủ, bạn thấy con đường phía trước rõ ràng hơn một chút." } ] },
      { title:"Cơn sốt nhẹ", text:"Một buổi sáng, bạn thức dậy với cơn sốt nhẹ và cái đầu nặng trĩu. Việc thì chất chồng, mà cơ thể thì đòi được nghỉ.", choices:[
        { t:"Nghỉ trọn một ngày, giao việc lại cho người tin cậy.", d:{tri:3, dung:-2}, r:"Một ngày nghỉ đổi lấy nhiều ngày khỏe mạnh sau đó — và bạn học được cách tin người." },
        { t:"Cố làm việc như thường, không muốn ai thấy mình yếu.", d:{dung:4, van:-2}, r:"Ý chí thắng được cơn sốt, nhưng cơ thể sẽ nhớ món nợ này." } ] },
      { title:"Đêm trăng khó ngủ", text:"Đêm trăng sáng, bạn trở dậy đi dạo một mình. Những việc đã qua và những việc sắp tới cứ lần lượt hiện về trong đầu.", choices:[
        { t:"Ngồi xuống, sắp xếp lại trong đầu điều gì là quan trọng nhất.", d:{tri:4}, r:"Giữa đêm yên tĩnh, bạn nhìn ra được thứ tự ưu tiên mà ban ngày ồn ào che mất." },
        { t:"Để lòng mình trôi theo ánh trăng, mai tính tiếp.", d:{nhan:3}, r:"Một đêm thả lỏng — sáng mai thức dậy, lòng nhẹ đi nhiều." } ] },
      { title:"Đứa trẻ lạc đường", text:"Một đứa trẻ khóc lạc giữa đường đông, không nhớ đường về nhà. Mọi người đều đang vội với việc của mình.", choices:[
        { t:"Dừng mọi việc, dắt tay đứa trẻ đi tìm người thân.", d:{nhan:5, van:-2}, r:"Mất gần một canh giờ, nhưng tiếng khóc đã thành tiếng cười. Việc tử tế không bao giờ là việc thừa." },
        { t:"Nhờ người dân gần đó trông giúp rồi đi tiếp việc lớn.", d:{tri:3}, r:"Bạn sắp xếp ổn thỏa cho đứa trẻ mà không lỡ việc chung." } ] },
      { title:"Thương nhân phương xa", text:"Một thương nhân từng đi nhiều nơi dừng chân nghỉ và kể chuyện xứ lạ: những thành phố lớn, những luật lệ khác hẳn quê nhà.", choices:[
        { t:"Hỏi thật kỹ về cách người xứ khác tổ chức cuộc sống.", d:{tri:5}, r:"Hiểu biết về thế giới bên ngoài là vốn quý mà không trường lớp nào ở quê nhà dạy được." },
        { t:"Kể lại cho ông ta nghe về quê hương mình với niềm tự hào.", d:{van:3, nhan:2}, r:"Câu chuyện về quê nhà qua lời bạn khiến người khách phương xa gật gù kính nể." } ] },
      { title:"Cây cầu gãy sau lũ", text:"Nước lũ vừa rút, cây cầu gỗ trên đường đi đã gãy mất một nhịp. Dân làng đang loay hoay tìm cách qua sông.", choices:[
        { t:"Xắn tay cùng dân làng sửa lại cầu trước khi đi tiếp.", d:{nhan:4, dung:2}, r:"Mồ hôi đổ xuống cùng bà con — cây cầu mới xong, lòng người cũng nối lại gần nhau hơn." },
        { t:"Tìm đường vòng qua bến đò, dù xa hơn nhiều.", d:{van:-3, tri:3}, r:"Đường vòng xa nhưng an toàn; bạn ghi nhớ thêm một tuyến đường mới cho sau này." } ] },
      { title:"Tin khẩn lúc nửa đêm", text:"Nửa đêm, một người đưa tin gõ cửa với gương mặt thất sắc: có việc gấp cần bạn quyết ngay, không thể chờ tới sáng.", choices:[
        { t:"Thức dậy xử lý ngay — việc khẩn không chờ người ngủ.", d:{dung:4}, r:"Quyết định trong đêm của bạn giữ được thế chủ động cho cả chặng sau." },
        { t:"Nghe kỹ tình hình, chỉ quyết phần khẩn, phần còn lại để sáng rõ hơn.", d:{tri:4}, r:"Bình tĩnh giữa đêm khẩn cấp — bạn không để sự hoảng loạn quyết thay mình." } ] },
      { title:"Người lính già kể chuyện", text:"Bên bếp lửa, một người lính già kể lại những trận đánh và những người đồng đội đã ngã xuống từ thời trai trẻ của ông.", choices:[
        { t:"Nghe hết câu chuyện, hỏi kỹ những bài học xương máu.", d:{tri:3, nhan:2}, r:"Kinh nghiệm của người đi trước là thứ không sách vở nào chép đủ." },
        { t:"Hứa sẽ ghi nhớ và kể lại câu chuyện này cho lớp trẻ.", d:{nhan:4}, r:"Câu chuyện của người lính già sẽ còn sống mãi qua lời kể của bạn." } ] },
      { title:"Đoàn người di cư", text:"Bạn gặp một đoàn người gồng gánh rời quê đi tìm đất mới vì mất mùa triền miên. Ánh mắt ai cũng mệt mỏi nhưng vẫn còn hy vọng.", choices:[
        { t:"Chia lương thực dự trữ của đoàn mình cho họ.", d:{nhan:5, van:-2}, r:"Phần lương thực vơi đi, nhưng bạn hiểu thêm một điều: nỗi khổ của dân mới là việc lớn nhất cần giải quyết." },
        { t:"Chỉ đường và dặn dò họ những nơi đất lành phía trước.", d:{tri:3, nhan:2}, r:"Lời chỉ đường đúng lúc đôi khi quý không kém một bữa cơm." } ] }
    ];
    const _origFinishGateB = finishGate;
    finishGate = function(){
      const skip = window.__skipEventOnce; window.__skipEventOnce = false;
      _origFinishGateB();
      if(skip || !S) return;
      const doneN = S.gatesDone.filter(Boolean).length;
      if(doneN < 1 || doneN > 2) return;
      if(S.eventChapter === S.chapterIdx) return;
      if(Math.random() > 0.65) return;
      S.eventChapter = S.chapterIdx; save();
      const ev = RAND_EVENTS[Math.floor(Math.random() * RAND_EVENTS.length)];
      const c = curChar();
      if(typeof sting === "function") sting("event");
      openModal('<span class="kicker">Sự kiện giữa đường — không nằm trong kế hoạch</span>'
        + '<h3>' + ev.title + '</h3>'
        + '<p class="ink">' + ev.text.replace(/\{name\}/g, c.name) + '</p>'
        + '<div class="choices">' + ev.choices.map((ch2,i)=>'<button class="choice" data-i="'+i+'">'+ch2.t+'</button>').join("") + '</div>'
        + '<div class="feedback" id="fb"></div><div id="gate-foot"></div>');
      $("#modal").querySelectorAll(".choice").forEach(btn=>btn.addEventListener("click", ()=>{
        const ch2 = ev.choices[parseInt(btn.dataset.i, 10)];
        STAT_KEYS.forEach(k=>{ if(ch2.d[k]) S.stats[k] = clamp(S.stats[k] + ch2.d[k], 0, 100); });
        if(typeof addXP === "function") addXP(5, S.charId + ":" + S.chapterIdx + ":duong");
        $("#modal").querySelectorAll(".choice").forEach(b=>b.disabled = true);
        btn.classList.add("right");
        const fb = $("#fb");
        fb.className = "feedback resultbox show";
        fb.innerHTML = '<b>Chuyện nhỏ, dấu ấn dài:</b> ' + ch2.r + deltaChips(ch2.d);
        $("#gate-foot").innerHTML = gateDoneContinue();
        $("#gate-next").addEventListener("click", closeModal);
        renderHUD(); save();
      }));
    };

    /* ---------- B6: Ghi lại câu sai + câu Đổi Vận đã trả lời ---------- */
    const BWRONG_KEY = "sophanvinhan_wrong_v1";
    const BDV_KEY = "sophanvinhan_doivan_v1";
    function loadBList(k){ try{ return JSON.parse(localStorage.getItem(k)) || []; }catch(e){ return []; } }
    function saveBList(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
    function recordWrong(kind, g){
      if(!S) return;
      const list = loadBList(BWRONG_KEY);
      const id = S.charId + ":" + S.chapterIdx + ":" + kind + ":" + g.q.slice(0, 40);
      if(list.some(x=>x.id === id)) return;
      list.push({ id:id, charId:S.charId, charName:curChar().name, chapTitle:curChapter().title, kind:(kind === 1 ? "Tri Thức" : "Đổi Vận"), q:g.q, opts:g.opts, a:g.a, hint:g.hint, exp:g.exp });
      saveBList(BWRONG_KEY, list.slice(-40));
    }
    function recordDVAnswer(g){
      if(!S) return;
      const list = loadBList(BDV_KEY);
      const id = S.charId + ":" + S.chapterIdx;
      if(list.some(x=>x.id === id)) return;
      list.push({ id:id, charName:curChar().name, chapTitle:curChapter().title, role:g.role, q:g.q, answer:g.opts[g.a], exp:g.exp });
      saveBList(BDV_KEY, list);
    }
    function toastSulieuReturn(){
      const list = $("#sulieu-list"); if(!list) return;
      if($("#sulieu-return")) return;
      const d = document.createElement("div");
      d.id = "sulieu-return"; d.className = "hook-box"; d.style.marginBottom = "14px";
      d.innerHTML = '<b>Bạn vừa rẽ sang Sử Liệu từ trong game.</b> Đọc xong, bấm nút dưới đây để quay lại đúng sân khấu đang chơi dở — cổng vừa qua đã được lưu.<div style="margin-top:10px"><button class="btn primary small" id="sulieu-back-game" type="button">← Quay lại hành trình</button></div>';
      list.parentNode.insertBefore(d, list);
      $("#sulieu-back-game").addEventListener("click", ()=>{ const sv = loadSave(); if(sv){ S = normalizeRun(sv); enterStage(false); } });
    }

    /* ---------- B7: Cơ chế ẩn từ chương 3 — đổi kỷ vật lấy Vận Mệnh ---------- */
    function bTradeAvailable(){
      return !!(S && S.chapterIdx >= 2 && S.artifacts.length > 0 && S.tradeChapter !== S.chapterIdx);
    }
    function bDoTrade(){
      if(!bTradeAvailable()) return;
      const c = curChar();
      const artIdx = S.artifacts[S.artifacts.length - 1];
      const artName = c.chapters[artIdx].artifact;
      openConfirm("Đổi kỷ vật lấy vận may?",
        "Từ chương 3, một cơ chế ẩn được mở: bạn có thể trao lại kỷ vật gần nhất — “" + artName + "” — để cầu vận may: Vận Mệnh +10 ngay lập tức. Kỷ vật đã trao sẽ rời khỏi bộ sưu tập của lượt chơi này (kỷ vật đã ghi trong Bảo tàng vẫn được giữ). Mỗi chương chỉ đổi được 1 lần.",
        ()=>{
          S.artifacts.pop();
          S.stats.van = clamp(S.stats.van + 10, 0, 100);
          S.tradeChapter = S.chapterIdx;
          if(typeof addXP === "function") addXP(5, S.charId + ":" + S.chapterIdx + ":doivan");
          save(); renderHUD();
        });
    }
    const _origIntroB = openChapterIntro;
    openChapterIntro = function(){
      _origIntroB();
      if(S && S.chapterIdx === 2 && !S.tradeAnnounced){
        S.tradeAnnounced = true; save();
        const foot = $("#modal .foot");
        if(foot){
          const d = document.createElement("div");
          d.className = "hook-box";
          d.innerHTML = "<b>Cơ chế ẩn vừa mở — Đổi Vận bằng kỷ vật:</b> từ chương này, trên thanh HUD sẽ có nút đổi kỷ vật gần nhất để lấy +10 Vận Mệnh (mỗi chương 1 lần). Dùng khi Vận Mệnh đang thấp và bạn cần xoay chuyển thời cơ.";
          foot.parentNode.insertBefore(d, foot);
        }
      }
    };

    /* ---------- HUD: nhãn nhạc + nút đổi vận ---------- */
    const _origHudB = renderHUD;
    renderHUD = function(){
      _origHudB();
      const mb = $("#hud-music"); if(mb) mb.textContent = "Nhạc: " + (loadBSettings().music ? "Bật" : "Tắt");
      const slot = $("#hud-trade-slot");
      if(slot) slot.innerHTML = bTradeAvailable() ? '<button class="btn small gold" id="hud-trade" type="button">Đổi kỷ vật → +10 Vận Mệnh</button>' : '';
    };
    document.addEventListener("click", (e)=>{
      if(e.target && e.target.id === "hud-music"){ setMusic(!loadBSettings().music); }
      if(e.target && e.target.id === "hud-trade"){ bDoTrade(); }
    });

    /* ---------- Panel trang chủ: XP, danh hiệu, chế độ khó, nhạc, thêm vào màn hình chính ---------- */
    function renderMetaPanel(){
      const panel = $("#meta-panel"); if(!panel) return;
      const m = loadBMeta(); const lv = xpLevel(m.xp);
      const next = lv < XP_LEVELS.length - 1 ? XP_LEVELS[lv + 1] : null;
      const pct = next ? Math.round((m.xp - XP_LEVELS[lv]) / (next - XP_LEVELS[lv]) * 100) : 100;
      const st = styleTitle();
      const mode = getDiffMode();
      const wrong = loadBList(BWRONG_KEY).length;
      panel.innerHTML = '<h3>Hồ sơ người chơi sử</h3>'
        + '<p>Danh hiệu cấp bậc: <b>' + XP_TITLES[lv] + '</b> (cấp ' + (lv + 1) + ') &nbsp;•&nbsp; Kinh nghiệm: <b>' + m.xp + ' XP</b>' + (next ? ' — còn ' + (next - m.xp) + ' XP nữa lên cấp tiếp theo' : ' — đã đạt cấp cao nhất') + '</p>'
        + '<div class="xpbar"><i style="width:' + pct + '%"></i></div>'
        + '<p>' + (st ? 'Danh hiệu lối chơi của bạn: <b>' + st + '</b> (mở cùng một kiểu kết thúc ở từ 2 nhân vật trở lên).' : 'Danh hiệu lối chơi sẽ xuất hiện khi bạn mở cùng một kiểu kết thúc ở từ 2 nhân vật trở lên.') + '</p>'
        + '<p>XP nhận lần đầu ở mỗi cổng hỏi đáp, chương, sự kiện và kết thúc (chương hoàn hảo +70 XP, một kết thúc mới +100 XP, ôn đúng câu đã sai +10 XP); chơi lại cùng một chương không cộng XP lần nữa, Sử hôm nay vẫn cho XP mỗi ngày.' + (wrong ? ' Bạn đang có <b>' + wrong + ' câu đã sai</b> chờ ôn lại trong trang Sử Liệu.' : '') + '</p>'
        + '<div class="meta-row"><span class="mlab">Chế độ chơi:</span>'
        + '<button class="btn small' + (mode === "kechuyen" ? " mode-on" : "") + '" type="button" data-bmode="kechuyen">Kể chuyện — có gợi ý</button>'
        + '<button class="btn small' + (mode === "sugia" ? " mode-on" : "") + '" type="button" data-bmode="sugia">Sử gia — không gợi ý, điểm ×1,5</button></div>'
        + '<div class="meta-row"><span class="mlab">Nhạc chiptune (tự sinh, không dùng nhạc có bản quyền):</span>'
        + '<button class="btn small' + (loadBSettings().music ? " mode-on" : "") + '" type="button" id="meta-music">Nhạc: ' + (loadBSettings().music ? "Đang bật" : "Đang tắt") + '</button>'
        + '</div>'
        + '<p style="font-size:13px">Mỗi chương có 4 cổng — Quyết Định, Tri Thức, Đổi Vận và sự kiện xếp kim cương với đối thủ riêng của giai đoạn đó. Câu hỏi phụ ở Cổng Tri Thức chỉ xuất hiện từ chương mà nội dung của câu đã tới, đáp án được xáo trộn mỗi lần mở; còn có sự kiện giữa đường, kỷ vật hiếm cho chương hoàn hảo và cơ chế “đổi kỷ vật lấy Vận Mệnh” mở từ chương 3.</p>'
        + '<p style="font-size:13px"><b>Thêm vào màn hình chính:</b> dùng menu của trình duyệt, chọn “Thêm vào màn hình chính” hoặc “Cài đặt ứng dụng” để mở game như một ứng dụng. Game vẫn cần mạng khi tải trang.</p>';
      panel.querySelectorAll("[data-bmode]").forEach(b=>b.addEventListener("click", ()=>setDiffMode(b.dataset.bmode)));
      const mm = $("#meta-music"); if(mm) mm.addEventListener("click", ()=>setMusic(!loadBSettings().music));
    }
    (function(){
      const daily = $("#daily-card");
      if(daily && !$("#meta-panel")){
        const sec = document.createElement("section");
        sec.className = "meta-panel"; sec.id = "meta-panel"; sec.setAttribute("aria-label", "Hồ sơ người chơi và cài đặt");
        daily.parentNode.insertBefore(sec, daily.nextSibling);
      }
      renderMetaPanel();
    })();
    const _origRefreshHomeB = refreshHome;
    refreshHome = function(){ _origRefreshHomeB(); renderMetaPanel(); };
    const _origTrackB = trackEvent;
    trackEvent = function(name){ _origTrackB(name); if(name === "su_hom_nay") addXP(15, "daily:" + todayStr()); };

    /* ---------- Bảo tàng: kỷ vật hiếm, kết thúc gần nhất, câu Đổi Vận đã trả lời ---------- */
    const _origMuseumB = renderMuseum;
    renderMuseum = function(){
      _origMuseumB();
      const box = $("#museum-box"); if(!box) return;
      const g = loadGallery();
      const m = loadBMeta(); const lv = xpLevel(m.xp); const st = styleTitle();
      let html = '<article class="museum-card"><div class="mhead"><div><h3>Hồ sơ XP &amp; kỷ vật hiếm</h3>'
        + '<span class="myrs">' + XP_TITLES[lv] + ' • ' + m.xp + ' XP' + (st ? ' • ' + st : '') + '</span></div></div>';
      const goldenRows = CHARACTERS.map(c=>{
        const e = g[c.id]; const gold = (e && Array.isArray(e.goldenChaps)) ? e.goldenChaps : [];
        if(!gold.length) return "";
        return '<div class="mrow"><span class="mlab">' + c.name + '</span><div class="artifacts">' + gold.map(i=>'<span class="artifact-chip golden-chip">★ ' + c.chapters[i].artifact + ' — chương hoàn hảo</span>').join("") + '</div></div>';
      }).join("");
      html += goldenRows || '<p style="margin:8px 0 0;color:var(--ink-soft);font-size:14px;line-height:1.6">Chưa có kỷ vật hiếm nào. Qua trọn một chương mà không trả lời sai lần nào ở các cổng hỏi đáp, kỷ vật của chương đó sẽ được đóng dấu vàng tại đây.</p>';
      const nearRows = CHARACTERS.map(c=>{
        const e = g[c.id]; if(!e || !e.lastRun) return "";
        const lr = e.lastRun;
        return '<div class="mrow"><span class="mlab">' + c.name + '</span><div style="font-size:14px;line-height:1.6;color:var(--ink-soft)">Lần chơi gần nhất: kết thúc <b style="color:var(--ink)">' + c.endings[lr.key].title + '</b> — suýt đạt “' + c.endings[lr.second].title + '” (' + STAT_NAMES[lr.second] + ' chỉ kém ' + lr.gap + ' điểm). Chơi lại và dồn lựa chọn theo hướng ' + STAT_NAMES[lr.second] + ' để mở kết thúc đó.</div></div>';
      }).join("");
      if(nearRows) html += '<div style="margin-top:12px"><span class="mlab">Kết thúc gần nhất — mục tiêu chơi lại</span>' + nearRows + '</div>';
      html += '</article>';
      const dv = loadBList(BDV_KEY);
      html += '<article class="museum-card"><div class="mhead"><div><h3>Câu Đổi Vận bạn đã trả lời</h3>'
        + '<span class="myrs">Xem lại để ngẫm thêm — hoặc dùng làm câu hỏi thảo luận trên lớp</span></div></div>'
        + (dv.length ? dv.map(x=>'<div class="dv-item"><h5>' + x.charName + ' — ' + x.chapTitle + '</h5><p><b>Câu hỏi:</b> ' + x.q + '</p><p><b>Đáp án đúng:</b> ' + x.answer + '</p><p>' + x.exp + '</p></div>').join("")
          : '<p style="margin:8px 0 0;color:var(--ink-soft);font-size:14px;line-height:1.6">Chưa có câu nào. Trả lời đúng Cổng 3 — Đổi Vận ở bất kỳ chương nào, câu hỏi và giải thích sẽ được lưu lại tại đây.</p>')
        + '</article>';
      box.innerHTML += html;
    };

    /* ---------- Sử Liệu: mục “Ôn lại câu đã sai” ---------- */
    const _origSulieuB = renderSulieu;
    renderSulieu = function(){
      _origSulieuB();
      const list = $("#sulieu-list"); if(!list) return;
      const wrong = loadBList(BWRONG_KEY);
      const sec = document.createElement("article");
      sec.className = "sulieu-item"; sec.id = "review-box";
      sec.innerHTML = '<span class="yrs">ÔN TẬP CÁ NHÂN</span><h3>Ôn lại câu đã sai</h3>'
        + '<p>Mỗi câu bạn từng trả lời sai ở Cổng Tri Thức và Cổng Đổi Vận đều được ghi lại ở đây. Làm lại đúng một câu được +10 XP và câu đó sẽ rời khỏi danh sách này.</p>'
        + (wrong.length ? wrong.map((x,i)=>'<div class="review-item"><span class="yrs">' + x.charName + ' • ' + x.chapTitle + ' • Cổng ' + x.kind + '</span><p>' + x.q + '</p><button class="btn small gold" type="button" data-review="' + i + '">Làm lại câu này</button></div>').join("")
          : '<p style="margin-top:10px">Chưa có câu nào trong danh sách — cứ chơi tiếp, câu nào sai sẽ tự được ghi vào đây.</p>');
      list.appendChild(sec);
      sec.querySelectorAll("[data-review]").forEach(b=>b.addEventListener("click", ()=>openReviewQuestion(parseInt(b.dataset.review, 10))));
    };
    function openReviewQuestion(idx){
      const list = loadBList(BWRONG_KEY);
      if(!list[idx]) return;
      const item = shuffledQuestion(list[idx]);
      openModal('<span class="kicker">Ôn lại câu đã sai — ' + item.charName + ' • ' + item.chapTitle + '</span>'
        + '<h3>Câu hỏi ' + item.kind + '</h3><p class="ink">' + item.q + '</p>'
        + '<div class="choices">' + item.opts.map((o,i)=>'<button class="choice" data-i="'+i+'">'+o+'</button>').join("") + '</div>'
        + '<div class="feedback" id="fb"></div><div id="gate-foot"></div>');
      $("#modal").querySelectorAll(".choice").forEach(btn=>btn.addEventListener("click", ()=>{
        const i = parseInt(btn.dataset.i, 10);
        const fb = $("#fb");
        if(i === item.a){
          btn.classList.add("right");
          $("#modal").querySelectorAll(".choice").forEach(b=>b.disabled = true);
          const cur = loadBList(BWRONG_KEY).filter(x=>x.id !== item.id);
          saveBList(BWRONG_KEY, cur);
          const xpGot = addXP(10, "on:" + item.id);
          if(typeof sting === "function") sting("good");
          fb.className = "feedback resultbox show";
          fb.innerHTML = '<span class="fact-tag fact">Sự thật lịch sử</span><b>Đúng rồi!' + (xpGot ? ' +10 XP.' : '') + '</b><br/>' + item.exp;
          $("#gate-foot").innerHTML = '<div class="foot"><button class="btn primary" id="review-close">Đóng</button></div>';
          $("#review-close").addEventListener("click", ()=>{ closeModal(); renderSulieu(); });
        } else {
          btn.classList.add("wrong"); btn.disabled = true;
          fb.className = "feedback hintbox show";
          fb.innerHTML = '<b>Chưa đúng.</b> Gợi ý: ' + item.hint + '<br/>Đọc thêm trong mục Sử Liệu của ' + item.charName + ' ở ngay trang này, rồi chọn lại nhé.';
        }
      }));
    }

    /* ---------- Trang chi tiết: nhắc mục tiêu từ lần chơi gần nhất ---------- */
    const _origDetailB = renderDetail;
    renderDetail = function(charId){
      _origDetailB(charId);
      const g = loadGallery(); const e = g[charId];
      const box = $("#detail-box");
      if(e && e.lastRun && box){
        const c = charById(charId); const lr = e.lastRun;
        const note = document.createElement("div");
        note.className = "hook-box"; note.style.marginBottom = "14px";
        note.innerHTML = "<b>Lần chơi gần nhất:</b> bạn khép lại hành trình với kết thúc “" + c.endings[lr.key].title + "” và suýt đạt “" + c.endings[lr.second].title + "” — " + STAT_NAMES[lr.second] + " chỉ kém " + lr.gap + " điểm. Lần này hãy dồn lựa chọn ở Cổng Quyết Định theo hướng " + STAT_NAMES[lr.second] + " để mở kết thúc còn thiếu.";
        box.parentNode.insertBefore(note, box);
      }
    };
    