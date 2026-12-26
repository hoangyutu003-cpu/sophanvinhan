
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

    /* ============================================================
       TRÒ DÂN GIAN — Ô ĂN QUAN Ở CHƯƠNG TUỔI THƠ
       Sự kiện phụ của chương 1 cho cả 5 nhân vật. Không thay thế
       Cổng Sự Kiện xếp kim cương, không chặn tiến trình, không nạp
       tiền và không quảng cáo. Hình nhân vật chính lấy nguyên file
       chương 1 gốc; bạn làng là nhân vật chơi trong game.
       Bàn cờ vòng tròn 12 ô:
       0 = quan trái, 1..5 = hàng người chơi trái→phải,
       6 = quan phải, 7..11 = hàng bạn làng phải→trái trên hình.
       ============================================================ */
    const FOLK_KEY = "sophanvinhan_oanquan_v1";
    const FOLK_FRIENDS = {
      hcm:{ name:"Bạn Tí", place:"sân đình Làng Sen", shirt:"#3c5c96", pants:"#5d3d1c", hat:"straw", skin:"#e8b98a", hair:"#2e2118",
        intro:"Cung ơi, sân đình vừa quét xong. Mình kẻ bàn ô ăn quan, cậu đi trước nhé!" },
      thd:{ name:"Bạn Văn", place:"sân phủ Thiên Trường", shirt:"#7c3f2c", pants:"#33415e", hat:"khan", skin:"#eec39b", hair:"#211812",
        intro:"Quốc Tuấn, hôm nay không luyện kiếm. Mình đấu một ván ô ăn quan xem ai tính xa hơn!" },
      hbt:{ name:"Bạn Sen", place:"bến sông Mê Linh", shirt:"#b65c38", pants:"#5d3d1c", hat:"straw", skin:"#e8b98a", hair:"#2e2118",
        intro:"Trắc ơi, mình gom đủ sỏi rồi. Chơi một ván ở bến sông, ai ăn được quan trước nào!" },
      qt:{ name:"Bạn Cò", place:"sân ấp Tây Sơn", shirt:"#3e7d4e", pants:"#5d3d1c", hat:"straw", skin:"#dfa878", hair:"#211812",
        intro:"Huệ ơi, bàn ô đã kẻ xong. Cậu tính nhanh, nhưng mình cũng không dễ nhường quan đâu!" },
      ltk:{ name:"Bạn Minh", place:"sân học Thăng Long", shirt:"#315f7d", pants:"#3a2a18", hat:"khan", skin:"#eec39b", hair:"#211812",
        intro:"Tuấn ơi, thầy vừa tan buổi học. Mình làm một ván ô ăn quan, cậu chọn ô trước đi!" }
    };
    let folkGame = null;
    let folkToken = 0;

    function loadFolkMeta(){
      try{
        const m = JSON.parse(localStorage.getItem(FOLK_KEY) || "{}") || {};
        if(!m.byChar || typeof m.byChar !== "object") m.byChar = {};
        if(!m.rewarded || typeof m.rewarded !== "object") m.rewarded = {};
        if(!m.pendingTri || typeof m.pendingTri !== "object") m.pendingTri = {};
        return m;
      }catch(e){ return { byChar:{}, rewarded:{}, pendingTri:{} }; }
    }
    function saveFolkMeta(m){ try{ localStorage.setItem(FOLK_KEY, JSON.stringify(m)); }catch(e){} }
    function folkStats(charId){
      const m = loadFolkMeta();
      return m.byChar[charId] || { plays:0, wins:0, draws:0 };
    }
    function folkRecordPlay(charId){
      const m = loadFolkMeta();
      if(!m.byChar[charId]) m.byChar[charId] = { plays:0, wins:0, draws:0 };
      m.byChar[charId].plays++;
      saveFolkMeta(m);
      return m;
    }
    function folkApplyPendingTri(){
      if(!S) return;
      const m = loadFolkMeta();
      const n = m.pendingTri[S.charId] || 0;
      if(!n) return;
      S.stats.tri = clamp(S.stats.tri + n, 0, 100);
      delete m.pendingTri[S.charId];
      saveFolkMeta(m);
      save();
    }
    const _origEnterStageFolk = enterStage;
    enterStage = function(withIntro){
      folkApplyPendingTri();
      _origEnterStageFolk(withIntro);
    };

    function folkInitialBoard(){
      return Array.from({ length:12 }, (_, i)=>
        (i === 0 || i === 6) ? { small:0, big:1 } : { small:5, big:0 });
    }
    function folkCloneBoard(board){ return board.map(p=>({ small:p.small || 0, big:p.big || 0 })); }
    function folkPitValue(pit){ return (pit.small || 0) + (pit.big || 0) * 10; }
    function folkSidePits(side){ return side === "player" ? [1,2,3,4,5] : [7,8,9,10,11]; }
    function folkSideTotal(board, side){
      return folkSidePits(side).reduce((sum, i)=>sum + board[i].small, 0);
    }
    function folkIsMandarin(i){ return i === 0 || i === 6; }
    function folkNext(i, dir){ return (i + dir + 12) % 12; }
    function folkLegalMoves(board, side){
      const moves = [];
      folkSidePits(side).forEach(pit=>{
        if(board[pit].small > 0){ moves.push({ pit:pit, dir:-1 }); moves.push({ pit:pit, dir:1 }); }
      });
      return moves;
    }
    function folkFinalScores(board, scores){
      return {
        player:scores.player + folkSideTotal(board, "player"),
        friend:scores.friend + folkSideTotal(board, "friend")
      };
    }
    function folkEndState(board, scores){
      const mandarinsGone = board[0].big === 0 && board[6].big === 0;
      const playerEmpty = folkSideTotal(board, "player") === 0;
      const friendEmpty = folkSideTotal(board, "friend") === 0;
      if(!mandarinsGone && !playerEmpty && !friendEmpty) return null;
      return {
        reason:mandarinsGone ? "Cả hai ô quan đã bị ăn." :
          (playerEmpty ? "Hàng dân của bạn đã hết quân." : "Hàng dân của bạn làng đã hết quân."),
        finalScores:folkFinalScores(board, scores)
      };
    }
    /* Mô phỏng một nước đi đầy đủ, không sửa bàn gốc. Luật dùng trong game:
       - bốc ô dân của mình, rải từng quân theo chiều đã chọn;
       - hết quân, ô kế là ô dân có quân thì bốc ô kế rải tiếp;
       - ô kế trống, ô sau có quân thì ăn ô sau; nếu sau ô vừa ăn lại là
         một ô trống rồi một ô có quân thì ăn tiếp liên hoàn;
       - ô kế là quan, hoặc hai ô kế tiếp đều trống, thì hết lượt;
       - hai quan đều bị ăn hoặc một hàng dân hết quân thì tính điểm,
         quân dân còn lại thuộc về chủ hàng. */
    function folkSimulate(boardIn, scoresIn, side, pit, dir){
      const board = folkCloneBoard(boardIn);
      const scores = { player:scoresIn.player || 0, friend:scoresIn.friend || 0 };
      const events = [];
      let captured = 0, mandarinCaptured = false;
      if(!folkSidePits(side).includes(pit) || board[pit].small <= 0){
        return { board:board, scores:scores, events:events, captured:0, mandarinCaptured:false, end:folkEndState(board, scores), valid:false };
      }
      let hand = board[pit].small;
      board[pit].small = 0;
      let pos = pit;
      events.push({ type:"pick", pit:pit, count:hand });
      let guard = 0;
      while(guard++ < 900){
        while(hand > 0){
          pos = folkNext(pos, dir);
          board[pos].small++;
          hand--;
          events.push({ type:"sow", pit:pos });
        }
        const next = folkNext(pos, dir);
        if(folkIsMandarin(next)){
          events.push({ type:"endturn", pit:next, reason:"Ô kế tiếp là ô quan nên lượt rải dừng lại." });
          break;
        }
        if(board[next].small > 0){
          hand = board[next].small;
          board[next].small = 0;
          pos = next;
          events.push({ type:"relay", pit:next, count:hand });
          continue;
        }
        let target = folkNext(next, dir);
        if(folkPitValue(board[target]) <= 0){
          events.push({ type:"endturn", pit:next, reason:"Hai ô kế tiếp đều trống nên hết lượt." });
          break;
        }
        while(true){
          const points = folkPitValue(board[target]);
          const big = board[target].big > 0;
          captured += points;
          scores[side] += points;
          if(big) mandarinCaptured = true;
          board[target] = { small:0, big:0 };
          events.push({ type:"capture", pit:target, points:points, big:big });
          const after = folkNext(target, dir);
          const after2 = folkNext(after, dir);
          if(!folkIsMandarin(after) && board[after].small === 0 && folkPitValue(board[after2]) > 0){
            target = after2;
            continue;
          }
          break;
        }
        break;
      }
      if(guard >= 900) events.push({ type:"endturn", pit:pos, reason:"Lượt rải đã rất dài nên hai bạn tạm dừng để tính lượt." });
      return {
        board:board, scores:scores, events:events, captured:captured,
        mandarinCaptured:mandarinCaptured, end:folkEndState(board, scores), valid:true
      };
    }
    function folkOpponentBestCapture(board, scores, side){
      const other = side === "player" ? "friend" : "player";
      let best = 0, mandarin = false;
      folkLegalMoves(board, other).forEach(move=>{
        const sim = folkSimulate(board, scores, other, move.pit, move.dir);
        if(sim.captured > best) best = sim.captured;
        if(sim.mandarinCaptured) mandarin = true;
      });
      return { capture:best, mandarin:mandarin };
    }
    function folkEvaluateMove(board, scores, side, move){
      const sim = folkSimulate(board, scores, side, move.pit, move.dir);
      const other = side === "player" ? "friend" : "player";
      if(sim.end){
        return { move:move, sim:sim, value:(sim.end.finalScores[side] - sim.end.finalScores[other]) * 12 + sim.captured };
      }
      const reply = folkOpponentBestCapture(sim.board, sim.scores, side);
      const ownDwellers = folkSideTotal(sim.board, side);
      const otherDwellers = folkSideTotal(sim.board, other);
      let value = sim.captured * 4.2
        + (sim.scores[side] - sim.scores[other]) * 1.15
        + (ownDwellers - otherDwellers) * 0.16
        - reply.capture * 1.75;
      if(sim.mandarinCaptured) value += 7;
      if(reply.mandarin) value -= 11;
      if(reply.capture >= 10) value -= 4;
      return { move:move, sim:sim, value:value, reply:reply };
    }
    function folkRankedMoves(board, scores, side){
      return folkLegalMoves(board, side)
        .map(move=>folkEvaluateMove(board, scores, side, move))
        .sort((a,b)=>b.value - a.value);
    }
    function folkChooseAiMove(){
      const ranked = folkRankedMoves(folkGame.board, folkGame.scores, "friend");
      if(!ranked.length) return null;
      /* AI vừa sức chương 1: thường chọn nước tốt, đôi khi chọn nước
         thứ hai/thứ ba để trẻ còn cơ hội lật thế, nhưng vẫn biết ăn
         quân và tránh mở đường cho người chơi ăn quan quá dễ. */
      if(ranked[0].sim.mandarinCaptured || Math.random() < 0.74) return ranked[0].move;
      const pool = ranked.slice(0, Math.min(3, ranked.length));
      return pool[Math.floor(Math.random() * pool.length)].move;
    }
    function folkPitName(i){
      if(i === 0) return "quan trái";
      if(i === 6) return "quan phải";
      if(i >= 1 && i <= 5) return "ô dân của bạn thứ " + i + " từ trái";
      return "ô dân của bạn làng thứ " + (12 - i) + " từ trái";
    }
    function folkDirectionName(dir){ return dir > 0 ? "sang phải" : "sang trái"; }

    function folkFriendSVG(charId, mood){
      const f = FOLK_FRIENDS[charId] || FOLK_FRIENDS.hcm;
      const mouth = mood === "happy" ? '<rect x="39" y="43" width="18" height="4" fill="#7c2d24"/><rect x="43" y="47" width="10" height="3" fill="#7c2d24"/>'
        : mood === "sad" ? '<rect x="41" y="48" width="14" height="3" fill="#7c2d24"/><rect x="38" y="45" width="4" height="3" fill="#7c2d24"/><rect x="54" y="45" width="4" height="3" fill="#7c2d24"/>'
        : mood === "thinking" ? '<rect x="42" y="46" width="12" height="3" fill="#7c2d24"/>'
        : '<rect x="41" y="45" width="14" height="3" fill="#7c2d24"/><rect x="44" y="48" width="8" height="2" fill="#7c2d24"/>';
      const brows = mood === "sad" ? '<rect x="31" y="31" width="10" height="3" fill="#2e2118"/><rect x="55" y="31" width="10" height="3" fill="#2e2118"/>'
        : mood === "thinking" ? '<rect x="31" y="30" width="10" height="3" fill="#2e2118"/><rect x="55" y="33" width="10" height="3" fill="#2e2118"/>' : '';
      const hat = f.hat === "straw"
        ? '<rect x="18" y="20" width="60" height="7" fill="#d9ab3c"/><rect x="28" y="10" width="40" height="12" fill="#e8c96a"/><rect x="28" y="19" width="40" height="4" fill="#9e2b25"/>'
        : '<rect x="27" y="12" width="42" height="13" fill="#2e2118"/><rect x="27" y="22" width="42" height="5" fill="#9e2b25"/><rect x="63" y="18" width="8" height="18" fill="#2e2118"/>';
      const arms = mood === "happy"
        ? '<rect x="12" y="48" width="12" height="28" fill="' + f.shirt + '" transform="rotate(28 18 52)"/><rect x="72" y="48" width="12" height="28" fill="' + f.shirt + '" transform="rotate(-28 78 52)"/><rect x="7" y="42" width="11" height="11" fill="' + f.skin + '"/><rect x="78" y="42" width="11" height="11" fill="' + f.skin + '"/>'
        : mood === "thinking"
          ? '<rect x="18" y="58" width="12" height="30" fill="' + f.shirt + '"/><rect x="64" y="56" width="12" height="25" fill="' + f.shirt + '" transform="rotate(-24 70 60)"/><rect x="55" y="42" width="11" height="11" fill="' + f.skin + '"/><rect x="18" y="86" width="11" height="10" fill="' + f.skin + '"/>'
          : '<rect x="18" y="58" width="12" height="31" fill="' + f.shirt + '"/><rect x="66" y="58" width="12" height="31" fill="' + f.shirt + '"/><rect x="18" y="87" width="11" height="10" fill="' + f.skin + '"/><rect x="67" y="87" width="11" height="10" fill="' + f.skin + '"/>';
      return '<svg class="folk-friend-svg" viewBox="0 0 96 112" role="img" aria-label="' + f.name + '">'
        + '<rect x="31" y="84" width="13" height="20" fill="' + f.pants + '"/><rect x="52" y="84" width="13" height="20" fill="' + f.pants + '"/>'
        + '<rect x="26" y="102" width="20" height="7" fill="#3a2a18"/><rect x="50" y="102" width="20" height="7" fill="#3a2a18"/>'
        + '<rect x="27" y="53" width="42" height="36" fill="' + f.shirt + '"/><rect x="27" y="53" width="42" height="7" fill="rgba(255,246,218,.28)"/>'
        + '<rect x="43" y="60" width="10" height="29" fill="rgba(0,0,0,.14)"/>'
        + arms
        + '<rect x="29" y="22" width="38" height="34" fill="' + f.skin + '"/>'
        + '<rect x="29" y="22" width="38" height="7" fill="' + f.hair + '"/>'
        + hat + brows
        + '<rect x="35" y="36" width="5" height="7" fill="#211812"/><rect x="56" y="36" width="5" height="7" fill="#211812"/>'
        + '<rect x="31" y="43" width="7" height="4" fill="#d98a7c" opacity=".65"/><rect x="58" y="43" width="7" height="4" fill="#d98a7c" opacity=".65"/>'
        + mouth + '</svg>';
    }
    function folkVillageBG(){
      return '<svg class="folk-bg" viewBox="0 0 760 330" preserveAspectRatio="none" aria-hidden="true">'
        + '<rect width="760" height="118" fill="#bfe3f2"/><rect y="96" width="760" height="54" fill="#8fbf72"/><rect y="150" width="760" height="180" fill="#c99a5b"/>'
        + '<rect x="42" y="28" width="54" height="16" fill="#fffaf0"/><rect x="62" y="18" width="42" height="16" fill="#fffaf0"/>'
        + '<rect x="626" y="22" width="62" height="16" fill="#fffaf0"/><rect x="648" y="12" width="42" height="16" fill="#fffaf0"/>'
        + '<rect x="676" y="34" width="34" height="34" fill="#ffd873"/><rect x="684" y="42" width="18" height="18" fill="#fff3c4"/>'
        + '<g><rect x="34" y="92" width="92" height="52" fill="#e8d5a8"/><path d="M22 94 L80 58 L140 94 Z" fill="#8a4a2b"/><rect x="68" y="112" width="24" height="32" fill="#5d3418"/><rect x="42" y="104" width="16" height="16" fill="#7db8d9"/><rect x="104" y="104" width="16" height="16" fill="#7db8d9"/></g>'
        + '<g><rect x="612" y="96" width="98" height="48" fill="#e8d5a8"/><path d="M600 98 L662 62 L724 98 Z" fill="#7c3f2c"/><rect x="650" y="114" width="24" height="30" fill="#5d3418"/><rect x="620" y="106" width="16" height="16" fill="#7db8d9"/><rect x="686" y="106" width="16" height="16" fill="#7db8d9"/></g>'
        + '<g fill="#2f613d"><rect x="168" y="70" width="18" height="76"/><rect x="140" y="48" width="74" height="34"/><rect x="154" y="34" width="46" height="24"/></g>'
        + '<g fill="#3e7d4e"><rect x="540" y="74" width="16" height="72"/><rect x="514" y="52" width="68" height="32"/><rect x="528" y="38" width="40" height="24"/></g>'
        + '<g fill="rgba(90,58,28,.22)"><rect x="0" y="178" width="760" height="8"/><rect x="0" y="226" width="760" height="7"/><rect x="0" y="282" width="760" height="9"/></g>'
        + '<g fill="#7db8d9"><rect x="238" y="132" width="54" height="7"/><rect x="466" y="132" width="54" height="7"/></g>'
        + '</svg>';
    }
    function folkCardsHTML(){
      const meta = loadFolkMeta();
      return '<div class="folk-grid">' + CHARACTERS.map(c=>{
        const f = FOLK_FRIENDS[c.id], st = folkStats(c.id);
        const reward = meta.rewarded[c.id] ? "Đã nhận thưởng thắng lần đầu" : "Thắng lần đầu: +40 xu, +3 Trí Tuệ, +25 XP";
        return '<article class="folk-card">'
          + '<span class="folk-art">' + pixelModelHTML(c, stageLook(c, 0), 82) + '</span>'
          + '<b>' + c.chapters[0].title + '</b>'
          + '<span>' + c.name + ' chơi với ' + f.name + ' ở ' + f.place + '.</span>'
          + '<span>Đã chơi ' + st.plays + ' ván • Thắng ' + st.wins + ' ván<br/>' + reward + '</span>'
          + '<button class="btn small gold" type="button" data-folk-char="' + c.id + '">Chơi ô ăn quan</button>'
          + '</article>';
      }).join("") + '</div>';
    }
    function bindFolkCards(root, source){
      if(!root) return;
      root.querySelectorAll("[data-folk-char]").forEach(btn=>{
        btn.addEventListener("click", ()=>openFolkGame(btn.dataset.folkChar, source));
      });
    }
    function renderFolkHome(){
      const box = $("#folk-home"); if(!box) return;
      box.innerHTML = '<h3>Trò dân gian — Ô ăn quan tuổi thơ</h3>'
        + '<p>Mỗi chương 1 có một ván ô ăn quan với bạn làng của vĩ nhân. Đây là sự kiện phụ để đổi gió và luyện tính toán: không thay thế cổng xếp kim cương, thua không mất gì, chơi lại lúc nào cũng được.</p>'
        + folkCardsHTML();
      bindFolkCards(box, "home");
    }
    const _origRefreshHomeFolk = refreshHome;
    refreshHome = function(){ _origRefreshHomeFolk(); renderFolkHome(); };
    const _origMuseumFolk = renderMuseum;
    renderMuseum = function(){
      _origMuseumFolk();
      const box = $("#museum-box"); if(!box) return;
      const article = document.createElement("article");
      article.className = "museum-card";
      article.innerHTML = '<div class="mhead"><div><h3>Trò dân gian — Ô ăn quan</h3>'
        + '<span class="myrs">Chơi lại ván tuổi thơ của từng vĩ nhân ngay trong Bảo tàng</span></div></div>'
        + '<p class="folk-museum-note">Thắng lần đầu với mỗi nhân vật nhận thưởng đầy đủ; các ván sau thắng vẫn nhận ít xu. Nhật ký chơi và thắng cũng được ghi ở mục nhật ký trên máy này.</p>'
        + folkCardsHTML();
      box.insertBefore(article, box.children[1] || null);
      bindFolkCards(article, "museum");
    };

    if(typeof EVENT_LABELS !== "undefined"){
      EVENT_LABELS.o_an_quan_choi = "Lượt chơi Ô ăn quan";
      EVENT_LABELS.o_an_quan_thang = "Lượt thắng Ô ăn quan";
    }
    if(typeof QUESTS !== "undefined"){
      if(!QUESTS.week.some(q=>q.id === "w-folk")) QUESTS.week.push({ id:"w-folk", key:"folk", target:2, name:"Chơi 2 ván Ô ăn quan tuổi thơ trong tuần", xu:50 });
      if(!QUESTS.month.some(q=>q.id === "m-folk")) QUESTS.month.push({ id:"m-folk", key:"folk", target:6, name:"Chơi 6 ván Ô ăn quan tuổi thơ trong tháng", xu:150, item:"hint" });
    }

    function folkSleep(ms){
      return new Promise(resolve=>setTimeout(resolve, REDUCED_MOTION ? Math.min(ms, 45) : ms));
    }
    function folkSound(kind, step){
      if(typeof loadBSettings !== "function" || !loadBSettings().music) return;
      const ctx = (typeof bAudioCtx === "function") ? bAudioCtx() : null;
      if(!ctx) return;
      const t = ctx.currentTime + 0.01;
      if(kind === "pebble" || kind === "pick"){
        try{
          const dur = kind === "pick" ? 0.055 : 0.035;
          const buffer = ctx.createBuffer(1, Math.max(1, Math.floor(ctx.sampleRate * dur)), ctx.sampleRate);
          const data = buffer.getChannelData(0);
          for(let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
          const src = ctx.createBufferSource(); src.buffer = buffer;
          const filter = ctx.createBiquadFilter(); filter.type = "bandpass";
          filter.frequency.value = 1750 + ((step || 0) % 7) * 155 + Math.random() * 180;
          filter.Q.value = 7;
          const gain = ctx.createGain();
          gain.gain.setValueAtTime(kind === "pick" ? 0.16 : 0.11, t);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
          src.start(t);
        }catch(e){}
      } else if(typeof bTone === "function"){
        if(kind === "capture"){ [659.25, 783.99].forEach((f,i)=>bTone(f, t + i * 0.07, 0.14, "triangle", 0.055)); }
        else if(kind === "mandarin"){ [523.25, 659.25, 783.99, 1046.5].forEach((f,i)=>bTone(f, t + i * 0.09, 0.22, "triangle", 0.065)); }
        else if(kind === "win"){ [523.25, 659.25, 783.99, 1046.5].forEach((f,i)=>bTone(f, t + i * 0.11, 0.24, "square", 0.045)); }
        else if(kind === "lose"){ [392, 329.63, 261.63].forEach((f,i)=>bTone(f, t + i * 0.13, 0.2, "triangle", 0.045)); }
      }
    }
    function folkTriForHint(){
      if(S && S.charId === folkGame.charId) return S.stats.tri;
      const sv = loadSave();
      if(sv && sv.charId === folkGame.charId && sv.stats) return sv.stats.tri;
      return 50;
    }
    function folkHintCost(){
      return folkTriForHint() >= ABILITY_ON ? 0 : 5;
    }
    function folkPreview(){
      if(!folkGame || folkGame.selected === null || folkGame.turn !== "player" || folkGame.busy || folkGame.over){
        if(folkGame) folkGame.preview = null;
        return null;
      }
      folkGame.preview = folkSimulate(folkGame.board, folkGame.scores, "player", folkGame.selected, folkGame.dir);
      return folkGame.preview;
    }
    function folkStoneHTML(pit){
      const spots = [[34,34],[52,28],[68,38],[28,55],[47,50],[66,58],[38,70],[58,72],[76,70],[24,76],[82,48],[50,84]];
      let html = "";
      const shown = Math.min(pit.small, spots.length);
      for(let i = 0; i < shown; i++){
        html += '<span class="folk-stone s' + (i % 4) + '" style="left:' + spots[i][0] + '%;top:' + spots[i][1] + '%"></span>';
      }
      if(pit.big) html += '<span class="folk-big-stone">QUAN</span>';
      return html;
    }
    function folkBoardHTML(){
      const g = folkGame;
      const previewSteps = {};
      const capturePits = new Set();
      if(g.preview){
        let step = 0;
        g.preview.events.forEach(ev=>{
          if(ev.type === "sow"){
            step++;
            if(!previewSteps[ev.pit]) previewSteps[ev.pit] = [];
            previewSteps[ev.pit].push(step);
          }
          if(ev.type === "capture") capturePits.add(ev.pit);
        });
      }
      const cells = [
        { i:0, col:1, row:"1 / span 2" },
        { i:11, col:2, row:1 }, { i:10, col:3, row:1 }, { i:9, col:4, row:1 }, { i:8, col:5, row:1 }, { i:7, col:6, row:1 },
        { i:6, col:7, row:"1 / span 2" },
        { i:1, col:2, row:2 }, { i:2, col:3, row:2 }, { i:3, col:4, row:2 }, { i:4, col:5, row:2 }, { i:5, col:6, row:2 }
      ];
      return cells.map(cell=>{
        const pit = g.board[cell.i];
        const isPlayerPit = cell.i >= 1 && cell.i <= 5;
        const classes = ["folk-pit"];
        if(folkIsMandarin(cell.i)) classes.push("quan");
        if(pit.small === 0 && !pit.big) classes.push("empty");
        if(g.selected === cell.i) classes.push("selected");
        if(previewSteps[cell.i]) classes.push("preview");
        if(capturePits.has(cell.i)) classes.push("capture-preview");
        if(g.activePit === cell.i) classes.push("active-pit");
        const stepBadge = previewSteps[cell.i]
          ? '<span class="folk-step" title="Thứ tự rải">' + previewSteps[cell.i][0] + (previewSteps[cell.i].length > 1 ? "×" + previewSteps[cell.i].length : "") + '</span>' : "";
        const inner = stepBadge + folkStoneHTML(pit)
          + '<span class="folk-count" title="Số quân nhỏ">' + pit.small + (pit.big ? "+10" : "") + '</span>';
        const style = 'style="grid-column:' + cell.col + ';grid-row:' + cell.row + '"';
        const aria = folkPitName(cell.i) + ": " + pit.small + " quân nhỏ" + (pit.big ? " và 1 quân quan tính 10 điểm" : "");
        if(isPlayerPit){
          const disabled = g.busy || g.over || g.turn !== "player" || pit.small <= 0;
          return '<button type="button" class="' + classes.join(" ") + '" data-folk-pit="' + cell.i + '" ' + style
            + ' aria-label="' + aria + '"' + (disabled ? " disabled" : "") + '>' + inner + '</button>';
        }
        return '<div class="' + classes.join(" ") + '" data-folk-cell="' + cell.i + '" ' + style + ' role="img" aria-label="' + aria + '">' + inner + '</div>';
      }).join("");
    }
    function folkStatusHTML(){
      const g = folkGame, f = FOLK_FRIENDS[g.charId];
      if(g.resultHtml) return g.resultHtml;
      if(g.busy) return g.status || "Đang rải quân…";
      if(g.turn === "friend") return "<b>Lượt của " + f.name + ".</b> Bạn làng đang ngắm bàn cờ.";
      if(g.selected === null){
        return "<b>Lượt của bạn.</b> Chạm một ô dân ở hàng dưới để xem trước đường rải. Ô quan ở hai đầu tính 10 điểm khi bị ăn.";
      }
      const sim = g.preview || folkPreview();
      const sowCount = sim ? sim.events.filter(ev=>ev.type === "sow").length : 0;
      const relayCount = sim ? sim.events.filter(ev=>ev.type === "relay").length : 0;
      let text = "<b>Đã chọn " + folkPitName(g.selected) + ", rải " + folkDirectionName(g.dir) + ".</b> "
        + "Số xanh trên bàn là thứ tự quân rơi xuống (" + sowCount + " bước rải"
        + (relayCount ? ", có " + relayCount + " lần tiếp quân" : "") + ").";
      if(sim && sim.captured > 0) text += " Đường này sẽ ăn <b>" + sim.captured + " điểm</b>" + (sim.mandarinCaptured ? " và ăn cả quân quan" : "") + ".";
      else text += " Đường này chưa ăn được quân.";
      text += " Bấm <b>Rải quân</b> khi đã ưng ý, hoặc đổi chiều/ô khác.";
      return text;
    }
    function folkControlsHTML(){
      const g = folkGame;
      if(g.over){
        return '<button class="btn gold" type="button" id="folk-again">Chơi ván nữa</button>'
          + '<span class="spacer"></span>'
          + '<button class="btn primary" type="button" id="folk-leave">' + folkLeaveLabel() + '</button>';
      }
      const cost = folkHintCost();
      const hintLabel = g.hintUsedTurn ? "Đã gợi ý lượt này"
        : cost === 0 ? "Gợi ý nước tốt — miễn phí nhờ Trí Tuệ"
        : "Gợi ý nước tốt — " + cost + " xu";
      return '<button class="btn small' + (g.dir === -1 ? " folk-dir-on" : "") + '" type="button" id="folk-dir-left"'
        + (g.busy || g.turn !== "player" ? " disabled" : "") + '>← Rải sang trái</button>'
        + '<button class="btn small' + (g.dir === 1 ? " folk-dir-on" : "") + '" type="button" id="folk-dir-right"'
        + (g.busy || g.turn !== "player" ? " disabled" : "") + '>Rải sang phải →</button>'
        + '<button class="btn primary" type="button" id="folk-sow"'
        + (g.busy || g.turn !== "player" || g.selected === null ? " disabled" : "") + '>Rải quân</button>'
        + '<button class="btn small gold" type="button" id="folk-hint"'
        + (g.busy || g.turn !== "player" || g.hintUsedTurn ? " disabled" : "") + '>' + hintLabel + '</button>'
        + '<button class="btn small" type="button" id="folk-sound">Tiếng sỏi: ' + (loadBSettings().music ? "Bật" : "Tắt") + '</button>'
        + '<span class="spacer"></span>'
        + '<button class="btn small ghost" type="button" id="folk-leave">Rời ván</button>';
    }
    function folkLeaveLabel(){
      if(folkGame.source === "intro") return "Về chương tuổi thơ →";
      if(folkGame.source === "museum") return "Về Bảo tàng";
      return "Về trang chủ";
    }
    function renderFolk(){
      const g = folkGame; if(!g) return;
      const c = charById(g.charId), f = FOLK_FRIENDS[g.charId];
      const hero = $("#folk-hero"), friend = $("#folk-friend"), speech = $("#folk-speech");
      if(hero){
        hero.className = "folk-actor mood-" + g.heroMood;
        hero.innerHTML = '<span class="folk-figure">' + pixelModelHTML(c, stageLook(c, 0), 112) + '</span>'
          + '<span class="folk-name">' + c.name + ' thuở nhỏ</span>';
      }
      if(friend){
        friend.className = "folk-actor mood-" + g.friendMood;
        friend.innerHTML = '<span class="folk-figure">' + folkFriendSVG(g.charId, g.friendMood) + '</span>'
          + '<span class="folk-name">' + f.name + ' — bạn làng</span>';
      }
      if(speech) speech.textContent = g.speech;
      const ps = $("#folk-player-score"), fs = $("#folk-friend-score"), turn = $("#folk-turn");
      if(ps) ps.innerHTML = '<b>' + g.scores.player + '</b><span>Điểm đã ăn của bạn • còn ' + folkSideTotal(g.board, "player") + ' quân dân</span>';
      if(fs) fs.innerHTML = '<b>' + g.scores.friend + '</b><span>Điểm đã ăn của ' + f.name + ' • còn ' + folkSideTotal(g.board, "friend") + ' quân dân</span>';
      if(turn) turn.textContent = g.over ? "Ván đã kết thúc" : g.busy ? "Đang rải quân…" : g.turn === "player" ? "Lượt của bạn" : "Lượt của " + f.name;
      const board = $("#folk-board");
      if(board){
        board.innerHTML = folkBoardHTML();
        board.querySelectorAll("[data-folk-pit]").forEach(btn=>{
          btn.addEventListener("click", ()=>{
            if(g.busy || g.over || g.turn !== "player") return;
            g.selected = parseInt(btn.dataset.folkPit, 10);
            folkPreview();
            folkSound("pick", g.selected);
            renderFolk();
          });
        });
      }
      const status = $("#folk-status");
      if(status) status.innerHTML = folkStatusHTML();
      const controls = $("#folk-controls");
      if(controls){
        controls.innerHTML = folkControlsHTML();
        bindFolkControls();
      }
    }
    function bindFolkControls(){
      const g = folkGame; if(!g) return;
      const on = (id, fn)=>{ const el = $(id); if(el) el.addEventListener("click", fn); };
      on("#folk-dir-left", ()=>{ g.dir = -1; folkPreview(); renderFolk(); });
      on("#folk-dir-right", ()=>{ g.dir = 1; folkPreview(); renderFolk(); });
      on("#folk-sow", ()=>{ if(g.selected !== null) folkPlayMove("player", { pit:g.selected, dir:g.dir }); });
      on("#folk-hint", folkUseHint);
      on("#folk-sound", ()=>{
        if(typeof setMusic === "function") setMusic(!loadBSettings().music);
        renderFolk();
      });
      on("#folk-again", ()=>openFolkGame(g.charId, g.source));
      on("#folk-leave", folkLeave);
    }
    function folkUseHint(){
      const g = folkGame;
      if(!g || g.busy || g.over || g.turn !== "player" || g.hintUsedTurn) return;
      const ranked = folkRankedMoves(g.board, g.scores, "player");
      if(!ranked.length) return;
      const cost = folkHintCost();
      if(cost > 0){
        if(SHOP.xu < cost){
          g.status = "Bạn chưa đủ " + cost + " xu cho gợi ý. Trí Tuệ từ " + ABILITY_ON + " trở lên sẽ được gợi ý miễn phí; lúc này cứ nhìn đường rải xem trước rồi tự chọn nhé.";
          g.speech = "Không sao, cứ ngắm kỹ ô trống trước ô có quân là dễ ăn lắm!";
          renderFolk();
          return;
        }
        addXu(-cost);
        if(typeof renderMetaPanel === "function") renderMetaPanel();
        if(S && $("#screen-game").classList.contains("active")) renderHUD();
      }
      const best = ranked[0];
      g.selected = best.move.pit;
      g.dir = best.move.dir;
      g.hintUsedTurn = true;
      folkPreview();
      g.speech = best.sim.mandarinCaptured ? "Ôi, nước này ăn được cả quan của mình rồi!"
        : best.sim.captured > 0 ? "Nước này ăn được " + best.sim.captured + " điểm, mình phải dè chừng mới được."
        : "Nước này giữ thế tốt, chưa cho mình ăn dễ đâu.";
      folkSound("capture", 2);
      renderFolk();
    }
    function folkParticles(pit, big){
      if(REDUCED_MOTION) return;
      const cell = document.querySelector('[data-folk-pit="' + pit + '"], [data-folk-cell="' + pit + '"]');
      if(!cell) return;
      const n = big ? 18 : 10;
      for(let i = 0; i < n; i++){
        const p = document.createElement("span");
        p.className = "folk-particle";
        const angle = (Math.PI * 2 * i) / n;
        const dist = big ? 58 : 40;
        p.style.setProperty("--fx", Math.round(Math.cos(angle) * dist) + "px");
        p.style.setProperty("--fy", Math.round(Math.sin(angle) * dist - 18) + "px");
        if(i % 3 === 1) p.style.background = "#fff6da";
        if(i % 3 === 2) p.style.background = "#e0342c";
        cell.appendChild(p);
        setTimeout(()=>p.remove(), 780);
      }
    }
    function folkFloatPoints(pit, points, big){
      const cell = document.querySelector('[data-folk-pit="' + pit + '"], [data-folk-cell="' + pit + '"]');
      if(!cell) return;
      const d = document.createElement("span");
      d.className = "folk-float";
      d.textContent = (big ? "ĂN QUAN +" : "+") + points;
      cell.appendChild(d);
      setTimeout(()=>d.remove(), REDUCED_MOTION ? 500 : 1100);
    }
    async function folkAnimateMove(side, move, token){
      const g = folkGame;
      const sim = folkSimulate(g.board, g.scores, side, move.pit, move.dir);
      const workingBoard = folkCloneBoard(g.board);
      const workingScores = { player:g.scores.player, friend:g.scores.friend };
      g.board = workingBoard;
      g.scores = workingScores;
      g.preview = null;
      g.selected = side === "player" ? move.pit : null;
      let sowStep = 0;
      for(const ev of sim.events){
        if(token !== folkToken || !folkGame) return null;
        g.activePit = ev.pit;
        if(ev.type === "pick" || ev.type === "relay"){
          workingBoard[ev.pit].small = 0;
          g.status = ev.type === "pick"
            ? (side === "player" ? "Bạn" : FOLK_FRIENDS[g.charId].name) + " bốc " + ev.count + " quân ở " + folkPitName(ev.pit) + ", rải " + folkDirectionName(move.dir) + "."
            : "Tiếp quân! Bốc tiếp " + ev.count + " quân ở " + folkPitName(ev.pit) + " để rải nữa.";
          renderFolk();
          folkSound("pick", ev.pit);
          await folkSleep(ev.type === "pick" ? 330 : 390);
        } else if(ev.type === "sow"){
          workingBoard[ev.pit].small++;
          sowStep++;
          g.status = "Rải từng quân… quân thứ " + sowStep + " rơi vào " + folkPitName(ev.pit) + ".";
          renderFolk();
          folkSound("pebble", sowStep);
          await folkSleep(205);
        } else if(ev.type === "capture"){
          workingBoard[ev.pit] = { small:0, big:0 };
          workingScores[side] += ev.points;
          g.status = ev.big
            ? "<b>Ăn quan!</b> " + (side === "player" ? "Bạn" : FOLK_FRIENDS[g.charId].name) + " ăn " + folkPitName(ev.pit) + " được " + ev.points + " điểm."
            : "<b>Ăn quân!</b> " + (side === "player" ? "Bạn" : FOLK_FRIENDS[g.charId].name) + " ăn " + ev.points + " điểm ở " + folkPitName(ev.pit) + ".";
          if(side === "player"){
            g.heroMood = "happy"; g.friendMood = ev.big ? "sad" : "thinking";
            g.speech = ev.big ? "Quan của mình bị ăn rồi! Ván này căng thật." : "Hay quá, mình bị ăn mất " + ev.points + " điểm rồi.";
          } else {
            g.heroMood = ev.big ? "sad" : "thinking"; g.friendMood = "happy";
            g.speech = ev.big ? "Mình ăn được quan rồi! Cậu còn một quan để gỡ đấy." : "Mình ăn được " + ev.points + " điểm. Tới lượt cậu gỡ lại nhé!";
          }
          renderFolk();
          folkParticles(ev.pit, ev.big);
          folkFloatPoints(ev.pit, ev.points, ev.big);
          folkSound(ev.big ? "mandarin" : "capture", ev.points);
          await folkSleep(ev.big ? 900 : 650);
        } else if(ev.type === "endturn"){
          g.status = ev.reason;
          renderFolk();
          await folkSleep(430);
        }
      }
      if(token !== folkToken || !folkGame) return null;
      g.board = sim.board;
      g.scores = sim.scores;
      g.activePit = null;
      g.selected = null;
      g.preview = null;
      g.status = "";
      renderFolk();
      return sim;
    }
    async function folkPlayMove(side, move){
      const g = folkGame;
      if(!g || g.busy || g.over) return;
      const token = folkToken;
      g.busy = true;
      g.turn = side;
      if(side === "friend"){
        g.friendMood = "thinking"; g.heroMood = "idle";
        g.speech = "Để mình ngắm kỹ… ô nào ăn được mà không mở đường cho cậu ăn quan nhỉ?";
        g.status = FOLK_FRIENDS[g.charId].name + " đang suy nghĩ.";
        renderFolk();
        await folkSleep(720);
        if(token !== folkToken || !folkGame) return;
      } else {
        g.heroMood = "thinking"; g.friendMood = "idle";
      }
      const sim = await folkAnimateMove(side, move, token);
      if(!sim || token !== folkToken || !folkGame) return;
      g.busy = false;
      g.moveNo++;
      if(sim.end){
        folkFinish(sim);
        return;
      }
      if(side === "player"){
        g.turn = "friend";
        g.hintUsedTurn = false;
        g.heroMood = "idle"; g.friendMood = "thinking";
        g.speech = sim.captured > 0 ? "Tới mình. Mình sẽ tìm nước ăn lại!" : "Tới mình rồi. Để mình tính một nước thật khéo.";
        renderFolk();
        await folkSleep(520);
        if(token !== folkToken || !folkGame || g.over) return;
        const aiMove = folkChooseAiMove();
        if(aiMove) folkPlayMove("friend", aiMove);
      } else {
        g.turn = "player";
        g.hintUsedTurn = false;
        g.heroMood = "idle"; g.friendMood = "idle";
        g.speech = sim.captured > 0 ? "Tới lượt cậu. Nhìn ô trống trước ô có quân nhé!" : "Tới lượt cậu. Mình chưa ăn được, cậu cứ bình tĩnh tính.";
        renderFolk();
      }
    }
    function folkAwardTri(charId, amount){
      if(S && S.charId === charId){
        S.stats.tri = clamp(S.stats.tri + amount, 0, 100);
        save();
        if($("#screen-game").classList.contains("active")) renderHUD();
        return "Trí Tuệ +" + amount + " (nay " + S.stats.tri + ")";
      }
      const sv = loadSave();
      if(sv && sv.charId === charId && sv.stats){
        sv.stats.tri = clamp(sv.stats.tri + amount, 0, 100);
        try{ localStorage.setItem(SAVE_KEY, JSON.stringify(sv)); }catch(e){}
        return "Trí Tuệ +" + amount + " cho lượt chơi đang lưu (nay " + sv.stats.tri + ")";
      }
      const m = loadFolkMeta();
      m.pendingTri[charId] = (m.pendingTri[charId] || 0) + amount;
      saveFolkMeta(m);
      return "Trí Tuệ +" + amount + " khi bắt đầu hành trình của " + charById(charId).name;
    }
    function folkFinish(sim){
      const g = folkGame, f = FOLK_FRIENDS[g.charId];
      const final = sim.end.finalScores;
      g.over = true;
      g.busy = false;
      g.turn = "player";
      g.selected = null;
      g.preview = null;
      const outcome = final.player > final.friend ? "win" : final.player === final.friend ? "draw" : "lose";
      const meta = loadFolkMeta();
      if(!meta.byChar[g.charId]) meta.byChar[g.charId] = { plays:0, wins:0, draws:0 };
      if(outcome === "win") meta.byChar[g.charId].wins++;
      if(outcome === "draw") meta.byChar[g.charId].draws++;
      const rewards = [];
      if(outcome === "win"){
        trackEvent("o_an_quan_thang");
        if(typeof funnelLog === "function") funnelLog("thang_o_an_quan", { char:g.charId, player:final.player, friend:final.friend });
        if(!meta.rewarded[g.charId]){
          meta.rewarded[g.charId] = true;
          addXu(40);
          rewards.push("+40 xu công trạng");
          const xpGot = (typeof addXP === "function") ? addXP(25, "oanquan:" + g.charId) : 0;
          if(xpGot) rewards.push("+" + xpGot + " XP");
          rewards.push(folkAwardTri(g.charId, 3));
        } else {
          addXu(8);
          rewards.push("+8 xu công trạng (thắng chơi lại)");
        }
        g.heroMood = "happy"; g.friendMood = "sad";
        g.speech = "Cậu thắng rồi! Tính nước tiếp quân giỏi thật. Chơi ván nữa không?";
        folkSound("win", 0);
      } else if(outcome === "draw"){
        addXu(5);
        rewards.push("+5 xu công trạng cho ván hòa vui vẻ");
        g.heroMood = "happy"; g.friendMood = "happy";
        g.speech = "Hòa rồi! Hai đứa tính ngang nhau, ván sau mình quyết thắng.";
        folkSound("capture", 4);
      } else {
        g.heroMood = "sad"; g.friendMood = "happy";
        g.speech = "Mình thắng ván này, nhưng cậu không mất gì đâu. Chơi lại là gỡ được ngay!";
        folkSound("lose", 0);
      }
      /* folkAwardTri có thể ghi pendingTri vào storage; gộp lại để
         không ghi đè mất phần thưởng Trí Tuệ chờ cộng. */
      const latestMeta = loadFolkMeta();
      latestMeta.byChar = meta.byChar;
      latestMeta.rewarded = meta.rewarded;
      saveFolkMeta(latestMeta);
      const title = outcome === "win" ? "Bạn thắng ván ô ăn quan!" : outcome === "draw" ? "Ván ô ăn quan hòa!" : f.name + " thắng ván này";
      g.resultHtml = '<div class="folk-result' + (outcome === "lose" ? " lose" : "") + '"><b>' + title + '</b><br/>'
        + sim.end.reason + ' Quân dân còn lại đã tính cho chủ hàng: <b>bạn ' + final.player + ' điểm</b> — <b>' + f.name + ' ' + final.friend + ' điểm</b>.'
        + (rewards.length ? '<span class="folk-rewards">' + rewards.map(r=>'<span class="reward-chip">' + r + '</span>').join("") + '</span>'
          : '<br/>Thua không mất xu, không mất chỉ số và hành trình vẫn tiếp tục như thường.')
        + '</div>';
      g.status = "";
      renderFolk();
      renderFolkHome();
      if(typeof renderMetaPanel === "function") renderMetaPanel();
      if(S && $("#screen-game").classList.contains("active")) renderHUD();
    }
    function folkLeave(){
      const g = folkGame;
      folkToken++;
      folkGame = null;
      closeModal();
      if(g && g.source === "intro" && S && S.chapterIdx === 0){
        openChapterIntro();
      } else if(g && g.source === "museum"){
        renderMuseum(); showScreen("museum");
      } else {
        renderFolkHome(); showScreen("home"); refreshHome();
      }
    }
    const _origCloseModalFolk = closeModal;
    closeModal = function(){
      const m = $("#modal");
      if(m) m.classList.remove("folk-modal");
      _origCloseModalFolk();
    };
    function openFolkGame(charId, source){
      const c = charById(charId) || CHARACTERS[0];
      const f = FOLK_FRIENDS[c.id];
      folkToken++;
      folkGame = {
        charId:c.id, source:source || "home",
        board:folkInitialBoard(), scores:{ player:0, friend:0 },
        turn:"player", selected:null, dir:1, preview:null,
        busy:false, over:false, moveNo:0, hintUsedTurn:false,
        activePit:null, status:"", resultHtml:"",
        heroMood:"idle", friendMood:"idle", speech:f.intro
      };
      folkRecordPlay(c.id);
      trackEvent("o_an_quan_choi");
      if(typeof questProgress === "function") questProgress("folk", 1, "folk:" + c.id + ":" + Date.now() + ":" + Math.random().toString(36).slice(2, 8));
      if(typeof funnelLog === "function") funnelLog("choi_o_an_quan", { char:c.id, source:folkGame.source });
      const firstReward = !loadFolkMeta().rewarded[c.id];
      openModal('<div class="folk-head"><div>'
        + '<span class="kicker">Trò dân gian — tuổi thơ</span>'
        + '<h3>Chơi ô ăn quan với bạn làng</h3>'
        + '<p><b>' + c.chapters[0].title + '</b> • ' + f.place + ' • Bạn làng là nhân vật chơi trong game.</p></div>'
        + '<span class="folk-reward-note">' + (firstReward ? "Thắng lần đầu: +40 xu, +3 Trí Tuệ, +25 XP" : "Thắng chơi lại: +8 xu") + '<br/>Thua không mất gì</span></div>'
        + '<div class="folk-scene">' + folkVillageBG()
        + '<div class="folk-speech" id="folk-speech"></div>'
        + '<div class="folk-actors"><div class="folk-actor" id="folk-hero"></div><span class="folk-vs">ĐẤU TRÍ</span><div class="folk-actor" id="folk-friend"></div></div>'
        + '<div class="folk-scorebar"><div class="folk-score" id="folk-player-score"></div><div class="folk-turn" id="folk-turn"></div><div class="folk-score" id="folk-friend-score"></div></div>'
        + '<div class="folk-board-wrap"><div class="folk-row-label top">Hàng dân của ' + f.name + '</div><div class="folk-board" id="folk-board" aria-label="Bàn ô ăn quan"></div><div class="folk-row-label bottom">Hàng dân của bạn — chạm ô để chọn</div></div>'
        + '</div>'
        + '<div class="folk-status" id="folk-status" aria-live="polite"></div>'
        + '<div class="folk-controls" id="folk-controls"></div>'
        + '<details class="folk-rules"><summary>Luật chơi ngắn — bấm để xem</summary><ul>'
        + '<li>Bàn có 2 hàng, mỗi hàng 5 ô dân; mỗi ô dân bắt đầu có 5 quân nhỏ. Hai ô quan ở hai đầu, mỗi ô có 1 quân lớn tính <b>10 điểm</b>.</li>'
        + '<li>Chạm một ô dân của bạn để xem trước đường rải, chọn rải sang trái hoặc phải, rồi bấm <b>Rải quân</b>.</li>'
        + '<li>Rải hết quân mà ô kế tiếp là ô dân có quân thì <b>bốc ô kế rải tiếp</b> (tiếp quân).</li>'
        + '<li>Ô kế tiếp trống và ô sau đó có quân thì <b>ăn toàn bộ ô sau</b>; nếu sau ô vừa ăn lại có mẫu trống — có quân thì ăn tiếp liên hoàn. Ăn trúng ô quan được cả quân lớn 10 điểm và quân nhỏ đang nằm trong ô.</li>'
        + '<li>Ô kế tiếp là ô quan, hoặc hai ô kế tiếp đều trống, thì hết lượt.</li>'
        + '<li>Khi cả hai quan đã bị ăn hoặc một hàng dân hết quân, ván kết thúc; quân dân còn lại tính cho chủ hàng. Điểm cao hơn thắng.</li>'
        + '<li>Trí Tuệ từ ' + ABILITY_ON + ' trở lên được gợi ý nước tốt miễn phí; thấp hơn, mỗi lượt gợi ý tốn 5 xu.</li>'
        + '</ul></details>');
      $("#modal").classList.add("folk-modal");
      $("#modal").scrollTop = 0;
      renderFolk();
    }

    /* Mở từ màn giới thiệu chương 1, sau các lớp giới thiệu hiện có. */
    const _origIntroFolk = openChapterIntro;
    openChapterIntro = function(){
      _origIntroFolk();
      if(!S || S.chapterIdx !== 0) return;
      const foot = $("#modal .foot"); if(!foot || $("#folk-intro-box")) return;
      const c = curChar(), f = FOLK_FRIENDS[c.id], st = folkStats(c.id);
      const box = document.createElement("div");
      box.className = "hook-box";
      box.id = "folk-intro-box";
      box.innerHTML = "<b>Sự kiện phụ tuổi thơ — Chơi ô ăn quan với bạn làng:</b> "
        + f.name + " đang chờ ở " + f.place + ". Ván này không thay thế 4 cổng và không chặn hành trình; thắng nhận xu công trạng, Trí Tuệ và XP, thua không mất gì."
        + (st.plays ? " Bạn đã chơi " + st.plays + " ván với nhân vật này, thắng " + st.wins + " ván." : "")
        + '<div style="margin-top:10px"><button class="btn gold" type="button" id="folk-intro-play">Chơi ô ăn quan</button></div>';
      foot.parentNode.insertBefore(box, foot);
      $("#folk-intro-play").addEventListener("click", ()=>openFolkGame(c.id, "intro"));
      if(!$("#folk-intro-play-foot")){
        const footBtn = document.createElement("button");
        footBtn.className = "btn gold";
        footBtn.type = "button";
        footBtn.id = "folk-intro-play-foot";
        footBtn.textContent = "Ô ăn quan tuổi thơ";
        foot.insertBefore(footBtn, foot.firstChild);
        footBtn.addEventListener("click", ()=>openFolkGame(c.id, "intro"));
      }
    };

    /* Mở cho kiểm chứng logic và tái sử dụng sau này. */
    window.OAnQuan = {
      initialBoard:folkInitialBoard,
      simulate:folkSimulate,
      legalMoves:folkLegalMoves,
      rankedMoves:folkRankedMoves
    };
    renderFolkHome();
    