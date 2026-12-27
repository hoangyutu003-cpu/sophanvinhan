
    function openBattleGate(){
      ensureRunExtras(S);
      const c = curChar(), ch = curChapter();
      const bt = BATTLES[S.charId][S.chapterIdx];
      const foe = OPPONENTS[S.charId][S.chapterIdx];
      const sk = SKILLS[S.charId];
      const ultUnlocked = S.chapterIdx >= sk.active.unlock;
      const TYPES = ["dung","tri","nhan","van"];
      const mode = EVENT_TYPES[S.charId][S.chapterIdx];
      const D = battleDifficultyFor(foe, S.chapterIdx, mode);
      const foeSkill = OPPONENT_SKILLS[foe.art] || { name:"Ra đòn quyết định", color:"#ff7a3c" };
      const B = { board:[], selected:null, busy:false, over:false, moves:0, extraTurns:0, stun:0,
        maxHp:850 + S.stats.nhan * 7, foeMax:D.hp, foeEnergy:0, turn:"player",
        obscured:new Set(), obscuredTurns:0, misses:0, foeUlts:0, itemUses:{ heal:0, extra:0 } };
      if(mode === "talk") B.maxHp = 800 + S.stats.nhan * 7;
      if(mode === "study") B.maxHp = 14;
      /* Máu từng đối thủ tăng dần theo chương; chương 5 luôn là thử thách lớn nhất */
      B.hp = B.maxHp; B.foe = B.foeMax;
      const foeSkillEffect = mode === "study"
        ? "trừ 1 lượt và che " + D.ultTiles + " ô trong " + D.ultTurns + " lượt"
        : (mode === "talk"
          ? "trừ khoảng " + D.ultDamage + " uy tín và tăng hoài nghi"
          : "gây khoảng " + D.ultDamage + " sát thương");
      const modeLabel = mode === "war" ? "SỰ KIỆN CHIẾN TRẬN" : (mode === "talk" ? "SỰ KIỆN THUYẾT TRÌNH / ĐÀM PHÁN" : "SỰ KIỆN HỌC TẬP");
      const meLabel = mode === "war" ? c.name : (mode === "talk" ? "Uy tín & lòng dân" : "Lượt còn lại");
      const foeLabel = bt[1];
      const heroArt = stageLook(c, S.chapterIdx).art || CHAR_CUT[c.id];
      const panorama = "assets/scenes/" + ((c.id === "hcm" && ch.place.includes("Paris")) ? "paris.svg" : ch.scene + ".webp");
      const lg = (t, txt)=>'<span class="lg">' + tileSVG(t) + txt + '</span>';
      const legend = mode === "war"
        ? lg("dung", "Kiếm = tấn công (Dũng Khí " + S.stats.dung + ")") + lg("tri", "Sách = xu + năng lượng") + lg("nhan", "Lúa = hồi máu") + lg("van", "Xoáy = nạp tuyệt chiêu")
        : (mode === "talk"
          ? lg("tri", "Sách = lý lẽ (Trí Tuệ " + S.stats.tri + ")") + lg("nhan", "Lúa = lòng dân + hồi uy tín") + lg("dung", "Kiếm = khí phách") + lg("van", "Xoáy = nạp tuyệt chiêu")
          : lg("tri", "Sách = tri thức (Trí Tuệ " + S.stats.tri + ")") + lg("nhan", "Lúa = xu + sức bền") + lg("dung", "Kiếm = quyết tâm") + lg("van", "Xoáy = nạp tuyệt chiêu"));
      const wait = (ms)=>new Promise(r=>setTimeout(r, REDUCED_MOTION ? Math.min(ms, 40) : ms));

      function possibleMove(board){
        const dirs = [[0,1],[1,0]];
        for(let r = 0; r < 8; r++) for(let cc = 0; cc < 8; cc++) for(const d of dirs){
          const r2 = r + d[0], c2 = cc + d[1];
          if(r2 > 7 || c2 > 7) continue;
          const tmp = board[r][cc]; board[r][cc] = board[r2][c2]; board[r2][c2] = tmp;
          const ok = BM_findMatches(board).set.size > 0;
          board[r2][c2] = board[r][cc]; board[r][cc] = tmp;
          if(ok) return [[r,cc],[r2,c2]];
        }
        /* còn ô đặc biệt là còn nước đi: đổi chỗ là kích hoạt */
        for(let r = 0; r < 8; r++) for(let cc = 0; cc < 8; cc++)
          if(BM_specOf(board[r][cc])) return [[r,cc],[r, cc < 7 ? cc + 1 : cc - 1]];
        return null;
      }
      function newBoard(){
        let board;
        do{
          board = [];
          for(let r = 0; r < 8; r++){
            board.push([]);
            for(let cc = 0; cc < 8; cc++){
              let t;
              do{ t = TYPES[Math.floor(Math.random() * 4)]; }
              while((cc >= 2 && board[r][cc-1] === t && board[r][cc-2] === t) || (r >= 2 && board[r-1][cc] === t && board[r-2][cc] === t));
              board[r].push(t);
            }
          }
        } while(!possibleMove(board));
        return board;
      }
      B.board = newBoard();

      openModal('<div class="battle-wrap" id="battle-wrap">'
        + '<div class="battle-title"><span class="bk">' + modeLabel + ' — CHƯƠNG ' + (S.chapterIdx + 1) + '</span><h3>' + bt[0] + '</h3></div>'
        + '<div class="battle-scene" id="battle-scene"><img class="bpanorama" src="' + panorama + '" alt=""><span class="bshade"></span>'
        + '<span class="bvs">' + (mode === "war" ? "VS" : (mode === "talk" ? "ĐÀM PHÁN" : "HỌC TẬP")) + '</span>'
        + '<span class="bshadow me"></span><span class="bshadow foe"></span>'
        + '<img class="battle-hero" id="battle-hero" src="' + heroArt + '" alt="' + c.name + '">'
        + '<span class="battle-foe" id="battle-foe" role="img" aria-label="' + bt[1] + '"><span class="foe-context">' + foeSVG(foe.art) + '</span><span class="foe-fighter">' + foeSprite(foe.art, bt[1]) + '</span></span>'
        + '<span class="foe-speech" id="foe-speech" aria-live="polite"></span>'
        + '<span class="bplate me">' + c.name + '</span><span class="bplate foe" title="' + bt[1] + '">' + bt[1] + '</span></div>'
        + '<div class="foe-intro"><span class="foe-rank">ĐỐI THỦ ' + (S.chapterIdx + 1) + '/5</span><span><b>' + bt[1] + '.</b> ' + foe.intro
        + '<span class="foe-skill-line"><b>Tuyệt chiêu “' + foeSkill.name + '”:</b> ' + foeSkillEffect + '. Độ khó chương ' + D.chapter + ', đã tăng nhẹ theo cấp XP ' + D.playerLevel + ' của bạn.</span></span></div>'
        + '<div class="battle-sticky"><div class="battle-hps">'
        + '<div class="bhp" id="bhp-me"><div class="bname"><span>' + meLabel + '</span><span id="hp-me-n"></span></div><div class="bbar"><i class="ghost" id="hp-me-g"></i><i class="fill hp-me" id="hp-me"></i></div>'
        + '<div class="battle-subbar"><span class="turn-state" id="turn-state">LƯỢT CỦA BẠN</span><span></span><span class="sub-num">CẤP ' + D.playerLevel + '</span></div>'
        + '<div class="battle-subbar my-energy" id="energy-box" title="Năng lượng tuyệt chiêu của bạn"><span class="foe-energy-label">NĂNG LƯỢNG</span><div class="bbar"><i class="fill en-bar" id="en-bar"></i></div><span class="sub-num" id="en-n"></span></div></div>'
        + '<div class="bhp" id="bhp-foe"><div class="bname"><span>' + foeLabel + '</span><span id="hp-foe-n"></span></div><div class="bbar"><i class="ghost" id="hp-foe-g"></i><i class="fill hp-foe" id="hp-foe"></i></div>'
        + '<div class="battle-subbar foe-energy" title="Tuyệt chiêu đối thủ: ' + foeSkill.name + ' — ' + foeSkillEffect + '"><span class="foe-energy-label">NĂNG LƯỢNG ĐỊCH</span><div class="bbar"><i class="fill foe-en-bar" id="foe-en-bar"></i></div><span class="sub-num" id="foe-en-n"></span></div></div></div>'
        + '<div class="battle-log" id="battle-log"></div></div>'
        + '<div class="battle-actions"><button class="ult-btn" type="button" id="btn-ult"></button></div>'
        + '<div class="board-frame" id="board-frame"><span class="turn-badge" id="turn-badge">LƯỢT ĐỐI THỦ</span><div class="match-board" id="match-board" role="grid" aria-label="Bàn xếp kim cương 8 nhân 8"></div>'
        + '<div class="board-fx" id="board-fx"></div><div class="combo-banner" id="combo-banner"></div></div>'
        + '<div class="battle-legend">' + legend + '</div>'
        + '<p class="special-rules">Ghép 3+ = thêm lượt, đối thủ không ra đòn • Xếp hụt = mất lượt, đối thủ ra đòn • Xếp 4 = ô dòng • L/T = ô bom • Xếp 5 = xoáy lớn</p>'
        + '<div class="battle-items" id="battle-items"></div>'
        + '<p class="battle-note">' + bt[2] + ' Vuốt hoặc chạm hai ô kề nhau để đổi chỗ; đổi chỗ ô đặc biệt để kích hoạt nó, xoáy lớn quét mọi ô cùng loại với ô nó đổi. Ghép thành công từ 3 ô giống nhau trở lên là được thêm lượt, đối thủ không ra đòn và chỉ nạp chậm ' + Math.ceil(D.energyGain / 2) + ' năng lượng tuyệt chiêu; chỉ xếp hụt mới mất lượt, nạp ' + (D.energyGain + D.missBonus) + ' năng lượng và nhường lượt ngay — khi thanh đầy 100, đối thủ tung “' + foeSkill.name + '” ở lượt mất đó. Lời thoại và tên tuyệt chiêu đối thủ là hư cấu phục vụ trò chơi. Chưa đạt mục tiêu hay kết thúc sớm cũng không chặn tiến trình — chương vẫn đi tiếp.</p>'
        + '<div class="battle-fx" id="battle-fx"></div>'
        + '</div>');
      $("#modal").classList.add("battle-modal");
      $("#modal").scrollTop = 0;

      /* ---------- Hiệu ứng (juice) ---------- */
      const tileEl = (r,cc)=>document.querySelector('.tile[data-r="' + r + '"][data-c="' + cc + '"]');
      function centerIn(el, box){
        if(!el || !box) return null;
        const a = el.getBoundingClientRect(), b = box.getBoundingClientRect();
        return { x:a.left - b.left + a.width / 2, y:a.top - b.top + a.height / 2, w:a.width, h:a.height };
      }
      function pulse(el, cls){
        if(!el || REDUCED_MOTION) return;
        el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
        setTimeout(()=>el.classList.remove(cls), 760);
      }
      function showBanner(main, sub, heat){
        const el = $("#combo-banner"); if(!el) return;
        el.innerHTML = '<b>' + main + '</b>' + (sub ? '<span>' + sub + '</span>' : '');
        el.classList.toggle("long", String(main).length > 17);
        el.classList.remove("heat1", "heat2", "heat3");
        if(heat) el.classList.add("heat" + Math.min(3, heat));
        el.classList.remove("show"); void el.offsetWidth; el.classList.add("show");
        if(REDUCED_MOTION) setTimeout(()=>el.classList.remove("show"), 700);
      }
      function spawnFx(layer, cls, x, y, style){
        const d = document.createElement("span");
        d.className = cls; d.style.left = x + "px"; d.style.top = y + "px";
        if(style) Object.assign(d.style, style);
        layer.appendChild(d); return d;
      }
      function explodeCells(cells){
        if(REDUCED_MOTION) return;
        const layer = $("#board-fx"), frame = $("#board-frame"); if(!layer) return;
        const per = cells.length > 18 ? 3 : 7;
        cells.forEach(p=>{
          const el = tileEl(p[0], p[1]); const ctr = centerIn(el, frame); if(!ctr) return;
          const col = TILE_COLORS[p[2]] || "#ffd873";
          const flash = spawnFx(layer, "fx-flash", ctr.x, ctr.y, { width:(ctr.w * 1.7) + "px", height:(ctr.h * 1.7) + "px" });
          flash.animate([{ opacity:1, transform:"translate(-50%,-50%) scale(.5)" }, { opacity:0, transform:"translate(-50%,-50%) scale(1.25)" }], { duration:300, easing:"steps(6)" });
          setTimeout(()=>flash.remove(), 320);
          for(let i = 0; i < per; i++){
            const ang = (Math.PI * 2 * i / per) + Math.random() * .7, dist = ctr.w * (.55 + Math.random() * .75);
            const px = spawnFx(layer, "fx-px", ctr.x, ctr.y, { background:(i % 3 ? col : "#fff6da"), color:col });
            px.animate([
              { transform:"translate(0,0) rotate(0deg)", opacity:1 },
              { transform:"translate(" + (Math.cos(ang) * dist) + "px," + (Math.sin(ang) * dist - 14) + "px) rotate(160deg)", opacity:1, offset:.65 },
              { transform:"translate(" + (Math.cos(ang) * dist * 1.15) + "px," + (Math.sin(ang) * dist + 26) + "px) rotate(260deg)", opacity:0 }
            ], { duration:480 + Math.random() * 160, easing:"cubic-bezier(.17,.84,.44,1)" });
            setTimeout(()=>px.remove(), 700);
          }
        });
      }
      function beamBetween(layer, a, b, color){
        const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
        const d = spawnFx(layer, "fx-beam", a.x, a.y, { width:len + "px" });
        if(color) d.style.boxShadow = "0 0 16px " + color;
        const rot = "rotate(" + (Math.atan2(dy, dx) * 180 / Math.PI) + "deg)";
        d.animate([
          { transform:rot + " scaleX(0)", opacity:1 },
          { transform:rot + " scaleX(1)", opacity:1, offset:.35 },
          { transform:rot + " scaleX(1) scaleY(.3)", opacity:0 }
        ], { duration:420, easing:"steps(9)" });
        setTimeout(()=>d.remove(), 450);
      }
      function blastFx(activations){
        if(REDUCED_MOTION || !activations.length) return;
        const layer = $("#board-fx"), frame = $("#board-frame"), board = $("#match-board"); if(!layer) return;
        const bb = board.getBoundingClientRect(), fb = frame.getBoundingClientRect();
        activations.forEach(a=>{
          const ctr = centerIn(tileEl(a.r, a.c), frame); if(!ctr) return;
          const col = TILE_COLORS[a.type] || "#ffd873";
          if(a.kind === "row") beamBetween(layer, { x:bb.left - fb.left + 4, y:ctr.y }, { x:bb.right - fb.left - 4, y:ctr.y }, col);
          else if(a.kind === "col") beamBetween(layer, { x:ctr.x, y:bb.top - fb.top + 4 }, { x:ctr.x, y:bb.bottom - fb.top - 4 }, col);
          else if(a.kind === "bomb"){
            const ring = spawnFx(layer, "fx-ring", ctr.x, ctr.y, { width:ctr.w + "px", height:ctr.h + "px" });
            ring.animate([
              { transform:"translate(-50%,-50%) scale(.6)", opacity:1 },
              { transform:"translate(-50%,-50%) scale(3.4)", opacity:0 }
            ], { duration:440, easing:"steps(9)" });
            setTimeout(()=>ring.remove(), 470);
            pulse($("#battle-wrap"), "shake");
          } else if(a.kind === "big"){
            a.targets.slice(0, 20).forEach(k=>{
              const p = BM_parse(k), t = centerIn(tileEl(p[0], p[1]), frame);
              if(t && (p[0] !== a.r || p[1] !== a.c)) beamBetween(layer, ctr, t, "#d09aff");
            });
            pulse($("#battle-wrap"), "shake");
          }
        });
      }
      function targetFor(type){
        if(type === "van" || type === "big") return "#energy-box";
        if(mode === "war") return type === "dung" ? "#battle-foe" : (type === "nhan" ? "#battle-hero" : "#energy-box");
        if(mode === "talk") return "#battle-foe";
        return type === "nhan" ? "#energy-box" : "#battle-foe";
      }
      function flyOrbs(cells){
        if(REDUCED_MOTION) return;
        const layer = $("#battle-fx"), wrap = $("#battle-wrap"); if(!layer) return;
        const byType = {};
        cells.forEach(p=>{ (byType[p[2]] = byType[p[2]] || []).push(p); });
        Object.keys(byType).forEach(type=>{
          const list = byType[type], step = Math.max(1, Math.floor(list.length / 4));
          const dest = centerIn($(targetFor(type)), wrap); if(!dest) return;
          list.filter((_,i)=>i % step === 0).slice(0, 4).forEach((p,i)=>{
            const from = centerIn(tileEl(p[0], p[1]), wrap); if(!from) return;
            const col = TILE_COLORS[type] || "#ffd873";
            const orb = spawnFx(layer, "fx-orb", from.x, from.y, { background:col, color:col });
            const mx = (from.x + dest.x) / 2 + (i - 1.5) * 26, my = Math.min(from.y, dest.y) - 46;
            orb.animate([
              { transform:"translate(0,0) scale(1.25)", opacity:1 },
              { transform:"translate(" + (mx - from.x) + "px," + (my - from.y) + "px) scale(1)", opacity:1, offset:.55 },
              { transform:"translate(" + (dest.x - from.x) + "px," + (dest.y - from.y) + "px) scale(.55)", opacity:.9 }
            ], { duration:520, delay:i * 45, easing:"cubic-bezier(.3,.7,.4,1)", fill:"backwards" });
            setTimeout(()=>orb.remove(), 760 + i * 45);
          });
        });
      }
      function floatNum(sel, text, cls, dy){
        const layer = $("#battle-fx"), wrap = $("#battle-wrap"); if(!layer) return;
        const ctr = centerIn($(sel), wrap); if(!ctr) return;
        const d = spawnFx(layer, "fx-num " + cls, ctr.x, ctr.y + (dy || -18));
        d.textContent = text;
        if(REDUCED_MOTION){ setTimeout(()=>d.remove(), 800); return; }
        d.animate([
          { transform:"translate(-50%,-50%) scale(.5)", opacity:0 },
          { transform:"translate(-50%,-78%) scale(1.22)", opacity:1, offset:.22 },
          { transform:"translate(-50%,-95%) scale(1)", opacity:1, offset:.4 },
          { transform:"translate(-50%,-190%) scale(1.02)", opacity:0 }
        ], { duration:980, easing:"steps(14)" });
        setTimeout(()=>d.remove(), 1010);
      }
      function edgeFlash(tone){
        if(REDUCED_MOTION) return;
        const wrap = $("#battle-wrap"); if(!wrap) return;
        const d = document.createElement("span");
        d.className = "fx-edge fx-edge-" + (tone || "gold");
        wrap.appendChild(d);
        d.animate([
          { opacity:0 }, { opacity:1, offset:.18 }, { opacity:0 }
        ], { duration:tone === "hurt" ? 460 : 620, easing:"steps(7)" });
        setTimeout(()=>d.remove(), 660);
      }
      function shockwave(sel, color){
        if(REDUCED_MOTION) return;
        const layer = $("#battle-fx"), wrap = $("#battle-wrap"); if(!layer) return;
        const ctr = centerIn($(sel), wrap); if(!ctr) return;
        const sw = spawnFx(layer, "fx-shock", ctr.x, ctr.y, { borderColor:color || "#ffd873", boxShadow:"0 0 22px " + (color || "#ffd873") });
        sw.animate([
          { transform:"translate(-50%,-50%) scale(.35)", opacity:1 },
          { transform:"translate(-50%,-50%) scale(2.9)", opacity:0 }
        ], { duration:520, easing:"steps(10)" });
        setTimeout(()=>sw.remove(), 560);
      }

      function log(html){ const el = $("#battle-log"); if(el) el.innerHTML = html; }
      let foeHitSaid = false, foeSpeechTimer = null;
      function foeSay(text, ms){
        const el = $("#foe-speech"); if(!el || !text) return;
        el.textContent = text; el.classList.add("show");
        clearTimeout(foeSpeechTimer);
        foeSpeechTimer = setTimeout(()=>el.classList.remove("show"), ms || 1900);
      }
      function maybeFoeHitLine(dmg){
        if(foeHitSaid || B.foe <= 0 || !(dmg > 0)) return;
        if(B.foe <= B.foeMax * .62 || dmg >= 240){ foeHitSaid = true; foeSay(foe.hit); }
      }
      function renderBars(){
        const me = $("#hp-me"); if(!me) return;
        const mePct = clamp(B.hp / B.maxHp * 100, 0, 100) + "%", foePct = clamp(B.foe / B.foeMax * 100, 0, 100) + "%";
        me.style.width = mePct; $("#hp-me-g").style.width = mePct;
        $("#hp-foe").style.width = foePct; $("#hp-foe-g").style.width = foePct;
        $("#hp-me-n").textContent = Math.max(0, Math.round(B.hp)) + " / " + B.maxHp;
        $("#hp-foe-n").textContent = Math.max(0, Math.round(B.foe)) + " / " + B.foeMax;
        $("#en-bar").style.width = S.energy + "%";
        $("#en-n").textContent = S.energy + " / 100";
        $("#foe-en-bar").style.width = B.foeEnergy + "%";
        $("#foe-en-n").textContent = B.foeEnergy + "/100";
        $("#bhp-foe").classList.toggle("foe-ready", B.foeEnergy >= 100);
        $("#battle-foe").classList.toggle("foe-ready", B.foeEnergy >= 100);
        const turnEl = $("#turn-state");
        turnEl.textContent = B.turn === "foe" ? "LƯỢT ĐỐI THỦ" : "LƯỢT CỦA BẠN";
        turnEl.classList.toggle("foe", B.turn === "foe");
        const ult = $("#btn-ult");
        ult.innerHTML = '<b>' + (ultUnlocked ? sk.active.name : "Dồn sức tấn công") + '</b><span>'
          + (S.energy >= ULT_COST ? "TUYỆT CHIÊU SẴN SÀNG!" : (ultUnlocked ? "Kỹ năng đặc biệt" : sk.active.name + " mở ở chương " + (sk.active.unlock + 1)) + ' • cần ' + ULT_COST + ' năng lượng')
          + '</span>';
        ult.disabled = B.busy || B.over || S.energy < ULT_COST;
        ult.classList.toggle("ready", !ult.disabled);
      }
      let dragAt = 0;
      function renderBoard(spawnKeys){
        const el = $("#match-board"); if(!el) return;
        const specName = { row:"ô dòng quét cả hàng", col:"ô dòng quét cả cột", bomb:"ô bom nổ 3 nhân 3", big:"xoáy lớn" };
        el.innerHTML = B.board.map((row,r)=>row.map((cell,cc)=>{
          const t = BM_typeOf(cell) || "van", sp = BM_specOf(cell);
          const hidden = B.obscured.has(BM_key(r,cc));
          return '<button class="tile t-' + t + (sp && !hidden ? " special" : "") + (hidden ? " obscured" : "")
            + (spawnKeys && spawnKeys.has(BM_key(r,cc)) ? " spawning" : "")
            + (B.selected && B.selected[0] === r && B.selected[1] === cc ? " selected" : "")
            + '" type="button" data-r="' + r + '" data-c="' + cc + '" aria-label="'
            + (hidden ? "Ô bị đối thủ che" : TILE_NAMES[t] + (sp ? ", " + specName[sp] : ""))
            + ', hàng ' + (r+1) + ' cột ' + (cc+1) + '">' + tileSVG(cell)
            + (hidden ? '<span class="tile-cover" aria-hidden="true">?</span>' : '') + '</button>';
        }).join("")).join("");
        el.querySelectorAll(".tile").forEach(tile=>{
          const r = parseInt(tile.dataset.r,10), cc = parseInt(tile.dataset.c,10);
          let sx = 0, sy = 0, fired = false;
          const swipe = (e)=>{
            if(fired || B.busy || B.over) return;
            const dx = e.clientX - sx, dy = e.clientY - sy;
            if(Math.max(Math.abs(dx), Math.abs(dy)) < 22) return;
            fired = true; dragAt = Date.now(); B.selected = null;
            const r2 = Math.abs(dy) > Math.abs(dx) ? r + (dy > 0 ? 1 : -1) : r;
            const c2 = Math.abs(dx) >= Math.abs(dy) ? cc + (dx > 0 ? 1 : -1) : cc;
            if(r2 >= 0 && r2 < 8 && c2 >= 0 && c2 < 8) trySwap(r, cc, r2, c2);
          };
          tile.addEventListener("pointerdown", (e)=>{ sx = e.clientX; sy = e.clientY; fired = false; });
          tile.addEventListener("pointermove", (e)=>{ if(e.buttons) swipe(e); });
          tile.addEventListener("pointerup", swipe);
          tile.addEventListener("click", ()=>{
            if(Date.now() - dragAt < 250 || B.busy || B.over) return;
            if(!B.selected){ B.selected = [r,cc]; renderBoard(); return; }
            const a = B.selected;
            if(a[0] === r && a[1] === cc){ B.selected = null; renderBoard(); return; }
            if(Math.abs(a[0]-r) + Math.abs(a[1]-cc) === 1){ B.selected = null; trySwap(a[0], a[1], r, cc); }
            else { B.selected = [r,cc]; renderBoard(); }
          });
        });
      }
      function renderItems(){
        const el = $("#battle-items"); if(!el) return;
        const inv = (typeof SHOP !== "undefined") ? SHOP.items : {};
        /* Mỗi trận chỉ hồi sức / thêm lượt tối đa 2 lần mỗi loại, kể cả mua
           ngay trong trận bằng xu — không mua vô hạn để qua trùm cuối. */
        const healLeft = 2 - B.itemUses.heal, extraLeft = 2 - B.itemUses.extra;
        let html = '<button class="btn small gold" type="button" id="it-heal"' + (healLeft <= 0 || (!inv.heal && S.merit < 25) ? " disabled" : "") + '>' + (mode === "study" ? "+3 lượt học" : (mode === "talk" ? "Hồi uy tín +220" : "Hồi máu +220")) + (inv.heal ? " (lương khô ×" + inv.heal + ")" : " (25 xu)") + " — còn " + healLeft + "/2" + '</button>'
          + '<button class="btn small gold" type="button" id="it-extra"' + (extraLeft <= 0 || (!inv.extra && S.merit < 30) ? " disabled" : "") + '>Thêm lượt' + (inv.extra ? " (trống lệnh ×" + inv.extra + ")" : " (30 xu)") + " — còn " + extraLeft + "/2" + '</button>'
          + '<button class="btn small" type="button" id="it-hint"' + (S.merit < 10 ? " disabled" : "") + '>Gợi ý nước đi (10 xu)</button>';
        Object.keys(CARDS).forEach(k=>{
          const n = (S.cards && S.cards[k]) || 0;
          if(n) html += '<button class="btn small skill-btn" type="button" data-card="' + k + '">Thẻ ' + CARDS[k].name + ' ×' + n + '</button>';
        });
        if(S.legacyId && S.legacyUsedChapter !== S.chapterIdx)
          html += '<button class="btn small legacy-btn" type="button" id="it-legacy">Thừa kế: ' + SKILLS[S.legacyId].active.name + '</button>';
        html += '<span class="res-chip">Xu công trạng: ' + S.merit + '</span>'
          + '<button class="btn small" type="button" id="it-sound">Tiếng: ' + ((typeof loadBSettings === "function" && loadBSettings().music) ? "Bật" : "Tắt") + '</button>'
          + '<button class="btn small ghost" type="button" id="it-retreat" style="color:#e9ddff;border-color:#7b4bb0">Kết thúc sự kiện</button>';
        el.innerHTML = html;
        const on = (id, fn)=>{ const b = $(id); if(b) b.addEventListener("click", ()=>{ if(!B.busy && !B.over) fn(); }); };
        on("#it-sound", ()=>{ if(typeof setMusic === "function") setMusic(!loadBSettings().music); renderItems(); });
        on("#it-heal", ()=>{
          if(B.itemUses.heal >= 2) return;
          B.itemUses.heal++;
          if(SHOP.items.heal > 0){ SHOP.items.heal--; saveShop(); } else S.merit -= 25;
          if(mode === "study"){ B.hp += 3; B.maxHp = Math.max(B.maxHp, B.hp); log("<b>Lương khô hồi sức:</b> +3 lượt học."); floatNum("#battle-hero", "+3 lượt", "heal"); }
          else { B.hp = Math.min(B.maxHp, B.hp + 220); log("<b>Hậu cần:</b> hồi 220 " + (mode === "talk" ? "uy tín" : "máu") + "."); floatNum("#battle-hero", "+220", "heal"); }
          battleSfx("heal"); pulse($("#battle-hero"), "healed");
          refresh();
        });
        on("#it-extra", ()=>{
          if(B.itemUses.extra >= 2) return;
          B.itemUses.extra++;
          if(SHOP.items.extra > 0){ SHOP.items.extra--; saveShop(); } else S.merit -= 30;
          if(mode === "study"){ B.hp += 3; B.maxHp = Math.max(B.maxHp, B.hp); log("<b>Trống lệnh:</b> +3 lượt học."); }
          else { B.extraTurns++; log("<b>Thêm lượt:</b> đối thủ sẽ bỏ qua lượt kế tiếp."); showBanner("THÊM LƯỢT!", "Trống lệnh vang lên"); }
          battleSfx("special");
          refresh();
        });
        on("#it-hint", ()=>{
          S.merit -= 10;
          const mv = possibleMove(B.board);
          if(mv) mv.forEach(p=>B.obscured.delete(BM_key(p[0], p[1])));
          renderBoard();
          if(mv) mv.forEach(p=>{ const t = tileEl(p[0], p[1]); if(t) t.classList.add("hintmove"); });
          log("<b>Mưu sĩ chỉ nước:</b> hai ô viền xanh là một nước đi được.");
          renderBars(); renderItems(); save();
        });
        on("#it-retreat", ()=>endBattle(false, true));
        on("#it-legacy", async ()=>{
          S.legacyUsedChapter = S.chapterIdx;
          await castSkill(S.legacyId, .75, "KỸ NĂNG THỪA KẾ");
        });
        el.querySelectorAll("[data-card]").forEach(b=>b.addEventListener("click", ()=>{
          if(B.busy || B.over) return;
          const k = b.dataset.card; S.cards[k]--; if(typeof saveShop === "function") saveShop();
          if(k === "heal"){ if(mode === "study"){ B.hp += 3; B.maxHp = Math.max(B.maxHp, B.hp); log("<b>Thẻ Dân quân tiếp viện:</b> +3 lượt."); floatNum("#battle-hero", "+3 lượt", "heal"); } else { B.hp = Math.min(B.maxHp, B.hp + 260); log("<b>Thẻ Dân quân tiếp viện:</b> hồi 260."); floatNum("#battle-hero", "+260", "heal"); } battleSfx("heal"); pulse($("#battle-hero"), "healed"); }
          if(k === "energy"){ addEnergy(35); log("<b>Thẻ Mưu kế:</b> nạp 35 năng lượng."); floatNum("#energy-box", "+35", "en", -6); battleSfx("special"); }
          if(k === "strike"){ B.foe -= 180; log("<b>Thẻ Thiên thời:</b> gây 180 sát thương."); floatNum("#battle-foe", "-180", "dmg"); battleSfx("blast"); pulse($("#battle-foe"), "hurt"); pulse($("#bhp-foe"), "bar-shake"); maybeFoeHitLine(180); }
          if(B.foe <= 0) return endBattle(true);
          refresh();
        }));
      }
      function refresh(){ renderBars(); renderItems(); renderHUD(); save(); }

      /* ---------- Tuyệt chiêu: cắt cảnh toàn màn hình rồi mới áp dụng ---------- */
      function playCutin(id, name, kick, img){
        return new Promise(resolve=>{
          const art = ultArt(id);
          const d = document.createElement("div");
          d.className = "ult-cutin"; d.setAttribute("role", "presentation");
          d.innerHTML = '<span class="uc-rays"></span><span class="uc-band"></span>'
            + '<img class="uc-hero" src="' + img + '" alt="">'
            + '<span class="uc-kick">' + kick + '</span><span class="uc-name">' + name + '</span>'
            + '<span class="uc-art ' + art.cls + '">' + art.svg + '</span>';
          document.body.appendChild(d);
          battleSfx("ult");
          let done = false;
          const finish = ()=>{ if(done) return; done = true; d.remove(); resolve(); };
          d.addEventListener("click", finish);
          setTimeout(finish, REDUCED_MOTION ? 650 : 1350);
        });
      }
      /* ---------- Lượt đối thủ: đòn thường, năng lượng và tuyệt chiêu riêng ---------- */
      function setBattleTurn(turn){
        B.turn = turn;
        const frame = $("#board-frame");
        if(frame) frame.classList.toggle("foe-turn", turn === "foe");
        renderBars();
      }
      function chargeFoeEnergy(missed){
        /* Ghép thành công (từ 3 ô) được đi tiếp và đối thủ không hành động;
           để chuỗi ghép liên tục không bị phạt tuyệt chiêu ngay ở lần hụt
           đầu tiên, năng lượng địch chỉ nạp chậm một nửa khi ghép trúng.
           Xếp hụt vẫn nạp đủ cộng thưởng hụt và nhường lượt ngay. */
        const gain = missed ? D.energyGain + D.missBonus : Math.ceil(D.energyGain / 2);
        B.foeEnergy = Math.min(100, B.foeEnergy + gain);
        renderBars();
        return gain;
      }
      function tickObscured(){
        if(B.obscuredTurns <= 0) return;
        B.obscuredTurns--;
        if(B.obscuredTurns <= 0){ B.obscured.clear(); renderBoard(); }
      }
      function obscureTiles(count, turns){
        if(B.obscuredTurns > 0 && B.obscured.size >= count){
          B.obscuredTurns = Math.max(B.obscuredTurns, turns);
          return B.obscured.size;
        }
        const plain = [], special = [];
        B.board.forEach((row,r)=>row.forEach((cell,cc)=>{
          (BM_specOf(cell) ? special : plain).push(BM_key(r,cc));
        }));
        const shuffle = (a)=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
        B.obscured = new Set(shuffle(plain).concat(shuffle(special)).slice(0, count));
        B.obscuredTurns = turns;
        B.selected = null;
        renderBoard();
        return B.obscured.size;
      }
      function foeAttackFx(big){
        if(REDUCED_MOTION) return;
        const layer = $("#battle-fx"), wrap = $("#battle-wrap"); if(!layer) return;
        const from = centerIn($("#battle-foe .foe-fighter"), wrap);
        const to = centerIn($(mode === "study" ? "#board-frame" : "#battle-hero"), wrap);
        if(!from || !to) return;
        if(big) beamBetween(layer, from, to, foeSkill.color);
        const count = big ? 14 : 6;
        for(let i = 0; i < count; i++){
          const sx = from.x + (Math.random() - .5) * 54, sy = from.y + (Math.random() - .5) * 76;
          const tx = to.x + (Math.random() - .5) * (mode === "study" ? 190 : 54);
          const ty = to.y + (Math.random() - .5) * (mode === "study" ? 170 : 72);
          const orb = spawnFx(layer, "fx-orb", sx, sy, { background:(i % 3 ? foeSkill.color : "#fff0c2"), color:foeSkill.color });
          orb.animate([
            { transform:"translate(0,0) scale(1.35)", opacity:1 },
            { transform:"translate(" + ((tx-sx)*.55) + "px," + ((ty-sy)*.55 - 34) + "px) scale(1)", opacity:1, offset:.58 },
            { transform:"translate(" + (tx-sx) + "px," + (ty-sy) + "px) scale(.45)", opacity:.95 }
          ], { duration:big ? 560 : 420, delay:i * (big ? 28 : 38), easing:"cubic-bezier(.3,.7,.4,1)", fill:"backwards" });
          setTimeout(()=>orb.remove(), 1050);
        }
        if(big){
          const ring = spawnFx(layer, "fx-ring", to.x, to.y, { width:"54px", height:"54px", borderColor:foeSkill.color });
          ring.animate([
            { transform:"translate(-50%,-50%) scale(.5)", opacity:1 },
            { transform:"translate(-50%,-50%) scale(3.2)", opacity:0 }
          ], { duration:620, delay:240, easing:"steps(10)", fill:"backwards" });
          setTimeout(()=>ring.remove(), 920);
        }
      }
      function playFoeCutin(){
        return new Promise(resolve=>{
          const d = document.createElement("div");
          d.className = "ult-cutin foe-cutin"; d.setAttribute("role", "presentation");
          d.innerHTML = '<span class="uc-rays"></span><span class="uc-band"></span>'
            + '<span class="uc-foe-context">' + foeSVG(foe.art) + '</span>'
            + '<span class="uc-foe">' + foeSprite(foe.art, bt[1]) + '</span>'
            + '<span class="uc-kick">TUYỆT CHIÊU ĐỐI THỦ</span><span class="uc-name">' + foeSkill.name + '</span>'
            + '<span class="uc-foe-name">' + bt[1] + ' • ' + foeSkillEffect + '</span>';
          document.body.appendChild(d);
          battleSfx("ult");
          let done = false;
          const finish = ()=>{ if(done) return; done = true; d.remove(); resolve(); };
          d.addEventListener("click", finish);
          setTimeout(finish, REDUCED_MOTION ? 700 : 1450);
        });
      }
      async function foeNormalAttack(){
        pulse($("#battle-foe"), "lunge");
        foeAttackFx(false);
        await wait(270);
        battleSfx("hurt");
        if(mode === "study"){
          const setback = D.atk + Math.floor(Math.random() * 9), before = B.foe;
          B.foe = Math.min(B.foeMax, B.foe + setback);
          const actual = Math.round(B.foe - before);
          const hidden = obscureTiles(D.normalTiles, 1);
          pulse($("#battle-hero"), "hurt"); pulse($("#bhp-foe"), "bar-shake");
          if(actual) floatNum("#battle-foe", "+" + actual, "hurt");
          floatNum("#board-frame", "CHE " + hidden + " Ô", "hurt", -30);
          renderBars();
          return bt[1] + " gây sức ép: " + (actual ? "thử thách tăng lại <b>" + actual + "</b>, " : "")
            + "bàn có <b>" + hidden + " ô bị che</b> ở lượt tới.";
        }
        let d = D.atk + Math.floor(Math.random() * 19);
        if(S.stats.tri >= ABILITY_ON) d = Math.round(d * .9);
        B.hp -= d;
        pulse($("#battle-hero"), "hurt"); pulse($("#bhp-me"), "bar-shake");
        edgeFlash("hurt");
        if(d >= 82) pulse($("#battle-wrap"), "shake");
        floatNum("#battle-hero", "-" + d, "hurt");
        renderBars();
        return bt[1] + (mode === "talk" ? " phản biện, uy tín giảm <b>" : " ra đòn thường <b>") + d + "</b>"
          + (mode === "talk" ? "" : " sát thương") + (S.stats.tri >= ABILITY_ON ? " (Trí Tuệ đã giảm 10%)" : "") + ".";
      }
      async function foeUltimate(){
        B.foeEnergy = 0; B.foeUlts++; renderBars();
        await playFoeCutin();
        pulse($("#battle-foe"), "ulting");
        foeAttackFx(true);
        battleSfx("blast");
        await wait(380);
        pulse($("#battle-wrap"), "shake"); edgeFlash("ult"); shockwave("#battle-foe", "#ffd873");
        if(mode === "study"){
          B.hp -= 1;
          obscureTiles(D.ultTiles, D.ultTurns);
          pulse($("#battle-hero"), "hurt"); pulse($("#bhp-me"), "bar-shake");
          floatNum("#battle-hero", "-1 lượt", "hurt");
          floatNum("#board-frame", "CHE " + D.ultTiles + " Ô", "hurt", -30);
          renderBars();
          return "<b>Tuyệt chiêu “" + foeSkill.name + "”:</b> trừ <b>1 lượt</b>, che <b>" + D.ultTiles
            + " ô</b> trong " + D.ultTurns + " lượt. Gợi ý nước đi sẽ mở đúng hai ô được chỉ.";
        }
        let d = D.ultDamage;
        if(S.stats.tri >= ABILITY_ON) d = Math.round(d * .9);
        B.hp -= d;
        let extra = "";
        if(mode === "talk"){
          const before = B.foe;
          B.foe = Math.min(B.foeMax, B.foe + D.doubt);
          const doubt = Math.round(B.foe - before);
          if(doubt){ extra = ", hoài nghi tăng lại <b>" + doubt + "</b>"; floatNum("#battle-foe", "+" + doubt + " hoài nghi", "hurt"); }
        }
        pulse($("#battle-hero"), "hurt"); pulse($("#bhp-me"), "bar-shake");
        if(mode === "talk") pulse($("#bhp-foe"), "bar-shake");
        floatNum("#battle-hero", "-" + d, "hurt");
        renderBars();
        return "<b>Tuyệt chiêu “" + foeSkill.name + "”:</b> "
          + (mode === "talk" ? "uy tín giảm <b>" + d + "</b>" : "gây <b>" + d + "</b> sát thương")
          + extra + (S.stats.tri >= ABILITY_ON ? " (Trí Tuệ đã giảm 10%)" : "") + ".";
      }
      async function opponentTurn(baseMsg){
        const ready = B.foeEnergy >= 100;
        if(B.extraTurns > 0){
          B.extraTurns--; setBattleTurn("player");
          return " Trống lệnh đã chặn lượt đối thủ" + (ready ? " — nhưng tuyệt chiêu địch vẫn đang đầy!" : ".");
        }
        if(B.stun > 0){
          B.stun--; setBattleTurn("player");
          return " Đối thủ đang bị cầm chân, không ra đòn được" + (ready ? " — tuyệt chiêu của họ vẫn đang đầy!" : ".");
        }
        setBattleTurn("foe");
        log(baseMsg + " <b>Lượt đối thủ:</b> " + bt[1] + (ready ? " tung tuyệt chiêu “" + foeSkill.name + "”!" : " đang ra đòn…"));
        await wait(360);
        const msg = ready ? await foeUltimate() : await foeNormalAttack();
        await wait(340);
        setBattleTurn("player");
        return " " + msg;
      }
      function applySkillEffect(id, scale){
        const s = scale || 1; let msg = "";
        const restore = (n)=>{ if(mode === "study"){ B.hp += 2; B.maxHp = Math.max(B.maxHp, B.hp); } else B.hp = Math.min(B.maxHp, B.hp + n); };
        if(id === "hcm"){ B.foe -= 80*s; restore(240*s); B.stun += 2; msg = mode === "study" ? "thêm tri thức và 2 lượt học" : "đối thủ ngừng 2 lượt, phía ta hồi sức"; }
        else if(id === "thd"){ const d = Math.round((260 + S.stats.dung * 2) * s); B.foe -= d; B.stun += 1; msg = "tác động " + d + ", đối thủ mất 1 lượt"; }
        else if(id === "hbt"){ restore(300*s); B.foe -= 160*s; msg = "hồi sức và tiến thêm một bước lớn"; }
        else if(id === "qt"){ const d = Math.round((340 + S.stats.dung * 2) * s); B.foe -= d; msg = "đòn thần tốc tác động " + d; }
        else if(id === "ltk"){ const d = Math.round((220 + S.stats.dung * 1.5) * s); B.foe -= d; B.stun += 1; addEnergy(15); msg = "ra tay trước, tác động " + d; }
        log("<b>" + SKILLS[id].active.name + ":</b> " + msg + ".");
      }
      async function castSkill(id, scale, kick){
        if(B.busy || B.over) return;
        B.busy = true; renderBars();
        const img = id === S.charId ? heroArt : "assets/" + id + "-5.webp";
        await playCutin(id, SKILLS[id].active.name, kick || "TUYỆT CHIÊU", img);
        const foeBefore = B.foe, hpBefore = B.hp;
        applySkillEffect(id, scale);
        battleSfx("blast"); pulse($("#battle-wrap"), "shake");
        pulse($("#battle-hero"), "lunge"); pulse($("#battle-foe"), "hurt"); pulse($("#bhp-foe"), "bar-shake");
        if(foeBefore - B.foe > 0) floatNum("#battle-foe", (mode === "study" ? "+" : "-") + Math.round(foeBefore - B.foe), mode === "study" ? "know" : "dmg");
        if(B.hp - hpBefore > 0) floatNum("#battle-hero", "+" + Math.round(B.hp - hpBefore) + (mode === "study" ? " lượt" : ""), "heal");
        maybeFoeHitLine(foeBefore - B.foe);
        B.busy = false;
        if(B.foe <= 0) return endBattle(true);
        refresh();
      }
      $("#btn-ult").addEventListener("click", async ()=>{
        if(B.busy || B.over || S.energy < ULT_COST) return;
        S.energy -= ULT_COST;
        if(ultUnlocked){ await castSkill(S.charId, 1, "TUYỆT CHIÊU"); return; }
        B.busy = true; renderBars();
        await playCutin(S.charId, "Dồn sức tấn công", "TUYỆT CHIÊU", heroArt);
        const d = 170 + S.stats.dung; B.foe -= d;
        log("<b>Dồn sức tấn công:</b> gây " + d + " sát thương. Tuyệt chiêu “" + sk.active.name + "” sẽ mở ở chương " + (sk.active.unlock + 1) + ".");
        battleSfx("blast"); pulse($("#battle-wrap"), "shake"); pulse($("#battle-hero"), "lunge");
        pulse($("#battle-foe"), "hurt"); pulse($("#bhp-foe"), "bar-shake");
        floatNum("#battle-foe", (mode === "study" ? "+" : "-") + d, mode === "study" ? "know" : "dmg");
        maybeFoeHitLine(d);
        B.busy = false;
        if(B.foe <= 0) return endBattle(true);
        refresh();
      });

      /* ---------- Giải bàn xếp: nổ, dây chuyền, rơi có độ nảy ---------- */
      function effectsFor(counts, mult){
        const d = { dmg:0, heal:0, merit:0, energy:0 };
        const hit = (n)=>{ d.dmg += Math.round(n); };
        if(mode === "war"){
          if(counts.dung){ let per = 13 + S.stats.dung * .35; if(S.charId === "thd" && S.stats.dung >= ABILITY_ON) per *= 1.15; hit(counts.dung * per * mult); }
          if(counts.tri){ d.merit += Math.round(counts.tri * (1 + S.stats.tri / 50) * mult); d.energy += counts.tri * 2; }
          if(counts.nhan) d.heal += Math.round(counts.nhan * (9 + S.stats.nhan * .18) * mult);
        } else if(mode === "talk"){
          if(counts.tri){ hit(counts.tri * (12 + S.stats.tri * .35) * mult); d.energy += counts.tri * 2; }
          if(counts.nhan){ const n = counts.nhan * (10 + S.stats.nhan * .3) * mult; hit(n); d.heal += Math.round(n * .45); }
          if(counts.dung) hit(counts.dung * (5 + S.stats.dung * .1) * mult);
        } else {
          if(counts.tri) hit(counts.tri * (14 + S.stats.tri * .4) * mult);
          if(counts.dung){ hit(counts.dung * (4 + S.stats.dung * .08) * mult); d.energy += counts.dung * 2; }
          if(counts.nhan){ d.merit += Math.round(counts.nhan * (1 + S.stats.nhan / 50) * mult); d.energy += counts.nhan * 2; }
        }
        if(counts.van) d.energy += Math.round(counts.van * (2 + S.stats.van / 50) * mult);
        return d;
      }
      function gravity(){
        const from = {};
        for(let cc = 0; cc < 8; cc++){
          const survivors = [];
          for(let r = 7; r >= 0; r--) if(B.board[r][cc]) survivors.push({ cell:B.board[r][cc], from:r });
          const missing = 8 - survivors.length;
          survivors.forEach((s,i)=>{
            const r = 7 - i; B.board[r][cc] = s.cell;
            if(s.from !== r) from[BM_key(r,cc)] = s.from;
          });
          for(let r = 0; r < missing; r++){
            B.board[r][cc] = TYPES[Math.floor(Math.random() * 4)];
            from[BM_key(r,cc)] = r - missing;
          }
        }
        return from;
      }
      function animateFalls(from){
        if(REDUCED_MOTION) return;
        const first = tileEl(0,0), second = tileEl(1,0);
        if(!first) return;
        const pitch = second ? (second.getBoundingClientRect().top - first.getBoundingClientRect().top) : first.getBoundingClientRect().height + 4;
        Object.keys(from).forEach(k=>{
          const p = BM_parse(k), el = tileEl(p[0], p[1]); if(!el) return;
          const dist = p[0] - from[k]; if(dist <= 0) return;
          el.animate([
            { transform:"translateY(" + (-dist * pitch) + "px)" },
            { transform:"translateY(4px)", offset:.72 },
            { transform:"translateY(-3px)", offset:.87 },
            { transform:"translateY(0)" }
          ], { duration:Math.min(240 + dist * 62, 560), easing:"cubic-bezier(.3,.9,.4,1)" });
        });
      }
      const SPECIAL_LABEL = { row:"Ô DÒNG!", col:"Ô DÒNG!", bomb:"Ô BOM!", big:"XOÁY LỚN!" };
      async function resolveCascades(preferred, initialSet, spentKeys){
        let cascade = 0, bestRun = 0, extra = false, big = false, pending = initialSet || null;
        const total = { dmg:0, heal:0, merit:0, energy:0 }, madeSpecials = [];
        /* Kích hoạt ô đặc biệt / xoáy lớn cũng là nước đi thành công: thêm lượt. */
        if(pending && pending.size) extra = true;
        while(true){
          let base, creations = [];
          if(pending){ base = pending; pending = null; }
          else {
            const m = BM_findMatches(B.board);
            if(!m.set.size) break;
            bestRun = Math.max(bestRun, m.maxRun);
            /* Ghép từ 3 ô giống nhau trở lên là thêm lượt, đối thủ không
               hành động; ghép 4+ / L/T chỉ còn là mốc tạo ô đặc biệt. */
            extra = true;
            if(m.maxRun >= 4 || m.intersections.length) big = true;
            creations = BM_planCreations(B.board, m, cascade === 0 ? preferred : null);
            base = m.set;
          }
          cascade++;
          const protectedKeys = new Set(creations.map(x=>BM_key(x.r, x.c)));
          const expanded = BM_expandBlasts(B.board, base, protectedKeys, cascade === 1 ? spentKeys : null);
          const cells = [];
          expanded.cleared.forEach(k=>{ const p = BM_parse(k); cells.push([p[0], p[1], BM_typeOf(B.board[p[0]][p[1]])]); });
          const counts = { dung:0, tri:0, nhan:0, van:0 };
          cells.forEach(p=>{ counts[p[2] === "big" ? "van" : p[2]]++; });
          creations.forEach(x=>{ counts[x.type]++; madeSpecials.push(x.kind); });
          const mult = 1 + (cascade - 1) * .5;
          const delta = effectsFor(counts, mult);

          if(cascade >= 2){ showBanner("COMBO ×" + cascade, "Nổ dây chuyền • hệ số ×" + String(mult).replace(".", ","), cascade - 1); edgeFlash(cascade >= 4 ? "hot" : "gold"); }
          else if(creations.length) showBanner(SPECIAL_LABEL[creations[0].kind], creations[0].kind === "big" ? "Đổi chỗ để quét cả một loại ô" : (creations[0].kind === "bomb" ? "Nổ vùng 3×3 khi kích hoạt" : "Quét sạch " + (creations[0].kind === "row" ? "một hàng" : "một cột")));
          battleSfx("match", cascade);
          if(creations.length) battleSfx("special");
          if(expanded.activations.some(a=>a.kind === "bomb" || a.kind === "big")) battleSfx("blast");
          if(expanded.activations.some(a=>a.kind === "row" || a.kind === "col")) battleSfx("beam");
          cells.forEach(p=>{ const t = tileEl(p[0], p[1]); if(t) t.classList.add("matched"); });
          blastFx(expanded.activations);
          explodeCells(cells);
          flyOrbs(cells);
          if(counts.dung > 0 || (delta.dmg > 0 && cascade === 1)) pulse($("#battle-hero"), "lunge");
          await wait(330);

          expanded.cleared.forEach(k=>{ const p = BM_parse(k); B.board[p[0]][p[1]] = null; });
          creations.forEach(x=>{ B.board[x.r][x.c] = x.cell; });
          const from = gravity();
          renderBoard(protectedKeys);
          animateFalls(from);

          B.foe -= delta.dmg;
          const hpBefore = B.hp;
          if(delta.heal) B.hp = Math.min(B.maxHp, B.hp + delta.heal);
          const healed = Math.round(B.hp - hpBefore);
          S.merit += delta.merit; addEnergy(delta.energy);
          total.dmg += delta.dmg; total.heal += delta.heal; total.merit += delta.merit; total.energy += delta.energy;
          renderBars();
          if(delta.dmg > 0){
            floatNum("#battle-foe", (mode === "study" ? "+" + delta.dmg + " tri thức" : "-" + delta.dmg), mode === "study" ? "know" : "dmg");
            pulse($("#battle-foe"), "hurt"); pulse($("#bhp-foe"), "bar-shake"); battleSfx("hit");
            if(delta.dmg >= 160) shockwave("#battle-foe", mode === "study" ? "#7cc9ff" : "#ff8a5c");
            if(delta.dmg >= 220){ pulse($("#battle-wrap"), "shake"); edgeFlash("gold"); }
          }
          if(healed > 0){ floatNum("#battle-hero", "+" + healed, "heal", -34); pulse($("#battle-hero"), "healed"); battleSfx("heal"); }
          if(delta.energy > 0) floatNum("#energy-box", "+" + delta.energy, "en", -6);
          await wait(330);
          if(B.foe <= 0) break;
        }
        return { cascade:cascade, total:total, extra:extra, big:big, bestRun:bestRun, madeSpecials:madeSpecials };
      }
      async function animateSwapEls(r, cc, r2, c2, back){
        if(REDUCED_MOTION) return;
        const a = tileEl(r, cc), b = tileEl(r2, c2); if(!a || !b) return;
        const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        const dx = rb.left - ra.left, dy = rb.top - ra.top;
        [a,b].forEach(el=>{ el.style.zIndex = "8"; el.style.transition = "transform .17s cubic-bezier(.3,.9,.4,1.15)"; });
        a.style.transform = back ? "" : "translate(" + dx + "px," + dy + "px)";
        b.style.transform = back ? "" : "translate(" + (-dx) + "px," + (-dy) + "px)";
        await wait(185);
      }

      async function trySwap(r, cc, r2, c2){
        if(B.busy || B.over) return;
        B.busy = true; renderBars();
        document.querySelectorAll(".tile.selected,.tile.hintmove").forEach(el=>el.classList.remove("selected","hintmove"));
        battleSfx("swap");
        await animateSwapEls(r, cc, r2, c2, false);
        const tmp = B.board[r][cc]; B.board[r][cc] = B.board[r2][c2]; B.board[r2][c2] = tmp;
        const cellA = B.board[r][cc], cellB = B.board[r2][c2];
        const m = BM_findMatches(B.board);
        let initialSet = null; const spentKeys = new Set();
        if(BM_typeOf(cellA) === "big" || BM_typeOf(cellB) === "big"){
          /* xoáy lớn: quét mọi ô cùng loại với ô nó đổi chỗ (hai xoáy lớn thì quét cả bàn) */
          initialSet = new Set();
          if(BM_typeOf(cellA) === "big" && BM_typeOf(cellB) === "big"){
            B.board.forEach((row,r3)=>row.forEach((_,c3)=>initialSet.add(BM_key(r3,c3))));
          } else {
            const other = BM_typeOf(cellA) === "big" ? BM_typeOf(cellB) : BM_typeOf(cellA);
            B.board.forEach((row,r3)=>row.forEach((cell,c3)=>{ if(BM_typeOf(cell) === other) initialSet.add(BM_key(r3,c3)); }));
            const bigKey = BM_typeOf(cellA) === "big" ? BM_key(r,cc) : BM_key(r2,c2);
            initialSet.add(bigKey); spentKeys.add(bigKey);
          }
        } else if(BM_specOf(cellA) || BM_specOf(cellB)){
          /* đổi chỗ ô đặc biệt là kích hoạt nó, kèm các ô khớp tạo thành */
          initialSet = new Set(m.set);
          if(BM_specOf(cellA)) initialSet.add(BM_key(r,cc));
          if(BM_specOf(cellB)) initialSet.add(BM_key(r2,c2));
        } else if(!m.set.size){
          B.board[r2][c2] = B.board[r][cc]; B.board[r][cc] = tmp;
          await animateSwapEls(r, cc, r2, c2, true);
          renderBoard(); battleSfx("bad");
          B.moves++; B.misses++;
          if(mode === "study") B.hp--;
          tickObscured();
          const gained = chargeFoeEnergy(true);
          setBattleTurn("foe");
          showBanner("XẾP HỤT — MẤT LƯỢT!", "Năng lượng địch +" + gained + " • " + B.foeEnergy + "/100");
          let missMsg = "<b>Xếp hụt — mất lượt!</b> Hai ô trả về chỗ cũ, năng lượng đối thủ +<b>" + gained
            + "</b> (" + B.foeEnergy + "/100).";
          log(missMsg + " Bàn xếp đã khóa, đến lượt đối thủ.");
          await wait(680);
          missMsg += await opponentTurn(missMsg);
          if(mode === "study") missMsg += " Còn <b>" + Math.max(0, B.hp) + " lượt</b> học.";
          if(B.hp <= 0){ B.busy = false; return endBattle(false); }
          log(missMsg);
          B.busy = false; refresh(); return;
        }
        renderBoard();
        B.moves++;
        const foeGained = chargeFoeEnergy(false);
        const res = await resolveCascades([[r2,c2],[r,cc]], initialSet, spentKeys);
        const total = res.total;
        let msg = "<b>Lượt " + B.moves + (res.cascade > 1 ? " — COMBO ×" + res.cascade : "") + ":</b> "
          + [total.dmg ? (mode === "study" ? "tích " + total.dmg + " tri thức" : (mode === "talk" ? "thuyết phục " + total.dmg : "gây " + total.dmg + " sát thương")) : "",
             total.heal ? "hồi " + total.heal + (mode === "talk" ? " uy tín" : " máu") : "",
             total.merit ? "+" + total.merit + " xu" : "", total.energy ? "năng lượng +" + total.energy : ""].filter(Boolean).join(", ") + ".";
        if(res.madeSpecials.length) msg += " Tạo <b>" + res.madeSpecials.map(k=>k === "big" ? "xoáy lớn" : (k === "bomb" ? "ô bom" : "ô dòng")).join(", ") + "</b> — đổi chỗ để kích hoạt!";
        msg += " Năng lượng địch +<b>" + foeGained + "</b> (" + B.foeEnergy + "/100).";
        maybeFoeHitLine(total.dmg);
        if(B.foe <= 0){ B.busy = false; return endBattle(true); }
        tickObscured();
        if(res.extra){
          const bestRun = Math.max(res.bestRun, m.maxRun || 0);
          const isBig = res.big || bestRun >= 4 || (m.intersections && m.intersections.length > 0) || res.madeSpecials.length > 0;
          const specialOnly = !!initialSet && !m.set.size;
          if(isBig){
            msg += mode === "study"
              ? " <b>Ghép đẹp — thêm lượt!</b> Không mất lượt học, đối thủ không gây sức ép, bạn đi tiếp!"
              : " <b>Ghép " + (bestRun >= 4 ? bestRun + " ô" : "hình L/T") + " — thêm lượt!</b> Đối thủ không ra đòn, bạn đi tiếp!";
            showBanner("THÊM LƯỢT!", bestRun >= 4 ? "Ghép " + bestRun + " ô — đối thủ không ra đòn" : "Ghép hình L/T — đối thủ không ra đòn");
          } else if(specialOnly){
            msg += " <b>Kích hoạt ô đặc biệt — thêm lượt!</b> Đối thủ không ra đòn, bạn đi tiếp!";
            showBanner("THÊM LƯỢT!", "Kích hoạt ô đặc biệt — đối thủ không ra đòn");
          } else {
            msg += mode === "study"
              ? " <b>Ghép 3 — thêm lượt!</b> Không mất lượt học, đối thủ không gây sức ép, bạn đi tiếp!"
              : " <b>Ghép 3 — thêm lượt!</b> Đối thủ không ra đòn, bạn đi tiếp!";
            showBanner("Ghép 3 — thêm lượt!", res.cascade > 1 ? "Combo ×" + res.cascade + " • đối thủ không ra đòn" : "Đối thủ không ra đòn, bạn đi tiếp");
          }
          if(B.foeEnergy >= 100) msg += " <b>Tuyệt chiêu địch đã đầy</b> — đừng xếp hụt ở lượt kế tiếp!";
          battleSfx("special");
        } else {
          if(mode === "study") B.hp--;
          renderBars();
          msg += await opponentTurn(msg);
        }
        if(mode === "study") msg += " Còn <b>" + Math.max(0, B.hp) + " lượt</b> để đạt mốc tri thức.";
        renderBars();
        if(B.hp <= 0){ B.busy = false; return endBattle(false); }
        if(!possibleMove(B.board)){ B.board = newBoard(); renderBoard(); msg += " Bàn hết nước đi nên đã được xáo lại."; showBanner("XÁO BÀN!", "Hết nước đi"); }
        log(msg);
        B.busy = false; refresh();
      }
      async function endBattle(won, retreated){
        if(B.over) return;
        B.over = true; B.busy = true;
        if(won && !retreated){
          battleSfx("win");
          const foeEl = $("#battle-foe"); if(foeEl) foeEl.classList.add("defeated");
          foeSay(foe.lose, 1500);
          showBanner(foe.win.toUpperCase(), bt[1]);
          await wait(980);
        } else if(!retreated){
          pulse($("#battle-hero"), "hurt");
          await wait(420);
        }
        B.busy = false;
        let rewardHtml = "";
        if(won){
          const pts = 150 + S.chapterIdx * 25;
          S.score += pts; S.merit += 30; if(typeof questProgress === "function") questProgress("event", 1, S.charId + ":" + S.chapterIdx); if(typeof funnelLog === "function") funnelLog("thang_su_kien", { char:S.charId, chapter:S.chapterIdx + 1, mode:mode }); addStat(mode === "study" ? "tri" : (mode === "talk" ? "nhan" : "dung"), 2);
          if(!S.battleWins.includes(S.chapterIdx)) S.battleWins.push(S.chapterIdx);
          recordGallery(S.charId, (g)=>{ if(!Array.isArray(g.battles)) g.battles = []; if(!g.battles.includes(S.chapterIdx)) g.battles.push(S.chapterIdx); });
          const xpGot = (typeof addXP === "function") ? addXP(30, S.charId + ":" + S.chapterIdx + ":sukien") : 0;
          rewardHtml = '<div class="reward-list" style="justify-content:center"><span class="reward-chip">+' + pts + ' điểm</span><span class="reward-chip">+30 xu công trạng</span><span class="reward-chip">' + STAT_NAMES[mode === "study" ? "tri" : (mode === "talk" ? "nhan" : "dung")] + ' +2</span>' + (xpGot ? '<span class="reward-chip">+30 XP</span>' : '') + '</div>'
            + '<p>Sự kiện đã thắng được ghi vào Bảo tàng. Đi tới Cổng Thoát để nhận kỷ vật “' + ch.artifact + '” của chương.</p>';
        } else {
          /* Thua hoặc kết thúc sớm: không thưởng kết trận (xu nhặt từ các ô đã
             xếp trong trận vẫn là của bạn), nhưng tiến trình không bị chặn. */
          rewardHtml = '<p>Chưa đạt mục tiêu nên sự kiện này không có thưởng kết trận, nhưng cũng không chặn tiến trình: kỷ vật của chương vẫn chờ ở Cổng Thoát, và chỉ số xây từ các cổng trước sẽ làm sự kiện sau dễ hơn. Chơi lại chương này sau để thắng và nhận thưởng.</p>';
        }
        $("#modal").innerHTML = '<div class="battle-wrap"><div class="battle-result">'
          + '<span class="kicker">' + modeLabel + ' — ' + bt[0] + '</span>'
          + '<h3>' + (won ? foe.win : (retreated ? "Kết thúc sự kiện" : (mode === "study" ? "Hết lượt học" : (mode === "talk" ? "Chưa vượt qua thử thách" : "Quân ta phải lui binh")))) + '</h3>'
          + (won ? '<p class="foe-result-line">' + foe.lose + '</p>' : '')
          + '<p>' + bt[2] + '</p><p>Số lượt đã đi: <b>' + B.moves + '</b> • Xếp hụt: <b>' + B.misses + '</b> • Tuyệt chiêu đối thủ: <b>' + B.foeUlts + '</b> • ' + (mode === "study" ? "Lượt còn lại" : (mode === "talk" ? "Uy tín còn lại" : "Máu còn lại")) + ': <b>' + Math.max(0, Math.round(B.hp)) + '</b> • Năng lượng mang sang chương sau: <b>' + S.energy + '/100</b></p>'
          + rewardHtml
          + '<div class="foot" style="justify-content:center"><button class="btn primary" id="battle-next">Tiếp tục hành trình →</button></div>'
          + '</div></div>';
        $("#battle-next").addEventListener("click", finishGate);
        renderHUD(); save();
      }
      log(mode === "study"
        ? "<b>" + bt[1] + ":</b> xếp sách để tích đủ <b>" + B.foeMax + " điểm thử thách</b>, còn " + B.maxHp + " lượt. Ghép từ 3 ô giống nhau là thêm lượt, không mất lượt học và đối thủ không gây sức ép; chỉ xếp hụt mới mất lượt."
        : (mode === "talk"
          ? "<b>" + bt[1] + "</b> đang chặn trước mặt. Xếp sách lấy lý lẽ, lúa lấy lòng dân; ghép từ 3 ô giống nhau là thêm lượt, phía bên kia không phản biện được, chỉ xếp hụt mới nhường lượt."
          : "<b>" + bt[1] + "</b> đang ở trước mặt. Kiếm theo Dũng Khí, máu theo Nhân Tâm, xoáy nạp tuyệt chiêu. Ghép từ 3 ô giống nhau là thêm lượt, địch không đánh lại; chỉ xếp hụt mới mất lượt — ra đòn nào!"));
      renderBoard(); renderBars(); renderItems();
    }

    