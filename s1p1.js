

    /* Lớp gần — cảnh chính, mặt đất và con đường nhân vật đi */
    /* Lớp gần — cảnh chính pixel: mặt đất đất nâu như đảo nổi trong ảnh mẫu, hàng rào gỗ tiền cảnh */
    function sceneSVG(type, chapterIdx, illustrated){
      const r = rng(1234 + chapterIdx*777 + type.length*131);
      let s = '<svg class="bg" viewBox="0 0 2400 470" preserveAspectRatio="none" aria-hidden="true">';
      if(!illustrated){
        if(type === "nui" || type === "chien"){
          s += '<path d="M0 470 L0 356 L300 268 L560 350 L880 258 L1200 352 L1540 268 L1880 350 L2400 278 L2400 470 Z" fill="' + (type === "nui" ? "#54683f" : "#7d6248") + '" opacity=".5"/>';
        } else if(type === "thanh"){
          s += pxB(0, 322, 2400, 64, '#b39b6d');
          s += pxB(0, 238, 2400, 86, '#a8895a');
          s += pxB(0, 238, 2400, 8, '#8a6f45');
          for(let x = 0; x < 2400; x += 64){ s += pxB(x, 220, 34, 18, '#a8895a') + pxB(x, 220, 34, 5, '#8a6f45'); }
          // cổng thành pixel ở giữa nền
          s += pxB(1060, 152, 280, 172, '#97825a') + pxB(1060, 152, 280, 12, '#7d6240');
          s += pxB(1028, 140, 344, 14, '#7c4a26') + pxB(1052, 122, 296, 14, '#7c4a26') + pxB(1080, 104, 240, 14, '#8e2f28') + pxB(1112, 88, 176, 13, '#8e2f28');
          s += pxB(1196, 56, 8, 34, '#5d3d1c') + pxB(1204, 58, 30, 13, '#c23a2e');
          s += pxB(1156, 240, 88, 84, '#4c3a22') + pxB(1164, 252, 72, 72, '#241a0c');
          s += pxB(1100, 198, 34, 24, '#6e5636') + pxB(1105, 203, 24, 14, '#ffd873');
          s += pxB(1266, 198, 34, 24, '#6e5636') + pxB(1271, 203, 24, 14, '#ffd873');
          // tháp canh + dây đèn lồng pixel
          s += pxB(300, 198, 13, 126, '#7c5a30') + pxB(272, 186, 70, 13, '#8e2f28') + pxB(284, 172, 46, 13, '#a83a30') + pxB(305, 148, 4, 24, '#5d3d1c') + pxB(309, 150, 24, 11, '#c23a2e');
          [[140,560],[1840,2280]].forEach(function(seg){
            for(let i = 0; i <= 6; i++){ const t = i/6, lx = seg[0] + (seg[1]-seg[0])*t, ly = 268 + Math.sin(t*Math.PI)*22;
              s += pxB(lx - 5, ly - 12, 10, 13, i % 2 ? '#c23a2e' : '#d9ab3c') + pxB(lx - 5, ly - 12, 10, 3, '#8a6d1f');
              if(i > 0){ const px2 = seg[0] + (seg[1]-seg[0])*(i-.5)/6, py2 = 268 + Math.sin((i-.5)/6*Math.PI)*22 - 8; s += pxB(px2 - 14, py2, 28, 3, '#7c5a30'); }
            }
          });
        }
        // lớp giữa theo loại cảnh
        if(type === "lang"){
          s += pxB(0, 330, 2400, 28, '#87994c');
          for(let x = 0; x < 2400; x += 200){ s += pxB(x, 330, 4, 28, '#74863e') + pxB(x + 30, 340, 120, 5, '#b3cc78', .55); }
          for(let i = 0; i < 7; i++){ const x = 60 + i*335 + r()*80; s += house(x, 356, .9 + r()*.35); }
          for(let i = 0; i < 9; i++){ const x = 120 + i*255 + r()*90; s += tree(x, 358, .8 + r()*.5, i % 3 === 0); }
          // trâu pixel gặm cỏ
          s += '<g>' + pxB(322, 318, 68, 20, '#5d5148') + pxB(312, 324, 18, 14, '#5d5148') + pxB(306, 316, 5, 9, '#d8cdb4') + pxB(315, 313, 5, 8, '#d8cdb4')
             + pxB(330, 338, 7, 18, '#4c443c') + pxB(348, 338, 7, 18, '#4c443c') + pxB(366, 338, 7, 18, '#4c443c') + pxB(382, 338, 7, 18, '#4c443c')
             + pxB(390, 320, 4, 18, '#5d5148') + pxB(318, 328, 3, 3, '#f6eed9') + '</g>';
          // hàng rào tre pixel bên trái
          s += pxB(36, 364, 394, 5, '#a8895a') + pxB(36, 377, 394, 5, '#a8895a');
          for(let x = 44; x <= 424; x += 38){ s += pxB(x, 354, 6, 30, '#8a6f45'); }
        } else if(type === "song"){
          // cầu gỗ bậc thang pixel
          for(let i = 0; i <= 10; i++){ const bx2 = 1690 + i*42, by2 = 306 - Math.sin(i/10*Math.PI)*42;
            s += pxB(bx2, by2, 44, 8, '#8a6f45') + pxB(bx2 + 4, by2 + 8, 6, 22, '#77572f');
            if(i % 2 === 0) s += pxB(bx2 + 16, by2 - 14, 5, 14, '#8a6f45');
          }
          // mặt nước: dải xanh + vệt sáng pixel
          s += pxB(0, 300, 2400, 12, '#557d9e') + pxB(0, 312, 2400, 82, '#6d97b8');
          for(let i = 0; i < 34; i++){ s += pxB(r()*2360, 320 + r()*62, 16 + r()*30, 4, '#bcd9e8', .35 + r()*.35); }
          s += pxB(0, 388, 2400, 6, '#557d9e', .5);
          for(let i = 0; i < 4; i++){ const bx = 260 + i*560 + r()*160, by = 322 + r()*22;
            s += pxB(bx - 4, by + 16, 104, 5, '#ffffff', .25);
            s += pxB(bx, by, 96, 7, '#96622f') + pxB(bx + 8, by + 7, 80, 9, '#7a4b26') + pxB(bx + 16, by + 16, 64, 5, '#5d3a1e');
            s += pxB(bx + 45, by - 44, 5, 44, '#5d3d1c');
            s += pxB(bx + 50, by - 44, 34, 9, '#f6eed9') + pxB(bx + 50, by - 33, 27, 10, '#f6eed9') + pxB(bx + 50, by - 22, 19, 10, '#efe3c2') + pxB(bx + 50, by - 12, 11, 9, '#efe3c2');
            if(i === 1){ s += pxB(bx + 18, by - 14, 8, 6, '#c9a86a') + pxB(bx + 19, by - 20, 6, 7, '#f0c297') + pxB(bx + 16, by - 8, 12, 9, '#31497a') + pxB(bx + 26, by - 6, 15, 3, '#5d3d1c'); }
          }
          for(let i = 0; i < 6; i++){ const x = 200 + i*380 + r()*80; s += tree(x, 302, .7 + r()*.4, i % 2 === 0); }
          for(let i = 0; i < 12; i++){ const rx2 = 60 + i*195 + r()*70;
            s += pxB(rx2, 284, 4, 22, '#5d7f52') + pxB(rx2 + 8, 278, 4, 28, '#5d7f52') + pxB(rx2 + 16, 282, 4, 24, '#5d7f52'); }
        } else if(type === "thanh"){
          for(let i = 0; i < 6; i++){ const x = 90 + i*390 + r()*70; if(x > 1000 && x < 1420) continue; s += house(x, 358, .95 + r()*.3); }
          for(let i = 0; i < 7; i++){ const x = 160 + i*320 + r()*70; s += tree(x, 360, .75 + r()*.4, i % 3 === 1); }
          for(let i = 0; i < 5; i++){ const lx = 180 + i*520 + r()*60;
            s += pxB(lx - 4, 348, 8, 34, '#8d8378') + pxB(lx - 9, 336, 18, 13, '#6e685c') + pxB(lx - 5, 340, 10, 6, '#ffd873') + pxB(lx - 11, 330, 22, 6, '#54493a');
          }
        } else if(type === "chien"){
          for(let i = 0; i < 7; i++){ const x = 80 + i*330 + r()*90;
            s += pxB(x + 8, 344, 68, 14, '#cbb489') + pxB(x + 16, 330, 52, 14, '#cbb489') + pxB(x + 25, 316, 34, 14, '#bfae82') + pxB(x + 33, 303, 18, 13, '#b39b6d')
               + pxB(x + 40, 284, 5, 20, '#5d3d1c') + pxB(x + 45, 286, 30, 12, '#9e2b25')
               + pxB(x + 34, 330, 16, 28, '#6e5636');
            s += pxB(x + 112, 284, 5, 74, '#5d3d1c') + pxB(x + 117, 286, 36, 13, '#b3402f') + pxB(x + 117, 299, 26, 10, '#a83a30');
          }
          [520, 1330, 2080].forEach(function(fx){
            s += pxB(fx - 18, 362, 36, 6, 'rgba(70,45,10,.3)')
               + pxB(fx - 15, 358, 30, 5, '#5d3d1c') + pxB(fx - 4, 354, 26, 5, '#5d3d1c')
               + pxB(fx - 6, 336, 13, 20, '#e2703a') + pxB(fx - 2, 328, 8, 12, '#e2703a') + pxB(fx - 1, 340, 6, 14, '#f6c453');
          });
          [980, 1760].forEach(function(gx){
            s += pxB(gx, 330, 4, 32, '#5d3d1c') + pxB(gx + 12, 322, 4, 40, '#5d3d1c') + pxB(gx + 24, 330, 4, 32, '#5d3d1c')
               + pxB(gx - 1, 318, 6, 12, '#c8ccd2') + pxB(gx + 11, 310, 6, 12, '#c8ccd2') + pxB(gx + 23, 318, 6, 12, '#c8ccd2');
          });
        } else if(type === "nui"){
          s += '<path d="M0 470 L0 364 L300 336 L620 360 L1250 352 L1900 360 L2400 350 L2400 470 Z" fill="#648052"/>';
          for(let i = 0; i < 10; i++){ const x = 90 + i*235 + r()*80; s += pine(x, 356, .9 + r()*.6); }
          // hang Pác Bó pixel: vòm đá bậc thang + miệng hang tối
          s += pxB(258, 306, 144, 52, '#5a4632') + pxB(274, 294, 112, 12, '#5a4632') + pxB(292, 284, 76, 10, '#66523c')
             + pxB(282, 316, 96, 42, '#17100a') + pxB(298, 326, 64, 32, '#0d0803');
          // thác nước pixel
          s += '<g class="wf">' + pxB(1544, 386, 52, 84, '#9cc8de') + pxB(1556, 386, 10, 84, '#e3f2f9', .85) + pxB(1576, 386, 8, 84, '#cfe8f3', .8) + pxB(1532, 462, 76, 8, '#dff0f8', .8) + '</g>';
          for(let i = 0; i < 4; i++){ const bx3 = 1980 + i*90 + r()*30;
            s += pxB(bx3, 302, 6, 84, '#4c7d3f') + pxB(bx3 - 14, 306, 16, 7, '#5d9150') + pxB(bx3 + 4, 322, 18, 7, '#5d9150') + pxB(bx3 - 12, 340, 15, 7, '#4c7d3f');
          }
        }
      }
      // ===== Mặt đất: lát cắt đất nâu tím + thảm cỏ trên cùng, như đảo nổi trong ảnh mẫu =====
      s += pxB(0, 386, 2400, 84, '#5b4230');
      s += pxB(0, 386, 2400, 10, '#7d8f3f');
      s += pxB(0, 396, 2400, 5, '#66763a');
      for(let i = 0; i < 30; i++){ s += pxB(r()*2400, 374 + r()*10, 4, 12, '#7d8f3f', .9); }
      s += pxB(0, 402, 2400, 28, '#6e5138');
      s += pxB(0, 402, 2400, 4, 'rgba(255,238,200,.14)');
      for(let i = 0; i < 46; i++){ const tones = ['rgba(0,0,0,.20)','rgba(255,235,200,.10)','#4c3423','#77573a']; s += pxB(r()*2380, 406 + r()*56, 6 + r()*15, 4, tones[i % 4]); }
      for(let i = 0; i < 10; i++){ s += pxB(r()*2380, 412 + r()*40, 9, 6, '#8d8378', .8); }
      s += pxB(0, 452, 2400, 18, '#43301f');
      // hàng rào gỗ tiền cảnh dưới cùng (như ảnh mẫu)
      s += pxB(0, 447, 2400, 5, '#3d2a18') + pxB(0, 461, 2400, 5, '#3d2a18');
      for(let fx3 = 8; fx3 < 2400; fx3 += 96){ s += pxB(fx3, 439, 8, 31, '#4c3520') + pxB(fx3, 439, 8, 4, '#6e5138'); }
      s += sceneDecorSVG(type, chapterIdx);
      s += '</svg>';
      return s;
    }

    /* Lớp trang trí sống động vẽ sau cùng: chi tiết riêng từng cảnh + cỏ hoa tiền cảnh, lá rơi, đom đóm.
       Dùng rng riêng để không xáo trộn bố cục cảnh chính đã ổn định. */
    function sceneDecorSVG(type, chapterIdx){
      const r = rng(20240 + chapterIdx*613 + type.length*29);
      const R = pxB;
      let s = '';
      // lá vàng rơi trong gió chạng vạng
      for(let i = 0; i < 3; i++){
        const lx = 240 + i*760 + r()*260, ly = 74 + r()*70;
        s += '<g class="fallP" style="animation-delay:' + (i*2.7).toFixed(1) + 's;animation-duration:' + (8 + r()*4).toFixed(1) + 's">' + R(lx, ly, 9, 6, i % 2 ? '#cfa14a' : '#b3762a', .85) + R(lx + 3, ly - 4, 4, 4, '#cfa14a', .7) + '</g>';
      }
      // đom đóm lập lòe gần mặt đất
      for(let i = 0; i < 7; i++){
        s += '<g class="firefly" style="animation-delay:' + (r()*3).toFixed(1) + 's">' + R(90 + r()*2200, 288 + r()*76, 4, 4, '#ffe9a8') + '</g>';
      }
      if(type === 'lang'){
        // ao sen góc trái sân khấu: mặt nước, lá sen, nụ sen hồng
        s += R(84, 394, 330, 34, '#3f6b74') + R(84, 394, 330, 5, '#5d8b8a');
        for(let i = 0; i < 9; i++){ const px3 = 104 + r()*280, py3 = 400 + r()*20; s += R(px3, py3, 16, 5, '#4c7d3f') + R(px3 + 5, py3 - 2, 6, 3, '#5d9150'); }
        s += '<g class="glowP">' + R(196, 398, 6, 8, '#e88bb0') + R(192, 394, 14, 6, '#f2a9c4') + R(206, 410, 5, 7, '#e88bb0') + R(203, 407, 11, 5, '#f2a9c4') + '</g>';
        // bướm pixel bay lượn trên đồng
        const bf = function(bx, by, d){ return '<g class="flutter" style="animation-delay:' + d + 's">' + R(bx, by, 4, 10, '#5d4030') + R(bx - 8, by - 2, 8, 7, '#e8b4d0', .9) + R(bx + 4, by - 2, 8, 7, '#e8b4d0', .9) + R(bx - 7, by + 5, 7, 5, '#d18bb4', .85) + R(bx + 4, by + 5, 7, 5, '#d18bb4', .85) + '</g>'; };
        s += bf(520, 292, 0) + bf(1560, 276, 1.4);
      }
      if(type === 'song'){
        // vệt nắng lấp loáng trên mặt nước + lá sen trôi gần bờ
        for(let i = 0; i < 12; i++){ s += '<g class="sparkA" style="animation-delay:' + (r()*2).toFixed(1) + 's">' + R(60 + r()*2260, 318 + r()*60, 12 + r()*16, 3.5, '#eaf6fc') + '</g>'; }
        for(let i = 0; i < 6; i++){ const px3 = 130 + i*380 + r()*120; s += R(px3, 378, 18, 5, '#4c7d3f') + R(px3 + 6, 375, 7, 3, '#5d9150'); }
        // cá quẫy nhảy khỏi mặt nước
        s += '<g class="sparkA" style="animation-delay:.6s">' + R(905, 330, 14, 6, '#e2703a') + R(918, 328, 6, 8, '#e2703a') + R(900, 344, 5, 4, '#eaf6fc') + R(916, 348, 5, 4, '#eaf6fc') + R(926, 344, 4, 4, '#eaf6fc') + '</g>';
      }
      if(type === 'thanh'){
        // biểu ngữ đỏ treo hai bên đường kinh thành, đung đưa theo gió
        [700, 1660].forEach(function(bx, bi){
          s += R(bx, 268, 6, 118, '#5d3d1c') + '<g class="sway" style="animation-delay:' + (bi*1.2).toFixed(1) + 's">' + R(bx + 6, 272, 34, 52, '#9e2b25') + R(bx + 6, 272, 34, 5, '#d9ab3c') + R(bx + 15, 288, 16, 20, '#d9ab3c', .85) + '</g>';
        });
      }
      if(type === 'chien'){
        // cột khói bếp / khói trận bốc lên sau rặng lều
        [430, 1290].forEach(function(sx3, si){
          s += '<g class="smokeUp" style="animation-delay:' + (si*2.2).toFixed(1) + 's">' + R(sx3, 252, 30, 12, '#9a958c') + R(sx3 + 8, 240, 20, 11, '#9a958c') + R(sx3 - 6, 264, 40, 11, '#8d887f') + '</g>';
        });
        // tàn lửa bay lên từ các bếp lửa trại
        [520, 1330, 2080].forEach(function(fx, fi){
          for(let i = 0; i < 3; i++){ s += '<g class="emberUp" style="animation-delay:' + (fi*.7 + i*.8).toFixed(1) + 's">' + R(fx - 8 + i*8, 330, 4, 4, i % 2 ? '#f6c453' : '#e2703a') + '</g>'; }
        });
      }
      if(type === 'nui'){
        // dải sương trôi ngang sườn núi
        s += '<g class="mistD">' + R(120, 300, 700, 12, '#ffffff', .13) + R(1500, 330, 760, 12, '#ffffff', .11) + '</g>';
        // dòng suối dưới chân thác (vẽ phủ lên mặt đất để thác chảy liền mạch xuống suối)
        s += R(1544, 388, 52, 62, '#557d9e') + R(1544, 388, 52, 6, '#7fa8c4');
        for(let i = 0; i < 5; i++){ s += '<g class="sparkA" style="animation-delay:' + (r()*1.8).toFixed(1) + 's">' + R(1548 + r()*40, 398 + r()*44, 10, 3.5, '#eaf6fc') + '</g>'; }
        s += R(1532, 446, 76, 6, '#dff0f8', .75);
      }
      // thảm cỏ + hoa dại tiền cảnh đung đưa dọc đường đi (mọi loại cảnh)
      const fl = ['#fff3cf', '#ffd94d', '#e88bb0', '#e2703a'];
      for(let x = 30; x < 2380; x += 62 + Math.floor(r()*70)){
        const gy = 380 + r()*4;
        s += '<g class="sway" style="animation-delay:' + (r()*2).toFixed(1) + 's">' + R(x, gy, 3.4, 10, '#5f7a35') + R(x + 5, gy - 3, 3.4, 13, '#718c40') + R(x + 10, gy, 3.4, 10, '#5f7a35') + '</g>';
        if(r() < .45){ const fc = fl[Math.floor(r()*4)]; s += R(x + 3, gy - 8, 6, 6, fc) + R(x + 5, gy - 6, 2.4, 2.4, '#fff8e6'); }
      }
      for(let i = 0; i < 12; i++){ s += R(40 + r()*2300, 402 + r()*36, 8 + r()*8, 5, '#8d8378', .55); }
      return s;
    }

    /* ---------- Cổng ---------- */
    /* ---------- Cổng tam quan pixel: mái bậc thang, cột khối, đèn lồng ô vuông ---------- */
    function gateSVG(type){
      const icons = {
        "0": '<path d="M0 8 L0 0 M0 0 L-8 -6 M0 0 L8 -6"/><circle cx="-8" cy="-6" r="2.1" fill="#fff" stroke="none"/><circle cx="8" cy="-6" r="2.1" fill="#fff" stroke="none"/><circle cx="0" cy="8" r="2.1" fill="#fff" stroke="none"/>',
        "1": '<path d="M-9 -6 Q-4.5 -8.5 0 -5.5 Q4.5 -8.5 9 -6 L9 7 Q4.5 4.3 0 6.5 Q-4.5 4.3 -9 7 Z"/><path d="M0 -5.5 L0 6.5"/>',
        "2": '<path d="M-10 -4 L5 -4 M1.5 -7.5 L6 -4 L1.5 -0.5"/><path d="M10 5 L-5 5 M-1.5 1.5 L-6 5 L-1.5 8.5"/>',
        "exit": '<path d="M-5 9 L-5 -8 L8 -5 L-5 -2"/>'
      };
      const lantern = (cx)=> pxB(cx - 1, 56, 2, 6, '#7c5a30')
        + pxB(cx - 6, 62, 12, 14, '#c23a2e') + pxB(cx - 6, 62, 12, 3, '#d9ab3c') + pxB(cx - 6, 73, 12, 3, '#d9ab3c')
        + pxB(cx - 2, 67, 4, 4, '#ffd873');
      return '<svg class="gframe" viewBox="0 0 120 150" width="100%" aria-hidden="true">'
        + pxB(6, 142, 108, 6, 'rgba(35,25,10,.35)')
        + pxB(29, 66, 62, 68, 'rgba(43,28,8,.16)')
        + (type === "exit" ? pxB(45, 84, 30, 50, 'rgba(255,240,200,.30)') : '')
        + '<rect class="pil" x="16" y="54" width="12" height="82"/>' + pxB(16, 54, 4, 82, 'rgba(255,255,255,.16)') + pxB(24, 54, 4, 82, 'rgba(0,0,0,.20)')
        + '<rect class="pil" x="92" y="54" width="12" height="82"/>' + pxB(92, 54, 4, 82, 'rgba(255,255,255,.16)') + pxB(100, 54, 4, 82, 'rgba(0,0,0,.20)')
        + '<rect class="beam" x="12" y="46" width="20" height="8"/><rect class="beam" x="88" y="46" width="20" height="8"/>'
        + '<rect class="beam" x="12" y="128" width="20" height="8"/><rect class="beam" x="88" y="128" width="20" height="8"/>'
        + '<rect class="beam" x="10" y="59" width="100" height="6"/>'
        + pxB(8, 139, 104, 6, '#7d7668') + pxB(16, 133, 88, 6, '#8f897b')
        + '<rect class="tile" x="2" y="47" width="9" height="6"/><rect class="tile" x="109" y="47" width="9" height="6"/>'
        + '<rect class="tile" x="6" y="52" width="108" height="6"/><rect class="tile" x="16" y="46" width="88" height="6"/><rect class="tile" x="28" y="40" width="64" height="6"/>'
        + '<rect class="beam" x="31" y="24" width="58" height="5"/>'
        + '<rect class="tile" x="28" y="17" width="64" height="7"/><rect class="tile" x="38" y="10" width="44" height="7"/><rect class="tile" x="48" y="3" width="24" height="7"/>'
        + pxB(58, 0, 4, 4, '#d9ab3c')
        + '<rect class="signbg" x="36" y="29" width="48" height="19"/>'
        + '<rect x="39" y="32" width="42" height="13" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="2"/>'
        + '<g transform="translate(60 38.5)" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="square" stroke-linejoin="miter">' + (icons[String(type)] || icons["0"]) + '</g>'
        + lantern(10) + lantern(110)
        + pxB(59, 59, 2, 6, '#7c5a30')
        + pxB(53, 65, 14, 16, '#c23a2e') + pxB(53, 65, 14, 3, '#d9ab3c') + pxB(53, 78, 14, 3, '#d9ab3c')
        + pxB(57, 71, 6, 5, '#ffd873')
        + '</svg>';
    }

    const LOCK_SVG = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d="M12 3a5 5 0 0 0-5 5v3h10V8a5 5 0 0 0-5-5zm-7 8h14v10H5z" fill="#fff"/></svg>';

    /* Vệt đường tiến độ trên mặt đất: nền đá dưới mỗi cổng + chấm đường đi, phần đã qua tô vàng */
    /* Vệt đường tiến độ: nền đá dưới mỗi cổng + ô vuông đường đi, phần đã qua tô vàng */
    function trailSVG(){
      const doneCount = S.gatesDone.filter(Boolean).length;
      const targetX = doneCount < 3 ? GATE_X[doneCount] : EXIT_X;
      let s = '<svg class="trail" viewBox="0 0 2400 470" preserveAspectRatio="none" aria-hidden="true">';
      GATE_X.concat([EXIT_X]).forEach(x=>{ s += pxB(x - 88, 409, 176, 15, 'rgba(40,26,12,.30)') + pxB(x - 80, 406, 160, 4, 'rgba(255,240,200,.14)'); });
      for(let x = 52; x < EXIT_X; x += 26){ s += pxB(x, 428, 10, 8, x < targetX ? '#d9ab3c' : 'rgba(35,25,12,.45)'); }
      GATE_X.forEach((x, i)=>{
        const st = S.gatesDone[i] ? "done" : (i === doneCount ? "active" : "locked");
        const fill = st === "done" ? "#3e7d4e" : (st === "active" ? "#d9ab3c" : "#8f8a7d");
        const sz = st === "active" ? 19 : 15;
        s += '<rect x="' + (x - sz/2) + '" y="' + (430 - sz/2) + '" width="' + sz + '" height="' + sz + '" fill="' + fill + '" stroke="#fff7e0" stroke-width="2.5"/>';
      });
      const exOpen = doneCount === 3;
      const esz = exOpen ? 19 : 15;
      s += '<rect x="' + (EXIT_X - esz/2) + '" y="' + (430 - esz/2) + '" width="' + esz + '" height="' + esz + '" fill="' + (exOpen ? "#d9ab3c" : "#8f8a7d") + '" stroke="#fff7e0" stroke-width="2.5"/>';
      s += '</svg>';
      return s;
    }

    /* ---------- HUD ---------- */
    /* ---------- Portrait lớn khi thoại ----------
       Crop bán thân từ chính sprite theo mốc tuổi của chương (stageLook): khuôn mặt (tóc, râu),
       mũ / giáp và trang phục trong portrait đúng với giai đoạn đời đang chơi — trẻ thì chưa râu,
       tóc đen, áo thường; về già thì râu tóc bạc, trang phục theo đúng cương vị của thời kỳ đó.
       Khung nhìn tính theo tỉ lệ đầu của giai đoạn tuổi (hs): đầu trẻ em to hơn thì khung lùi xa
       tương ứng, để portrait nào cũng thấy trọn đầu + vai, không tràn mép. Trả lời đúng ở cổng
       hỏi đáp, portrait đổi sang frame biểu cảm vui (frame 3). */
    function portraitLook(lk){
      if(!lk) return lk;
      return { L: lk.L, s: 1, hs: lk.hs || 1, label: lk.label || null, k: lk.k };
    }
    function portraitInner(c, lk, row, frame){
      const cut = (lk && lk.art) || CHAR_CUT[c.id];
      if(cut){
        // Portrait lớn = chính mô hình pixel của nhân vật, crop bán thân trong khung vàng;
        // trả lời đúng (frame 3) mô hình phát sáng vàng ăn mừng.
        return '<img class="dp-img' + (frame === 3 ? ' happy' : '') + '" src="' + cut + '" alt="">';
      }
      const plk = portraitLook(lk);
      const hs = plk && plk.hs ? plk.hs : 1;
      const top = Math.round(54 - 60 * hs);
      const hgt = 88 - top;
      const x0 = Math.round(48 - hgt / 2);
      return '<svg class="dp-view" viewBox="' + x0 + ' ' + top + ' ' + hgt + ' ' + hgt + '" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'
        + spriteSVG(c, row || 0, frame || 0, [96, 120], 'dp-spr', plk) + '</svg>';
    }
    function portraitSVG(c, lk, row, frame, pid){
      const plk = portraitLook(lk);
      return '<div class="dlg-portrait"' + (pid ? ' id="' + pid + '"' : '') + '><div class="dp-frame">'
        + portraitInner(c, lk, row, frame)
        + '</div><div class="dp-name">' + c.name + (plk && plk.label ? '<span>' + plk.label + '</span>' : '') + '</div></div>';
    }
    function swapPortrait(pid, c, lk, row, frame){
      const f = document.querySelector('#' + pid + ' .dp-frame');
      if(!f) return;
      f.innerHTML = portraitInner(c, lk, row, frame);
    }

    function renderHUD(){
      const c = curChar(), ch = curChapter();
      const statBar = (k)=> barHTML(k, S.stats[k]);
      const arts = c.chapters.map((cc,i)=>'<span class="artifact-chip'+(S.artifacts.includes(i)?'':' dim')+'" title="'+cc.artifact+'">◆ '+cc.artifact+'</span>').join("");
      const doneN = S.gatesDone.filter(Boolean).length;
      const pips = S.gatesDone.map((d,i)=>{
        const st = d ? "done" : (i === doneN ? "active" : "");
        return (i>0 ? '<span class="plink'+(S.gatesDone[i-1]?' done':'')+'"></span>' : '')
          + '<span class="pip '+st+'" title="'+GATE_NAMES[i]+'">'+(d ? "✓" : (i+1))+'</span>';
      }).join("") + '<span class="plink'+(S.gatesDone[2]?' done':'')+'"></span><span class="pip '+(doneN===3?'active':'')+'" title="Cổng Thoát">»</span>';
      $("#hud").innerHTML =
        '<span class="who">'+c.name+'</span>'
        + '<span class="chap">Chương '+(S.chapterIdx+1)+'/5 — '+ch.title+(S.mode==="free"?' • Chơi tự do':'')+'</span>'
        + '<span class="score">Điểm: '+S.score+'</span>'
        + '<div class="hud-btns"><button class="btn small ghost" id="hud-sulieu">Tư liệu lịch sử</button><button class="btn small ghost" id="hud-home">Trang chủ</button><button class="btn small ghost" id="hud-restart">Chơi lại từ đầu</button></div>'
        + '<div class="stats">'+STAT_KEYS.map(statBar).join("")+'</div>'
        + '<div class="gatepips"><span class="plab">Tiến độ chương:</span>'+pips+'</div>'
        + '<div class="artifacts"><span class="alab">Kỷ vật ('+S.artifacts.length+'/5):</span>'+arts+'</div>';
      $("#hud-sulieu").addEventListener("click", ()=>{ save(); renderSulieu(); showScreen("sulieu"); });
      $("#hud-home").addEventListener("click", ()=>{ save(); showScreen("home"); refreshHome(); });
      $("#hud-restart").addEventListener("click", ()=>{
        openConfirm("Chơi lại từ đầu?", "Toàn bộ tiến độ đã lưu sẽ bị xóa và bạn sẽ quay về màn hình chọn nhân vật.", ()=>{
          clearSave(); S = null; renderChars(); showScreen("chars");
        });
      });
    }

    /* ---------- Vào cảnh đi bộ ---------- */
    function enterStage(withIntro){
      normalizeRun(S);
      showScreen("game");
      buildStage();
      if(withIntro){ openChapterIntro(); }
      startLoop();
    }
    function buildStage(){
      const c = curChar(), ch = curChapter();
      chapterEnding = false;
      const world = $("#world");
      const tod = TOD[S.chapterIdx];
      const stageEl = $("#stage"); if(stageEl) stageEl.dataset.tod = tod.id;
      const todEl = $("#stage-tod"); if(todEl){ todEl.innerHTML = '<i></i>' + tod.label; todEl.classList.add('show'); }
      const vietnamRoute = ["hcm", "thd", "hbt", "qt", "ltk"].includes(c.id);
      const paris = c.id === "hcm" && ch.place.includes("Paris");
      const illustrated = vietnamRoute && ["lang", "song", "nui", "thanh", "chien"].includes(ch.scene);
      const wfEl = $("#worldFar");
      if(wfEl){
        if(illustrated){
          const art = document.createElement("img");
          art.className = "chapter-panorama";
          art.alt = "";
          art.src = "assets/scenes/" + (paris ? "paris.svg" : ch.scene + ".webp");
          wfEl.replaceChildren(art);
        }else{
          wfEl.innerHTML = sceneFarSVG(ch.scene, S.chapterIdx, tod.id);
        }
      }
      const plEl = $("#stage-place"); if(plEl) plEl.textContent = "Chương " + (S.chapterIdx+1) + ": " + ch.title + " — " + ch.place + (ageLabel(c, S.chapterIdx) ? " • Nhân vật " + ageLabel(c, S.chapterIdx) : "");
      let html = sceneSVG(paris ? "ville" : ch.scene, S.chapterIdx, illustrated) + trailSVG();
      for(let i=0;i<3;i++){
        const st = S.gatesDone[i] ? "done" : (i === S.gatesDone.filter(Boolean).length ? "active" : "locked");
        const badge = st==="done" ? "✓" : (st==="active" ? "?" : LOCK_SVG);
        html += '<div class="gate '+st+'" id="gate-'+i+'" data-type="'+i+'" style="left:'+GATE_X[i]+'px">'+gateSVG(i)
          + (st==="active" ? '<span class="gmarker"></span>' : '')
          + '<span class="badge">'+badge+'</span><span class="gname">'+GATE_NAMES[i]+'</span></div>';
      }
      const allDone = S.gatesDone.every(Boolean);
      html += '<div class="gate exitgate'+(allDone?" open":"")+'" id="gate-exit" data-type="exit" style="left:'+EXIT_X+'px">'+gateSVG("exit")
        + (allDone ? '<span class="gmarker"></span>' : '')
        + '<span class="badge">'+(allDone?"»":LOCK_SVG)+'</span><span class="gname">Cổng Thoát</span></div>';
      html += '<div class="player" id="player"><span class="figwrap" id="figwrap">'+figureHTML(c, stageLook(c, S.chapterIdx))+'</span><span class="pname">'+CHAR_LABEL[c.id]+'</span></div>';
      world.innerHTML = html;
      sprKey = ""; sprRow = 0; sprFrame = 0; sprAcc = 0; acting = false;
      setSprite(0, 0);
      const doneCount = S.gatesDone.filter(Boolean).length;
      playerX = doneCount===0 ? 60 : Math.max(60, GATE_X[doneCount-1] + 130);
      if(allDone) playerX = Math.max(60, GATE_X[2] + 130);
      updatePlayer(0);
      renderHUD();
      updateBanner();
    }
    function updateBanner(){
      const b = $("#stage-banner"); if(!b) return;
      if(S.gatesDone.every(Boolean)){ b.textContent = "Ba cổng đã mở — hãy đi tới Cổng Thoát ở cuối đường!"; b.classList.add("show"); }
      else b.classList.remove("show");
    }
    function refreshGateStates(){
      const doneCount = S.gatesDone.filter(Boolean).length;
      const setMarker = (el, on)=>{
        const mk = el.querySelector(".gmarker");
        if(on && !mk){ const sp = document.createElement("span"); sp.className = "gmarker"; el.insertBefore(sp, el.querySelector(".badge")); }
        if(!on && mk) mk.remove();
      };
      for(let i=0;i<3;i++){
        const el = $("#gate-"+i); if(!el) continue;
        const st = S.gatesDone[i] ? "done" : (i === doneCount ? "active" : "locked");
        el.className = "gate " + st;
        el.querySelector(".badge").innerHTML = st==="done" ? "✓" : (st==="active" ? "?" : LOCK_SVG);
        setMarker(el, st==="active");
      }
      const ex = $("#gate-exit");
      if(ex){ const open = S.gatesDone.every(Boolean); ex.classList.toggle("open", open); ex.querySelector(".badge").innerHTML = open ? "»" : LOCK_SVG; setMarker(ex, open); }
      const tr = $("#world .trail");
      if(tr){ const tmp = document.createElement("div"); tmp.innerHTML = trailSVG(); tr.replaceWith(tmp.firstChild); }
      updateBanner();
    }
    function updatePlayer(dt){
      const stage = $("#stage"), player = $("#player"); if(!player) return;
      player.style.left = Math.round(playerX) + "px";
      const fw = $("#figwrap"); if(fw) fw.parentElement.classList.toggle("flip", facing<0);
      const p = $("#player"); p.classList.toggle("walking", dt>0 && (keys.left || keys.right));
      const sw = stage.clientWidth;
      camX = Math.round(clamp(playerX - sw/2, 0, Math.max(0, WORLD_W - sw)));
      $("#world").style.transform = "translateX(" + (-camX) + "px)";
      const wfLayer = $("#worldFar"); if(wfLayer) wfLayer.style.transform = "translateX(" + (-Math.round(camX*0.35)) + "px)";
      // gợi ý mở cổng
      const next = S.gatesDone.filter(Boolean).length;
      let near = false;
      if(next < 3 && Math.abs(playerX - GATE_X[next]) < 78) near = true;
      $("#prompt").classList.toggle("show", near && !modalOpen);
      // chỉ hướng khi cổng mục tiêu đang nằm ngoài khung hình
      const ptr = $("#gate-pointer");
      if(ptr){
        const tX = next < 3 ? GATE_X[next] : EXIT_X;
        const tName = next < 3 ? GATE_NAMES[next] : "Cổng Thoát";
        const sx = tX - camX;
        if(!modalOpen && !chapterEnding && sx < 24){
          ptr.textContent = "◀ " + tName; ptr.className = "gate-pointer show left";
        } else if(!modalOpen && !chapterEnding && sx > sw - 24){
          ptr.textContent = tName + " ▶"; ptr.className = "gate-pointer show right";
        } else {
          ptr.className = "gate-pointer";
        }
      }
      // tới cổng thoát
      if(next === 3 && !chapterEnding && Math.abs(playerX - EXIT_X) < 66){ completeChapter(); }
    }
    /* ---------- Hoạt họa sprite 3 hàng × 4 frame ---------- */
    function setSprite(row, frame){
      if(!S) return;
      const key = S.charId + ":" + S.chapterIdx + ":" + row + ":" + (row === 1 ? frame : 0);
      if(key === sprKey) return;
      sprKey = key;
      const p = $("#player");
      const strip = p && p.querySelector(".walk-frames");
      if(strip && row === 1) strip.style.backgroundPositionX = (frame * 100 / 7) + "%";
      if(p){ p.classList.toggle("st-run", row === 1); p.classList.toggle("st-act", row === 2); }
    }
    function tickSprite(distance){
      if(acting || !S) return;
      sprRow = distance && !modalOpen ? 1 : 0;
      // One full gait cycle per 112 pixels travelled.
      sprAcc = sprRow ? (sprAcc + distance) % 112 : 0;
      setSprite(sprRow, REDUCED_MOTION ? 0 : Math.floor(sprAcc / 14));
    }
    function startLoop(){
      stopLoop();
      let last = performance.now();
      const step = (now)=>{
        const dt = Math.min(0.05, (now-last)/1000); last = now;
        const previousX = playerX;
        if(!modalOpen && $("#screen-game").classList.contains("active")){
          const sp = 255;
          if(keys.left){ playerX -= sp*dt; facing = -1; }
          if(keys.right){ playerX += sp*dt; facing = 1; }
          playerX = clamp(playerX, 46, WORLD_W - 40);
          updatePlayer(dt);
        }
        if($("#screen-game").classList.contains("active")) tickSprite(Math.abs(playerX - previousX));
        rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);
    }
    function stopLoop(){ if(rafId) cancelAnimationFrame(rafId); rafId = null; }

    /* ---------- Điều khiển ---------- */
    window.addEventListener("keydown", (e)=>{
      if(!$("#screen-game").classList.contains("active")) return;
      const k = e.key.toLowerCase();
      if(k === "a" || k === "arrowleft"){ keys.left = true; e.preventDefault(); }
      if(k === "d" || k === "arrowright"){ keys.right = true; e.preventDefault(); }
      if((k === "e" || k === "enter") && !modalOpen){ tryOpenGate(); }
    });
    window.addEventListener("keyup", (e)=>{
      const k = e.key.toLowerCase();
      if(k === "a" || k === "arrowleft") keys.left = false;
      if(k === "d" || k === "arrowright") keys.right = false;
    });
    function bindHold(id, key){
      const el = $(id);
      const on = (e)=>{ e.preventDefault(); keys[key] = true; };
      const off = ()=>{ keys[key] = false; };
      el.addEventListener("pointerdown", on);
      el.addEventListener("pointerup", off); el.addEventListener("pointerleave", off); el.addEventListener("pointercancel", off);
    }
    bindHold("#btn-left","left"); bindHold("#btn-right","right");
    $("#btn-answer").addEventListener("click", tryOpenGate);
    $("#btn-answer2").addEventListener("click", tryOpenGate);

    /* ---------- Modal ---------- */
    function openModal(html){
      modalOpen = true;
      $("#modal").innerHTML = html;
      $("#overlay").classList.add("show");
      $("#prompt").classList.remove("show");
    }
    function closeModal(){
      modalOpen = false;
      $("#overlay").classList.remove("show");
      $("#modal").innerHTML = "";
    }
    function openConfirm(title, msg, onYes){
      openModal('<span class="kicker">Xác nhận</span><h3>'+title+'</h3><p>'+msg+'</p>'
        + '<div class="foot"><button class="btn" id="cf-no">Hủy bỏ</button><button class="btn primary" id="cf-yes">Đồng ý</button></div>');
      $("#cf-no").addEventListener("click", closeModal);
      $("#cf-yes").addEventListener("click", ()=>{ closeModal(); onYes(); });
    }
    function openChapterIntro(){
      const c = curChar(), ch = curChapter();
      const lkI = stageLook(c, S.chapterIdx);
      const ex = extraOf(c.id, S.chapterIdx);
      let recap = "";
      if(S.chapterIdx > 0){
        const prev = c.chapters[S.chapterIdx-1];
        const prevDec = (S.decisions || [])[S.chapterIdx-1];
        recap = '<div class="recap-box"><b>Tóm tắt tập trước — '+prev.title+':</b> '+prev.summary
          + (prevDec ? '<br/><b>Dư âm quyết định của bạn:</b> “'+prevDec.t+'” — lựa chọn ấy vẫn còn vang vọng trong chặng đường sắp tới.' : '')
          + '</div>';
      }
      openModal('<div class="dlg-flex">'+portraitSVG(c, lkI, 0, 1, 'intro-port')
        + '<div class="dlg-main"><span class="kicker">Tập '+(S.chapterIdx+1)+' / 5 — '+ch.era+'</span>'
        + '<h3>'+ch.title+'</h3>'
        + '<p><b>Địa danh:</b> '+ch.place+(lkI.label ? ' &nbsp;•&nbsp; <b>Độ tuổi nhân vật:</b> '+lkI.label : '')+' &nbsp;•&nbsp; <b>Kỷ vật chờ mở:</b> '+ch.artifact+'</p>'
        + '<div class="ep-meta"><span class="ep-chip">Thời lượng: khoảng 5–10 phút</span><span class="ep-chip">3 cổng: Quyết Định • Tri Thức • Đổi Vận</span><span class="ep-chip">Khung giờ trong chương: '+TOD[S.chapterIdx].label+'</span><span class="ep-chip">Dừng bất cứ lúc nào — tiến độ tự lưu</span></div>'
        + '</div></div>'
        + recap
        + '<p>'+ch.summary+'</p>'
        + (ex.daily ? '<div class="daily-box"><span class="db-lab">Khoảnh khắc đời thường</span>'+ex.daily+'</div>' : '')
        + '<p class="youare">'+ch.youare+'</p>'
        + '<div class="foot"><button class="btn primary" id="intro-go">Bắt đầu đi bộ →</button></div>');
      $("#intro-go").addEventListener("click", closeModal);
    }

    /* ---------- Mở cổng ---------- */
    function tryOpenGate(){
      if(acting || modalOpen || !S) return;
      const next = S.gatesDone.filter(Boolean).length;
      if(next >= 3) return;
      if(Math.abs(playerX - GATE_X[next]) >= 78) return;
      // Hàng 3 của sprite: nhân vật vung vũ khí / vật phẩm đặc trưng đủ 4 frame rồi mới mở cổng
      acting = true; sprRow = 2; setSprite(2, 0);
      let f = 0;
      const iv = setInterval(()=>{
        f++;
        if(f < 4){ setSprite(2, f); }
        else { clearInterval(iv); acting = false; sprRow = 0; sprFrame = 0; sprAcc = 0; setSprite(0, 0); openGateNow(); }
      }, REDUCED_MOTION ? 30 : 120);
    }
    function openGateNow(){
      const next = S.gatesDone.filter(Boolean).length;
      if(next >= 3) return;
      if(Math.abs(playerX - GATE_X[next]) >= 78) return;
      if(next === 0) openDecisionGate();
      else if(next === 1) openQuizGate(1);
      else openQuizGate(2);
    }
    function floatScore(txt){
      const stage = $("#stage"); if(!stage) return;
      const d = document.createElement("div");
      d.className = "float-score"; d.textContent = txt;
      d.style.left = clamp(playerX - camX - 20, 10, stage.clientWidth - 90) + "px";
      d.style.top = "120px";
      stage.appendChild(d);
      setTimeout(()=>d.remove(), 1250);
    }
    function deltaChips(d){
      return '<div class="delta-list">' + STAT_KEYS.filter(k=>d[k]).map(k=>{
        const v = d[k];
        return '<span class="delta '+(v>0?'up':'down')+'">'+STAT_NAMES[k]+' '+(v>0?'+':'')+v+'</span>';
      }).join("") + '</div>';
    }
    function gateDoneContinue(extraHtml){
      return '<div class="foot"><button class="btn primary" id="gate-next">Tiếp tục hành trình →</button></div>';
    }
    function finishGate(){
      closeModal();
      const idx = S.gatesDone.filter(Boolean).length;
      S.gatesDone[idx] = true;
      trackEvent("mo_cong");
      refreshGateStates(); renderHUD(); save();
    }
    function openDecisionGate(){
      const ch = curChapter(), g = ch.g1;
      openModal('<div class="dlg-flex">'+portraitSVG(curChar(), stageLook(curChar(), S.chapterIdx), 0, 0, 'dec-port')
        + '<div class="dlg-main"><span class="kicker k-red">Cổng 1 — Quyết Định</span><h3>Ngã rẽ lịch sử</h3>'
        + '<p class="ink">'+g.q+'</p></div></div>'
        + '<div class="preview-stats" id="pv">' + STAT_KEYS.map(k=>barHTML(k, S.stats[k])).join("") + '</div>'
        + '<div class="pv-delta" id="pv-delta">Di chuột hoặc chạm vào một lựa chọn để xem trước 4 chỉ số sẽ thay đổi thế nào. Vạch đỏ trên thanh là vùng nguy hiểm.</div>'
        + '<div class="choices">' + g.choices.map((c2,i)=>'<button class="choice" data-i="'+i+'">'+c2.t+warnChips(c2.d, S.stats)+'</button>').join("") + '</div>'
        + '<div class="feedback" id="fb"></div><div id="gate-foot"></div>');
      const pvSet = (d)=>{
        $("#modal").querySelectorAll("#pv .stat").forEach(st=>{
          const k = st.querySelector("i").dataset.k;
          const v = clamp(S.stats[k] + (d && d[k] ? d[k] : 0), 0, 100);
          st.querySelector("i").style.width = v + "%";
          st.querySelector(".bv").textContent = v;
        });
        $("#pv-delta").innerHTML = d ? ('<b>Nếu chọn:</b> ' + deltaChips(d)) : 'Di chuột hoặc chạm vào một lựa chọn để xem trước 4 chỉ số sẽ thay đổi thế nào. Vạch đỏ trên thanh là vùng nguy hiểm.';
      };
      $("#modal").querySelectorAll(".choice").forEach(btn=>{
        const c2 = g.choices[parseInt(btn.dataset.i,10)];
        btn.addEventListener("mouseenter", ()=>pvSet(c2.d));
        btn.addEventListener("focus", ()=>pvSet(c2.d));
        btn.addEventListener("mouseleave", ()=>pvSet(null));
        btn.addEventListener("click", ()=>{
          STAT_KEYS.forEach(k=>{ if(c2.d[k]) S.stats[k] = clamp(S.stats[k] + c2.d[k], 0, 100); });
          if(!Array.isArray(S.decisions)) S.decisions = [];
          S.decisions[S.chapterIdx] = { t:c2.t, r:c2.r };
          $("#modal").querySelectorAll(".choice").forEach(b=>b.disabled = true);
          btn.classList.add("right");
          pvSet(null);
          STAT_KEYS.forEach(k=>{
            const st = $("#modal").querySelector('#pv i[data-k="'+k+'"]');
            if(st){ st.style.width = S.stats[k] + "%"; st.closest(".stat").querySelector(".bv").textContent = S.stats[k]; }
          });
          $("#pv-delta").innerHTML = "";
          const fb = $("#fb");
          fb.className = "feedback resultbox show";
          fb.innerHTML = '<b>Hậu quả:</b> ' + c2.r + deltaChips(c2.d);
          $("#gate-foot").innerHTML = gateDoneContinue();
          $("#gate-next").addEventListener("click", ()=>{
            const incKey = pendingIncidentKey();
            if(incKey){ showIncident(incKey, finishGate); } else { finishGate(); }
          });
          renderHUD(); save();
        });
      });
    }
    function openQuizGate(kind){
      const ch = curChapter();
      const g = kind === 1 ? ch.g2 : ch.g3;
      const maxPts = kind === 1 ? 100 : 200, secondPts = kind === 1 ? 60 : 120;
      let attempts = 0, hintUsed = false;
      const head = '<div class="dlg-flex">' + portraitSVG(curChar(), stageLook(curChar(), S.chapterIdx), 0, 0, 'quiz-port')
        + '<div class="dlg-main">'
        + (kind === 1
          ? '<span class="kicker k-blue">Cổng 2 — Tri Thức</span><h3>Câu hỏi lịch sử</h3><p class="ink">'+g.q+'</p>'
          : '<span class="kicker">Cổng 3 — Đổi Vận</span><h3>Nhìn từ phía bên kia</h3><p class="youare">'+g.role+'</p><p class="ink">'+g.q+'</p>')
        + '</div></div>';
      openModal(head
        + '<div class="hint-row"><button class="btn small" id="btn-hint">Xem gợi ý</button><span class="hnote">Dùng gợi ý: điểm thưởng giảm xuống mức chọn lại ('+secondPts+' điểm). Trả lời sai không bị phạt tiến trình — cứ chọn lại thoải mái.</span></div>'
        + '<div class="choices">' + g.opts.map((o,i)=>'<button class="choice" data-i="'+i+'">'+o+'</button>').join("") + '</div>'
        + '<div class="feedback" id="fb"></div><div id="gate-foot"></div>');
      $("#btn-hint").addEventListener("click", ()=>{
        if(hintUsed) return;
        hintUsed = true;
        $("#btn-hint").disabled = true;
        const fb = $("#fb");
        fb.className = "feedback hintbox show";
        fb.innerHTML = '<b>Gợi ý:</b> ' + g.hint;
      });
      $("#modal").querySelectorAll(".choice").forEach(btn=>btn.addEventListener("click", ()=>{
        const i = parseInt(btn.dataset.i, 10);
        const fb = $("#fb");
        if(i === g.a){
          const pts = (attempts === 0 && !hintUsed) ? maxPts : secondPts;
          S.score += pts;
          btn.classList.add("right");
          swapPortrait('quiz-port', curChar(), stageLook(curChar(), S.chapterIdx), 0, 3);
          $("#modal").querySelectorAll(".choice").forEach(b=>b.disabled = true);
          const hb = $("#btn-hint"); if(hb) hb.disabled = true;
          fb.className = "feedback resultbox show";
          fb.innerHTML = '<span class="fact-tag fact">Sự thật lịch sử</span><b>Chính xác! +' + pts + ' điểm.</b><br/>' + g.exp;
          $("#gate-foot").innerHTML = gateDoneContinue();
          $("#gate-next").addEventListener("click", finishGate);
          floatScore("+" + pts);
          renderHUD(); save();
        } else {
          attempts++;
          btn.classList.add("wrong"); btn.disabled = true;
          fb.className = "feedback hintbox show";
          fb.innerHTML = '<b>Chưa đúng — không sao cả.</b> Vĩ nhân cũng từng vấp ngã, và câu chuyện không bao giờ dừng lại vì một lần chọn sai. Hãy chọn lại!<br/>Gợi ý: ' + g.hint;
        }
      }));
    }

    /* ---------- Hoàn thành chương & kết thúc ---------- */
    function completeChapter(){
      chapterEnding = true;
      const ch = curChapter(), c = curChar();
      const isNew = !S.artifacts.includes(S.chapterIdx);
      if(isNew) S.artifacts.push(S.chapterIdx);
      S.gatesDone = [true,true,true];
      save(); renderHUD();
      const last = S.chapterIdx === 4;
      const ex = extraOf(c.id, S.chapterIdx);
      recordGallery(c.id, (g)=>{ if(S.artifacts.length > g.artifacts) g.artifacts = S.artifacts.length; });
      openModal('<div class="artifact-reveal"><div class="aseal">'+sealSVG()+'</div>'
        + '<span class="kicker">Hoàn thành tập '+(S.chapterIdx+1)+'</span>'
        + '<h3>'+(isNew ? 'Bạn nhận được kỷ vật: ' + ch.artifact : 'Chương hoàn thành!')+'</h3>'
        + '<p>'+(isNew ? 'Kỷ vật thứ ' + S.artifacts.length + ' trong bộ sưu tập của ' + c.name + ' đã được mở khóa.' : 'Kỷ vật của chương này đã có trong bộ sưu tập của bạn.') + '<br/>Điểm hiện tại: <b>' + S.score + '</b></p></div>'
        + (ex.fact ? '<div class="fact-box"><span class="fact-tag fact">Sự thật lịch sử</span><b>Bạn có biết?</b> ' + ex.fact + '</div>' : '')
        + (!last && ex.hook ? '<div class="hook-box"><b>Tập sau — ' + c.chapters[S.chapterIdx+1].title + ':</b> ' + ex.hook + '</div>' : '')
        + '<div class="foot">'
        + (last
            ? '<button class="btn primary" id="cc-ending">Xem kết thúc của số phận này →</button>'
            : '<button class="btn" id="cc-list">Về danh sách chương</button><button class="btn primary" id="cc-next">Sang chương '+(S.chapterIdx+2)+' →</button>')
        + '</div>');
      if(last){
        $("#cc-ending").addEventListener("click", ()=>{ closeModal(); showEnding(); });
      } else {
        $("#cc-next").addEventListener("click", ()=>{
          S.chapterIdx += 1; S.gatesDone = [false,false,false]; save();
          closeModal(); buildStage(); openChapterIntro();
        });
        $("#cc-list").addEventListener("click", ()=>{ closeModal(); renderDetail(S.charId); showScreen("detail"); });
      }
    }
    function topStatKey(){
      let best = "tri";
      STAT_KEYS.forEach(k=>{ if(S.stats[k] > S.stats[best]) best = k; });
      return best;
    }
    function showEnding(){
      const c = curChar();
      const key = topStatKey();
      const end = c.endings[key];
      trackEvent("ket_thuc");
      const alt = ALT_ENDINGS[c.id];
      const artNames = S.artifacts.map(i=>c.chapters[i].artifact);
      recordGallery(c.id, (g)=>{
        if(!g.endings.includes(key)) g.endings.push(key);
        if(S.artifacts.length > g.artifacts) g.artifacts = S.artifacts.length;
      });
      const tl = (S.decisions || []).map((d,i)=>{
        if(!d) return "";
        return '<div class="tl-item"><span class="tl-chap">Chương '+(i+1)+' — '+c.chapters[i].title+'</span>'
          + '<p><b>Quyết định của bạn:</b> '+d.t+'</p><p class="tl-r">'+d.r+'</p></div>';
      }).join("");
      $("#ending-box").innerHTML =
        '<div class="ending-card"><div class="seal">'+sealSVG()+'</div>'
        + '<div style="display:flex;justify-content:center;margin:2px 0 4px">'+portraitSVG(c, stageLook(c, S.chapterIdx), 0, 3)+'</div>'
        + '<span class="title-of">Hành trình của '+c.name+' khép lại</span>'
        + '<div style="margin-top:10px"><span class="fact-tag fact">Sự thật lịch sử — kết thúc đi theo hành trình có thật</span></div>'
        + '<h2>'+end.title+'</h2>'
        + '<p class="etext">'+end.text+'</p>'
        + '<div class="end-total">Tổng điểm: '+S.score+' &nbsp;•&nbsp; Kỷ vật: '+S.artifacts.length+'/5</div>'
        + endingProgressHTML()
        + lockedEndingsHTML(c, key)
        + '<div class="end-stats">' + STAT_KEYS.map(k=>barHTML(k, S.stats[k])).join("") + '</div>'
        + '<p style="color:var(--ink-soft)">Bộ kỷ vật: '+(artNames.length ? artNames.join(" • ") : "chưa có")+'</p>'
        + (tl ? '<div class="timeline"><h4>Dòng thời gian cuộc đời — những quyết định của bạn</h4>' + tl + '</div>' : '')
        + incidentsHTML()
        + '<div class="home-actions">'
        + '<button class="btn gold" id="end-alt">Xem kết thúc giả định: “'+alt.title+'”</button>'
        + '</div>'
        + '<div class="alt-box" id="alt-box"><span class="fact-tag hypo">Giả định — điều này KHÔNG xảy ra trong lịch sử</span>'
        + '<h4>'+alt.title+'</h4><p>'+alt.text+'</p><p class="truth"><b>Sự thật lịch sử:</b> '+alt.truth+'</p></div>'
        + '<div class="home-actions">'
        + '<button class="btn primary" id="end-replay">Chơi lại nhân vật này</button>'
        + '<button class="btn" id="end-change">Đổi nhân vật</button>'
        + '<button class="btn" id="end-museum">Bảo tàng vĩ nhân</button>'
        + '<button class="btn gold" id="end-share">Chia sẻ kết quả</button>'
        + '<button class="btn gold" id="end-copy">Sao chép thẻ kết quả</button>'
        + '<button class="btn gold" id="end-card">Tải thẻ kết thúc (PNG)</button>'
        + '</div><p class="copy-note" id="copy-note"></p>'
        + '<p style="font-size:13px;color:var(--ink-soft)">Mẹo: chỉ số cao nhất quyết định kết thúc — hãy chơi lại với những lựa chọn khác ở Cổng Quyết Định để mở các kết thúc còn lại của '+c.name+'. Bạn nhận ending nào? Hãy chia sẻ thẻ kết thúc của mình!</p>'
        + '</div>';
      showScreen("ending");
      $("#end-alt").addEventListener("click", ()=>{
        const box = $("#alt-box");
        const show = !box.classList.contains("show");
        box.classList.toggle("show", show);
        $("#end-alt").textContent = show ? "Ẩn kết thúc giả định" : ('Xem kết thúc giả định: “'+alt.title+'”');
        if(show) recordGallery(c.id, (g)=>{ g.alt = true; });
      });
      $("#end-replay").addEventListener("click", ()=>{ const id = S.charId; S = newRun(id, "story", 0); save(); enterStage(true); });
      $("#end-change").addEventListener("click", ()=>{ renderChars(); showScreen("chars"); });
      $("#end-museum").addEventListener("click", ()=>{ renderMuseum(); showScreen("museum"); });
      $("#end-card").addEventListener("click", ()=>downloadShareCard(c, end));
      $("#end-share").addEventListener("click", ()=>{
        const txt = shareTextForEnding(c, end, key, artNames);
        const url = deepLinkFor(c.id, key);
        trackEvent("chia_se");
        if(navigator.share){
          navigator.share({ title:"Số Phận Vĩ Nhân — " + c.name, text:txt, url:url }).catch(()=>{});
        } else if(navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(txt + "\n" + url).then(()=>{ $("#copy-note").textContent = "Thiết bị này không có nút chia sẻ — đã sao chép thẻ kết quả kèm link, hãy dán để chia sẻ!"; }).catch(()=>fallbackCopy(txt + "\n" + url, ()=>{ $("#copy-note").textContent = "Đã sao chép thẻ kết quả kèm link — hãy dán để chia sẻ với bạn bè!"; }));
        } else {
          fallbackCopy(txt + "\n" + url, ()=>{ $("#copy-note").textContent = "Đã sao chép thẻ kết quả kèm link — hãy dán để chia sẻ với bạn bè!"; });
        }
      });
      $("#end-copy").addEventListener("click", ()=>{
        const txt = shareTextForEnding(c, end, key, artNames) + "\nChơi tại: " + deepLinkFor(c.id, key);
        const done = ()=>{ trackEvent("chia_se"); $("#copy-note").textContent = "Đã sao chép thẻ kết quả — hãy dán để chia sẻ với bạn bè!"; };
        if(navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(txt).then(done).catch(()=>fallbackCopy(txt, done));
        } else fallbackCopy(txt, done);
      });
    }

    /* ---------- Thẻ kết thúc dạng ảnh PNG để chia sẻ ---------- */
    function downloadShareCard(c, end){
      trackEvent("tai_the_png");
      try{
        const W = 1200, H = 630;
        const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
        const x = cv.getContext("2d");
        const grad = x.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, c.color); grad.addColorStop(1, c.color2);
        x.fillStyle = grad; x.fillRect(0, 0, W, H);
        x.strokeStyle = "#d9ab3c"; x.lineWidth = 10; x.strokeRect(18, 18, W-36, H-36);
        x.strokeStyle = "rgba(217,171,60,.55)"; x.lineWidth = 3; x.strokeRect(36, 36, W-72, H-72);
        x.fillStyle = "#e8d194"; x.font = "700 30px 'Be Vietnam Pro', sans-serif";
        x.fillText("SỐ PHẬN VĨ NHÂN", 70, 100);
        x.fillStyle = "#fdf6e3"; x.font = "700 58px 'Be Vietnam Pro', sans-serif";
        x.fillText(c.name, 70, 172);
        x.fillStyle = "#eec95f"; x.font = "700 46px 'Be Vietnam Pro', sans-serif";
        x.fillText("“" + end.title + "”", 70, 248);
        x.font = "400 25px 'Be Vietnam Pro', sans-serif"; x.fillStyle = "#f0e6cf";
        const quote = end.text.split(". ")[0] + ".";
        const words = quote.split(" "); let line = "", ly = 310;
        words.forEach(w=>{
          const t = line ? line + " " + w : w;
          if(x.measureText(t).width > 700 && line){ x.fillText(line, 70, ly); ly += 36; line = w; } else line = t;
        });
        if(line) x.fillText(line, 70, ly);
        x.font = "700 27px 'Be Vietnam Pro', sans-serif"; x.fillStyle = "#fdf6e3";
        x.fillText("Tổng điểm: " + S.score + "   •   Kỷ vật: " + S.artifacts.length + "/5", 70, 520);
        x.font = "400 24px 'Be Vietnam Pro', sans-serif"; x.fillStyle = "#e8d194";
        x.fillText("Trí Tuệ " + S.stats.tri + "  •  Dũng Khí " + S.stats.dung + "  •  Nhân Tâm " + S.stats.nhan + "  •  Vận Mệnh " + S.stats.van, 70, 562);
        const finish = ()=>{
          const a = document.createElement("a");
          a.download = "the-ket-thuc-" + c.id + ".png";
          a.href = cv.toDataURL("image/png");
          a.click();
          const n = $("#copy-note"); if(n) n.textContent = "Đã tải thẻ kết thúc PNG — hãy chia sẻ và hỏi bạn bè: “Bạn nhận ending nào?”";
        };
        const img = new Image();
        img.onload = ()=>{ try{ const ih = 280, iw = ih * (img.naturalWidth || 96) / (img.naturalHeight || 120); x.drawImage(img, W - 80 - iw, 170, iw, ih); }catch(e){} finish(); };
        img.onerror = finish;
        // Thẻ kết thúc dùng chính mô hình pixel của nhân vật
        if(CHAR_CUT[c.id]) img.src = stageLook(c, c.chapters.length - 1).art || CHAR_CUT[c.id];
        else img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(spriteSVG(c, 0, 1, [96, 120], "", stageLook(c, 4)));
      }catch(e){
        const n = $("#copy-note"); if(n) n.textContent = "Không tạo được ảnh thẻ trên thiết bị này — bạn hãy dùng nút Sao chép thẻ kết quả nhé.";
      }
    }
    function fallbackCopy(txt, done){
      const ta = document.createElement("textarea");
      ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try{ document.execCommand("copy"); done(); }catch(e){ $("#copy-note").textContent = "Không sao chép tự động được — bạn hãy chụp màn hình thẻ kết quả này nhé."; }
      ta.remove();
    }

    /* ============================================================
       NHÓM CẢI THIỆN VÒNG LẶP (theo nghiên cứu thị trường 10/12/2026)
       A1 analytics ẩn danh trên máy • A2 thẻ chia sẻ + deep link
       A4 biến cố khi chỉ số chạm vùng biên • A5 tiến độ tổng
       B1 "Sử hôm nay" 1 câu/ngày + streak — tất cả không cần server:
       chỉ đếm sự kiện và lưu tiến độ ngay trên thiết bị này.
       ============================================================ */

    /* ---------- A1: Nhật ký sự kiện ẩn danh, chỉ lưu trên máy này ---------- */
    const EVENTS_KEY = "sophanvinhan_events_v1";
    const EVENT_LABELS = {
      chon_nhanvat:"Lượt chọn nhân vật", mo_cong:"Lượt qua cổng", ket_thuc:"Lượt tới kết thúc",
      tai_the_png:"Lượt tải thẻ kết thúc PNG", chia_se:"Lượt chia sẻ / sao chép thẻ kết quả",
      su_hom_nay:"Ngày đã trả lời Sử hôm nay", bien_co:"Lượt gặp biến cố giữa đường"
    };
    function loadEvents(){ try{ return JSON.parse(localStorage.getItem(EVENTS_KEY)) || {}; }catch(e){ return {}; } }
    function trackEvent(name){
      try{
        const ev = loadEvents();
        ev[name] = (ev[name] || 0) + 1;
        localStorage.setItem(EVENTS_KEY, JSON.stringify(ev));
      }catch(e){}
    }
    function eventsPanelHTML(){
      const ev = loadEvents();
      const rows = Object.keys(EVENT_LABELS).map(k=>'<div class="evt-row"><span>'+EVENT_LABELS[k]+'</span><b>'+(ev[k] || 0)+'</b></div>').join("");
      return '<article class="museum-card evt-card"><div class="mhead"><div><h3>Nhật ký chơi trên máy này</h3>'
        + '<span class="myrs">Số đếm sự kiện ẩn danh — chỉ lưu trên thiết bị này để bạn tự xem mình hay rớt ở đâu</span></div></div>'
        + '<div class="evt-rows">'+rows+'</div></article>';
    }

    /* ---------- A2: Thẻ kết quả chia sẻ + deep link ?nv=&kt= ---------- */
    const GAME_URL = "https://sophanvinhan.vercel.app";
    function deepLinkFor(charId, endKey){ return GAME_URL + "/?nv=" + charId + (endKey ? "&kt=" + endKey : ""); }
    function shareTextForEnding(c, end, key, artNames){
      const t = galleryTotals();
      return "🏛 Số Phận Vĩ Nhân — " + c.name + "\nDanh hiệu: " + end.title
        + "\nTổng điểm: " + S.score
        + "\nTrí Tuệ " + S.stats.tri + " • Dũng Khí " + S.stats.dung + " • Nhân Tâm " + S.stats.nhan + " • Vận Mệnh " + S.stats.van
        + "\nKỷ vật: " + S.artifacts.length + "/5 (" + artNames.join(", ") + ")"
        + "\nTiến độ chung: " + t.arts + "/25 kỷ vật • " + t.ends + "/20 kết thúc";
    }
    function copyTextWithFallback(txt, doneMsg){
      const done = ()=>{ const n = $("#copy-note"); if(n) n.textContent = doneMsg; };
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(done).catch(()=>fallbackCopy(txt, done));
      } else fallbackCopy(txt, done);
    }

    /* ---------- A5: Tiến độ tổng ở màn kết thúc + kết thúc còn khóa ---------- */
    function endingProgressHTML(){
      const t = galleryTotals();
      return '<p class="end-progress">Tiến độ chung của bạn: <b>' + t.arts + '/25</b> kỷ vật &nbsp;•&nbsp; <b>' + t.ends + '/20</b> kết thúc theo chỉ số &nbsp;•&nbsp; <b>' + t.alts + '/5</b> kết thúc giả định</p>';
    }
    function lockedEndingsHTML(c, gotKey){
      const locked = STAT_KEYS.filter(k=>k !== gotKey);
      if(!locked.length) return "";
      return '<div class="locked-ends"><h4>Kết thúc còn khóa của ' + c.name + '</h4>'
        + locked.map(k=>'<span class="end-chip locked">' + c.endings[k].title + ' — gợi ý: cần ' + STAT_NAMES[k] + ' cao nhất</span>').join("")
        + '<p>Chơi lại và dồn lựa chọn ở Cổng Quyết Định theo hướng chỉ số gợi ý để mở các kết thúc này.</p></div>';
    }
    function incidentsHTML(){
      if(!S || !S.incidents) return "";
      const keys = Object.keys(S.incidents).filter(k=>S.incidents[k] && INCIDENTS[k]);
      if(!keys.length) return "";
      return '<div class="locked-ends"><h4>Biến cố đã gặp trong đời này</h4>'
        + keys.map(k=>'<span class="end-chip alt">' + INCIDENTS[k].title + '</span>').join("") + '</div>';
    }

    /* ---------- A4: Biến cố khi chỉ số chạm vùng biên ----------
       Với dữ liệu cộng/trừ hiện tại, sau 5 quyết định một chỉ số chỉ có thể
       dao động khoảng 38–95 (đã kiểm chứng bằng cách tính mọi đường chọn),
       nên "chạm biên" được tính theo vùng biên đạt được: ≥85 (quá tải) hoặc
       ≤45 (suy kiệt). Mỗi chỉ số chỉ kích hoạt 1 lần trong 1 lượt chơi.
       Biến cố không kết thúc game: người chơi chọn cách ứng biến để kéo
       chỉ số về vùng giữa — luôn có đường cứu vãn. */
    const INCIDENT_HI = 85, INCIDENT_LO = 45;
    const INCIDENTS = {
      tri_hi:{ stat:"tri", side:"hi", title:"Tiếng đồn “biết tuốt”",
        text:"Tin đồn lan xa rằng {name} tính toán mọi đường đi nước bước, không việc gì qua được mắt. Người người tìm đến xin chỉ lối, kẻ gian lại bắt đầu dè chừng và tung tin thất thiệt. Trí tuệ thành gánh nặng khi ai cũng trông chờ một mình bạn quyết thay.",
        choices:[
          { t:"Chia sẻ điều mình biết, dạy lại cho những người xung quanh.", d:{tri:-5, nhan:5}, r:"Bạn biến trí tuệ của một người thành sức mạnh của nhiều người. Tiếng đồn dịu lại, và bạn có thêm những người đồng hành đáng tin." },
          { t:"Giữ kín kiến thức làm vốn riêng, chỉ nói khi thật cần.", d:{van:4, nhan:-4}, r:"Bạn giữ được sự chủ động, nhưng khoảng cách với mọi người quanh mình cũng xa thêm một chút." } ] },
      tri_lo:{ stat:"tri", side:"lo", title:"Những điều chưa tỏ",
        text:"Có những việc {name} chưa hiểu thấu: tin tức đến chậm, người xung quanh mỗi người nói một khác. Quyết định trong sương mù dễ sai đường, và sai lầm lúc này phải trả giá bằng thời gian quý báu.",
        choices:[
          { t:"Dừng lại học hỏi: hỏi người đi trước, đọc thêm, nghe cho hết.", d:{tri:6, dung:-2}, r:"Chậm lại một bước để nhìn rõ cả con đường. Điều chưa tỏ dần sáng ra, và bạn tránh được một nước đi vội." },
          { t:"Vẫn tiến lên, dựa vào kinh nghiệm và trực giác đã có.", d:{dung:4, van:2}, r:"Bạn không để sự chưa tỏ làm chùn bước. Trực giác dẫn bạn qua đoạn khó, dù trong lòng vẫn biết mình cần học thêm nhiều." } ] },
      dung_hi:{ stat:"dung", side:"hi", title:"Tiếng đồn liều lĩnh",
        text:"Chuyện {name} dám làm những việc người khác không dám đã thành giai thoại. Kẻ thù dè chừng, nhưng người thân lo lắng: liều lĩnh mãi, có ngày vận may không còn đứng về phía mình.",
        choices:[
          { t:"Biết dừng đúng lúc, giữ sức và giữ người cho việc lớn hơn.", d:{dung:-5, tri:4}, r:"Bạn học được bài học khó nhất của người dũng cảm: thắng được chính cơn hăng của mình. Uy danh không giảm, mà còn thêm phần chín chắn." },
          { t:"Để tiếng đồn lan xa — uy danh cũng là một thứ vũ khí.", d:{van:5, nhan:-3}, r:"Tiếng tăm đi trước mở ra vài cánh cửa bất ngờ, nhưng cũng khiến vài người gần gũi cảm thấy bất an thay bạn." } ] },
      dung_lo:{ stat:"dung", side:"lo", title:"Những đêm dài lo lắng",
        text:"Áp lực dồn dập khiến {name} có những đêm trằn trọc. Không ai thấy, nhưng chính bạn biết rõ: nếu cứ gồng mãi, một ngày ý chí sẽ mòn trước khi việc lớn thành.",
        choices:[
          { t:"Tìm về bên người thân, chia sẻ nỗi lo để lấy lại tinh thần.", d:{dung:6, nhan:2}, r:"Một bữa cơm ấm, một lời động viên đúng lúc. Bạn đứng dậy với đôi chân vững hơn — lòng dũng cảm cũng cần được nuôi dưỡng." },
          { t:"Giấu nỗi lo vào trong, lặng lẽ làm tròn phần việc của mình.", d:{nhan:4, dung:2}, r:"Bạn không để ai phải lo thay. Sự bền bỉ lặng lẽ ấy khiến những người tinh ý càng thêm kính trọng bạn." } ] },
      nhan_hi:{ stat:"nhan", side:"hi", title:"Ôm hết việc của thiên hạ",
        text:"Ai khó cũng tìm đến {name}, việc gì bạn cũng nhận phần thiệt về mình. Lòng tốt không giới hạn khiến bạn kiệt sức dần, và những việc lớn cần đến bạn nhất lại đang chờ trong mỏi mệt.",
        choices:[
          { t:"Học cách chia việc và nhờ cậy người khác cùng gánh.", d:{nhan:-5, tri:4}, r:"Bạn nhận ra: giúp người bền lâu phải bắt đầu từ việc giữ mình. Việc chung từ đó có thêm nhiều bàn tay cùng làm." },
          { t:"Tiếp tục gánh hết — không nỡ từ chối bất cứ ai.", d:{dung:3, van:-3}, r:"Bạn chọn con đường nặng nhất. Người đời nhớ ơn bạn, nhưng vận may dường như cũng phải chia phần cho quá nhiều người." } ] },
      nhan_lo:{ stat:"nhan", side:"lo", title:"Lòng người xa cách",
        text:"Những quyết định cứng rắn liên tiếp khiến người xung quanh bắt đầu giữ khoảng cách với {name}. Việc vẫn chạy, nhưng những lời thật lòng ngày một ít đi — và một mình thì không ai đi được đường dài.",
        choices:[
          { t:"Chủ động quay lại giúp một người từng bị mình bỏ qua.", d:{nhan:6, van:2}, r:"Một việc tử tế đúng lúc làm ấm lại những mối quan hệ tưởng đã nguội. Lòng người, một khi đã quay về, là vốn quý nhất." },
          { t:"Cho rằng thời thế buộc phải cứng rắn, việc lớn lên trên hết.", d:{dung:4, nhan:-2}, r:"Bạn giữ vững con đường đã chọn. Sự cứng rắn giúp việc thành, nhưng cái giá là thêm vài ánh mắt lặng lẽ quay đi." } ] },
      van_hi:{ stat:"van", side:"hi", title:"Thời cơ dồn dập",
        text:"Vận may đang đứng về phía {name}: cơ hội đến dồn dập, việc gì cũng như có người mở đường. Nhưng thời cơ quá nhiều cũng là cái bẫy — ôm hết mọi thứ, có khi mất cả những gì đang chắc trong tay.",
        choices:[
          { t:"Chọn lọc thời cơ, chỉ nắm lấy cơ hội xứng đáng nhất.", d:{van:-5, tri:4}, r:"Bạn để vài cơ hội trôi qua trong tiếc nuối của người khác — và giữ vững được cơ đồ cho thời cơ lớn nhất. Biết bỏ cũng là một loại khôn ngoan." },
          { t:"Nắm hết mọi cơ hội, chấp nhận đánh đổi sự yên ổn.", d:{dung:4, nhan:-3}, r:"Bạn lao vào mọi cánh cửa đang mở. Được nhiều, mất cũng không ít — nhưng đời người mấy khi có hai lần vận hội như thế." } ] },
      van_lo:{ stat:"van", side:"lo", title:"Những ngày không thuận",
        text:"Dạo này việc gì đến tay {name} cũng trắc trở: thư đến chậm, người hẹn không tới, kế hoạch vừa định đã đổi. Vận mệnh như đang thử thách xem bạn có đủ kiên nhẫn để đi tiếp hay không.",
        choices:[
          { t:"Kiên nhẫn chờ thời, giữ vững căn cơ thay vì liều lĩnh.", d:{van:6, tri:2}, r:"Bạn lùi một bước để giữ toàn cục. Thời gian sau này sẽ chứng minh: chờ đúng lúc cũng là một nước đi của người thắng." },
          { t:"Đổi hướng đi, tìm vận may trên một con đường khác.", d:{dung:3, van:2}, r:"Bạn không chịu ngồi yên chờ vận rủi qua đi. Con đường mới gập ghềnh, nhưng ít nhất bạn đang tự tay xoay chuyển số phận mình." } ] }
    };
    function pendingIncidentKey(){
      if(!S || !S.incidents) return null;
      const order = STAT_KEYS.slice();
      for(const k of order){
        if(S.stats[k] >= INCIDENT_HI && !S.incidents[k + "_hi"]) return k + "_hi";
        if(S.stats[k] <= INCIDENT_LO && !S.incidents[k + "_lo"]) return k + "_lo";
      }
      return null;
    }
    function showIncident(incKey, done){
      const inc = INCIDENTS[incKey];
      if(!inc){ done(); return; }
      S.incidents[incKey] = true;
      trackEvent("bien_co");
      save();
      const c = curChar();
      const statName = STAT_NAMES[inc.stat];
      openModal('<span class="kicker">Biến cố giữa đường — ' + statName + ' chạm vùng biên (' + S.stats[inc.stat] + ')</span>'
        + '<h3>' + inc.title + '</h3>'
        + '<p class="ink">' + inc.text.replace(/\{name\}/g, c.name) + '</p>'
        + '<p>Biến cố không kết thúc hành trình — cách bạn ứng biến sẽ kéo ' + statName + ' về vùng giữa, hoặc đánh đổi lấy một chỉ số khác.</p>'
        + '<div class="choices">' + inc.choices.map((ch2,i)=>'<button class="choice" data-i="'+i+'">'+ch2.t+'</button>').join("") + '</div>'
        + '<div class="feedback" id="fb"></div><div id="gate-foot"></div>');
      $("#modal").querySelectorAll(".choice").forEach(btn=>btn.addEventListener("click", ()=>{
        const ch2 = inc.choices[parseInt(btn.dataset.i, 10)];
        STAT_KEYS.forEach(k=>{ if(ch2.d[k]) S.stats[k] = clamp(S.stats[k] + ch2.d[k], 0, 100); });
        $("#modal").querySelectorAll(".choice").forEach(b=>b.disabled = true);
        btn.classList.add("right");
        const fb = $("#fb");
        fb.className = "feedback resultbox show";
        fb.innerHTML = '<b>Ứng biến:</b> ' + ch2.r + deltaChips(ch2.d);
        $("#gate-foot").innerHTML = gateDoneContinue();
        $("#gate-next").addEventListener("click", done);
        renderHUD(); save();
      }));
    }

    /* ---------- B1: Sử hôm nay — 1 câu/ngày, cùng câu cho mọi người ---------- */
    const DAILY_KEY = "sophanvinhan_daily_v1";
    function dailyBank(){
      const bank = [];
      CHARACTERS.forEach(c=>c.chapters.forEach((ch, ci)=>{
        bank.push({ charId:c.id, charName:c.name, chap:(ci+1), chapTitle:ch.title, kind:"Tri Thức", q:ch.g2.q, opts:ch.g2.opts, a:ch.g2.a, hint:ch.g2.hint, exp:ch.g2.exp });
        bank.push({ charId:c.id, charName:c.name, chap:(ci+1), chapTitle:ch.title, kind:"Đổi Vận", role:ch.g3.role, q:ch.g3.q, opts:ch.g3.opts, a:ch.g3.a, hint:ch.g3.hint, exp:ch.g3.exp });
      }));
      return bank;
    }
    function todayStr(d){
      const dd = d || new Date();
      return dd.getFullYear() + "-" + String(dd.getMonth()+1).padStart(2,"0") + "-" + String(dd.getDate()).padStart(2,"0");
    }
    function dailyIndex(){
      const now = new Date();
      const days = Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 86400000);
      const len = dailyBank().length;
      return ((days % len) + len) % len;
    }
    function loadDaily(){ try{ return JSON.parse(localStorage.getItem(DAILY_KEY)) || { lastDate:"", streak:0, total:0, correct:null }; }catch(e){ return { lastDate:"", streak:0, total:0, correct:null }; } }
    function saveDaily(d){ try{ localStorage.setItem(DAILY_KEY, JSON.stringify(d)); }catch(e){} }
    function dailyDoneToday(){ return loadDaily().lastDate === todayStr(); }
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
      const item = dailyBank()[dailyIndex()];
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
    