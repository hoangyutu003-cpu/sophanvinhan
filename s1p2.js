
    function renderDailyCard(){
      const box = $("#daily-card");
      if(!box) return;
      const item = dailyBank()[dailyIndex()];
      const d = loadDaily();
      const done = d.lastDate === todayStr();
      const now = new Date();
      const dateLabel = now.getDate() + "/" + (now.getMonth()+1) + "/" + now.getFullYear();
      box.innerHTML = '<div class="daily-head"><span class="daily-kicker">Sử hôm nay — ' + dateLabel + '</span>'
        + '<span class="daily-streak">Chuỗi ngày: <b>' + (d.streak || 0) + '</b> &nbsp;•&nbsp; Tổng số ngày đã chơi: <b>' + (d.total || 0) + '</b></span></div>'
        + '<h3>Một câu hỏi sử cho ngày hôm nay</h3>'
        + '<p>Hôm nay mọi người chơi đều gặp cùng một câu — thuộc hành trình của <b>' + item.charName + '</b>, chương ' + item.chap + ' “' + item.chapTitle + '” (Cổng ' + item.kind + ').</p>'
        + (done
          ? '<p class="daily-result">' + (d.correct ? "Bạn đã trả lời đúng câu hôm nay. Hẹn gặp lại vào ngày mai!" : "Bạn đã trả lời câu hôm nay — đáp án đúng và giải thích vẫn xem lại được bên dưới. Mai quay lại để giữ chuỗi ngày nhé!") + '</p>'
            + '<div class="daily-actions"><button class="btn small" id="daily-review">Xem lại câu hôm nay</button><button class="btn small gold" id="daily-share">Chia sẻ kết quả hôm nay</button></div>'
          : '<div class="daily-actions"><button class="btn primary" id="daily-play">Trả lời câu hôm nay</button></div>')
        + '<p class="copy-note" id="daily-note"></p>';
      const playBtn = $("#daily-play");
      if(playBtn) playBtn.addEventListener("click", ()=>openDaily(false));
      const revBtn = $("#daily-review");
      if(revBtn) revBtn.addEventListener("click", ()=>openDaily(true));
      const shBtn = $("#daily-share");
      if(shBtn) shBtn.addEventListener("click", shareDailyResult);
    }
    function openDaily(reviewOnly){
      const item = shuffledQuestion(dailyBank()[dailyIndex()], "daily:" + todayStr() + ":" + dailyIndex());
      const d = loadDaily();
      const already = d.lastDate === todayStr();
      openModal('<span class="kicker">Sử hôm nay — Cổng ' + item.kind + ' • ' + item.charName + ', chương ' + item.chap + '</span>'
        + '<h3>' + (item.kind === "Đổi Vận" ? "Nhìn từ phía bên kia" : "Câu hỏi lịch sử") + '</h3>'
        + (item.role ? '<p class="youare">' + item.role + '</p>' : '')
        + '<p class="ink">' + item.q + '</p>'
        + '<div class="choices">' + item.opts.map((o,i)=>'<button class="choice" data-i="'+i+'"' + (already || reviewOnly ? ' disabled' : '') + '>' + o + '</button>').join("") + '</div>'
        + '<div class="feedback" id="fb"></div><div id="gate-foot"></div>');
      const fb = $("#fb");
      if(already || reviewOnly){
        $("#modal").querySelectorAll(".choice").forEach(b=>{
          const i = parseInt(b.dataset.i, 10);
          if(i === item.a) b.classList.add("right");
        });
        fb.className = "feedback resultbox show";
        fb.innerHTML = '<span class="fact-tag fact">Sự thật lịch sử</span><b>Đáp án đúng:</b> ' + item.opts[item.a] + '<br/>' + item.exp
          + (already ? '<br/><b>Chuỗi ngày hiện tại: ' + d.streak + ' ngày.</b>' : '');
        $("#gate-foot").innerHTML = '<div class="foot"><button class="btn primary" id="daily-close">Đóng</button></div>';
        $("#daily-close").addEventListener("click", closeModal);
        return;
      }
      let answered = false;
      $("#modal").querySelectorAll(".choice").forEach(btn=>btn.addEventListener("click", ()=>{
        if(answered) return;
        const i = parseInt(btn.dataset.i, 10);
        const correct = i === item.a;
        answered = true;
        $("#modal").querySelectorAll(".choice").forEach(b=>{ b.disabled = true; if(parseInt(b.dataset.i,10) === item.a) b.classList.add("right"); });
        if(!correct) btn.classList.add("wrong");
        const st = loadDaily();
        const y = new Date(); y.setDate(y.getDate() - 1);
        st.streak = (st.lastDate === todayStr(y)) ? (st.streak || 0) + 1 : 1;
        st.total = (st.total || 0) + 1;
        st.lastDate = todayStr();
        st.correct = correct;
        saveDaily(st);
        trackEvent("su_hom_nay");
        fb.className = "feedback resultbox show";
        fb.innerHTML = '<span class="fact-tag fact">Sự thật lịch sử</span><b>' + (correct ? "Chính xác!" : "Chưa đúng — đáp án đúng đã được đánh dấu.") + '</b><br/>' + item.exp
          + '<br/><b>Chuỗi ngày của bạn: ' + st.streak + ' ngày liên tiếp.</b> Quay lại ngày mai để giữ chuỗi!';
        $("#gate-foot").innerHTML = '<div class="foot"><button class="btn" id="daily-share2">Chia sẻ kết quả</button><button class="btn primary" id="daily-close">Đóng</button></div>';
        $("#daily-close").addEventListener("click", ()=>{ closeModal(); renderDailyCard(); });
        $("#daily-share2").addEventListener("click", shareDailyResult);
        renderDailyCard();
      }));
    }
    function dailyShareText(){
      const d = loadDaily();
      const now = new Date();
      const dateLabel = now.getDate() + "/" + (now.getMonth()+1) + "/" + now.getFullYear();
      return "🏛 Sử hôm nay — Số Phận Vĩ Nhân (" + dateLabel + ")\n"
        + (d.correct ? "🟩 Trả lời đúng" : "🟥 Chưa đúng") + " • Chuỗi " + (d.streak || 0) + " ngày liên tiếp\n"
        + "Chơi tại: " + GAME_URL;
    }
    function shareDailyResult(){
      const txt = dailyShareText();
      trackEvent("chia_se");
      if(navigator.share){
        navigator.share({ title:"Sử hôm nay — Số Phận Vĩ Nhân", text:txt }).catch(()=>{});
        return;
      }
      const done = ()=>{ const n = $("#daily-note") || $("#copy-note"); if(n) n.textContent = "Đã sao chép kết quả Sử hôm nay — hãy dán để chia sẻ!"; };
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(done).catch(()=>fallbackCopy(txt, done));
      } else fallbackCopy(txt, done);
    }

    /* ---------- Khởi động ---------- */
    refreshHome();
    (function(){
      try{
        const p = new URLSearchParams(window.location.search);
        const nv = p.get("nv");
        if(nv && charById(nv)){
          const c = charById(nv);
          renderDetail(nv);
          showScreen("detail");
          const kt = p.get("kt");
          if(kt && c.endings[kt]){
            const box = $("#detail-box");
            if(box){
              const note = document.createElement("div");
              note.className = "hook-box";
              note.style.marginBottom = "14px";
              note.innerHTML = "<b>Thử thách từ một người bạn:</b> hãy mở kết thúc “" + c.endings[kt].title + "” của " + c.name + ". Gợi ý: kết thúc này cần chỉ số <b>" + STAT_NAMES[kt] + "</b> cao nhất khi khép lại chương 5.";
              box.parentNode.insertBefore(note, box);
            }
          }
        }
      }catch(e){}
    })();
    