
    "use strict";
    /* ===== Xu công trạng + Shop: chỉ kiếm bằng chơi, không tiền thật, không gacha ===== */
    const SHOP_KEY = "sophanvinhan_shop_v1";
    const EQUIPMENT = {
      hcm:[
        { id:"hcm-sach", name:"Quyển sách Hán văn", req:1, cost:100, bonus:{tri:4}, desc:"Sách học thuở nhỏ ở xứ Nghệ. Trí Tuệ +4." },
        { id:"hcm-vali", name:"Chiếc va li hành trình", req:2, cost:200, bonus:{tri:3,van:3}, desc:"Hành trang của ba mươi năm bôn ba. Trí Tuệ +3, Vận Mệnh +3." },
        { id:"hcm-mu", name:"Mũ cối Pác Bó", req:4, cost:320, bonus:{nhan:6,dung:2}, desc:"Kỷ vật những ngày ở hang Pác Bó. Nhân Tâm +6, Dũng Khí +2." }],
      thd:[
        { id:"thd-kiem", name:"Thanh đoản kiếm", req:1, cost:100, bonus:{dung:4}, desc:"Kiếm của người tướng trẻ nhà Trần. Dũng Khí +4." },
        { id:"thd-hich", name:"Hịch tướng sĩ", req:3, cost:200, bonus:{dung:3,nhan:3}, desc:"Bài hịch khích lệ ba quân. Dũng Khí +3, Nhân Tâm +3." },
        { id:"thd-binhthu", name:"Binh thư yếu lược", req:4, cost:320, bonus:{tri:6,dung:2}, desc:"Tổng kết nghệ thuật quân sự cả một đời. Trí Tuệ +6, Dũng Khí +2." }],
      hbt:[
        { id:"hbt-khan", name:"Khăn vấn Mê Linh", req:1, cost:100, bonus:{nhan:4}, desc:"Khăn vấn của người con gái đất Mê Linh. Nhân Tâm +4." },
        { id:"hbt-kiem", name:"Kiếm nghĩa quân", req:3, cost:200, bonus:{dung:4,nhan:2}, desc:"Kiếm phất cờ khởi nghĩa năm 40. Dũng Khí +4, Nhân Tâm +2." },
        { id:"hbt-an", name:"Ấn Trưng Vương", req:4, cost:320, bonus:{nhan:5,dung:3}, desc:"Ấn tín của đô Mê Linh. Nhân Tâm +5, Dũng Khí +3." }],
      qt:[
        { id:"qt-ao", name:"Áo vải Tây Sơn", req:1, cost:100, bonus:{nhan:4}, desc:"Tấm áo vải của vị vua xuất thân áo vải. Nhân Tâm +4." },
        { id:"qt-kiem", name:"Kiếm thần tốc", req:3, cost:200, bonus:{dung:5,van:2}, desc:"Kiếm theo những cuộc hành quân không nghỉ. Dũng Khí +5, Vận Mệnh +2." },
        { id:"qt-chieu", name:"Chiếu chữ Nôm", req:5, cost:320, bonus:{tri:6,nhan:2}, desc:"Chiếu chỉ viết bằng chữ của dân tộc. Trí Tuệ +6, Nhân Tâm +2." }],
      ltk:[
        { id:"ltk-mu", name:"Mũ quan hai cánh", req:1, cost:100, bonus:{tri:4}, desc:"Mũ quan triều Lý thuở trẻ. Trí Tuệ +4." },
        { id:"ltk-chieu", name:"Chiếu thư biên ải", req:3, cost:200, bonus:{tri:3,nhan:3}, desc:"Chiếu thư theo quân ra biên giới. Trí Tuệ +3, Nhân Tâm +3." },
        { id:"ltk-tho", name:"Bài thơ Nam quốc sơn hà", req:4, cost:320, bonus:{dung:4,nhan:4}, desc:"Bản tuyên ngôn độc lập đầu tiên. Dũng Khí +4, Nhân Tâm +4." }]
    };
    const SHOP_ITEMS = {
      hint:{ name:"Cuốn ghi chép gợi ý", cost:15, desc:"Mở 1 gợi ý trong câu hỏi mà không mất điểm." },
      heal:{ name:"Lương khô hồi sức", cost:25, desc:"Trong sự kiện xếp kim cương: hồi 220 máu/uy tín, hoặc +3 lượt ở sự kiện học tập." },
      extra:{ name:"Trống lệnh thêm lượt", cost:30, desc:"Trong sự kiện xếp kim cương: chặn đòn kế tiếp của đối thủ, hoặc +3 lượt học tập." }
    };
    function loadShop(){
      let s = {};
      try{ s = JSON.parse(localStorage.getItem(SHOP_KEY)) || {}; }catch(e){}
      if(typeof s.xu !== "number") s.xu = 60;
      if(!s.items) s.items = {};
      if(!s.cards) s.cards = {};
      if(!Array.isArray(s.owned)) s.owned = [];
      if(!s.equipped) s.equipped = {};
      /* Tiền tệ hai lớp: xu công trạng kiếm bằng chơi (đang dùng thật);
         ngoc là lớp cao cấp chừa sẵn trong dữ liệu để sau này mở rộng,
         bản này không hiển thị, không bán, không nạp tiền thật. */
      if(typeof s.ngoc !== "number") s.ngoc = 0;
      if(!s.cosmetics) s.cosmetics = { owned:[], skin:"", frame:"" };
      if(typeof s.purchases !== "number") s.purchases = 0;
      return s;
    }
    const SHOP = loadShop();
    function saveShop(){ try{ localStorage.setItem(SHOP_KEY, JSON.stringify(SHOP)); }catch(e){} }
    function addXu(n){ SHOP.xu = Math.max(0, SHOP.xu + n); saveShop(); }
    /* S.merit trong game chính là ví xu công trạng dùng chung mọi lượt chơi */
    function initRunWallet(r){
      const d = Object.getOwnPropertyDescriptor(r, "merit");
      if(!d || !d.get){
        Object.defineProperty(r, "merit", {
          enumerable:true, configurable:true,
          get:function(){ return SHOP.xu; },
          set:function(v){ SHOP.xu = Math.max(0, Math.round(v)); saveShop(); }
        });
      }
      r.cards = SHOP.cards;
      if(!r.equipApplied) r.equipApplied = { tri:0, dung:0, nhan:0, van:0 };
    }
    function progressFor(charId){
      const g = loadGallery(); const e = g[charId] || {};
      const doneChaps = completedChapters(charId);
      let n = doneChaps.length ? Math.max.apply(null, doneChaps) + 1 : 0;
      if(e.endings && e.endings.length) n = 5;
      if(S && S.charId === charId) n = Math.max(n, S.chapterIdx + 1);
      return n;
    }
    function syncEquipment(){
      if(!S) return;
      initRunWallet(S);
      const want = { tri:0, dung:0, nhan:0, van:0 };
      (SHOP.equipped[S.charId] || []).forEach(id=>{
        const it = (EQUIPMENT[S.charId] || []).find(x=>x.id === id);
        if(it) Object.keys(it.bonus).forEach(k=>{ want[k] += it.bonus[k]; });
      });
      STAT_KEYS.forEach(k=>{
        const delta = want[k] - (S.equipApplied[k] || 0);
        if(delta) S.stats[k] = clamp(S.stats[k] + delta, 0, 100);
      });
      S.equipApplied = want;
    }
    function openShop(charId){
      if(typeof funnelLog === "function") funnelLog("mo_shop", {});
      let cur = charId || (S && S.charId) || "hcm";
      function draw(){
        const c = charById(cur), prog = progressFor(cur);
        const eq = SHOP.equipped[cur] || [];
        openModal('<span class="kicker">Shop công trạng — chỉ kiếm bằng chơi</span><h3>Chợ phiên lịch sử</h3>'
          + '<p class="xu-line">Xu công trạng của bạn: ' + SHOP.xu + ' xu</p>'
          + '<p>Xu kiếm được từ trả lời đúng, thắng sự kiện xếp kim cương và Sử hôm nay. Không tiền thật, không hộp may rủi: mọi món đều ghi rõ giá và tác dụng, chơi là mua được.</p>'
          + '<h4>Vật phẩm tiêu hao</h4><div class="shop-grid">'
          + Object.keys(SHOP_ITEMS).map(k=>'<div class="shop-card"><b>' + SHOP_ITEMS[k].name + '</b> ×' + (SHOP.items[k] || 0)
              + '<span class="price">' + SHOP_ITEMS[k].cost + ' xu</span>' + SHOP_ITEMS[k].desc
              + '<br/><button class="btn small gold" type="button" data-buy-item="' + k + '"' + (SHOP.xu < SHOP_ITEMS[k].cost ? " disabled" : "") + '>Mua 1</button></div>').join("")
          + Object.keys(CARDS).map(k=>'<div class="shop-card"><b>Thẻ ' + CARDS[k].name + '</b> ×' + (SHOP.cards[k] || 0)
              + '<span class="price">40 xu</span>Trong sự kiện xếp kim cương: ' + CARDS[k].desc + '.'
              + '<br/><button class="btn small gold" type="button" data-buy-card="' + k + '"' + (SHOP.xu < 40 ? " disabled" : "") + '>Mua 1</button></div>').join("")
          + '</div><h4>Trang bị theo tiểu sử — trang bị tối đa 2 món</h4>'
          + '<div class="shop-tabs">' + CHARACTERS.map(x=>'<button class="btn small' + (x.id === cur ? " gold" : "") + '" type="button" data-shop-char="' + x.id + '">' + x.name.split("—")[0].trim() + '</button>').join("") + '</div>'
          + '<p style="font-size:13px">Tiến độ của ' + c.name + ': ' + (prog ? "đã tới chương " + prog + "/5" : "chưa bắt đầu") + '. Trang bị mở dần theo chương và tăng chỉ số nhỏ khi đeo.</p>'
          + '<div class="shop-grid">'
          + EQUIPMENT[cur].map(it=>{
              const owned = SHOP.owned.includes(it.id), worn = eq.includes(it.id), unlocked = prog >= it.req;
              let btn = "";
              if(!unlocked) btn = '<span class="price">Khóa — tới chương ' + it.req + ' của ' + c.name + '</span>';
              else if(!owned) btn = '<span class="price">' + it.cost + ' xu</span><button class="btn small gold" type="button" data-buy-eq="' + it.id + '"' + (SHOP.xu < it.cost ? " disabled" : "") + '>Mua trang bị</button>';
              else if(worn) btn = '<span class="price">Đang trang bị</span><button class="btn small" type="button" data-unwear="' + it.id + '">Tháo ra</button>';
              else btn = '<span class="price">Đã sở hữu</span><button class="btn small gold" type="button" data-wear="' + it.id + '"' + (eq.length >= 2 ? " disabled" : "") + '>' + (eq.length >= 2 ? "Đã đủ 2 món" : "Trang bị") + '</button>';
              return '<div class="shop-card' + (worn ? " equipped" : "") + (!unlocked ? " locked" : "") + '"><b>' + it.name + '</b><br/>' + it.desc + btn + '</div>';
            }).join("")
          + '</div>' + (typeof cosmeticsHTML === "function" ? cosmeticsHTML() : "")
          + '<div class="foot"><button class="btn gold" id="shop-quests">Nhiệm vụ mùa — nhận xu miễn phí</button><button class="btn primary" id="shop-close">Đóng shop</button></div>');
        if(typeof bindCosmetics === "function") bindCosmetics(draw);
        const qBtn = $("#shop-quests"); if(qBtn) qBtn.addEventListener("click", ()=>openQuests());
        $("#shop-close").addEventListener("click", ()=>{ closeModal(); if(S && $("#screen-game").classList.contains("active")) renderHUD(); if(typeof renderMetaPanel === "function") renderMetaPanel(); });
        $("#modal").querySelectorAll("[data-shop-char]").forEach(b=>b.addEventListener("click", ()=>{ cur = b.dataset.shopChar; draw(); }));
        $("#modal").querySelectorAll("[data-buy-item]").forEach(b=>b.addEventListener("click", ()=>{
          const k = b.dataset.buyItem; if(SHOP.xu < SHOP_ITEMS[k].cost) return;
          SHOP.xu -= SHOP_ITEMS[k].cost; SHOP.items[k] = (SHOP.items[k] || 0) + 1; if(typeof notePurchase === "function") notePurchase("vat_pham", k); saveShop(); draw();
        }));
        $("#modal").querySelectorAll("[data-buy-card]").forEach(b=>b.addEventListener("click", ()=>{
          const k = b.dataset.buyCard; if(SHOP.xu < 40) return;
          SHOP.xu -= 40; SHOP.cards[k] = (SHOP.cards[k] || 0) + 1; if(typeof notePurchase === "function") notePurchase("the", k); saveShop(); draw();
        }));
        $("#modal").querySelectorAll("[data-buy-eq]").forEach(b=>b.addEventListener("click", ()=>{
          const it = EQUIPMENT[cur].find(x=>x.id === b.dataset.buyEq);
          if(!it || SHOP.xu < it.cost) return;
          SHOP.xu -= it.cost; SHOP.owned.push(it.id);
          SHOP.equipped[cur] = SHOP.equipped[cur] || [];
          if(SHOP.equipped[cur].length < 2) SHOP.equipped[cur].push(it.id);
          if(typeof notePurchase === "function") notePurchase("trang_bi", it.id); saveShop(); syncEquipment(); draw();
        }));
        $("#modal").querySelectorAll("[data-wear]").forEach(b=>b.addEventListener("click", ()=>{
          SHOP.equipped[cur] = SHOP.equipped[cur] || [];
          if(SHOP.equipped[cur].length < 2 && !SHOP.equipped[cur].includes(b.dataset.wear)) SHOP.equipped[cur].push(b.dataset.wear);
          saveShop(); syncEquipment(); draw();
        }));
        $("#modal").querySelectorAll("[data-unwear]").forEach(b=>b.addEventListener("click", ()=>{
          SHOP.equipped[cur] = (SHOP.equipped[cur] || []).filter(id=>id !== b.dataset.unwear);
          saveShop(); syncEquipment(); draw();
        }));
      }
      draw();
    }
    /* Xu trên HUD + nút shop; đồng bộ trang bị trước khi vẽ chỉ số */
    const _origHudD = renderHUD;
    renderHUD = function(){
      if(S) syncEquipment();
      _origHudD();
      const extra = document.querySelector("#hud .hud-extra");
      if(extra && !extra.querySelector("#hud-shop")){
        const eq = S ? (SHOP.equipped[S.charId] || []) : [];
        if(eq.length){
          const names = eq.map(id=>{ const it = (EQUIPMENT[S.charId] || []).find(x=>x.id === id); return it ? it.name : id; }).join(", ");
          extra.insertAdjacentHTML("beforeend", '<span class="res-chip">Trang bị: ' + names + '</span>');
        }
        const b = document.createElement("button");
        b.className = "btn small gold"; b.type = "button"; b.id = "hud-shop";
        b.textContent = "Shop — " + SHOP.xu + " xu";
        b.addEventListener("click", ()=>{ if(!modalOpen) openShop(S && S.charId); });
        extra.appendChild(b);
      }
    };
    const _origMetaD = renderMetaPanel;
    renderMetaPanel = function(){
      _origMetaD();
      const panel = $("#meta-panel"); if(!panel || panel.querySelector("#meta-shop")) return;
      const d = document.createElement("div"); d.className = "meta-row";
      d.innerHTML = '<span class="mlab">Xu công trạng: <b>' + SHOP.xu + ' xu</b> — kiếm từ trả lời đúng, sự kiện xếp kim cương và Sử hôm nay; tiêu trong shop lấy vật phẩm và trang bị tiểu sử.</span>'
        + '<button class="btn small gold" type="button" id="meta-shop">Mở shop công trạng</button>';
      panel.appendChild(d);
      $("#meta-shop").addEventListener("click", ()=>openShop(null));
    };
    /* Sử hôm nay cho xu */
    const _origTrackD = trackEvent;
    trackEvent = function(name){
      _origTrackD(name);
      if(name === "su_hom_nay"){
        const correct = (typeof loadDaily === "function") && loadDaily().correct;
        const n = correct ? 30 : 10;
        addXu(n);
        setTimeout(()=>{
          const fb = $("#fb");
          if(fb && !fb.querySelector(".daily-xu")) fb.insertAdjacentHTML("beforeend", '<br/><b class="daily-xu">+' + n + ' xu công trạng</b> (nay có ' + SHOP.xu + ' xu — tiêu trong shop ở trang chủ hoặc trên HUD).');
        }, 0);
      }
    };
    /* Chạm mũi tên chỉ cổng hoặc chính cổng đang sáng để nhân vật tự đi tới (tiện trên điện thoại) */
    let _autoWalkTimer = null;
    function walkToX(x){
      if(_autoWalkTimer) clearInterval(_autoWalkTimer);
      _autoWalkTimer = setInterval(()=>{
        if(!S || modalOpen || Math.abs(playerX - x) < 12){
          keys.left = false; keys.right = false;
          clearInterval(_autoWalkTimer); _autoWalkTimer = null; return;
        }
        keys.right = playerX < x; keys.left = playerX > x;
      }, 50);
    }
    document.addEventListener("click", (e)=>{
      if(!S || modalOpen) return;
      const ptr = e.target.closest && e.target.closest("#gate-pointer");
      const gate = e.target.closest && e.target.closest(".gate.active, .gate.exitgate.open");
      if(!ptr && !gate) return;
      const next = S.gatesDone.filter(Boolean).length;
      walkToX(next < 4 ? GATE_X[next] : EXIT_X);
    });
    /* ============ Nền mở rộng: trang trí + nhiệm vụ mùa + nhật ký mốc ============
       Bản này mọi thứ đều miễn phí/kiếm bằng chơi: không nút nạp tiền, không
       quảng cáo. Cấu trúc dữ liệu (xu + ngoc chừa sẵn, nhóm trang trí, nhiệm vụ
       theo mùa, nhật ký phễu) để sau này mở rộng mà không đập lại. */
    const FUNNEL_KEY = "sophanvinhan_funnel_v1";
    function funnelLog(name, data){
      try{
        const log = JSON.parse(localStorage.getItem(FUNNEL_KEY) || "[]");
        log.push(Object.assign({ t:Date.now(), name:name }, data || {}));
        localStorage.setItem(FUNNEL_KEY, JSON.stringify(log.slice(-400)));
      }catch(e){}
    }
    function notePurchase(kind, id){
      SHOP.purchases = (SHOP.purchases || 0) + 1;
      funnelLog(SHOP.purchases === 1 ? "mua_mon_dau_tien" : "mua", { kind:kind, id:id, xu:SHOP.xu });
    }
    /* ---- Trang trí: skin nhân vật + khung thẻ kết thúc, chỉ hình thức ---- */
    const COSMETICS = [
      { id:"skin-gold", type:"skin", value:"gold", name:"Hào quang gấm vàng", cost:250, desc:"Nhân vật tỏa hào quang vàng ấm trên sân khấu và trong sự kiện." },
      { id:"skin-night", type:"skin", value:"night", name:"Chàm đêm hành quân", cost:250, desc:"Ánh chàm đêm quanh nhân vật, gợi những cuộc hành quân thần tốc." },
      { id:"skin-dawn", type:"skin", value:"dawn", name:"Bình minh khởi nghĩa", cost:350, desc:"Sắc bình minh cam hồng quanh nhân vật." },
      { id:"frame-son", type:"frame", value:"son", name:"Khung vàng son", cost:200, desc:"Khung sơn son thếp vàng cho thẻ kết thúc." },
      { id:"frame-cham", type:"frame", value:"cham", name:"Khung chàm quan", cost:200, desc:"Khung chàm trầm cho thẻ kết thúc." },
      { id:"frame-trang", type:"frame", value:"trang", name:"Khung trăng rằm", cost:320, desc:"Khung sáng như trăng rằm trên cổng tam quan cho thẻ kết thúc." }
    ];
    function applyCosmetics(){
      document.body.dataset.skin = SHOP.cosmetics.skin || "";
      document.body.dataset.frame = SHOP.cosmetics.frame || "";
    }
    function cosmeticsHTML(){
      return '<h4>Trang trí — chỉ đẹp hơn, không tăng sức mạnh</h4>'
        + '<p style="font-size:13px">Skin đổi hào quang nhân vật, khung đổi viền thẻ kết thúc. Mua một lần bằng xu công trạng, dùng mãi cho mọi nhân vật.</p>'
        + '<div class="shop-grid">' + COSMETICS.map(it=>{
            const owned = SHOP.cosmetics.owned.includes(it.id);
            const worn = SHOP.cosmetics[it.type] === it.value;
            let btn;
            if(!owned) btn = '<span class="price">' + it.cost + ' xu</span><button class="btn small gold" type="button" data-buy-cos="' + it.id + '"' + (SHOP.xu < it.cost ? " disabled" : "") + '>Mua trang trí</button>';
            else if(worn) btn = '<span class="price">Đang dùng</span><button class="btn small" type="button" data-unwear-cos="' + it.id + '">Bỏ ra</button>';
            else btn = '<span class="price">Đã sở hữu</span><button class="btn small gold" type="button" data-wear-cos="' + it.id + '">Dùng ngay</button>';
            return '<div class="shop-card' + (worn ? " equipped" : "") + '"><b>' + it.name + '</b><br/><span style="font-size:12px;color:#7a6a45">' + (it.type === "skin" ? "Skin nhân vật" : "Khung thẻ kết thúc") + '</span><br/>' + it.desc + btn + '</div>';
          }).join("") + '</div>';
    }
    function bindCosmetics(draw){
      const find = id => COSMETICS.find(x=>x.id === id);
      $("#modal").querySelectorAll("[data-buy-cos]").forEach(b=>b.addEventListener("click", ()=>{
        const it = find(b.dataset.buyCos); if(!it || SHOP.xu < it.cost) return;
        SHOP.xu -= it.cost; SHOP.cosmetics.owned.push(it.id); SHOP.cosmetics[it.type] = it.value;
        notePurchase("trang_tri", it.id); saveShop(); applyCosmetics(); draw();
      }));
      $("#modal").querySelectorAll("[data-wear-cos]").forEach(b=>b.addEventListener("click", ()=>{
        const it = find(b.dataset.wearCos); if(!it) return;
        SHOP.cosmetics[it.type] = it.value; saveShop(); applyCosmetics(); draw();
      }));
      $("#modal").querySelectorAll("[data-unwear-cos]").forEach(b=>b.addEventListener("click", ()=>{
        const it = find(b.dataset.unwearCos); if(!it) return;
        SHOP.cosmetics[it.type] = ""; saveShop(); applyCosmetics(); draw();
      }));
    }
    /* ---- Nhiệm vụ mùa miễn phí theo tuần/tháng (khung sẵn cho sau này) ---- */
    const QUEST_KEY = "sophanvinhan_quests_v1";
    const QUESTS = {
      week: [
        { id:"w-quiz", key:"quiz", target:6, name:"Trả lời đúng 6 câu hỏi trong tuần", xu:60 },
        { id:"w-event", key:"event", target:2, name:"Thắng 2 sự kiện xếp kim cương", xu:80, item:"heal" },
        { id:"w-daily", key:"daily", target:3, name:"Chơi Sử hôm nay 3 ngày", xu:60 },
        { id:"w-gate", key:"gate", target:8, name:"Qua 8 cổng thử thách", xu:70, item:"hint" }
      ],
      month: [
        { id:"m-quiz", key:"quiz", target:25, name:"Trả lời đúng 25 câu hỏi trong tháng", xu:200, card:"energy" },
        { id:"m-event", key:"event", target:8, name:"Thắng 8 sự kiện xếp kim cương", xu:250, card:"strike" },
        { id:"m-chapter", key:"chapter", target:6, name:"Hoàn thành 6 chương", xu:200, item:"extra" },
        { id:"m-character", key:"character", target:1, name:"Hoàn thành trọn 1 vĩ nhân", xu:300, card:"heal" }
      ]
    };
    function questPeriods(){
      const d = new Date();
      const day = (d.getDay() + 6) % 7; /* thứ Hai đầu tuần */
      const mon = new Date(d.getFullYear(), d.getMonth(), d.getDate() - day);
      const pad = n => String(n).padStart(2, "0");
      return {
        week: "w" + mon.getFullYear() + "-" + pad(mon.getMonth() + 1) + "-" + pad(mon.getDate()),
        month: "m" + d.getFullYear() + "-" + pad(d.getMonth() + 1)
      };
    }
    function loadQuests(){
      let q = {};
      try{ q = JSON.parse(localStorage.getItem(QUEST_KEY) || "{}") || {}; }catch(e){}
      if(!q.periods) q.periods = {};
      return q;
    }
    function saveQuests(q){ try{ localStorage.setItem(QUEST_KEY, JSON.stringify(q)); }catch(e){} }
    /* Trong một kỳ tuần/tháng, cùng một cổng / chương / sự kiện chỉ tính một
       lần cho nhiệm vụ — chơi lại một chương dễ không lấp đầy nhiệm vụ được,
       nhưng kỳ mới lại tính từ đầu nên nhiệm vụ vẫn làm được mãi. */
    function questProgress(key, n, uniqueId){
      const q = loadQuests(), per = questPeriods();
      [per.week, per.month].forEach(id=>{
        if(!q.periods[id]) q.periods[id] = { counters:{}, claimed:[] };
        const st = q.periods[id];
        if(uniqueId){
          if(!st.seen) st.seen = {};
          if(!Array.isArray(st.seen[key])) st.seen[key] = [];
          if(st.seen[key].includes(uniqueId)) return;
          st.seen[key].push(uniqueId);
        }
        st.counters[key] = (st.counters[key] || 0) + n;
      });
      /* dọn kỳ cũ riêng cho tuần và tháng, không bao giờ xóa kỳ đang chạy */
      [["w", 6], ["m", 3]].forEach(pair=>{
        const ids = Object.keys(q.periods).filter(id=>id.charAt(0) === pair[0]).sort();
        while(ids.length > pair[1]) delete q.periods[ids.shift()];
      });
      saveQuests(q);
    }
    function questRewardText(m){
      let t = "+" + m.xu + " xu";
      if(m.item && SHOP_ITEMS[m.item]) t += " + 1 " + SHOP_ITEMS[m.item].name;
      if(m.card && CARDS[m.card]) t += " + 1 thẻ " + CARDS[m.card].name;
      return t;
    }
    function openQuests(){
      funnelLog("mo_nhiem_vu", {});
      function draw(){
        const q = loadQuests(), per = questPeriods();
        function section(title, periodId, list){
          const st = q.periods[periodId] || { counters:{}, claimed:[] };
          return '<h4>' + title + '</h4>' + list.map(m=>{
            const cur = Math.min(st.counters[m.key] || 0, m.target);
            const claimed = st.claimed.includes(m.id), done = cur >= m.target;
            return '<div class="quest-card' + (claimed ? " claimed" : done ? " done" : "") + '"><b>' + m.name + '</b>'
              + '<div class="quest-bar"><i style="width:' + Math.round(cur / m.target * 100) + '%"></i></div>'
              + '<span class="reward">' + cur + '/' + m.target + ' — thưởng ' + questRewardText(m) + '</span> '
              + (claimed ? '<b>Đã nhận</b>' : done ? '<button class="btn small gold" type="button" data-claim="' + periodId + '|' + m.id + '">Nhận thưởng</button>' : '')
              + '</div>';
          }).join("");
        }
        openModal('<span class="kicker">Nhiệm vụ mùa — miễn phí cho mọi người chơi</span><h3>Việc của tuần này, tháng này</h3>'
          + '<p class="xu-line">Xu công trạng của bạn: ' + SHOP.xu + ' xu</p>'
          + '<p>Chơi như bình thường là nhiệm vụ tự tiến: trả lời đúng, thắng sự kiện, Sử hôm nay, qua cổng, hoàn thành chương. Tuần mới và tháng mới nhiệm vụ tự làm lại từ đầu.</p>'
          + section("Nhiệm vụ tuần", per.week, QUESTS.week)
          + section("Nhiệm vụ tháng", per.month, QUESTS.month)
          + '<div class="foot"><button class="btn gold" id="quests-shop">Về shop</button><button class="btn primary" id="quests-close">Đóng</button></div>');
        $("#quests-close").addEventListener("click", ()=>{ closeModal(); if(typeof renderMetaPanel === "function") renderMetaPanel(); if(S && $("#screen-game").classList.contains("active")) renderHUD(); });
        $("#quests-shop").addEventListener("click", ()=>openShop(S && S.charId));
        $("#modal").querySelectorAll("[data-claim]").forEach(b=>b.addEventListener("click", ()=>{
          const parts = b.dataset.claim.split("|"), periodId = parts[0], mid = parts[1];
          const list = periodId.charAt(0) === "w" ? QUESTS.week : QUESTS.month;
          const m = list.find(x=>x.id === mid); if(!m) return;
          const qq = loadQuests();
          if(!qq.periods[periodId]) qq.periods[periodId] = { counters:{}, claimed:[] };
          const st = qq.periods[periodId];
          if(st.claimed.includes(mid) || (st.counters[m.key] || 0) < m.target) return;
          st.claimed.push(mid); saveQuests(qq);
          SHOP.xu += m.xu;
          if(m.item) SHOP.items[m.item] = (SHOP.items[m.item] || 0) + 1;
          if(m.card) SHOP.cards[m.card] = (SHOP.cards[m.card] || 0) + 1;
          saveShop(); funnelLog("nhan_nhiem_vu", { id:mid, xu:m.xu });
          draw();
        }));
      }
      draw();
    }
    /* Sử hôm nay tiến nhiệm vụ; nút nhiệm vụ ở trang chủ */
    const _origTrackE = trackEvent;
    trackEvent = function(name){
      _origTrackE(name);
      if(name === "su_hom_nay") questProgress("daily", 1, typeof todayStr === "function" ? todayStr() : null);
    };
    const _origMetaE = renderMetaPanel;
    renderMetaPanel = function(){
      _origMetaE();
      const panel = $("#meta-panel"); if(!panel || panel.querySelector("#meta-quests")) return;
      const d = document.createElement("div"); d.className = "meta-row";
      d.innerHTML = '<span class="mlab"><b>Nhiệm vụ mùa:</b> việc tuần và tháng — trả lời đúng, thắng sự kiện, Sử hôm nay — nhận xu và vật phẩm miễn phí.</span>'
        + '<button class="btn small gold" type="button" id="meta-quests">Xem nhiệm vụ</button>';
      panel.appendChild(d);
      $("#meta-quests").addEventListener("click", ()=>openQuests());
    };
    applyCosmetics();
    if(typeof renderMetaPanel === "function") renderMetaPanel();
    