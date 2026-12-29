/* ====== TIỆN ÍCH & TRẠNG THÁI ====== */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const P=(ids,ext)=>` data-p="${ids}"${ext?' data-ext="1"':''}`;
const hh=n=>String(n).padStart(2,"0")+":00";
const cById=id=>COURTS.find(c=>c.id===id);
const esc=s=>String(s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase();
const S={
 day:22,san:2,hours:[18,19],court:"my-khe",
 fav:new Set((()=>{try{return JSON.parse(localStorage.getItem("sc_fav")||"[]")}catch{return []}})()),
 b:{name:"Nguyễn Minh Anh",phone:"0905 000 123",email:"minhanh@example.com",note:"Thuê thêm 2 vợt Pickleball.",agree:true},
 pay:{state:"wait",left:582},
 F:{areas:new Set(),price:"all",time:"all",type:new Set(),q:"",sort:"fit",view:"list"},
 H:{f:"all",col:"ts",dir:-1},
 pm:false,errs:null,fibWarn:""
};
let timer=null;

function courtSVG(c,pi){
 const [bg,ct]=PAL[pi??c.pal];
 return `<svg viewBox="0 0 384 232" preserveAspectRatio="xMidYMid slice" aria-label="Mặt sân ${esc(c.name)}"><rect width="384" height="232" fill="${bg}"/><g stroke="#fff" stroke-width="2" fill="none"><rect x="40" y="22" width="304" height="188" fill="${ct}"/><line x1="140" y1="22" x2="140" y2="210"/><line x1="244" y1="22" x2="244" y2="210"/><line x1="40" y1="116" x2="140" y2="116"/><line x1="244" y1="116" x2="344" y2="116"/><line x1="192" y1="8" x2="192" y2="224"/></g></svg>`;
}
const heartBtn=c=>`<button class="heart ${S.fav.has(c.id)?"on":""}" data-act="fav" data-id="${c.id}" aria-label="Lưu sân yêu thích"><svg viewBox="0 0 24 24"><path d="M12 21s-7-4.6-9.3-9.1C1.1 8.7 2.9 5 6.4 5c2 0 3.6 1.1 4.6 2.6h2C14 6.1 15.6 5 17.6 5c3.5 0 5.3 3.7 3.7 6.9C19 16.4 12 21 12 21z"/></svg></button>`;

function freeInfo(c){
 const hrs=new Set();
 for(let s=1;s<=Math.min(c.n,4);s++)for(const h of [6,7,...HOURS])if(slotState(c.id,22,s,h)==="T")hrs.add(h);
 return {n:c.free,tip:c.free?("Khung giờ còn trống ngày 22/11: "+[...hrs].sort((a,b)=>a-b).map(hh).join(", ")):"Hết khung giờ trống ngày 22/11 — bấm để xem ngày khác"};
}
function defaultSel(cid,day){
 if(cid==="my-khe"&&day===22)return {san:2,hours:[18,19]};
 const c=cById(cid);
 for(const st of [18,16,19,17,20])for(let s=1;s<=Math.min(c.n,4);s++){
  if(st+1<=21&&slotState(cid,day,s,st)==="T"&&slotState(cid,day,s,st+1)==="T")return {san:s,hours:[st,st+1]};
 }
 for(const st of HOURS)for(let s=1;s<=Math.min(c.n,4);s++){
  if(slotState(cid,day,s,st)==="T")return {san:s,hours:[st]};
 }
 return {san:1,hours:[]};
}
function dayLabel(d){const dt=new Date(2026,10,d);const n=["Chủ nhật","Thứ hai","Thứ ba","Thứ tư","Thứ năm","Thứ sáu","Thứ bảy"][dt.getDay()];return n+" "+String(d).padStart(2,"0")+"/11/2026"}
function dayComma(d){const dt=new Date(2026,10,d);const n=["Chủ nhật","Thứ hai","Thứ ba","Thứ tư","Thứ năm","Thứ sáu","Thứ bảy"][dt.getDay()];return n+", "+String(d).padStart(2,"0")+"/11/2026"}
function dayShort(d){return (["CN","T2","T3","T4","T5","T6","T7"])[new Date(2026,10,d).getDay()]}
function sum(){
 const c=cById(S.court),hs=[...S.hours].sort((a,b)=>a-b);
 const tot=hs.reduce((a,h)=>a+priceAt(c,h),0);
 const ps=[...new Set(hs.map(h=>priceAt(c,h)))];
 return {c,hs,tot,rng:hs.length?`${hh(hs[0])} – ${hh(hs[hs.length-1]+1)} (${hs.length} giờ)`:"Chưa chọn",
  calc:hs.length?(ps.length===1?`${hs.length} × ${vnd(ps[0])}`:`${hs.length} giờ`):"–"};
}

/* ====== KHUNG TRANG ====== */
function page(inner,o={}){
 const nav=o.nav||"";
 const cr=(o.crumbs||[]).map((x,i,a)=>i===a.length-1?`<span>${x[0]}</span>`:`<a href="${x[1]}">${x[0]}</a><span class="sep">›</span>`).join("");
 return `<header class="top"${P("global-nav")}><div class="wrap">
 <a class="logo" href="#/"><i></i>SMASH COUNT</a>
 <nav class="menu"><a href="#/" class="${nav==="home"?"on":""}">Trang chủ</a><a href="#/tim-san" class="${nav==="find"?"on":""}">Tìm sân</a>
 <button class="${nav==="explore"?"on":""}" data-act="fat" aria-haspopup="true">Khám phá <svg width="10" height="6" viewBox="0 0 10 6"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button></nav>
 <a class="user" href="#/tai-khoan"><span class="av">MA</span>Minh Anh</a>
 <div class="fat" id="fat"${P("fat-menus")}><div class="cols">
  <div><h4>ƯU ĐÃI</h4>${OFFERS.map(x=>`<a class="it" href="#/uu-dai">${x.f}<span>${x.v}</span></a>`).join("")}</div>
  <div><h4>CÂU LẠC BỘ</h4>${CLUBS.map(x=>`<a class="it" href="#/clb">${x.f}<span>${x.n}</span></a>`).join("")}</div>
  <div><h4>GIẢI ĐẤU</h4>${TOURS.map(x=>`<a class="it" href="#/giai-dau">${x.f}<span>${x.dt}</span></a>`).join("")}</div>
 </div><a class="all" href="#/kham-pha">Xem tất cả mục Khám phá →</a></div>
 </div></header>
 <div id="pbar"><div class="wrap" id="pbarIn"></div></div>
 ${cr?`<div class="crumbs"${P("breadcrumbs")}><div class="wrap">${cr}</div></div>`:""}
 <main>${inner}</main>
 <footer class="foot"><div class="wrap"><div><b>SMASH COUNT</b><p>Đặt sân Pickleball tại Đà Nẵng · Hotline 0236 000 0000</p></div><nav><a href="#/chinh-sach">Chính sách và hỗ trợ</a><a href="#/rieng-tu">Quyền riêng tư</a></nav></div></footer>`;
}
const stepper=n=>{const t=["Chọn ngày và giờ","Xác nhận thông tin","Thanh toán"];
 return `<div class="steps"${P("stepwise")}>${t.map((x,i)=>`${i?`<span class="ln ${i<n?"done":""}"></span>`:""}<span class="s ${i+1<n?"done":i+1===n?"cur":""}"><i>${i+1<n?"✓":i+1}</i>${x}</span>`).join("")}</div>`};
function summaryBox(step){
 const s=sum();
 const rows=step===3
  ?`<div class="l"><span>Sân</span><b>Sân ${S.san}</b></div><div class="l"><span>Ngày</span><b>${dayComma(S.day)}</b></div><div class="l"><span>Giờ chơi</span><b>${s.rng}</b></div>`
  :`<div class="l"><span>Sân</span><b>Sân ${S.san}</b></div><div class="l"><span>Ngày</span><b>${dayComma(S.day)}</b></div><div class="l"><span>Giờ chơi</span><b>${s.rng}</b></div><div class="l"><span>Đơn giá</span><b>${s.hs.length?vnd(priceAt(s.c,s.hs[0]))+"/giờ":"–"}</b></div>`;
 return `<aside class="summ"><h3>Tóm tắt đơn đặt</h3><div class="nm">${s.c.name}</div><div class="ad">${step===3?"Mã đơn SC-2611-0042":s.c.addr+", "+s.c.area}</div><div style="border-top:1px solid var(--bd);margin:12px 0 6px"></div>${rows}<div class="tot"><span>Tổng cộng</span><b>${s.hs.length?vnd(s.tot):"0đ"}</b></div>`;
}

/* ====== 1. TRANG CHỦ ====== */
function boardHTML(list){
 return `<div class="board"${P("datatips")}><h2>Giờ còn trống</h2><small>Chủ nhật, 22/11/2026. Bấm một giờ để chọn sân.</small>${list.map(c=>`<div class="b-row"><div class="b-name">${c.name}<span>từ ${vnd(c.price)}</span></div><div class="b-hrs">${HOURS.map(h=>{
  let san=0;for(let s=1;s<=Math.min(c.n,4)&&!san;s++)if(slotState(c.id,22,s,h)==="T")san=s;
  return san?`<button type="button" data-act="quick" data-id="${c.id}" data-san="${san}" data-hr="${h}" data-tip="Sân ${san}, ${hh(h)}–${hh(h+1)}: ${vnd(priceAt(c,h))}" aria-label="${esc(c.name)}, ${hh(h)}">${h}h</button>`:`<s data-tip="${hh(h)} đã kín">${h}h</s>`}).join("")}</div></div>`).join("")}</div>`;
}
function pgHome(){
 const top=["my-khe","hai-chau","ngu-hanh-son"].map(cById);
 return page(`<div class="hero-court"><div class="hero"><div><h1>Đặt sân Pickleball ở Đà Nẵng, chọn giờ là có sân</h1><p>Chọn sân, chọn giờ, thanh toán bằng VietQR. Giá hiển thị rõ ràng, lịch trống cập nhật theo từng giờ.</p><a class="btn lg ball" href="#/tim-san">Tìm sân ngay</a></div>
 ${boardHTML(top)}</div></div>
 <section class="sec-gray"><div class="wrap"><h2>Bạn muốn làm gì hôm nay?</h2><div class="entry"${P("clear-entry")}>
  <div class="card"><small>Dành cho đơn đã đặt</small><h3>Xem đơn đặt của tôi</h3><p>Kiểm tra trạng thái thanh toán và lịch chơi sắp tới.</p><a href="#/lich-su">Mở lịch sử đặt sân →</a></div>
  <div class="card"><small>Sân bạn đã lưu</small><h3>Sân yêu thích</h3><p>Xem lại những sân bạn đã thả tim và đặt nhanh hơn.</p><a href="#/yeu-thich">Mở sân yêu thích →</a></div></div></div></section>
 <section class="sec"><div class="wrap"><div class="head"><h2>Sân được đặt nhiều tuần này</h2><a href="#/tim-san">Xem tất cả 10 cụm sân →</a></div><div class="grid3">
 ${top.map(c=>`<div class="cc"><div class="img"${P("illustrated-choices local-zooming")}><a href="#/san/${c.id}">${courtSVG(c)}</a>${heartBtn(c)}</div><a href="#/san/${c.id}"><h3>${c.name}</h3></a><div class="sub">${c.area} · ${c.n} sân ${c.type.toLowerCase()}</div><div class="pr">Từ ${vnd(c.price)}/giờ</div></div>`).join("")}</div></div></section>`,{nav:"home"});
}

/* ====== 2–3. TÌM SÂN ====== */
function filtered(){
 const F=S.F;
 let L=COURTS.filter(c=>{
  if(F.areas.size&&!F.areas.has(c.area))return false;
  if(F.price==="lt100"&&!(c.price<100000))return false;
  if(F.price==="100-150"&&!(c.price>=100000&&c.price<=150000))return false;
  if(F.price==="gt150"&&!(c.price>150000))return false;
  if(F.type.size&&!F.type.has(c.type))return false;
  if(F.time!=="all"){
   const [a,b]=F.time.split("-").map(Number);let ok=false;
   for(let h=a;h<b&&!ok;h++)for(let s=1;s<=Math.min(c.n,4);s++)if(slotState(c.id,22,s,h)==="T"){ok=true;break}
   if(!ok)return false;
  }
  if(F.q&&!norm(c.name+" "+c.area+" "+c.addr).includes(norm(F.q)))return false;
  return true;
 });
 const k={fit:()=>0,asc:(a,b)=>a.price-b.price,desc:(a,b)=>b.price-a.price,rate:(a,b)=>b.rate-a.rate,free:(a,b)=>b.free-a.free}[F.sort];
 return [...L].sort(k);
}
function resultsHTML(){
 const L=filtered();
 if(!L.length)return `<div class="empty"><b>Không có sân phù hợp bộ lọc</b><p>Thử bỏ bớt bộ lọc hoặc <button class="clear" data-act="clear">xóa tất cả bộ lọc</button>.</p></div>`;
 if(S.F.view==="map"){
  return `<div class="demo" style="padding:16px"${P("local-zooming datatips",1)}><p class="how" style="margin-bottom:10px">Đang hiện <b>${L.length} cụm sân</b> khớp bộ lọc. Rê chuột để phóng to 3× bằng kính lúp; bấm vào chấm sân để mở chi tiết.</p><div class="mapbox" id="fmap">${mapSVG(L)}<div class="lens" id="flens"></div></div></div>`;
 }
 return L.map(c=>{const f=freeInfo(c);return `<div class="row" data-id="${c.id}"><div class="img"${P("illustrated-choices")}><a href="#/san/${c.id}">${courtSVG(c)}</a>${heartBtn(c)}</div>
 <div><a href="#/san/${c.id}" style="color:inherit"><h3>${c.name}</h3></a><div class="ad">${c.addr}, ${c.area}</div><div>${c.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
 <div class="rt">☆ ${String(c.rate).replace(".",",")} · ${c.rv} đánh giá</div>
 <span class="free ${f.n?"":"out"}" data-tip="${esc(f.tip)}"${P("datatips")}>${f.n?`Còn ${f.n} khung giờ trống ngày 22/11`:"Hết khung giờ trống ngày 22/11"}</span></div>
 <div class="pr"><small>Từ</small><b>${vnd(c.price)}</b> <em>/giờ</em><br><a class="btn ${f.n?"":"ghost"} sm" href="#/san/${c.id}">${f.n?"Xem sân":"Xem lịch khác"}</a></div></div>`}).join("");
}
function pgFind(){
 const F=S.F,cnt=a=>COURTS.filter(c=>c.area===a).length;
 const prices=[["all","Mọi mức giá"],["lt100","Dưới 100.000đ"],["100-150","100–150.000đ"],["gt150","Trên 150.000đ"]];
 const times=[["all","Tất cả"],["6-8","06–08"],["16-18","16–18"],["18-20","18–20"],["20-22","20–22"]];
 return page(`<div class="wrap find"><aside class="filter"${P("dynamic-queries")}><h3>Bộ lọc</h3>
 <div class="fg"><h4>Khu vực</h4>${AREAS.map(a=>`<label><input type="checkbox" data-act="area" value="${a}" ${F.areas.has(a)?"checked":""}> ${a}<em>${cnt(a)} cụm</em></label>`).join("")}</div>
 <div class="fg"><h4>Giá thuê mỗi giờ</h4><div class="chips">${prices.map(p=>`<button class="chip ${F.price===p[0]?"on":""}" data-act="price" data-v="${p[0]}">${p[1]}</button>`).join("")}</div></div>
 <div class="fg"><h4>Thời gian chơi</h4><div style="margin-bottom:10px"${P("good-defaults")}><input type="text" value="Chủ nhật, 22/11/2026" readonly></div><div class="chips">${times.map(p=>`<button class="chip ${F.time===p[0]?"on":""}" data-act="time" data-v="${p[0]}">${p[1]}</button>`).join("")}</div></div>
 <div class="fg"><h4>Loại sân</h4><div class="chips">${["Ngoài trời","Trong nhà","Có mái che"].map(t=>`<button class="chip ${F.type.has(t)?"on":""}" data-act="type" data-v="${t}">${t}</button>`).join("")}</div></div>
 <button class="clear" data-act="clear">Xóa tất cả bộ lọc</button></aside>
 <section><div class="rhead"><div><h1>Tìm sân Pickleball tại Đà Nẵng</h1><p id="rcount"></p></div>
 <div class="rtools">
  <div class="vsw" title="Chuyển chế độ xem danh sách / bản đồ"${P("local-zooming",1)}><button class="${F.view==="list"?"on":""}" data-act="fview" data-v="list">Danh sách</button><button class="${F.view==="map"?"on":""}" data-act="fview" data-v="map">Bản đồ</button></div>
  <label class="sort"${P("dropdown-chooser sortable-table")}>Sắp xếp: <select id="sortSel">${[["fit","Phù hợp nhất"],["asc","Giá thấp → cao"],["desc","Giá cao → thấp"],["rate","Đánh giá cao nhất"],["free","Nhiều giờ trống nhất"]].map(o=>`<option value="${o[0]}" ${F.sort===o[0]?"selected":""}>${o[1]}</option>`).join("")}</select></label>
 </div></div>
 <div class="search"${P("autocompletion input-prompt",1)}><input id="q" autocomplete="off" placeholder="Tìm tên sân, khu vực, đường… (ví dụ: Mỹ Khê, Cẩm Lệ)" value="${esc(F.q)}"><div class="sug" id="sug"></div></div>
 <div id="results">${resultsHTML()}</div></section></div>`,{nav:"find",crumbs:[["Trang chủ","#/"],["Tìm sân"]]});
}
function updResults(){
 $("#results").innerHTML=resultsHTML();
 $("#rcount").textContent=`${filtered().length} cụm sân · Danh sách tự cập nhật khi bạn chọn bộ lọc · Chủ nhật, 22/11/2026`;
 if(S.F.view==="map")bindLens("#fmap","#flens");
 decorate();
}

/* ====== 4. CHI TIẾT SÂN ====== */
function gridHTML(c){
 const n=Math.min(c.n,4);
 let h=`<div></div>${HOURS.map(x=>`<div class="hh" data-col="${x}">${hh(x)}</div>`).join("")}`;
 for(let s=1;s<=n;s++){h+=`<div class="rl" data-row="${s}">Sân ${s}</div>`;
  for(const x of HOURS){const st=slotState(c.id,S.day,s,x);const sel=S.court===c.id&&S.san===s&&S.hours.includes(x);
   const cl=sel?"sel":st==="T"?"free":st==="B"?"booked":"maint";
   const lb=sel?"Đã chọn":st==="T"?"Trống":st==="B"?"Đã đặt":"Bảo trì";
   const tip=st==="T"||sel?`Sân ${s} · ${hh(x)}–${hh(x+1)} · ${vnd(priceAt(c,x))}/giờ${sel?" (đang chọn)":" · bấm để chọn"}`:st==="B"?`Sân ${s} · ${hh(x)} đã có người đặt`:`Sân ${s} đang bảo trì khung ${hh(x)}`;
   h+=`<button class="slot ${cl}" data-act="slot" data-san="${s}" data-hr="${x}" data-row="${s}" data-col="${x}" data-tip="${esc(tip)}"${cl==="booked"||cl==="maint"?" tabindex='-1'":""}>${lb}</button>`}}
 return h;
}
function pgDetail(id){
 const c=cById(id);if(!c)return pgHome();
 if(S.court!==id){S.court=id;Object.assign(S,defaultSel(id,S.day))}
 const i=COURTS.indexOf(c),pv=COURTS[i-1],nx=COURTS[i+1];
 const pal=[c.pal,(c.pal+2)%4,(c.pal+3)%4];
 return page(`<div class="wrap"><div class="dh"><h1>${c.name}</h1><div class="meta"><span>☆ <b>${String(c.rate).replace(".",",")}</b> · ${c.rv} đánh giá</span><span>${c.addr}, ${c.area}, Đà Nẵng</span><span>Mở cửa 05:30 – 22:00</span></div></div>
 <div class="dgrid"><div>
 <div class="gal" id="gal" data-pal="${pal.join(",")}" data-id="${c.id}"${P("overview-detail illustrated-choices")}>${galHTML(c,pal)}</div>
 <div class="info"><h3>Thông tin sân</h3><dl>
 <div class="ir"><dt>Giờ mở cửa</dt><dd>05:30 – 22:00 hằng ngày</dd></div>
 <div class="ir"><dt>Loại sân</dt><dd>${c.n} sân ${c.type.toLowerCase()}, mặt acrylic, có đèn chiếu sáng</dd></div>
 <div class="ir"><dt>Tiện ích</dt><dd>Bãi giữ xe, nước uống, thuê vợt 30.000đ/giờ</dd></div>
 <div class="ir"><dt>Chính sách hủy</dt><dd>Miễn phí hủy trước giờ chơi 24 giờ</dd></div></dl></div>
 <div class="cal"><h3>Lịch trống ngày ${dayLabel(S.day)}</h3>
 <div class="days"${P("good-defaults")}>${DAYS.map(d=>`<button class="day ${S.day===d[1]?"on":""}" data-act="day" data-d="${d[1]}">${d[0]}<b>${d[1]}</b></button>`).join("")}</div>
 <div class="legend"><span><i class="lg-f"></i>Còn trống</span><span><i class="lg-s"></i>Đang chọn</span><span><i class="lg-b"></i>Đã đặt</span><span><i class="lg-m"></i>Không khả dụng</span></div>
 <div class="sg spot" id="sg"${P("data-spotlight datatips")}>${gridHTML(c)}</div>
 <div class="seq"${P("sequence")}><span>${pv?`<a href="#/san/${pv.id}">← <small>Sân trước</small><b>${pv.name}</b></a>`:`← <small>Sân trước</small>Đầu danh sách`}</span><a class="btn ghost sm" href="#/tim-san">Về danh sách tìm sân</a><span style="text-align:right">${nx?`<a href="#/san/${nx.id}"><small>Sân tiếp theo</small><b>${nx.name} →</b></a>`:`<small>Sân tiếp theo</small>Cuối danh sách`}</span></div></div>
 </div>
 <aside class="panel" id="dpanel">${panelHTML(c)}</aside></div></div>`,{nav:"find",crumbs:[["Trang chủ","#/"],["Tìm sân","#/tim-san"],[c.name]]});
}
function galHTML(c,pal){return `<div data-act="gal" data-i="0" class="cur" data-tip="Góc nhìn chính (đang phóng to)">${courtSVG(c,pal[0])}</div><div data-act="gal" data-i="1" data-tip="Bấm để xem lớn góc nhìn này">${courtSVG(c,pal[1])}</div><div data-act="gal" data-i="2" data-tip="Bấm để xem lớn góc nhìn này">${courtSVG(c,pal[2])}</div>`}
function panelHTML(c){
 const s=sum(),lo=c.price,hi=c.price+40000;
 return `<div class="from">Từ</div><div class="big">${vnd(c.price)} <em>/giờ</em></div><hr><div class="pl"><span>Trước 17:00</span><b>${vnd(lo)}</b></div><div class="pl"><span>Từ 17:00</span><b>${vnd(hi)}</b></div><hr>
 <div style="font-size:12px;font-weight:700;margin-bottom:6px">Lựa chọn của bạn</div>
 <div class="mychoice">${s.hs.length?`<b>Sân ${S.san} · ${dayLabel(S.day)}</b>${s.rng}`:"Chọn khung giờ trong lịch bên trái"}</div>
 <div class="pl"><span>Tạm tính (${s.calc})</span><b>${s.hs.length?vnd(s.tot):"0đ"}</b></div>
 <div style="height:14px"></div>${s.hs.length?`<a class="btn block" href="#/dat-san/1">Tiếp tục đặt sân</a>`:`<button class="btn block" disabled>Tiếp tục đặt sân</button>`}<div class="note">Chưa thu tiền cho đến khi bạn thanh toán ở bước 3.</div>`;
}
function refreshDetail(){const c=cById(S.court);$("#sg").innerHTML=gridHTML(c);$("#dpanel").innerHTML=panelHTML(c);decorate()}

/* ====== 5–6. ĐẶT SÂN BƯỚC 1 & 2 ====== */
function dayChips(act){return DAYS.map(d=>`<button class="day lg ${S.day===d[1]?"on":""}" data-act="${act}" data-d="${d[1]}">${d[0]}<b style="font-size:17px">${d[1]}</b></button>`).join("")}
function pgBook1(){
 const c=cById(S.court),n=Math.min(c.n,4);
 const slots=HOURS.map(x=>{const st=slotState(c.id,S.day,S.san,x),sel=S.hours.includes(x);
  const tip=st==="T"||sel?`Sân ${S.san} · ${hh(x)}–${hh(x+1)} · ${vnd(priceAt(c,x))}/giờ`:st==="B"?"Khung giờ đã có người đặt":"Sân đang bảo trì";
  return `<button class="bs ${sel?"sel":st==="T"?"":st==="B"?"booked":"maint"}" data-act="slot" data-san="${S.san}" data-hr="${x}" data-tip="${esc(tip)}">${hh(x)}<small>${sel?"Đã chọn":st==="T"?"Trống":st==="B"?"Đã đặt":"Bảo trì"}</small></button>`}).join("");
 const s=sum();
 return page(`<div class="wrap"><div class="bhead"><div><h1>Đặt sân</h1><p>Bước 1 · Chọn ngày, sân và khung giờ</p></div>${stepper(1)}</div>
 <div class="bgrid"><div>
 <div class="blk"${P("good-defaults")}><h3>Chọn ngày</h3><div class="days" style="margin:0">${dayChips("day1")}</div></div>
 <div class="blk"><h3>Chọn sân</h3><div class="chips">${Array.from({length:n},(_,i)=>`<button class="sbtn ${S.san===i+1?"on":""}" data-act="san1" data-s="${i+1}">Sân ${i+1}</button>`).join("")}</div></div>
 <div class="blk" style="border:0"><h3>Chọn khung giờ · Sân ${S.san}</h3><div class="big-slots"${P("datatips")}>${slots}</div>
 <div class="legend"><span><i class="lg-f"></i>Còn trống</span><span><i class="lg-s"></i>Đang chọn</span><span><i class="lg-b"></i>Đã đặt</span><span><i class="lg-m"></i>Không khả dụng</span></div>
 <div class="hint"${P("input-hints")}>Chọn các khung giờ liền nhau. Giá từ 17:00 là ${vnd(priceAt(c,17))}/giờ.</div></div></div>
 <div>${summaryBox(1)}${s.hs.length?`<a class="btn block" href="#/dat-san/2">Tiếp tục</a>`:`<button class="btn block" disabled>Tiếp tục</button>`}<a class="btn ghost block" href="#/san/${c.id}">Quay lại chi tiết sân</a></aside></div></div></div>`,
 {nav:"find",crumbs:[["Trang chủ","#/"],["Tìm sân","#/tim-san"],[c.name,"#/san/"+c.id],["Đặt sân"]]});
}
function pgBook2(){
 const c=cById(S.court),b=S.b,e=S.errs||{},n=Math.min(c.n,4);
 const errList=Object.keys(e);
 const F=(k,label,inner,hint,pat)=>`<div class="fl ${e[k]?"bad":""} ${k==="note"||k==="email"?"full":""}" id="f_${k}"${pat||""}><label>${label}</label>${inner}${hint?`<div class="hint">${hint}</div>`:""}<div class="em">${e[k]||""}</div></div>`;
 return page(`<div class="wrap"><div class="bhead"><div><h1>Xác nhận</h1><p>Bước 2 · Kiểm tra thông tin trước khi thanh toán</p></div>${stepper(2)}</div>
 <div class="bgrid"><div>
 ${errList.length?`<div class="errbox"${P("same-page-errors")} style="margin-top:18px"><b>Vui lòng kiểm tra ${errList.length} mục dưới đây:</b><ul>${errList.map(k=>`<li><a data-act="focusf" data-k="${k}">${e[k]}</a></li>`).join("")}</ul></div>`:""}
 <div class="blk"><div class="fib"${P("fill-in-the-blanks dropdown-chooser",1)}>Tôi muốn đặt <select data-act="fibSan">${Array.from({length:n},(_,i)=>`<option value="${i+1}" ${S.san===i+1?"selected":""}>Sân ${i+1}</option>`).join("")}</select> ngày <select data-act="fibDay">${DAYS.map(d=>`<option value="${d[1]}" ${S.day===d[1]?"selected":""}>${dayShort(d[1])} ${d[1]}/11</option>`).join("")}</select> từ <select data-act="fibHr">${[16,17,18,19,20].map(x=>`<option value="${x}" ${S.hours[0]===x?"selected":""}>${hh(x)}</option>`).join("")}</select> trong <select data-act="fibLen">${[1,2,3].map(x=>`<option ${S.hours.length===x?"selected":""}>${x}</option>`).join("")}</select> giờ.${S.fibWarn?`<div style="font-size:12px;color:var(--red);line-height:1.4;margin-top:4px">${S.fibWarn}</div>`:""}</div></div>
 <div class="blk"><h3>Thông tin người đặt</h3>
 <div class="f2">
 ${F("name","Họ và tên",`<input class="inp" data-f="name" value="${esc(b.name)}" placeholder="Ví dụ: Nguyễn Văn A">`,"",P("good-defaults"))}
 ${F("phone","Số điện thoại",`<input class="inp" data-f="phone" value="${esc(b.phone)}" placeholder="0905 000 123">`,"Nhập kiểu nào cũng được: 0905000123, 0905.000.123 hoặc +84 905 000 123.",P("forgiving-format input-hints"))}
 ${F("email","Email",`<input class="inp" data-f="email" value="${esc(b.email)}" placeholder="ten@example.com">`,"Chúng tôi gửi xác nhận đặt sân về địa chỉ này.",P("input-hints"))}
 ${F("note","Ghi chú cho sân (không bắt buộc)",`<textarea data-f="note" placeholder="Ví dụ: Thuê thêm 2 vợt, cần hóa đơn…">${esc(b.note)}</textarea>`,"",P("input-prompt"))}
 </div></div>
 <div class="blk"><h3>Phương thức thanh toán</h3><div class="pay on"${P("good-defaults")}><span class="rd"></span><div><b>VietQR</b><small>Quét mã bằng ứng dụng ngân hàng, xác nhận trong vài giây</small></div></div><div class="pay off"><span class="rd"></span><div><b>Thẻ ATM nội địa</b><small>Chưa hỗ trợ trong phiên bản này</small></div></div></div>
 <div class="fl ${e.agree?"bad":""}" id="f_agree"><label class="chk" style="font-weight:500;font-size:13px"><input type="checkbox" data-f="agree" ${b.agree?"checked":""}> Tôi đã đọc chính sách hủy sân: miễn phí hủy trước giờ chơi 24 giờ.</label><div class="em">${e.agree||""}</div></div></div>
 <div>${summaryBox(2)}<button class="btn block" data-act="confirm"${P("modal")}>Xác nhận đặt sân</button><a class="btn ghost block" href="#/dat-san/1">Quay lại bước 1</a></aside></div></div></div>`,
 {nav:"find",crumbs:[["Trang chủ","#/"],["Tìm sân","#/tim-san"],[c.name,"#/san/"+c.id],["Đặt sân"]]});
}

/* ====== 8–10. THANH TOÁN ====== */
function qrSVG(){
 let r="",seed=42;const rnd=()=>(seed=(seed*1664525+1013904223)>>>0)/4294967296;const N=25;
 const box=(x,y,bx,by)=>{const X=x-bx,Y=y-by;return X>=0&&X<7&&Y>=0&&Y<7&&(X===0||X===6||Y===0||Y===6||(X>=2&&X<=4&&Y>=2&&Y<=4))};
 const inQuiet=(x,y)=>(x<8&&y<8)||(x>=N-8&&y<8)||(x<8&&y>=N-8);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
  const on=inQuiet(x,y)?(box(x,y,0,0)||box(x,y,N-7,0)||box(x,y,0,N-7)):rnd()>.5;
  if(on)r+=`<rect x="${x}" y="${y}" width="1" height="1" fill="#1b1b1b"/>`;
 }
 return `<svg viewBox="0 0 25 25" width="100%" shape-rendering="crispEdges">${r}</svg>`;
}
function fmtTime(t){return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}
function pgPay(){
 const c=cById(S.court),st=S.pay.state,s=sum();
 const alert=st==="wait"?`<div class="alert warn"><span>🕒</span><div><b>Đang chờ thanh toán</b>Vui lòng chuyển khoản trong <span id="cd">${fmtTime(S.pay.left)}</span>. Sau thời gian này khung giờ sẽ được mở lại.</div></div>`
 :st==="expired"?`<div class="alert bad"${P("same-page-errors")}><span>⚠</span><div><b>Giao dịch đã hết hạn</b>Chưa nhận được tiền trong 10 phút nên khung giờ đã được mở lại. Bạn có thể tạo mã mới.</div></div>`
 :`<div class="alert ok"><span>✓</span><div><b>Đã nhận thanh toán</b>Chúng tôi đã nhận ${vnd(s.tot)} lúc 11:14. Đơn SC-2611-0042 đã được xác nhận.</div></div>`;
 const tl=st==="wait"?[["d","Đã tạo đơn đặt sân","11:04"],["w","Chờ nhận tiền","Đang chờ…"],["n","Đặt sân được xác nhận","Chưa thực hiện"]]
 :st==="expired"?[["d","Đã tạo đơn đặt sân","11:04"],["x","Chờ nhận tiền","Hết hạn 11:14"],["n","Đặt sân được xác nhận","Chưa thực hiện"]]
 :[["d","Đã tạo đơn đặt sân","11:04"],["d","Đã nhận thanh toán","11:14"],["d","Đặt sân được xác nhận","11:14"]];
 const acts=st==="wait"?`<button class="btn block" data-act="paid"${P("modal")}>Tôi đã chuyển khoản</button><a class="btn ghost block" href="#/dat-san/2">Quay lại bước 2</a><button class="sim" data-act="expire">Mô phỏng: giao dịch hết hạn</button>`
 :st==="expired"?`<button class="btn block" data-act="renew">Tạo lại mã thanh toán</button><a class="btn ghost block" href="#/san/${c.id}">Chọn giờ khác</a>`
 :`<a class="btn block" href="#/lich-su">Xem lịch sử đặt sân</a><a class="btn ghost block" href="#/">Về trang chủ</a>`;
 return page(`<div class="wrap"><div class="bhead"><div><h1>Thanh toán</h1><p>Bước 3 · Quét mã VietQR bằng ứng dụng ngân hàng</p></div>${stepper(st==="paid"?4:3)}</div>
 <div class="bgrid"><div>${alert}
 <div class="qrbox"><div class="qr ${st==="expired"?"exp":""}">${st==="expired"?"Mã QR<br>đã hết hạn":qrSVG()}</div><dl><h3>Thông tin chuyển khoản</h3>
 <div class="kv"><span>Ngân hàng</span><b>Vietcombank (minh họa)</b></div><div class="kv"><span>Số tài khoản</span><b>0011 0000 1234</b></div><div class="kv"><span>Chủ tài khoản</span><b>CTY TNHH SMASH COUNT</b></div><div class="kv"><span>Số tiền</span><b class="am">${vnd(s.tot)}</b></div><div class="kv"><span>Nội dung</span><b>SC2611 0042 MINHANH</b></div></dl></div>
 <div class="tl"><h3>Trạng thái giao dịch</h3>${tl.map(t=>`<div class="it ${t[0]}"><i>${t[0]==="d"?"✓":t[0]==="x"?"×":""}</i>${t[1]}<span>${t[2]}</span></div>`).join("")}</div></div>
 <div>${summaryBox(3)}${acts}</aside></div></div></div>`,
 {nav:"find",crumbs:[["Trang chủ","#/"],["Tìm sân","#/tim-san"],[c.name,"#/san/"+c.id],["Đặt sân","#/dat-san/2"],["Thanh toán"]]});
}

/* ====== 11. LỊCH SỬ ĐẶT SÂN ====== */
function histRows(){
 const H=S.H,f={all:()=>true,pay:o=>o.st==="Chờ thanh toán",done:o=>o.st==="Đã thanh toán",cancel:o=>o.st==="Đã hủy"}[H.f];
 const k={ts:"ts",p:"p",id:"id",st:"st",c:"c"}[H.col];
 return ORDERS.filter(f).sort((a,b)=>(a[k]>b[k]?1:a[k]<b[k]?-1:0)*H.dir);
}
function histBody(){
 const cl={"Chờ thanh toán":"w","Đã thanh toán":"o","Đã hủy":"c"};
 return histRows().map(o=>`<tr data-oid="${o.id}"><td>${o.id}</td><td><b>${o.c}</b><small>${o.s}</small></td><td>${o.t}</td><td>${vnd(o.p)}</td><td><span class="pill ${cl[o.st]}">${o.st}</span></td><td>${o.a==="Thanh toán ngay"?`<a class="btn sm" href="#/thanh-toan">${o.a}</a>`:o.a==="Đặt lại"?`<a href="#/san/${o.cid}"><b>${o.a}</b></a>`:`<a data-act="odetail" data-id="${o.id}" style="cursor:pointer"><b>${o.a}</b></a>`}${canCancel(o)?` <a data-act="cancelAsk" data-id="${o.id}" style="cursor:pointer;color:var(--red);margin-left:10px"><b>Hủy đơn</b></a>`:""}</td></tr>`).join("");
}
function pgHist(){
 const n=f=>ORDERS.filter(o=>({all:1,pay:o.st==="Chờ thanh toán",done:o.st==="Đã thanh toán",cancel:o.st==="Đã hủy"})[f]).length;
 const th=(k,l)=>`<th class="s" data-act="sort" data-k="${k}">${l} ${S.H.col===k?(S.H.dir>0?"▲":"▼"):""}</th>`;
 return page(`<div class="wrap"><div class="ptitle" style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px"><div><h1>Lịch sử đặt sân</h1><p style="margin:4px 0 0">Minh Anh · ${ORDERS.length} đơn đặt trong 3 tháng gần đây</p></div><a class="btn" href="#/tim-san">Đặt sân mới</a></div>
 <div class="tabs" style="justify-content:space-between;align-items:center"><div class="tabs" style="margin:0"${P("dynamic-queries")}>${[["all","Tất cả"],["pay","Chờ thanh toán"],["done","Đã thanh toán"],["cancel","Đã hủy"]].map(t=>`<button class="chip ${S.H.f===t[0]?"on":""}" data-act="hf" data-f="${t[0]}">${t[1]} (${n(t[0])})</button>`).join("")}</div>
 <div class="search" style="margin:0;width:270px"${P("jump-to-item input-prompt",1)}><input id="jump" placeholder="Nhảy tới đơn… (mã hoặc tên sân)" style="height:36px"></div></div>
 <table class="tbl stripe" id="htbl"${P("sortable-table row-striping")}><thead><tr>${th("id","Mã đơn")}${th("c","Sân")}${th("ts","Thời gian chơi")}${th("p","Tổng tiền")}${th("st","Trạng thái")}<th>Hành động</th></tr></thead><tbody>${histBody()}</tbody></table></div>`,
 {nav:"",crumbs:[["Trang chủ","#/"],["Tài khoản","#/tai-khoan"],["Lịch sử đặt sân"]]});
}

/* ====== 12, 14, 15, 16, 17–20. TÀI KHOẢN · YÊU THÍCH · KHÁM PHÁ · CHÍNH SÁCH ====== */
function pgAccount(){
 const g=(t,items)=>`<div><h5>${t}</h5>${items.map(i=>`<a class="m" href="${i[2]}"${i[3]?` data-act="${i[3]}"`:""}><span><b>${i[0]}</b><small>${i[1]}</small></span><span style="color:var(--mut)">›</span></a>`).join("")}</div>`;
 return page(`<div class="wrap"><div class="ptitle"><h1>Tài khoản của tôi</h1><p>Nguyễn Minh Anh · 0905 000 123 · Thành viên từ 09/2026</p></div><div class="menu2"${P("menu-page")}>
 ${g("ĐẶT SÂN",[["Lịch sử đặt sân","Xem và thanh toán các đơn đã đặt","#/lich-su"],["Sân yêu thích","Các sân bạn đã thả tim","#/yeu-thich"]])}
 ${g("CÁ NHÂN",[["Thông tin cá nhân","Họ tên, số điện thoại, email","#/tai-khoan","accInfo"],["Thông báo","Nhắc lịch chơi, trạng thái thanh toán","#/tai-khoan","accNoti"]])}
 ${g("THANH TOÁN",[["Phương thức thanh toán","VietQR và tài khoản đã lưu","#/tai-khoan","accPay"]])}
 ${g("PHIÊN ĐĂNG NHẬP",[["Đăng xuất","Thoát khỏi tài khoản trên thiết bị này","#/"]])}</div></div>`,{crumbs:[["Trang chủ","#/"],["Tài khoản"]]});
}
function pgExplore(){
 return page(`<div class="wrap"><div class="ptitle"><h1>Khám phá</h1><p>Ưu đãi, câu lạc bộ và giải đấu quanh các cụm sân Pickleball ở Đà Nẵng.</p></div>
 <div class="menu1"${P("menu-page")}><h5>KHÁM PHÁ</h5>
 <a class="m" href="#/uu-dai"><span><b>Ưu đãi</b><small>Giảm giá theo giờ, theo gói và cho người chơi mới</small></span><span style="color:var(--mut)">›</span></a>
 <a class="m" href="#/clb"><span><b>Câu lạc bộ</b><small>Nhóm chơi cố định theo khu vực và trình độ</small></span><span style="color:var(--mut)">›</span></a>
 <a class="m" href="#/giai-dau"><span><b>Giải đấu</b><small>Giải phong trào, lệ phí và lịch thi đấu</small></span><span style="color:var(--g)">›</span></a>
 </div></div>`,{nav:"explore",crumbs:[["Trang chủ","#/"],["Khám phá"]]});
}
function pgFav(){
 const L=COURTS.filter(c=>S.fav.has(c.id));
 return page(`<div class="wrap"><div class="ptitle"><h1>Sân yêu thích</h1><p style="margin-top:4px">Những sân bạn đã thả tim. Bấm tim lần nữa để bỏ khỏi danh sách.</p></div>
 ${L.length?`<div id="results" style="margin-top:20px">${L.map(c=>{const f=freeInfo(c);return `<div class="row"><div class="img"${P("illustrated-choices")}><a href="#/san/${c.id}">${courtSVG(c)}</a>${heartBtn(c)}</div><div><a href="#/san/${c.id}" style="color:inherit"><h3>${c.name}</h3></a><div class="ad">${c.addr}, ${c.area}</div><span class="free ${f.n?"":"out"}" data-tip="${esc(f.tip)}"${P("datatips")}>${f.n?`Còn ${f.n} khung giờ trống ngày 22/11`:"Hết khung giờ trống ngày 22/11"}</span></div><div class="pr"><b>${vnd(c.price)}</b> <em>/giờ</em><br><a class="btn sm" href="#/san/${c.id}">${f.n?"Đặt sân":"Xem lịch khác"}</a></div></div>`}).join("")}</div>`
 :`<div class="card" style="text-align:center;padding:44px;margin-top:16px"><h3 style="font-size:17px">Bạn chưa có sân yêu thích nào</h3><p style="color:var(--mut);font-size:13px;margin:8px 0 16px">Bấm biểu tượng tim ở trang Tìm sân để lưu những sân bạn thích.</p><a class="btn out sm" href="#/tim-san">Đi tới Tìm sân</a></div>`}</div>`,{crumbs:[["Trang chủ","#/"],["Tài khoản","#/tai-khoan"],["Sân yêu thích"]]});
}
function listPage(title,sub,items,btn,link){
 return page(`<div class="wrap"><div class="ptitle"><h1>${title}</h1><p>${sub}</p></div>${items.map(x=>`<div class="big-card"><div><small class="${x.am?"am":""}">${x.k}</small><h3>${x.t}</h3><div class="l2">${x.m}</div><div class="l3">${x.d}</div></div><a class="btn" href="${x.l||link}">${x.b||btn}</a></div>`).join("")}</div>`,{nav:"explore",crumbs:[["Trang chủ","#/"],["Khám phá","#/kham-pha"],[title]]});
}
function pgText(t,items){
 return page(`<div class="wrap"><div class="ptitle"><h1>${t}</h1></div><div class="card policy" style="padding:26px"><h3 style="font-size:18px;margin-bottom:12px">${t}</h3>${items.map(i=>`<div class="it"><b>${i[0]}</b><span>${i[1]}</span></div>`).join("")}<a class="btn ghost sm" style="margin-top:18px" href="#/">Về trang chủ</a></div></div>`,{crumbs:[["Trang chủ","#/"],[t]]});
}
