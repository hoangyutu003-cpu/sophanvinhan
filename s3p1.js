

    /* 25 đối thủ pixel vẽ gốc: mỗi chương một tướng, phái đoàn, đoàn quân hoặc
       thử thách riêng. Các mảnh dựng hình dùng chung nét pixel, nhưng trang phục,
       binh khí, cờ hiệu, phương tiện và bố cục của từng đối thủ đều khác nhau. */
    function foeSVG(art){
      const R = (x,y,w,h,f)=>'<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"/>';
      const P = (p,f,s,w)=>'<polygon points="' + p + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"' : '') + '/>';
      const L = (d,c,w)=>'<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="square"/>';
      const C = (x,y,r,f,s,w)=>'<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 2.5) + '"' : '') + '/>';
      const E = (x,y,rx,ry,f,s)=>'<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="2.5"' : '') + '/>';
      const G = (x,y,s,body)=>'<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + body + '</g>';
      const ink = "#1d1026", wood = "#4a2a0e", gold = "#d9ab3c", pale = "#fff0c2";

      function flag(x,y,h,w,c,mark,dir){
        dir = dir || 1;
        return R(x,y,4,h,"#2e1808") + C(x+2,y-2,4,gold,ink,1.5)
          + P((x+4) + "," + (y+3) + " " + (x+4+dir*w) + "," + (y+11) + " " + (x+4+dir*w*.82) + "," + (y+19) + " " + (x+4+dir*w) + "," + (y+27) + " " + (x+4) + "," + (y+31), c, ink, 2)
          + C(x+4+dir*w*.36,y+17,6.5,mark || pale,ink,1.5) + R(x+2+dir*w*.36,y+15,4,4,ink);
      }
      function standard(x,y,h,c,mark){
        return R(x,y,4,h,"#2e1808") + L("M" + (x-17) + " " + (y+5) + " L" + (x+21) + " " + (y+5), gold, 4)
          + P((x-15) + "," + (y+7) + " " + (x+19) + "," + (y+7) + " " + (x+19) + "," + (y+58) + " " + (x+2) + "," + (y+48) + " " + (x-15) + "," + (y+58), c, ink, 2.5)
          + R(x-11,y+11,26,4,gold)
          + P((x+2) + "," + (y+19) + " " + (x+13) + "," + (y+30) + " " + (x+2) + "," + (y+41) + " " + (x-9) + "," + (y+30), "none", mark || pale, 4)
          + C(x+2,y+30,4,mark || pale);
      }
      function hat(kind,c,trim,plume){
        c = c || "#374151"; trim = trim || gold; plume = plume || "#c22a2a";
        if(kind === "mongol") return P("25,20 29,7 35,3 45,3 52,8 54,20 49,24 30,24",c,ink,2.5)
          + R(24,18,8,23,"#6e4a2f") + R(47,18,8,23,"#54351f") + R(29,5,21,6,"#8a6a4a")
          + R(37,-5,5,10,plume) + C(39,-6,5,plume,ink,1.5) + R(30,20,19,4,trim);
        if(kind === "yuan") return P("26,21 39,1 53,21",c,ink,2.5) + R(24,19,31,6,"#222b3a")
          + P("25,23 31,23 29,43 23,39",c,ink,2) + P("48,23 54,23 56,39 50,43",c,ink,2)
          + P("39,1 58,-7 51,5 62,7 42,10",plume,ink,2) + C(39,14,4,trim,ink,1.5);
        if(kind === "han") return P("26,20 29,8 36,4 45,4 52,9 54,20",c,ink,2.5)
          + R(24,18,31,6,"#1c2433") + R(23,22,7,18,c) + R(49,22,7,18,c)
          + P("39,4 35,-12 43,-12 42,4",plume,ink,2) + R(31,10,17,4,trim);
        if(kind === "official") return R(28,7,23,15,"#171321") + R(25,19,29,6,"#171321")
          + P("28,12 5,5 8,18 28,20","#241b33",ink,2) + P("51,12 74,5 71,18 51,20","#241b33",ink,2)
          + R(34,2,11,7,trim) + C(39,13,4,trim,ink,1.5);
        if(kind === "qing") return E(39,17,19,8,"#20242c",ink) + P("27,16 31,5 48,5 52,16",c,ink,2.5)
          + R(29,13,21,5,plume) + C(39,3,5,trim,ink,1.5) + L("M52 20 C62 38 58 58 63 76","#171321",5)
          + R(60,74,7,10,"#171321");
        if(kind === "cham") return P("26,20 28,6 34,14 39,-4 44,14 51,5 53,20",gold,"#6e4d08",2.5)
          + R(25,18,29,7,"#b8861f") + C(39,12,5,"#c22a2a",ink,1.5)
          + R(24,23,5,14,gold) + R(50,23,5,14,gold);
        if(kind === "song") return P("26,20 30,7 39,3 49,7 53,20",c,ink,2.5) + R(24,18,31,6,"#1d2738")
          + P("28,12 8,0 13,17 28,20",c,ink,2) + P("51,12 71,0 66,17 51,20",c,ink,2)
          + P("39,3 35,-11 44,-11 42,3",plume,ink,2) + C(39,13,4,trim,ink,1.5);
        if(kind === "mandarin") return R(28,8,23,14,"#1b1526") + R(25,19,29,6,"#1b1526")
          + P("28,13 2,20 7,29 28,22","#2a2138",ink,2) + P("51,13 77,20 72,29 51,22","#2a2138",ink,2)
          + R(33,3,13,7,trim) + C(39,14,4,"#c22a2a",ink,1.5);
        if(kind === "khan") return P("26,20 29,8 36,5 48,7 54,13 52,21","#1b1526",ink,2.5)
          + R(28,12,24,4,"#332845") + R(31,6,18,4,"#241b33") + P("51,10 63,16 52,22","#1b1526",ink,2);
        if(kind === "siam") return P("26,21 32,8 39,-8 47,8 53,21",gold,"#6e4d08",2.5)
          + R(24,19,31,6,"#9c6d14") + C(39,13,5,"#2477c9",ink,1.5) + P("25,23 31,23 29,40 23,36",gold,ink,2)
          + P("48,23 54,23 56,36 50,40",gold,ink,2);
        if(kind === "pith") return E(39,19,22,7,"#d8c493",ink) + P("28,18 31,6 48,6 52,18","#e7d7a8",ink,2.5)
          + R(29,14,21,5,"#8a6d3a") + R(37,2,5,6,"#c9b078");
        if(kind === "japanese") return P("27,19 30,7 49,7 53,19","#5c5a3d",ink,2.5)
          + P("25,19 45,19 40,25 20,24","#3f3d2a",ink,2) + R(29,15,21,4,"#3f3d2a")
          + P("39,8 41,12 45,12 42,15 43,19 39,16 35,19 36,15 33,12 37,12",gold);
        if(kind === "kepi") return R(28,6,23,15,"#22355c") + R(25,18,29,5,"#16233e")
          + P("27,21 45,21 40,27 20,26","#171321",ink,2) + R(28,10,23,4,"#c22a2a") + C(39,16,3.5,gold);
        if(kind === "hair") return P("28,18 30,7 38,4 49,7 52,18 46,14 38,16 31,13","#2a201c",ink,2);
        return "";
      }
      function person(x,y,s,o){
        o = o || {};
        const cloth = o.cloth || "#374151", dark = o.dark || "#1f2735", trim = o.trim || gold;
        const skin = o.skin || "#e8b07d", armor = o.armor || null, w = o.weapon || "";
        let b = "";
        if(w === "spear") b += L("M12 8 L12 114","#5d3418",5) + P("12,-8 18,10 12,16 6,10","#e9f1fc",ink,2)
          + P("12,14 30,20 12,30",o.plume || "#c22a2a",ink,2);
        if(w === "staff") b += L("M11 18 L11 114","#5d3418",5) + C(11,14,6,gold,ink,2);
        if(w === "bow") b += L("M18 24 C-4 42 -4 76 18 94","#6e421f",5) + L("M18 24 L18 94","#e8d9b0",2)
          + L("M18 59 L48 59","#8a5a2b",3) + P("48,59 38,54 38,64","#e9f1fc",ink,1.5);
        b += P("24,80 37,80 35,110 23,110",dark,ink,2.5) + P("42,80 55,80 58,110 45,110",dark,ink,2.5)
          + P("18,108 37,108 37,116 14,116","#24150c",ink,2) + P("43,108 62,108 66,116 43,116","#24150c",ink,2)
          + P("22,36 57,36 65,94 49,94 39,76 29,94 13,94",cloth,ink,3)
          + P("39,36 57,36 65,94 49,94 39,76","rgba(0,0,0,.18)")
          + P("30,36 39,48 49,36 54,36 39,56 24,36",o.collar || pale,ink,2)
          + R(20,68,39,8,dark) + R(35,68,10,8,trim) + R(38,70,4,4,ink);
        if(armor){
          b += P("23,39 56,39 59,70 20,70",armor,ink,3)
            + L("M22 48 L57 48 M21 57 L58 57 M20 66 L59 66","rgba(10,8,24,.55)",3)
            + L("M31 40 L30 69 M39 40 L39 69 M48 40 L49 69","rgba(255,240,194,.35)",2)
            + C(39,53,7,"none",trim,3) + R(36,50,6,6,trim)
            + P("12,43 27,36 30,50 15,57",armor,ink,2.5) + P("52,36 68,43 65,57 50,50",armor,ink,2.5);
        } else {
          b += L("M39 52 L39 92",trim,3) + C(39,61,6,"none",trim,3)
            + R(27,78,25,4,trim) + R(31,85,17,3,trim);
        }
        if(o.sash) b += P("24,42 33,38 58,72 50,78",o.sash,ink,2);
        b += P("24,42 7,57 13,69 29,58",cloth,ink,2.5) + P("55,42 72,57 66,69 50,58",cloth,ink,2.5)
          + R(8,64,9,10,skin) + R(62,64,9,10,skin)
          + R(34,32,11,9,skin) + R(29,14,21,24,skin) + R(43,14,7,24,"rgba(120,64,32,.22)")
          + R(26,24,4,8,skin) + R(49,24,4,8,skin)
          + R(31,23,6,3,ink) + R(43,23,6,3,ink) + R(33,27,3,3,ink) + R(45,27,3,3,ink)
          + L("M39 27 L37 32 L41 32","#b97a4e",2) + R(35,35,9,3,"#7c3f2a");
        if(o.beard) b += P("30,32 49,32 46,50 39,56 33,50",o.beard,ink,2) + R(35,34,10,4,skin);
        if(o.mustache) b += P("31,34 39,31 48,34 45,39 39,37 34,39",o.mustache,ink,1.5);
        b += hat(o.hat || "hair", o.hatColor, trim, o.plume);
        if(w === "sword") b += P("14,68 -20,38 -13,31 20,59","#e9f1fc",ink,2.5)
          + L("M8 61 L20 73",gold,6) + L("M14 67 L24 78","#4a2a0e",6) + C(25,79,4,"#c22a2a",ink,1.5);
        if(w === "saber") b += '<path d="M16 68 C-8 58 -20 38 -16 20 L-7 22 C-8 42 2 55 20 59 Z" fill="#e9f1fc" stroke="' + ink + '" stroke-width="2.5"/>'
          + L("M12 62 L24 74",gold,6) + L("M17 68 L28 79","#4a2a0e",6);
        if(w === "rifle") b += L("M2 82 L62 46","#2b2118",7) + L("M48 54 L78 36","#596273",4)
          + P("0,78 16,70 20,84 4,92","#6e421f",ink,2) + R(34,62,6,12,"#374151");
        if(w === "scroll") b += R(-2,58,48,15,"#f3e3bd") + R(-6,55,7,21,"#7c1f1b") + R(43,55,7,21,"#7c1f1b")
          + L("M5 64 L36 64 M5 69 L29 69","#5b4a68",2.5) + R(31,66,8,8,"#c22a2a");
        if(w === "book") b += P("39,62 14,55 8,60 8,86 16,82 39,88 62,82 70,86 70,60 64,55","#7c1f1b",ink,2.5)
          + P("39,60 18,54 13,58 13,81 20,78 39,83","#fff6da",ink,2)
          + P("39,60 60,54 65,58 65,81 58,78 39,83","#f3e3bd",ink,2)
          + L("M18 64 L34 67 M18 71 L34 74 M45 67 L61 64 M45 74 L61 71","#5b7ba8",2.5);
        if(w === "fan") b += P("14,68 -8,38 8,30 18,42 30,34 28,62","#f3e3bd",ink,2.5)
          + L("M14 68 L0 38 M14 68 L14 36 M14 68 L27 40","#8a6d3a",2);
        if(o.shield) b += P("58,48 82,42 86,72 72,92 56,78",o.shield,ink,3) + C(71,66,10,"none",trim,4) + R(68,63,6,6,trim);
        return G(x,y,s,b);
      }
      function troops(list,o){
        return list.map((p,i)=>person(p[0],p[1],p[2] || .62,Object.assign({},o,{ weapon:(o.weapons || ["spear"])[i % (o.weapons || ["spear"]).length] }))).join("");
      }
      function cannon(x,y,s,c){
        return G(x,y,s,
          P("8,34 76,22 82,34 18,48",c || "#374151",ink,3) + R(0,30,18,17,"#222b3a")
          + R(68,20,10,20,"#222b3a") + P("34,42 72,42 92,72 78,76 52,54 30,76 18,70","#6e421f",ink,2.5)
          + C(38,66,19,"#5d3418",ink,3) + C(38,66,7,gold,ink,2)
          + L("M38 47 L38 85 M19 66 L57 66 M25 53 L51 79 M51 53 L25 79","#2e1808",3));
      }
      function fort(x,y,w,h,wall,dark,roof,flagC){
        const tw = Math.round(w*.2);
        let b = R(x+tw*.55,y+28,w-tw*1.1,h-28,wall)
          + L("M" + (x+tw*.55) + " " + (y+58) + " L" + (x+w-tw*.55) + " " + (y+58) + " M" + (x+tw*.55) + " " + (y+88) + " L" + (x+w-tw*.55) + " " + (y+88), dark, 3)
          + R(x,y+16,tw,h-16,wall) + R(x+w-tw,y+16,tw,h-16,wall);
        [x,x+w-tw].forEach(tx=>{
          for(let i=0;i<3;i++) b += R(tx+i*(tw/3),y+4,tw/3-4,16,wall);
          b += R(tx+tw*.34,y+34,tw*.3,20,"#ffd873") + R(tx+tw*.34,y+72,tw*.3,16,ink);
        });
        b += P((x+w*.3) + "," + (y+32) + " " + (x+w*.5) + "," + (y+8) + " " + (x+w*.7) + "," + (y+32), roof, ink, 3)
          + R(x+w*.37,y+26,w*.26,18,"#7c4a26")
          + '<path d="M' + (x+w*.4) + ' ' + (y+h) + ' L' + (x+w*.4) + ' ' + (y+h-42) + ' A' + (w*.1) + ' ' + (w*.1) + ' 0 0 1 ' + (x+w*.6) + ' ' + (y+h-42) + ' L' + (x+w*.6) + ' ' + (y+h) + ' Z" fill="#1c1024" stroke="' + gold + '" stroke-width="3"/>'
          + L("M" + (x+w*.47) + " " + (y+h) + " L" + (x+w*.47) + " " + (y+h-48) + " M" + (x+w*.53) + " " + (y+h) + " L" + (x+w*.53) + " " + (y+h-48), "#5d3418", 4)
          + flag(x+w*.5-2,y-24,38,42,flagC || "#c22a2a",pale,1);
        return b;
      }
      function palace(x,y,w,h,roof,wall,trim){
        let b = R(x+12,y+34,w-24,h-34,wall)
          + P(x + "," + (y+38) + " " + (x+w*.18) + "," + (y+16) + " " + (x+w*.5) + "," + (y+6) + " " + (x+w*.82) + "," + (y+16) + " " + (x+w) + "," + (y+38) + " " + (x+w-14) + "," + (y+38) + " " + (x+w*.5) + "," + (y+20) + " " + (x+14) + "," + (y+38), roof, ink, 3)
          + P((x+w*.24) + "," + (y+14) + " " + (x+w*.5) + "," + (y-4) + " " + (x+w*.76) + "," + (y+14) + " " + (x+w*.68) + "," + (y+14) + " " + (x+w*.5) + "," + (y+4) + " " + (x+w*.32) + "," + (y+14), roof, ink, 2.5)
          + R(x+8,y+36,w-16,9,trim || gold);
        for(let i=0;i<6;i++) b += R(x+18+i*((w-42)/5),y+45,8,h-45,"#6e421f");
        b += R(x+w*.39,y+h-58,w*.22,58,"#2a1408") + R(x+w*.43,y+h-54,w*.14,54,"#7c1f1b")
          + C(x+w*.5,y+h-28,7,"none",gold,3)
          + R(x+w*.16,y+58,w*.15,28,"#ffd873") + R(x+w*.69,y+58,w*.15,28,"#ffd873")
          + L("M" + (x+w*.16) + " " + (y+72) + " L" + (x+w*.31) + " " + (y+72) + " M" + (x+w*.69) + " " + (y+72) + " L" + (x+w*.84) + " " + (y+72), wood, 3);
        return b;
      }
      function sacks(x,y,n){
        let b = "";
        for(let i=0;i<(n || 3);i++){
          const sx = x + (i%3)*30, sy = y - Math.floor(i/3)*24;
          b += P(sx + "," + (sy+28) + " " + (sx+4) + "," + (sy+8) + " " + (sx+12) + "," + sy + " " + (sx+20) + "," + (sy+8) + " " + (sx+27) + "," + (sy+28), i%2 ? "#c9a86a" : "#d8bd82", ink, 2.5)
            + R(sx+8,sy+5,12,5,"#8a6d3a") + L("M" + (sx+7) + " " + (sy+18) + " L" + (sx+21) + " " + (sy+18), "#9c7c46", 3);
        }
        return b;
      }
      function desk(x,y,w){
        return R(x,y,w,10,"#6e421f") + R(x+6,y+10,9,38,wood) + R(x+w-15,y+10,9,38,wood)
          + R(x+4,y+34,w-8,6,"#5d3418") + R(x,y-4,w,5,"#8a5a2b");
      }
      function openBook(x,y,w,h,cover){
        const m = x+w/2;
        return P(m + "," + (y+8) + " " + (x+12) + "," + y + " " + x + "," + (y+6) + " " + x + "," + (y+h) + " " + (x+14) + "," + (y+h-5) + " " + m + "," + (y+h+3) + " " + (x+w-14) + "," + (y+h-5) + " " + (x+w) + "," + (y+h) + " " + (x+w) + "," + (y+6) + " " + (x+w-12) + "," + y, cover || "#7c1f1b", ink, 3)
          + P(m + "," + (y+5) + " " + (x+16) + "," + (y-2) + " " + (x+7) + "," + (y+3) + " " + (x+7) + "," + (y+h-6) + " " + (x+18) + "," + (y+h-10) + " " + m + "," + (y+h-3), "#fff6da", ink, 2)
          + P(m + "," + (y+5) + " " + (x+w-16) + "," + (y-2) + " " + (x+w-7) + "," + (y+3) + " " + (x+w-7) + "," + (y+h-6) + " " + (x+w-18) + "," + (y+h-10) + " " + m + "," + (y+h-3), "#f3e3bd", ink, 2)
          + L("M" + m + " " + (y+5) + " L" + m + " " + (y+h-3), "#b08a2e", 3)
          + L("M" + (x+16) + " " + (y+14) + " L" + (m-10) + " " + (y+17) + " M" + (x+16) + " " + (y+25) + " L" + (m-10) + " " + (y+28) + " M" + (x+16) + " " + (y+36) + " L" + (m-16) + " " + (y+39) + " M" + (m+10) + " " + (y+17) + " L" + (x+w-16) + " " + (y+14) + " M" + (m+10) + " " + (y+28) + " L" + (x+w-16) + " " + (y+25) + " M" + (m+16) + " " + (y+39) + " L" + (x+w-16) + " " + (y+36), "#5b7ba8", 3);
      }
      function scroll(x,y,w,h,lines,seal){
        let b = R(x,y,w,h,"#f3e3bd") + R(x-9,y-5,13,h+10,"#7c1f1b") + R(x+w-4,y-5,13,h+10,"#7c1f1b")
          + C(x-2,y-8,7,gold,ink,2) + C(x+w+2,y-8,7,gold,ink,2)
          + C(x-2,y+h+8,7,gold,ink,2) + C(x+w+2,y+h+8,7,gold,ink,2);
        (lines || []).forEach((n,i)=>{ b += R(x+16,y+13+i*13,Math.min(n,w-32),5,"#33415e"); });
        if(seal) b += R(x+w-34,y+h-30,20,20,"#c22a2a") + L("M" + (x+w-29) + " " + (y+h-23) + " L" + (x+w-19) + " " + (y+h-23) + " M" + (x+w-29) + " " + (y+h-17) + " L" + (x+w-22) + " " + (y+h-17), pale, 2.5);
        return b;
      }
      function candle(x,y){
        return R(x,y+24,12,34,"#c22a2a") + R(x-5,y+56,22,6,gold)
          + P((x+6) + "," + y + " " + (x+15) + "," + (y+14) + " " + (x+10) + "," + (y+25) + " " + (x+2) + "," + (y+25) + " " + (x-2) + "," + (y+13), "#ffb03a", "#b85e08", 2)
          + C(x+6,y+16,5,"#fff0c2");
      }
      function horse(x,y,s,c,trim){
        return G(x,y,s,
          P("132,38 164,28 156,54 174,64 142,76 128,60","#24150c",ink,2.5)
          + P("44,40 74,30 128,32 142,48 134,72 58,76 38,62",c,ink,3.5)
          + P("52,44 30,12 12,16 30,58 46,68",c,ink,3)
          + P("32,8 8,14 0,30 10,40 30,34 40,20",c,ink,3)
          + P("28,10 24,-6 36,2 38,14",c,ink,2.5) + P("38,12 42,-4 50,6 46,18",c,ink,2.5)
          + P("38,14 52,34 46,58 30,42 28,20","#24150c")
          + R(18,22,5,5,ink) + R(4,32,10,5,"#3a2418") + L("M12 36 L48 58","#7c1f1b",4)
          + P("50,70 66,70 62,118 48,118",c,ink,3) + P("72,74 88,74 96,118 82,118",c,ink,3)
          + P("112,72 128,72 124,118 110,118",c,ink,3) + P("130,66 144,60 154,118 140,118",c,ink,3)
          + R(46,114,18,7,ink) + R(80,114,18,7,ink) + R(108,114,18,7,ink) + R(138,114,18,7,ink)
          + R(70,24,46,18,"#7c1f1b") + R(77,17,32,11,trim || gold)
          + P("70,42 116,42 108,72 78,72","#9e2b25",ink,2.5) + C(93,57,9,"none",gold,3)
          + L("M70 48 L116 48",gold,3));
      }
      function junk(x,y,s,hull,sail,flagC,eyes){
        let b = L("M112 2 L112 88 M58 20 L58 88 M168 16 L168 88","#2e1808",5)
          + P("116,8 164,18 158,64 116,70",sail,ink,2.5) + P("108,12 70,22 74,62 108,68","#dcc794",ink,2.5)
          + P("172,22 208,30 202,68 172,72",sail,ink,2.5) + P("54,26 24,34 28,70 54,74","#dcc794",ink,2.5)
          + L("M116 24 L162 32 M116 40 L160 46 M116 55 L159 59 M108 28 L72 36 M108 45 L73 51 M172 38 L206 44 M172 54 L204 58","#a88a55",2.5)
          + C(139,40,11,"none",flagC,4)
          + flag(110,-4,24,38,flagC,pale,1) + flag(166,10,20,30,flagC,pale,1)
          + R(82,64,66,30,"#7c4a26") + P("74,66 115,48 156,66","#7c1f1b",ink,3)
          + R(94,74,10,12,"#ffd873") + R(128,74,10,12,"#ffd873") + R(109,72,13,22,ink)
          + P("8,94 222,94 198,138 48,138",hull,ink,4)
          + P("8,94 0,68 20,56 32,88","#6e421f",ink,3) + P("222,94 234,64 212,50 202,88","#6e421f",ink,3)
          + R(8,90,214,8,flagC) + L("M18 108 L212 108 M34 124 L200 124","#2e1808",3.5);
        [50,90,130,170].forEach(cx=>{ b += C(cx,116,9,"#22355c",gold,2.5) + C(cx,116,3,"#ffd873"); });
        if(eyes) b += E(28,104,13,7,pale,ink) + C(25,104,4,ink) + E(202,104,13,7,pale,ink) + C(205,104,4,ink);
        b += L("M4 148 L42 148 M60 153 L108 153 M128 148 L178 148 M194 153 L232 153","rgba(190,230,255,.9)",4);
        return G(x,y,s,b);
      }
      function waves(y,c){
        return L("M4 " + y + " L42 " + y + " M60 " + (y+6) + " L112 " + (y+6) + " M132 " + y + " L184 " + y + " M200 " + (y+6) + " L236 " + (y+6), c || "rgba(190,230,255,.9)", 4);
      }

      const scenes = {
        "nghe-tax": ()=>{
          return palace(58,8,176,92,"#5d3a16","rgba(74,52,34,.92)",gold)
            + R(18,92,104,10,wood) + C(38,122,20,"#6e421f",ink,3) + C(96,122,20,"#6e421f",ink,3)
            + L("M38 102 L38 142 M18 122 L58 122 M96 102 L96 142 M76 122 L116 122","#2e1808",3)
            + sacks(20,58,6) + L("M118 96 L158 82","#5d3418",6)
            + person(132,28,1.02,{ cloth:"#22355c", dark:"#16233e", hat:"khan", weapon:"scroll", mustache:"#24150c", trim:gold })
            + person(196,52,.76,{ cloth:"#5d4a2f", dark:"#332716", hat:"khan", weapon:"staff", trim:"#c9a86a" })
            + R(8,34,12,74,wood) + R(2,28,58,24,"#f3e3bd") + L("M10 37 L50 37 M10 45 L42 45","#33415e",3);
        },
        "steamship": ()=>{
          let b = L("M42 12 L42 88 M196 8 L196 88","#2e1808",4)
            + L("M42 16 L118 42 M196 12 L126 42 M42 30 L8 82 M196 26 L232 80","rgba(30,20,40,.75)",2)
            + flag(194,2,22,34,"#22355c",pale,-1)
            + R(92,18,24,58,"#2b2f38") + R(88,12,32,12,"#171321") + R(92,30,24,8,"#c22a2a")
            + C(82,6,10,"rgba(235,240,255,.9)") + C(62,12,13,"rgba(220,228,245,.82)") + C(38,20,10,"rgba(205,216,238,.72)")
            + R(62,66,116,28,"#e8e0cc") + R(58,62,124,7,"#7c1f1b")
            + R(76,48,72,20,"#f3ead2") + R(72,44,80,6,"#374151");
          for(let i=0;i<7;i++) b += R(82+i*10,53,6,9,"#22355c");
          for(let i=0;i<9;i++) b += C(72+i*13,80,4,"#ffd873",ink,1.5);
          b += P("6,94 234,94 214,136 42,136 18,118","#20242c",ink,4)
            + R(6,90,228,8,"#7c1f1b") + L("M24 112 L218 112","#596273",3)
            + P("214,94 238,78 234,94","#374151",ink,2.5) + R(126,34,34,14,"#f3e3bd")
            + L("M131 39 L155 39 M131 44 L149 44","#33415e",2)
            + person(150,42,.48,{ cloth:"#e8e0cc", dark:"#374151", hat:"hair", trim:"#8a6d3a" })
            + waves(144);
          return b;
        },
        "versailles": ()=>{
          let b = R(18,4,204,104,"rgba(58,42,82,.88)") + R(18,4,204,8,gold);
          [34,82,142,190].forEach(x=>{ b += R(x,18,28,66,"#bde4ff") + R(x,18,28,66,"rgba(34,53,92,.25)")
            + L("M" + (x+14) + " 18 L" + (x+14) + " 84 M" + x + " 50 L" + (x+28) + " 50", gold, 3); });
          b += L("M120 0 L120 22","#d9ab3c",4) + C(120,30,10,gold,ink,2)
            + L("M120 28 L88 42 M120 28 L152 42 M120 32 L98 50 M120 32 L142 50",gold,3);
          [88,98,120,142,152].forEach((x,i)=>{ b += C(x,i===2?42:48,6,"#ffe9b0"); });
          b += person(28,38,.72,{ cloth:"#20242c", dark:"#14171e", hat:"hair", collar:pale, trim:"#8f9bb8", mustache:"#4a3428" })
            + person(88,30,.82,{ cloth:"#22355c", dark:"#16233e", hat:"hair", collar:pale, trim:gold, beard:"#6b625c", weapon:"scroll" })
            + person(156,38,.72,{ cloth:"#332845", dark:"#1d1629", hat:"hair", collar:pale, trim:"#c9a86a", mustache:"#24150c" })
            + P("8,108 232,108 218,148 24,148","#5d3418",ink,3.5) + R(4,102,232,10,"#7c4a26")
            + R(34,92,42,14,"#fff6da") + R(98,88,48,18,"#fff6da") + R(168,92,40,14,"#fff6da")
            + L("M42 98 L68 98 M106 95 L138 95 M106 101 L130 101 M176 98 L200 98","#33415e",2.5)
            + R(132,96,10,10,"#c22a2a") + flag(214,34,70,34,"#22355c",pale,-1);
          return b;
        },
        "japan-post": ()=>{
          return R(132,28,92,78,"#5c5a3d") + P("122,32 178,8 234,32","#3f3d2a",ink,3)
            + R(164,58,30,48,ink) + R(142,44,18,18,"#ffd873") + R(202,44,14,18,"#ffd873")
            + standard(218,4,92,"#e8e0cc","#c22a2a")
            + R(8,82,112,38,"#4d4c36") + R(18,62,52,26,"#5c5a3d") + R(26,68,18,14,"#bde4ff") + R(48,68,14,14,"#8fb6c9")
            + R(74,58,48,30,"#45432f") + L("M78 64 L118 64 M78 74 L118 74","#2e2d20",3)
            + C(34,126,17,"#20242c",ink,3) + C(96,126,17,"#20242c",ink,3) + C(34,126,6,"#8f9bb8") + C(96,126,6,"#8f9bb8")
            + L("M6 104 L132 92","#e8e0cc",7) + L("M18 102 L34 100 M50 99 L66 97 M82 96 L98 94","#c22a2a",8)
            + person(118,34,.98,{ cloth:"#5c5a3d", dark:"#3f3d2a", hat:"japanese", weapon:"sword", trim:gold, sash:"#7c1f1b" })
            + person(178,56,.74,{ cloth:"#5c5a3d", dark:"#3f3d2a", hat:"japanese", weapon:"rifle", trim:"#c9a86a" })
            + person(62,66,.66,{ cloth:"#525038", dark:"#373625", hat:"japanese", weapon:"rifle", trim:"#c9a86a" });
        },
        "french-expedition": ()=>{
          return fort(126,34,108,92,"#6b625c","#45403c","#374151","#22355c")
            + R(6,86,92,34,"#4d5a4a") + P("24,86 38,66 76,66 92,86","#5c6b58",ink,3)
            + R(44,72,20,10,"#bde4ff") + L("M46 70 L4 58","#20242c",6)
            + C(30,126,17,"#20242c",ink,3) + C(78,126,17,"#20242c",ink,3) + C(30,126,6,"#8f9bb8") + C(78,126,6,"#8f9bb8")
            + cannon(164,104,.62,"#374151")
            + person(112,24,1.04,{ cloth:"#6b6a4d", dark:"#45432f", hat:"pith", weapon:"sword", trim:gold, sash:"#22355c", mustache:"#3a2a20" })
            + person(176,50,.78,{ cloth:"#5c6b58", dark:"#3c473a", hat:"kepi", weapon:"rifle", trim:"#c9a86a" })
            + person(204,66,.64,{ cloth:"#525f50", dark:"#354034", hat:"pith", weapon:"rifle", trim:"#c9a86a" })
            + flag(224,8,76,38,"#22355c",pale,-1);
        },
        "tran-lieu": ()=>{
          return palace(34,4,188,104,"#7c1f1b","rgba(74,42,34,.94)",gold)
            + R(82,52,76,10,wood) + R(90,62,8,34,wood) + R(142,62,8,34,wood)
            + candle(76,18) + candle(156,18)
            + R(104,22,34,34,"#2a1408") + R(109,27,24,24,"#7c1f1b") + C(121,39,8,"none",gold,3)
            + person(92,34,1.04,{ cloth:"#4b1d3a", dark:"#2c1122", hat:"khan", weapon:"scroll", beard:"#cfc7bb", trim:gold, sash:"#7c1f1b" })
            + scroll(8,96,74,38,[44,52,36],true)
            + L("M196 58 L224 118","#e9f1fc",6) + L("M190 70 L206 62",gold,6) + L("M198 62 L210 44",wood,7)
            + R(184,118,48,10,wood);
        },
        "ngot-luong": ()=>{
          return horse(2,58,.72,"#6e4a2f",gold)
            + standard(28,2,118,"#20242c",pale) + standard(214,6,104,"#374151",pale)
            + person(126,18,1.08,{ cloth:"#374151", dark:"#1f2735", armor:"#596273", hat:"mongol", hatColor:"#4a3428", weapon:"bow", beard:"#24150c", trim:gold, plume:"#c22a2a" })
            + troops([[196,72,.66]],{ cloth:"#454b57", dark:"#252b36", armor:"#6b7280", hat:"mongol", hatColor:"#5d4432", weapons:["spear","saber"], trim:"#c9a86a" });
        },
        "thoat-hoan": ()=>{
          return standard(24,0,126,"#7c1f1b",pale) + standard(216,0,126,"#22355c",pale)
            + person(92,14,1.14,{ cloth:"#7c1f1b", dark:"#4a1210", armor:"#8f9bb8", hat:"yuan", hatColor:"#374151", weapon:"saber", beard:"#24150c", trim:gold, plume:"#c22a2a", shield:"#22355c" })
            + troops([[4,66,.72],[176,58,.74],[204,82,.58]],{ cloth:"#5d2730", dark:"#33161d", armor:"#6b7280", hat:"yuan", hatColor:"#374151", weapons:["spear","spear","bow"], trim:gold })
            + cannon(8,104,.62,"#374151");
        },
        "o-ma-nhi": ()=>{
          let stakes = "";
          [8,42,76,184,216].forEach((x,i)=>{ stakes += P(x + ",154 " + (x+12) + "," + (104+i%2*10) + " " + (x+20) + "," + (110+i%2*10) + " " + (x+18) + ",154", wood, ink, 2); });
          return junk(2,4,1,"#4a2a0e","#e8d9b0","#c22a2a",true)
            + person(96,42,.82,{ cloth:"#22355c", dark:"#16233e", armor:"#8f9bb8", hat:"yuan", hatColor:"#374151", weapon:"saber", beard:"#24150c", trim:gold, plume:"#c22a2a" })
            + troops([[38,72,.54],[176,72,.54]],{ cloth:"#374151", dark:"#1f2735", armor:"#6b7280", hat:"yuan", weapons:["spear","bow"], trim:"#c9a86a" })
            + stakes;
        },
        "binh-thu": ()=>{
          return R(22,8,196,86,"rgba(58,38,28,.9)") + R(30,16,180,70,"#d8bd82")
            + L("M42 72 C78 38 104 78 138 42 C162 18 184 34 202 24","#2477c9",7)
            + P("48,70 72,34 96,70","#3e7d4e",ink,2.5) + P("150,76 178,38 204,76","#2f6b42",ink,2.5)
            + L("M58 82 L92 58 M92 58 L82 58 M92 58 L92 68 M168 84 L140 62 M140 62 L150 62 M140 62 L140 72","#c22a2a",4)
            + C(118,58,9,"none","#c22a2a",4) + R(115,55,6,6,"#c22a2a")
            + desk(18,112,204) + openBook(52,72,136,52,"#22355c")
            + candle(16,58) + candle(212,58)
            + L("M188 112 L220 78","#2e1808",6) + P("220,78 228,66 234,76 224,86",ink)
            + R(196,116,30,12,ink) + R(8,122,42,10,"#7c1f1b") + R(14,112,36,10,"#22355c");
        },
        "han-me-linh": ()=>{
          return R(126,24,102,82,"#6b5540") + P("114,28 177,4 240,28","#374151",ink,3)
            + R(164,58,30,48,ink) + R(138,42,18,20,"#ffd873") + R(204,42,14,20,"#ffd873")
            + standard(222,2,96,"#20242c",pale)
            + R(12,88,92,10,wood) + C(34,120,19,"#6e421f",ink,3) + C(84,120,19,"#6e421f",ink,3)
            + sacks(16,54,6)
            + person(104,34,.96,{ cloth:"#20242c", dark:"#14171e", armor:"#454b57", hat:"han", hatColor:"#20242c", weapon:"spear", trim:"#c22a2a", plume:"#c22a2a" })
            + person(172,58,.72,{ cloth:"#332716", dark:"#1f170d", hat:"official", weapon:"scroll", trim:gold, mustache:"#24150c" })
            + R(4,26,54,26,"#f3e3bd") + L("M12 36 L48 36 M12 44 L40 44","#33415e",3) + R(26,52,6,54,wood);
        },
        "to-dinh": ()=>{
          return palace(28,2,196,104,"#20242c","rgba(82,62,44,.95)","#c22a2a")
            + standard(18,8,112,"#20242c",pale) + standard(222,8,112,"#20242c",pale)
            + person(92,24,1.12,{ cloth:"#20242c", dark:"#11141b", hat:"official", weapon:"scroll", beard:"#24150c", trim:gold, sash:"#c22a2a" })
            + troops([[12,64,.74],[176,64,.74]],{ cloth:"#374151", dark:"#1f2735", armor:"#596273", hat:"han", hatColor:"#20242c", weapons:["spear","spear"], trim:"#c22a2a", plume:"#c22a2a" })
            + sacks(178,118,3);
        },
        "luy-lau": ()=>{
          return fort(8,38,224,112,"#6b5540","#453627","#20242c","#20242c")
            + standard(34,4,86,"#20242c",pale) + standard(206,4,86,"#20242c",pale)
            + troops([[48,54,.62],[98,44,.7],[158,54,.62]],{ cloth:"#374151", dark:"#1f2735", armor:"#6b7280", hat:"han", hatColor:"#20242c", weapons:["bow","spear","bow"], trim:"#c22a2a", plume:"#c22a2a" })
            + L("M14 150 L28 118 M36 150 L46 122 M226 150 L212 118 M204 150 L196 122","#5d3418",6);
        },
        "dong-han": ()=>{
          return palace(54,0,168,96,"#20242c","rgba(70,52,38,.95)",gold)
            + scroll(72,34,96,58,[62,70,48,58],true)
            + standard(24,10,118,"#20242c",pale) + standard(218,10,118,"#7c1f1b",pale)
            + troops([[6,78,.66],[58,88,.58],[142,88,.58],[188,78,.66]],{ cloth:"#374151", dark:"#1f2735", armor:"#6b7280", hat:"han", hatColor:"#20242c", weapons:["spear","bow","spear","bow"], trim:"#c22a2a" })
            + R(96,118,52,10,wood) + R(104,128,36,8,"#5d3418");
        },
        "ma-vien": ()=>{
          return junk(112,8,.54,"#3a2a20","#dcc794","#20242c",true)
            + standard(22,0,128,"#20242c",pale) + standard(218,4,112,"#7c1f1b",pale)
            + person(82,16,1.14,{ cloth:"#20242c", dark:"#11141b", armor:"#8f9bb8", hat:"han", hatColor:"#20242c", weapon:"sword", beard:"#4a4038", trim:gold, plume:"#c22a2a", shield:"#7c1f1b" })
            + troops([[2,72,.72],[184,78,.66]],{ cloth:"#374151", dark:"#1f2735", armor:"#6b7280", hat:"han", hatColor:"#20242c", weapons:["spear","bow"], trim:"#c22a2a" });
        },
        "truong-phuc-loan": ()=>{
          return palace(36,0,184,104,"#5d3a16","rgba(92,64,36,.95)",gold)
            + sacks(4,104,6) + R(188,112,44,28,"#6e421f") + R(184,104,52,12,"#8a5a2b")
            + C(198,104,9,gold,ink,2) + C(216,100,10,"#ffd873",ink,2) + C(228,106,8,gold,ink,2)
            + person(94,26,1.1,{ cloth:"#4b2a5e", dark:"#2c1738", hat:"mandarin", weapon:"fan", beard:"#24150c", trim:gold, sash:"#c22a2a" })
            + troops([[16,58,.7],[178,54,.72]],{ cloth:"#5d4a2f", dark:"#332716", armor:"#7a6a4a", hat:"khan", weapons:["spear","spear"], trim:gold });
        },
        "chieu-tang": ()=>{
          let b = P("4,108 226,108 202,142 42,142 16,126","#4a2a0e",ink,4)
            + P("8,108 2,72 18,48 30,34 22,66 38,82 30,108","#b8861f",ink,3)
            + C(22,52,6,"#c22a2a",ink,2) + P("18,36 8,18 24,24 30,8 36,30",gold,ink,2.5)
            + P("222,108 238,76 226,62 208,88","#6e421f",ink,3)
            + R(8,102,220,9,"#7c1f1b") + L("M28 124 L206 124","#2e1808",3.5)
            + L("M118 8 L118 104 M66 28 L66 104 M176 24 L176 104","#2e1808",5)
            + P("122,14 170,24 164,68 122,74","#e8d9b0",ink,2.5) + P("114,18 76,28 80,66 114,72","#dcc794",ink,2.5)
            + P("180,30 214,38 208,72 180,76","#e8d9b0",ink,2.5)
            + L("M122 30 L168 38 M122 46 L166 52 M122 60 L165 64 M180 46 L212 52","#a88a55",2.5)
            + C(145,44,11,"none","#2477c9",4) + flag(116,2,24,40,"#7c1f1b",pale,1)
            + R(88,72,62,32,"#7c4a26") + P("80,74 119,54 158,74","#b8861f",ink,3)
            + cannon(18,76,.62,"#374151") + cannon(176,78,.56,"#374151")
            + person(98,38,.84,{ cloth:"#7c1f1b", dark:"#4a1210", armor:gold, hat:"siam", weapon:"sword", trim:"#2477c9", mustache:"#24150c" })
            + troops([[42,76,.52],[184,76,.52]],{ cloth:"#5d2730", dark:"#33161d", armor:"#b8861f", hat:"siam", weapons:["spear","bow"], trim:gold })
            + waves(148);
          return b;
        },
        "trinh-khai": ()=>{
          return palace(42,0,182,104,"#22355c","rgba(64,52,44,.95)",gold)
            + standard(24,6,116,"#22355c",pale) + standard(220,6,116,"#22355c",pale)
            + cannon(2,96,.72,"#374151") + cannon(178,100,.62,"#374151")
            + person(94,22,1.12,{ cloth:"#22355c", dark:"#16233e", hat:"mandarin", weapon:"sword", trim:gold, sash:"#d9ab3c", mustache:"#24150c" })
            + troops([[18,62,.7],[180,58,.72]],{ cloth:"#2c3e63", dark:"#1a2742", armor:"#6b7280", hat:"khan", weapons:["spear","spear"], trim:gold });
        },
        "ton-si-nghi": ()=>{
          return fort(118,42,116,96,"#5b5566","#383243","#20242c","#c22a2a")
            + standard(28,0,128,"#c22a2a",pale) + standard(72,8,112,"#22355c",pale) + standard(220,2,118,"#e8e0cc","#c22a2a")
            + cannon(2,96,.78,"#374151")
            + person(104,16,1.14,{ cloth:"#22355c", dark:"#16233e", armor:"#374151", hat:"qing", hatColor:"#20242c", weapon:"saber", beard:"#24150c", trim:gold, sash:"#c22a2a" })
            + troops([[48,70,.68],[184,72,.68]],{ cloth:"#2c3e63", dark:"#1a2742", armor:"#454b57", hat:"qing", hatColor:"#20242c", weapons:["spear","rifle"], trim:"#c22a2a" });
        },
        "phu-xuan": ()=>{
          return palace(48,0,168,88,"#7c1f1b","rgba(82,58,36,.92)",gold)
            + scroll(66,28,108,62,[72,80,58,68],true)
            + desk(24,112,192) + openBook(78,82,88,38,"#7c1f1b")
            + L("M18 140 L58 108 M58 108 L76 116 M42 126 L34 148","#6e421f",7)
            + P("8,146 42,138 48,152 16,156","#596273",ink,2.5)
            + C(196,126,14,gold,ink,2.5) + R(192,122,8,8,"#5d3a16")
            + C(220,136,12,"#ffd873",ink,2.5) + R(217,133,7,7,"#5d3a16")
            + P("184,82 196,58 208,82 202,112 190,112","#2f9e4f",ink,2.5)
            + L("M196 112 L196 62 M196 78 L178 66 M196 72 L214 60","#7a5a14",4)
            + candle(28,66);
        },
        "ly-court": ()=>{
          return palace(24,0,204,108,"#7c1f1b","rgba(76,52,36,.96)",gold)
            + R(58,126,132,10,"#8a6d5a") + R(42,138,164,10,"#6e5546") + R(26,150,196,8,"#544034")
            + person(96,34,1.02,{ cloth:"#7c1f1b", dark:"#4a1210", hat:"mandarin", weapon:"scroll", beard:"#4a4038", trim:gold })
            + person(28,58,.78,{ cloth:"#22355c", dark:"#16233e", hat:"mandarin", weapon:"book", trim:gold })
            + person(172,58,.78,{ cloth:"#2f5d4a", dark:"#1c382c", hat:"mandarin", weapon:"fan", trim:gold, mustache:"#24150c" })
            + standard(18,14,104,"#7c1f1b",pale) + standard(224,14,104,"#22355c",pale);
        },
        "che-cu": ()=>{
          let b = P("62,58 92,34 158,30 196,48 204,84 188,104 82,108 58,88","#6b7280",ink,4)
            + P("66,52 42,38 20,48 14,78 30,96 58,96 72,76","#7d8794",ink,3.5)
            + P("58,48 82,42 88,76 70,96 52,82","#596273",ink,3)
            + '<path d="M24 78 C6 92 8 122 24 136 L38 128 C28 112 30 96 42 88 Z" fill="#7d8794" stroke="' + ink + '" stroke-width="3"/>'
            + P("34,92 6,112 14,120 44,102",pale,ink,2.5) + C(42,62,4,ink)
            + P("78,102 96,102 94,150 76,150","#596273",ink,3) + P("112,106 130,106 132,150 112,150","#6b7280",ink,3)
            + P("164,104 182,104 186,150 166,150","#596273",ink,3) + P("192,96 206,88 214,150 196,150","#6b7280",ink,3)
            + L("M202 58 C224 76 220 108 230 126","#454b57",6)
            + R(92,18,76,34,"#7c1f1b") + R(86,12,88,10,gold) + P("92,52 168,52 158,78 102,78","#9e2b25",ink,3)
            + C(130,64,10,"none",gold,4) + R(100,24,10,22,"#ffd873") + R(150,24,10,22,"#ffd873")
            + flag(176,2,72,42,"#b8861f","#7c1f1b",1)
            + person(104,0,.78,{ cloth:"#7c1f1b", dark:"#4a1210", armor:gold, hat:"cham", weapon:"sword", trim:"#2477c9", skin:"#c98a5a" })
            + troops([[2,86,.62],[198,88,.6]],{ cloth:"#6e3a1f", dark:"#40220f", armor:"#b8861f", hat:"cham", weapons:["spear","bow"], trim:gold, skin:"#c98a5a" });
          return b;
        },
        "to-giam": ()=>{
          return fort(4,44,232,108,"#6b625c","#45403c","#22355c","#22355c")
            + standard(36,2,92,"#22355c",pale) + standard(206,2,92,"#22355c",pale)
            + person(98,10,.86,{ cloth:"#22355c", dark:"#16233e", hat:"official", weapon:"scroll", beard:"#24150c", trim:gold, sash:"#c22a2a" })
            + troops([[34,62,.62],[170,62,.62]],{ cloth:"#374151", dark:"#1f2735", armor:"#6b7280", hat:"song", hatColor:"#374151", weapons:["bow","bow"], trim:"#c22a2a" })
            + L("M18 154 L58 96 M38 154 L74 100 M28 130 L50 134 M38 112 L60 116","#8a5a2b",5)
            + sacks(178,122,3) + cannon(178,104,.58,"#374151");
        },
        "quach-quy": ()=>{
          return junk(118,6,.52,"#3a2a20","#dcc794","#22355c",true)
            + standard(24,0,126,"#22355c",pale) + standard(76,8,108,"#7c1f1b",pale) + standard(220,4,114,"#22355c",pale)
            + L("M4 128 L236 128","#6e421f",8) + L("M24 128 L18 154 M72 128 L68 154 M128 128 L128 154 M184 128 L190 154 M224 128 L232 154","#4a2a0e",6)
            + person(104,18,1.12,{ cloth:"#22355c", dark:"#16233e", armor:"#8f9bb8", hat:"song", hatColor:"#374151", weapon:"sword", beard:"#24150c", trim:gold, plume:"#c22a2a", shield:"#7c1f1b" })
            + troops([[8,72,.7],[184,76,.66]],{ cloth:"#374151", dark:"#1f2735", armor:"#6b7280", hat:"song", hatColor:"#374151", weapons:["spear","bow"], trim:"#c22a2a" })
            + waves(148);
        },
        "nam-quoc": ()=>{
          return P("4,112 52,58 92,112","#2f5d4a",ink,3) + P("150,112 196,52 238,112","#28503f",ink,3)
            + C(206,24,18,"#ffe9b0",gold,3)
            + scroll(38,24,164,82,[],true)
            + '<text x="120" y="58" text-anchor="middle" font-family="Pixelify Sans, Be Vietnam Pro, sans-serif" font-weight="700" font-size="19" fill="#22355c">NAM QUỐC</text>'
            + '<text x="120" y="82" text-anchor="middle" font-family="Pixelify Sans, Be Vietnam Pro, sans-serif" font-weight="700" font-size="19" fill="#22355c">SƠN HÀ</text>'
            + L("M8 132 C48 116 78 146 118 130 C158 114 190 146 234 126","#4fd2ff",7)
            + L("M18 148 L64 148 M84 153 L142 153 M164 148 L224 148","rgba(190,230,255,.9)",4)
            + person(184,66,.72,{ cloth:"#22355c", dark:"#16233e", hat:"mandarin", weapon:"scroll", beard:"#cfc7bb", trim:gold })
            + standard(24,34,104,"#7c1f1b",pale);
        }
      };
      return '<svg viewBox="0 0 240 158" aria-hidden="true">' + (scenes[art] || scenes["luy-lau"])() + '</svg>';
    }
    /* Nhân vật pixel đứng đối diện người chơi. Cảnh riêng của chương lùi ra
       phía sau; tướng địch, quan lại, sứ giả hay người giữ thử thách ở tiền cảnh
       có trang phục, mũ, vũ khí và màu riêng, cùng nét chibi pixel của game. */
    const FOE_FIGHTERS = {
      "nghe-tax":{ cloth:"#22355c", dark:"#14223e", cape:"#172844", trim:"#d9ab3c", accent:"#c22a2a", hat:"khan", weapon:"scroll", facial:"mustache", sash:"#c22a2a" },
      "steamship":{ cloth:"#22355c", dark:"#16233e", cape:"#374151", trim:"#ffd873", accent:"#e8e0cc", hat:"captain", weapon:"telescope", facial:"beard", skin:"#d9a06f" },
      "versailles":{ cloth:"#20242c", dark:"#11141b", cape:"#332845", trim:"#d9ab3c", accent:"#8fb6ff", hat:"top", weapon:"scroll", facial:"beard", glasses:true, skin:"#e2b18a" },
      "japan-post":{ cloth:"#5c5a3d", dark:"#373625", cape:"#45432f", trim:"#d9ab3c", accent:"#c22a2a", hat:"japanese", weapon:"sword", sash:"#7c1f1b" },
      "french-expedition":{ cloth:"#6b6a4d", dark:"#45432f", cape:"#3c473a", trim:"#ffd873", accent:"#22355c", hat:"pith", weapon:"rifle", facial:"mustache", sash:"#22355c", skin:"#e2b18a" },
      "tran-lieu":{ cloth:"#4b1d3a", dark:"#2c1122", cape:"#35105e", trim:"#ffd873", accent:"#c22a2a", hat:"khan", weapon:"scroll", facial:"gray", sash:"#7c1f1b" },
      "ngot-luong":{ cloth:"#374151", dark:"#1f2735", cape:"#5d3418", trim:"#ffd873", accent:"#c22a2a", hat:"mongol", weapon:"bow", facial:"beard", armor:"#6b7280" },
      "thoat-hoan":{ cloth:"#7c1f1b", dark:"#4a1210", cape:"#35105e", trim:"#ffd873", accent:"#22355c", hat:"yuan", weapon:"saber", facial:"beard", armor:"#8f9bb8", shield:"#22355c", banner:"#7c1f1b" },
      "o-ma-nhi":{ cloth:"#22355c", dark:"#16233e", cape:"#123a5c", trim:"#ffd873", accent:"#c22a2a", hat:"yuan", weapon:"saber", facial:"beard", armor:"#8f9bb8", shield:"#7c1f1b" },
      "binh-thu":{ cloth:"#1f4d4a", dark:"#12302e", cape:"#22355c", trim:"#ffd873", accent:"#4fd2ff", hat:"strategist", weapon:"book", facial:"gray" },
      "han-me-linh":{ cloth:"#20242c", dark:"#11141b", cape:"#374151", trim:"#c22a2a", accent:"#ffd873", hat:"han", weapon:"spear", armor:"#596273" },
      "to-dinh":{ cloth:"#20242c", dark:"#11141b", cape:"#4a1210", trim:"#ffd873", accent:"#c22a2a", hat:"official", weapon:"scroll", facial:"beard", sash:"#c22a2a" },
      "luy-lau":{ cloth:"#374151", dark:"#1f2735", cape:"#20242c", trim:"#c22a2a", accent:"#ffd873", hat:"han", weapon:"spear", armor:"#6b7280", shield:"#20242c" },
      "dong-han":{ cloth:"#332845", dark:"#1d1629", cape:"#20242c", trim:"#ffd873", accent:"#c22a2a", hat:"official", weapon:"scroll", facial:"mustache", banner:"#20242c" },
      "ma-vien":{ cloth:"#20242c", dark:"#11141b", cape:"#6e0f1c", trim:"#ffd873", accent:"#c22a2a", hat:"han", weapon:"sword", facial:"beard", armor:"#8f9bb8", shield:"#7c1f1b", banner:"#20242c" },
      "truong-phuc-loan":{ cloth:"#4b2a5e", dark:"#2c1738", cape:"#35105e", trim:"#ffd873", accent:"#c22a2a", hat:"mandarin", weapon:"fan", facial:"beard", sash:"#c22a2a" },
      "chieu-tang":{ cloth:"#7c1f1b", dark:"#4a1210", cape:"#123a5c", trim:"#2477c9", accent:"#ffd873", hat:"siam", weapon:"sword", facial:"mustache", armor:"#d9ab3c", skin:"#c98a5a" },
      "trinh-khai":{ cloth:"#22355c", dark:"#16233e", cape:"#172844", trim:"#ffd873", accent:"#d9ab3c", hat:"mandarin", weapon:"sword", facial:"mustache", sash:"#d9ab3c" },
      "ton-si-nghi":{ cloth:"#22355c", dark:"#16233e", cape:"#6e0f1c", trim:"#ffd873", accent:"#c22a2a", hat:"qing", weapon:"saber", facial:"beard", armor:"#454b57", banner:"#c22a2a" },
      "phu-xuan":{ cloth:"#7c1f1b", dark:"#4a1210", cape:"#5d3a16", trim:"#ffd873", accent:"#2f9e4f", hat:"mandarin", weapon:"book", facial:"mustache" },
      "ly-court":{ cloth:"#7c1f1b", dark:"#4a1210", cape:"#22355c", trim:"#ffd873", accent:"#22355c", hat:"mandarin", weapon:"scroll", facial:"gray" },
      "che-cu":{ cloth:"#7c1f1b", dark:"#4a1210", cape:"#5d3418", trim:"#2477c9", accent:"#ffd873", hat:"cham", weapon:"sword", armor:"#d9ab3c", skin:"#c98a5a" },
      "to-giam":{ cloth:"#22355c", dark:"#16233e", cape:"#374151", trim:"#ffd873", accent:"#c22a2a", hat:"official", weapon:"sword", facial:"beard", shield:"#374151" },
      "quach-quy":{ cloth:"#22355c", dark:"#16233e", cape:"#123a5c", trim:"#ffd873", accent:"#c22a2a", hat:"song", weapon:"bow", facial:"beard", armor:"#8f9bb8", banner:"#22355c" },
      "nam-quoc":{ cloth:"#1f4d4a", dark:"#12302e", cape:"#22355c", trim:"#ffd873", accent:"#4fd2ff", hat:"mandarin", weapon:"scroll", facial:"gray" }
    };
    /* Sprite pixel chibi 16-bit của 25 đối thủ (assets/foes/<art>.webp,
       nền trong suốt, mặt quay trái đối diện nhân vật chính). Hình vẽ SVG
       foeFighterSVG bên dưới giữ làm dự phòng nếu ảnh không tải được. */
    function foeSprite(art, label){
      return '<img src="assets/foes/' + art + '.webp" alt="' + (label || "") + '" draggable="false" decoding="async"'
        + ' onerror="this.outerHTML=foeFighterSVG(\'' + art + '\')">';
    }
    function foeFighterSVG(art){
      const o = FOE_FIGHTERS[art] || FOE_FIGHTERS["luy-lau"];
      const ink = "#180d22", skin = o.skin || "#e8b07d", trim = o.trim || "#ffd873";
      const R = (x,y,w,h,f,s)=>'<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="3"' : '') + '/>';
      const P = (p,f,s,w)=>'<polygon points="' + p + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 3) + '" stroke-linejoin="miter"' : '') + '/>';
      const L = (d,c,w)=>'<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 3) + '" stroke-linecap="square" stroke-linejoin="miter"/>';
      const C = (x,y,r,f,s)=>'<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="2.5"' : '') + '/>';
      let b = "";
      if(o.banner) b += R(112,6,5,112,"#2e1808") + C(114,5,5,trim,ink)
        + P("117,10 136,16 129,28 136,40 117,44",o.banner,ink) + C(124,27,6,"#fff0c2",ink) + R(122,25,4,4,ink);
      b += P("46,58 92,54 104,68 108,126 96,116 88,132 76,118 64,132 52,116 38,128 36,72",o.cape,ink,3.5)
        + P("78,58 92,54 104,68 108,126 96,116 88,132 80,120","rgba(0,0,0,.22)");
      if(o.weapon === "spear" || o.weapon === "staff"){
        b += R(15,24,6,118,"#5d3418",ink);
        b += o.weapon === "spear"
          ? P("18,0 28,22 18,32 8,22","#e9f1fc",ink) + P("18,30 42,38 30,48 18,52",o.accent,ink) + L("M18 6 L18 28","#8f9bb8",3)
          : C(18,18,10,trim,ink) + R(14,14,8,8,o.accent);
      }
      if(o.weapon === "bow") b += L("M30 32 C6 50 4 92 30 112","#6e421f",7) + L("M30 32 L30 112","#fff0c2",2.5)
        + L("M58 72 L10 72","#8a5a2b",4) + P("4,72 18,65 18,79","#e9f1fc",ink,2) + P("58,72 48,64 52,72 48,80",o.accent,ink,2);
      /* Chân và tà áo theo thế đứng chếch, mặt hướng về người chơi bên trái */
      b += R(76,106,18,30,o.dark,ink) + R(48,106,18,30,o.dark,ink)
        + R(52,112,5,20,"rgba(255,255,255,.14)") + R(80,112,5,20,"rgba(255,255,255,.10)")
        + P("42,132 68,132 68,143 32,143 32,137","#24150c",ink) + P("74,132 100,132 108,143 74,143","#24150c",ink)
        + R(38,134,18,4,trim) + R(80,134,16,4,trim)
        + P("40,90 94,90 103,123 86,123 76,108 66,123 33,123 36,100",o.cloth,ink,3.5)
        + P("70,90 94,90 103,123 86,123 76,108 70,117","rgba(0,0,0,.20)")
        + L("M38 116 L62 116 M72 116 L99 116",trim,3) + L("M52 96 L48 120 M82 96 L88 120","rgba(0,0,0,.35)",3)
        + P("42,58 90,58 97,97 37,97 37,68",o.cloth,ink,3.5)
        + P("72,58 90,58 97,97 72,97","rgba(0,0,0,.18)");
      if(o.armor){
        b += P("44,62 88,62 93,95 40,95",o.armor,ink,3.5)
          + L("M42 71 L91 71 M41 80 L92 80 M40 89 L93 89","rgba(10,8,24,.58)",3)
          + L("M53 63 L52 94 M80 63 L82 94","rgba(255,240,194,.38)",2.5);
        [48,60,74,86].forEach(x=>[66,75,84].forEach(y=>{ b += R(x,y,4,4,trim); }));
        b += P("66,66 78,78 66,91 54,78",trim,ink) + P("66,72 72,78 66,85 60,78",o.accent,ink,2)
          + P("52,58 66,70 80,58 88,58 66,78 44,58","#fff0c2",ink,2.5);
      } else {
        b += P("51,58 66,76 81,58 90,58 66,86 42,58","#fff0c2",ink,2.5)
          + L("M66 82 L66 96",trim,3) + P("66,76 74,84 66,93 58,84","none",trim,3)
          + R(48,84,5,5,trim) + R(80,84,5,5,trim) + L("M45 68 L52 94 M88 68 L82 94","rgba(255,240,194,.28)",2.5);
        if(o.sash) b += P("43,66 53,61 94,92 86,99",o.sash,ink,2.5);
      }
      b += R(37,94,60,11,o.dark,ink) + R(59,93,16,13,trim,ink) + R(64,97,6,5,ink)
        + R(43,97,5,5,trim) + R(86,97,5,5,trim)
        + P("88,66 105,70 115,95 102,102 90,85",o.cloth,ink,3.5) + R(101,97,13,13,skin,ink)
        + P("84,54 105,61 110,77 90,79 81,66",o.armor || o.dark,ink,3.5)
        + P("29,62 48,54 55,66 48,79 29,77 25,68",o.armor || o.dark,ink,3.5)
        + R(34,64,6,6,trim) + R(94,64,6,6,trim) + R(43,70,5,5,o.accent) + R(86,70,5,5,o.accent);
      if(o.shield) b += P("98,64 126,58 131,89 118,118 100,105 94,81",o.shield,ink,4)
        + P("102,69 122,65 126,88 117,110 104,100 99,82","none",trim,3)
        + C(112,88,11,"none",trim) + P("112,79 120,88 112,98 104,88",o.accent,ink,2);
      b += P("44,66 28,74 15,91 25,102 42,89 51,78",o.cloth,ink,3.5)
        + P("25,84 35,80 39,91 29,97",trim,ink,2.5);
      /* Đầu chibi lớn, mắt nhìn sang trái */
      b += R(58,53,18,13,skin,ink) + R(33,38,9,15,skin,ink) + R(90,38,9,15,skin,ink)
        + P("40,19 90,19 95,30 93,54 82,67 50,67 38,54 36,30",skin,ink,3.5)
        + P("77,19 90,19 95,30 93,54 82,67 75,67 79,42","rgba(120,64,32,.18)")
        + R(42,50,8,5,"rgba(190,90,60,.28)") + R(82,50,7,5,"rgba(190,90,60,.20)")
        + L("M43 38 L58 34 M70 34 L86 38",ink,4.5)
        + R(45,40,13,9,"#fff6da",ink) + R(70,40,13,9,"#fff6da",ink)
        + R(47,41,7,8,ink) + R(72,41,7,8,ink) + R(49,42,3,3,"#fff") + R(74,42,3,3,"#fff")
        + L("M65 44 L60 53 L67 53","#b97a4e",3);
      if(o.facial === "beard" || o.facial === "gray"){
        const beard = o.facial === "gray" ? "#cfc7bb" : "#2a201c";
        b += P("39,47 49,56 56,53 60,79 67,86 74,79 78,53 86,56 93,47 91,69 79,81 66,89 50,79 39,66",beard,ink,3)
          + L("M54 62 L58 78 M67 64 L67 84 M80 62 L76 78",o.facial === "gray" ? "#8f887e" : "#574238",2.5)
          + R(58,57,15,5,"#6e3327",ink);
      } else if(o.facial === "mustache"){
        b += P("49,56 66,51 83,56 79,65 66,60 53,65","#2a201c",ink,2.5) + R(59,62,13,4,"#6e3327");
      } else b += R(56,59,16,5,"#6e3327",ink);
      if(o.glasses) b += R(42,38,19,14,"none",ink) + R(68,38,19,14,"none",ink) + L("M61 43 L68 43 M42 42 L35 39 M87 42 L94 39",ink,3);
      const hat = o.hat;
      if(hat === "khan" || hat === "strategist"){
        const hc = hat === "strategist" ? "#12302e" : "#1b1526";
        b += P("37,29 41,12 57,5 82,7 95,15 93,31 78,24 57,26 44,33",hc,ink,3.5)
          + L("M44 22 L88 18 M50 13 L84 11 M58 7 L56 25 M76 8 L78 24","#4a3a5e",3)
          + P("88,13 110,19 96,31 86,25",hc,ink) + C(66,18,5,trim,ink);
      } else if(hat === "official" || hat === "mandarin"){
        b += hat === "official"
          ? P("45,16 7,7 11,25 45,29","#241b33",ink,3.5) + P("87,16 125,7 121,25 87,29","#241b33",ink,3.5)
          : P("45,18 12,29 19,40 45,31","#2a2138",ink,3.5) + P("87,18 120,29 113,40 87,31","#2a2138",ink,3.5);
        b += R(43,7,46,25,"#171321",ink) + R(52,0,28,11,trim,ink) + R(39,27,54,7,"#171321",ink)
          + C(66,18,7,trim,ink) + R(63,15,6,6,o.accent) + L("M48 12 L48 27 M84 12 L84 27","#4a3a5e",3);
      } else if(hat === "mongol"){
        b += R(33,25,13,34,"#6e4a2f",ink) + R(88,25,13,34,"#54351f",ink)
          + P("36,31 40,12 54,5 82,5 95,13 95,33 81,26 50,26","#4a3428",ink,3.5)
          + R(42,8,48,8,"#8a6a4a") + R(62,-2,8,12,o.accent,ink) + C(66,0,7,o.accent,ink) + R(48,24,36,5,trim);
      } else if(hat === "yuan" || hat === "han" || hat === "song"){
        if(hat === "song") b += P("44,18 14,2 20,28 44,31","#374151",ink,3.5) + P("88,18 118,2 112,28 88,31","#374151",ink,3.5);
        b += P("37,32 43,14 66,2 89,14 95,32 81,26 51,26",hat === "han" ? "#20242c" : "#374151",ink,3.5)
          + P("37,29 48,29 46,52 35,47",hat === "han" ? "#20242c" : "#374151",ink)
          + P("85,29 95,29 98,47 87,52",hat === "han" ? "#20242c" : "#374151",ink)
          + L("M46 20 L87 20 M66 5 L66 26","rgba(255,240,194,.42)",3) + C(66,18,6,trim,ink);
        b += hat === "yuan"
          ? P("66,2 94,-6 86,7 108,8 78,16 68,10",o.accent,ink,2.5)
          : P("66,4 59,-14 73,-14 71,4",o.accent,ink,2.5);
      } else if(hat === "qing"){
        b += L("M94 28 C108 48 102 76 110 98","#171321",7) + R(104,96,10,14,"#171321",ink)
          + R(27,27,80,8,"#20242c",ink) + P("40,28 46,8 86,8 94,28","#20242c",ink,3.5)
          + R(43,21,47,7,o.accent) + C(66,5,7,trim,ink) + L("M50 12 L48 26 M66 9 L66 26 M82 12 L84 26","#4a5568",3);
      } else if(hat === "cham" || hat === "siam"){
        b += P(hat === "siam" ? "37,31 44,12 56,22 66,-12 77,22 89,10 95,31" : "37,31 40,8 52,20 66,-4 80,20 92,7 95,31","#d9ab3c","#6e4d08",3.5)
          + R(36,27,60,9,"#b8861f",ink) + C(66,20,7,o.accent,ink) + R(45,22,6,6,"#2477c9") + R(82,22,6,6,"#2477c9")
          + R(34,33,7,18,"#d9ab3c",ink) + R(92,33,7,18,"#d9ab3c",ink);
      } else if(hat === "captain"){
        b += P("38,29 43,10 58,5 84,7 94,15 92,30 76,25 50,25","#e8e0cc",ink,3.5)
          + R(40,22,53,8,"#22355c") + P("42,29 66,29 58,37 28,36","#171321",ink) + C(66,17,6,trim,ink);
      } else if(hat === "top"){
        b += R(47,-4,39,38,"#20242c",ink) + R(47,22,39,8,"#4b2a5e") + R(32,31,70,7,"#171321",ink)
          + R(54,0,7,28,"rgba(255,255,255,.16)") + C(78,26,5,trim,ink);
      } else if(hat === "japanese"){
        b += P("38,30 43,10 88,10 95,30 78,25 50,25","#5c5a3d",ink,3.5)
          + P("40,29 68,29 60,37 26,36","#373625",ink) + R(42,22,50,6,"#373625")
          + P("66,10 70,17 78,17 72,22 74,29 66,24 58,29 60,22 54,17 62,17",trim,ink,2);
      } else if(hat === "pith"){
        b += R(26,29,84,8,"#c9b078",ink) + P("39,30 44,9 58,4 82,6 94,15 94,30","#e7d7a8",ink,3.5)
          + R(42,22,50,7,"#8a6d3a") + L("M66 6 L66 28 M50 10 L48 28 M82 10 L84 28","#b49a62",3) + R(62,0,9,8,"#c9b078",ink);
      }
      if(o.weapon === "sword"){
        b += P("25,95 7,52 2,32 13,37 33,87","#e9f1fc",ink,3.5) + L("M10 42 L27 88","#8f9bb8",3)
          + L("M15 89 L38 101",trim,7) + L("M25 95 L38 110","#4a2a0e",8) + C(40,112,6,o.accent,ink);
      } else if(o.weapon === "saber"){
        b += '<path d="M27 96 C7 90 -1 66 4 34 L16 40 C13 67 21 82 36 88 Z" fill="#e9f1fc" stroke="' + ink + '" stroke-width="3.5"/>'
          + L("M17 90 L39 101",trim,7) + L("M27 96 L40 111","#4a2a0e",8) + C(42,113,6,o.accent,ink);
      } else if(o.weapon === "rifle"){
        b += L("M4 110 L84 67","#2b2118",8) + L("M66 77 L102 58","#596273",5)
          + P("0,104 22,94 28,112 6,122","#6e421f",ink) + R(43,88,8,16,"#374151",ink) + L("M18 102 L76 71","#8a5a2b",3);
      } else if(o.weapon === "scroll"){
        b += R(7,86,48,24,"#f3e3bd",ink) + R(0,81,9,34,"#7c1f1b",ink) + R(53,81,9,34,"#7c1f1b",ink)
          + L("M15 94 L45 94 M15 101 L38 101","#33415e",3) + R(40,98,10,10,"#c22a2a",ink);
      } else if(o.weapon === "book"){
        b += P("31,84 10,78 3,84 3,112 12,108 31,114 50,108 59,112 59,84 52,78","#7c1f1b",ink,3.5)
          + P("31,82 14,77 8,81 8,107 16,104 31,109","#fff6da",ink,2.5)
          + P("31,82 48,77 54,81 54,107 46,104 31,109","#f3e3bd",ink,2.5)
          + L("M14 88 L26 90 M14 96 L26 98 M37 90 L49 88 M37 98 L49 96","#5b7ba8",2.5);
      } else if(o.weapon === "fan"){
        b += P("24,98 -2,58 12,48 22,62 34,48 48,60 38,98","#f3e3bd",ink,3.5)
          + L("M24 98 L4 58 M24 98 L22 54 M24 98 L42 62","#8a6d3a",3) + C(23,76,7,"none",o.accent);
      } else if(o.weapon === "telescope"){
        b += L("M4 88 L34 79","#374151",11) + L("M30 80 L58 72",trim,8) + L("M54 73 L72 68","#22355c",6)
          + C(5,88,8,"#4fd2ff",ink) + R(28,74,7,14,"#7c1f1b",ink);
      }
      b += R(14,91,15,15,skin,ink) + R(17,94,5,5,"rgba(120,64,32,.25)");
      return '<svg viewBox="-4 -16 144 164" aria-hidden="true">' + b + '</svg>';
    }

    /* Hình cắt cảnh tuyệt chiêu theo nhân vật */
    function ultArt(id){
      const waves = '<g stroke="#4fd2ff" stroke-width="7" stroke-linecap="square" opacity=".9"><path d="M0 168 L90 168 M130 180 L260 180 M300 166 L430 166 M470 180 L610 180 M650 168 L800 168 M60 150 L170 150 M520 148 L660 148"/></g>';
      if(id === "thd"){
        let stakes = "";
        [40,120,205,295,385,475,565,655,740].forEach((x,i)=>{
          const h = [110,150,128,168,140,172,126,152,112][i], lean = i % 2 ? 16 : 26;
          stakes += '<path d="M' + x + ' 190 L' + (x+lean) + ' ' + (190-h) + ' L' + (x+lean+13) + ' ' + (196-h) + ' L' + (x+22) + ' 190 Z" fill="#4a2a0e" stroke="#1d0e02" stroke-width="3"/>'
            + '<path d="M' + (x+lean) + ' ' + (190-h) + ' L' + (x+lean+13) + ' ' + (196-h) + ' L' + (x+lean+4) + ' ' + (212-h) + ' Z" fill="#c8d4e8"/>';
        });
        return { cls:"rise", svg:'<svg viewBox="0 0 800 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + stakes + waves + '</svg>' };
      }
      if(id === "hbt"){
        let flags = "";
        [70,210,360,510,660].forEach((x,i)=>{
          const y = [46,22,38,18,42][i];
          flags += '<rect x="' + x + '" y="' + y + '" width="7" height="' + (190-y) + '" fill="#2e1808"/>'
            + '<path d="M' + (x+7) + ' ' + y + ' L' + (x+118) + ' ' + (y+16) + ' L' + (x+96) + ' ' + (y+38) + ' L' + (x+118) + ' ' + (y+58) + ' L' + (x+7) + ' ' + (y+72) + ' Z" fill="#c22a2a" stroke="#5d1712" stroke-width="3.5"/>'
            + '<path d="M' + (x+7) + ' ' + (y+8) + ' L' + (x+104) + ' ' + (y+20) + ' L' + (x+7) + ' ' + (y+34) + ' Z" fill="#e0342c"/>'
            + '<circle cx="' + (x+42) + '" cy="' + (y+38) + '" r="13" fill="none" stroke="#ffd873" stroke-width="5"/>';
        });
        return { cls:"wave", svg:'<svg viewBox="0 0 800 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + flags + '<rect x="0" y="178" width="800" height="12" fill="#2a1408"/></svg>' };
      }
      if(id === "qt"){
        const horse = '<g fill="#1c1024" stroke="#d9ab3c" stroke-width="3" stroke-linejoin="round">'
          + '<path d="M330 96 L268 74 L196 70 L150 82 L118 58 L96 30 L78 36 L92 66 L70 84 L86 96 L126 92 L148 116 L210 126 L292 122 L336 112 Z"/>'
          + '<path d="M96 30 L82 8 L104 16 L112 34 Z"/>'
          + '<path d="M150 112 L104 146 L58 148 L56 162 L108 162 L166 128 Z"/>'
          + '<path d="M182 122 L168 164 L186 182 L200 172 L192 150 L206 126 Z"/>'
          + '<path d="M296 118 L348 140 L404 136 L408 152 L346 160 L282 132 Z"/>'
          + '<path d="M272 124 L292 166 L276 188 L260 178 L264 152 L246 130 Z"/>'
          + '<path d="M330 88 L404 66 L452 76 L402 96 L448 104 L380 122 L336 112 Z"/></g>'
          + '<rect x="196" y="62" width="66" height="20" fill="#c22a2a" stroke="#5d1712" stroke-width="3"/>'
          + '<g stroke="#ffd873" stroke-width="6" stroke-linecap="square"><path d="M470 52 L640 52 M500 86 L720 86 M470 122 L660 122 M530 156 L760 156"/></g>'
          + '<g stroke="#4fd2ff" stroke-width="5" stroke-linecap="square" opacity=".8"><path d="M440 70 L560 70 M460 140 L600 140"/></g>';
        return { cls:"charge", svg:'<svg viewBox="0 0 800 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + horse + '</svg>' };
      }
      if(id === "ltk"){
        return { cls:"wave", svg:'<svg viewBox="0 0 800 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'
          + '<circle cx="690" cy="42" r="30" fill="#ffe9b0"/><circle cx="690" cy="42" r="38" fill="none" stroke="rgba(255,233,176,.5)" stroke-width="6"/>'
          + '<rect x="170" y="34" width="460" height="92" fill="#f3e3bd" stroke="#8a6d3a" stroke-width="5"/>'
          + '<rect x="146" y="24" width="26" height="112" fill="#7c1f1b" stroke="#3d0d0b" stroke-width="3"/><rect x="628" y="24" width="26" height="112" fill="#7c1f1b" stroke="#3d0d0b" stroke-width="3"/>'
          + '<text x="400" y="90" text-anchor="middle" font-family="Pixelify Sans, Be Vietnam Pro, sans-serif" font-weight="700" font-size="42" fill="#22355c">NAM QUỐC SƠN HÀ</text>'
          + '<rect x="560" y="92" width="26" height="26" fill="#c22a2a"/>'
          + waves + '</svg>' };
      }
      if(id === "hcm"){
        return { cls:"wave", svg:'<svg viewBox="0 0 800 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'
          + '<g stroke="#ffd873" stroke-width="7" stroke-linecap="square" opacity=".85"><path d="M400 150 L120 30 M400 150 L260 8 M400 150 L400 0 M400 150 L545 8 M400 150 L690 30"/></g>'
          + '<path d="M400 42 L426 108 L496 110 L441 152 L461 220 L400 180 L339 220 L359 152 L304 110 L374 108 Z" fill="#ffd873" stroke="#b08a2e" stroke-width="5" stroke-linejoin="round"/>'
          + '<g fill="#fff6da"><path d="M120 78 L162 58 L168 76 L206 62 L182 92 L140 98 L128 116 L122 96 L92 100 L116 88 Z"/>'
          + '<path d="M610 66 L652 46 L658 64 L696 50 L672 80 L630 86 L618 104 L612 84 L582 88 L606 76 Z"/></g>'
          + '<rect x="0" y="178" width="800" height="12" fill="#2a1408"/></svg>' };
      }
      return { cls:"wave", svg:'<svg viewBox="0 0 800 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g stroke="#e9f1fc" stroke-width="12" stroke-linecap="square"><path d="M250 180 L550 20 M550 180 L250 20"/></g><g stroke="#d9ab3c" stroke-width="10"><path d="M228 150 L282 196 M572 150 L518 196"/></g></svg>' };
    }

    /* Âm thanh trận đấu tự sinh bằng Web Audio — tôn trọng nút Nhạc/Tiếng hiện có */
    function battleSfx(kind, n){
      try{
        if(typeof loadBSettings !== "function" || !loadBSettings().music) return;
        const ctx = bAudioCtx(); if(!ctx) return;
        const t = ctx.currentTime + 0.01;
        const noise = (t0, dur, vol, freq)=>{
          const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
          const buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
          for(let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
          const src = ctx.createBufferSource(); src.buffer = buf;
          const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = freq || 1400;
          const g = ctx.createGain(); g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          src.connect(f); f.connect(g); g.connect(ctx.destination); src.start(t0);
        };
        if(kind === "swap"){ bTone(660, t, 0.07, "square", 0.035); bTone(880, t + 0.05, 0.08, "square", 0.03); }
        else if(kind === "bad"){ bTone(196, t, 0.12, "sawtooth", 0.03); bTone(164.81, t + 0.08, 0.14, "sawtooth", 0.028); }
        else if(kind === "match"){
          const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5];
          const base = Math.min((n || 1) - 1, 4);
          [0,1,2].forEach(i=>bTone(scale[Math.min(base + i, scale.length - 1)], t + i * 0.055, 0.15, "square", 0.05));
          noise(t, 0.14, 0.05, 2600);
        }
        else if(kind === "special"){ [783.99, 1046.5, 1318.5, 1568].forEach((f,i)=>bTone(f, t + i * 0.06, 0.18, "square", 0.05)); }
        else if(kind === "blast"){ noise(t, 0.34, 0.13, 900); bTone(98, t, 0.3, "triangle", 0.09); bTone(146.83, t + 0.04, 0.24, "sawtooth", 0.04); }
        else if(kind === "beam"){ bTone(1568, t, 0.2, "sawtooth", 0.035); bTone(2093, t + 0.05, 0.18, "square", 0.03); noise(t, 0.18, 0.06, 3600); }
        else if(kind === "hit"){ noise(t, 0.12, 0.09, 1100); bTone(130.81, t, 0.16, "triangle", 0.08); }
        else if(kind === "hurt"){ noise(t, 0.16, 0.08, 700); [220, 174.61].forEach((f,i)=>bTone(f, t + i * 0.09, 0.16, "sawtooth", 0.04)); }
        else if(kind === "heal"){ [659.25, 783.99, 987.77].forEach((f,i)=>bTone(f, t + i * 0.07, 0.2, "triangle", 0.055)); }
        else if(kind === "ult"){
          noise(t, 0.5, 0.07, 500);
          [196, 261.63, 392, 523.25, 783.99].forEach((f,i)=>bTone(f, t + i * 0.11, 0.34, "square", 0.055));
          bTone(98, t, 0.7, "triangle", 0.09); bTone(1046.5, t + 0.55, 0.4, "square", 0.05);
        }
        else if(kind === "win"){ [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f,i)=>bTone(f, t + i * 0.12, 0.24, "square", 0.05)); }
      }catch(e){}
    }

    /* ----- Logic bàn xếp (thuần, kiểm chứng được độc lập) ----- */
    function BM_findMatches(board){
      const set = new Set(), runs = []; let maxRun = 0;
      const typeAt = (r,c)=>(r >= 0 && r < 8 && c >= 0 && c < 8 && board[r][c]) ? BM_typeOf(board[r][c]) : null;
      for(let r = 0; r < 8; r++){
        let c = 0;
        while(c < 8){
          const t = typeAt(r,c); let n = 1;
          while(t && t !== "big" && typeAt(r, c + n) === t) n++;
          if(t && t !== "big" && n >= 3){
            const cells = []; for(let i = 0; i < n; i++){ cells.push([r, c + i]); set.add(BM_key(r, c + i)); }
            runs.push({ dir:"h", type:t, cells:cells }); maxRun = Math.max(maxRun, n);
          }
          c += Math.max(n, 1);
        }
      }
      for(let c = 0; c < 8; c++){
        let r = 0;
        while(r < 8){
          const t = typeAt(r,c); let n = 1;
          while(t && t !== "big" && typeAt(r + n, c) === t) n++;
          if(t && t !== "big" && n >= 3){
            const cells = []; for(let i = 0; i < n; i++){ cells.push([r + i, c]); set.add(BM_key(r + i, c)); }
            runs.push({ dir:"v", type:t, cells:cells }); maxRun = Math.max(maxRun, n);
          }
          r += Math.max(n, 1);
        }
      }
      /* giao điểm L/T: ô thuộc cả hàng ngang lẫn hàng dọc */
      const intersections = [];
      runs.filter(x=>x.dir === "h").forEach(h=>runs.filter(x=>x.dir === "v").forEach(v=>{
        h.cells.forEach(p=>{ if(v.cells.some(q=>q[0] === p[0] && q[1] === p[1])) intersections.push({ at:p, type:h.type, h:h, v:v }); });
      }));
      return { set:set, maxRun:maxRun, runs:runs, intersections:intersections };
    }
    function BM_planCreations(board, m, preferred){
      const candidates = [];
      m.runs.forEach(run=>{
        if(run.cells.length >= 5) candidates.push({ pri:3, kind:"big", type:run.type, cells:run.cells, at:null });
        else if(run.cells.length === 4) candidates.push({ pri:1, kind:(run.dir === "h" ? "row" : "col"), type:run.type, cells:run.cells, at:null });
      });
      m.intersections.forEach(x=>{
        const cells = x.h.cells.concat(x.v.cells.filter(p=>!x.h.cells.some(q=>q[0] === p[0] && q[1] === p[1])));
        candidates.push({ pri:2, kind:"bomb", type:x.type, cells:cells, at:x.at });
      });
      candidates.sort((a,b)=>b.pri - a.pri);
      const claimed = new Set(), creations = [];
      candidates.forEach(cand=>{
        if(cand.cells.some(p=>claimed.has(BM_key(p[0], p[1])))) return;
        let at = cand.at;
        if(!at && preferred) at = preferred.find(p=>cand.cells.some(q=>q[0] === p[0] && q[1] === p[1]) && !BM_specOf(board[p[0]][p[1]])) || null;
        if(!at){
          const mid = cand.cells[Math.floor(cand.cells.length / 2)];
          at = !BM_specOf(board[mid[0]][mid[1]]) ? mid : (cand.cells.find(p=>!BM_specOf(board[p[0]][p[1]])) || null);
        }
        if(!at || BM_specOf(board[at[0]][at[1]])) return;
        cand.cells.forEach(p=>claimed.add(BM_key(p[0], p[1])));
        creations.push({ r:at[0], c:at[1], kind:cand.kind, type:cand.type,
          cell:(cand.kind === "big" ? "big:big" : cand.type + ":" + cand.kind), source:cand.cells });
      });
      return creations;
    }
    function BM_expandBlasts(board, initial, protectedKeys, spentKeys){
      const cleared = new Set(), activations = [], done = new Set(), queue = [];
      const prot = protectedKeys || new Set();
      const add = (r,c)=>{
        if(r < 0 || r > 7 || c < 0 || c > 7 || !board[r][c]) return;
        const k = BM_key(r,c);
        if(prot.has(k) || cleared.has(k)) return;
        cleared.add(k);
        if(BM_specOf(board[r][c]) && !done.has(k) && !(spentKeys && spentKeys.has(k))) queue.push([r,c]);
      };
      initial.forEach(k=>{ const p = BM_parse(k); add(p[0], p[1]); });
      while(queue.length){
        const p = queue.shift(), r = p[0], c = p[1], k = BM_key(r,c);
        if(done.has(k)) continue;
        done.add(k);
        const sp = BM_specOf(board[r][c]); if(!sp) continue;
        const targets = [];
        const hit = (r2,c2)=>{ targets.push(BM_key(r2,c2)); add(r2,c2); };
        if(sp === "row"){ for(let c2 = 0; c2 < 8; c2++) hit(r, c2); }
        else if(sp === "col"){ for(let r2 = 0; r2 < 8; r2++) hit(r2, c); }
        else if(sp === "bomb"){ for(let r2 = r - 1; r2 <= r + 1; r2++) for(let c2 = c - 1; c2 <= c + 1; c2++) if(r2 >= 0 && r2 < 8 && c2 >= 0 && c2 < 8) hit(r2, c2); }
        else if(sp === "big"){
          const freq = {};
          board.forEach(row=>row.forEach(cell=>{ const t = BM_typeOf(cell); if(t && t !== "big") freq[t] = (freq[t] || 0) + 1; }));
          const best = Object.keys(freq).sort((a,b)=>freq[b] - freq[a])[0];
          board.forEach((row,r2)=>row.forEach((cell,c2)=>{ if(BM_typeOf(cell) === best) hit(r2, c2); }));
        }
        activations.push({ r:r, c:c, kind:sp, type:BM_typeOf(board[r][c]), targets:targets });
      }
      return { cleared:cleared, activations:activations };
    }

    const EVENT_TYPES = {
      hcm:["study","study","talk","talk","war"],
      thd:["talk","war","war","war","study"],
      hbt:["study","talk","war","talk","war"],
      qt:["talk","war","war","war","study"],
      ltk:["study","war","war","war","study"]
    };