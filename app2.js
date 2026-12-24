/* ====== TRANG LÝ THUYẾT (SLIDE THEO 2 FILE PDF) ====== */
let SL=0;
function slides(){
 const L=[];
 L.push({t:"Mở đầu · SMASH COUNT",h:`<div class="grp">Môn Giao tiếp Người – Máy (HCI)</div><h1>Các mẫu thiết kế giao diện<br>áp dụng vào SMASH COUNT</h1><ul><li><b>PDF 1 – Form & Controls:</b> 4 nguyên tắc cơ bản, lựa chọn control & 10 mẫu thiết kế nhập liệu</li><li><b>PDF 2 – Đồ họa thông tin:</b> 5 vấn đề cốt lõi, 8 biến thị giác & 13 mẫu hiển thị dữ liệu</li><li><b>Website Demo:</b> Ứng dụng đặt sân Pickleball Đà Nẵng (dựng từ Figma + phần phát triển thêm)</li></ul><div class="foot"><span>Bấm ← → để chuyển slide · Phím P bật Chế độ Mẫu thiết kế</span><span>SMASH COUNT · Đà Nẵng</span></div>`});
 L.push({t:"PDF 1 · Nguyên tắc cơ bản",h:`<div class="grp">PDF 1 · Trang 2</div><h1>Các nguyên tắc cơ bản khi thiết kế nhập liệu</h1><ul>${LESSON.principles.map(x=>`<li>${x}</li>`).join("")}</ul>`});
 L.push({t:"PDF 1 · Lựa chọn Control",h:`<div class="grp">PDF 1 · Trang 2</div><h1>Lựa chọn Control</h1><ul><li>Những yếu tố cần xem xét khi lựa chọn control:<ul><li><b>Sự tương tự với các ứng dụng khác</b> (người dùng áp dụng thói quen sẵn có)</li><li><b>Người dùng:</b><ul><li>Kinh nghiệm phổ thông (người mới đặt sân lần đầu)</li><li>Kinh nghiệm chuyên môn (chủ sân / người đặt quen)</li></ul></li></ul></li></ul>`});

 const pdf1Keys=["good-defaults","forgiving-format","structured-format","fill-in-the-blanks","input-hints","input-prompt","autocompletion","dropdown-chooser","illustrated-choices","same-page-errors"];
 const pdf2Keys=["overview-detail","datatips","data-spotlight","dynamic-queries","data-brushing","local-zooming","row-striping","sortable-table","jump-to-item","cascading-lists","tree-table","multi-y","treemap"];

 const patSlide=id=>{
  const p=PAT[id];
  const extra=id==="row-striping"?`<p style="margin-top:8px;font-size:14px;color:#555"><b>Trả lời câu hỏi PDF 2 tr.28 ("Tại sao không dùng?"):</b> Với danh sách ít cột / hàng ngắn (như Windows Explorer), khoảng cách giữa các cột hẹp nên mắt dễ bám dòng sẵn; thêm vạch kẻ sẽ gây rối mắt.</p>`:"";
  return {t:`${p.n} (${p.src})`,h:`<div class="grp">${p.g} · ${p.src}</div><h1>${p.n}</h1><div class="cols"><div><div class="box"><h4>Mô tả</h4><p>${p.d}</p></div><div class="box" style="margin-top:14px"><h4>Sử dụng khi</h4><p>${p.u}</p>${extra}</div></div><div><div class="box"><h4>Tại sao?</h4><p>${p.y}</p></div><div class="box" style="margin-top:14px;background:#fdebe3"><h4 style="color:#d95324">Áp dụng trong SMASH COUNT</h4><p>${p.place}</p><p style="margin-top:10px"><a href="${p.w}" data-pm="1" style="font-weight:800">Mở trang minh họa (bật sẵn Mẫu thiết kế) →</a></p></div></div></div>`};
 };

 pdf1Keys.forEach(k=>L.push(patSlide(k)));
 L.push({t:"PDF 1 · Bài tập kiểm thử",h:`<div class="grp">Bài tập (PDF 1 · Trang 19)</div><h1>Kiểm thử khả năng sử dụng (Usability Testing)</h1><ul><li>Mỗi nhóm 3 sinh viên, chọn 1 ứng dụng thực tế</li><li>Thực hiện kiểm thử khả năng sử dụng với <b>2 người dùng mới</b></li><li>Quay video lúc người dùng thao tác (ghi thời gian, điểm vướng, lỗi)</li><li>Đề xuất chỉnh sửa giao diện để dễ sử dụng hơn</li></ul><p style="margin-top:20px"><a href="#/phat-trien" style="font-weight:800">Xem kế hoạch kiểm thử & đề xuất cải tiến cho SMASH COUNT →</a></p>`});

 L.push({t:"PDF 2 · 5 vấn đề Đồ họa thông tin",h:`<div class="grp">Đồ họa thông tin · PDF 2 (A Picture Is Worth A Thousand Words)</div><h1>Năm vấn đề cần xem xét</h1><ul>${LESSON.five.map(f=>`<li><b>${f[0]}</b><br><small>${f[1]}</small></li>`).join("")}</ul>`});
 L.push({t:"PDF 2 · Chọn mô hình dữ liệu",h:`<div class="grp">Đồ họa thông tin · PDF 2 – Trang 4</div><h1>Chọn mô hình nào để thể hiện dữ liệu?</h1><table><tr><th>Mô hình (Model)</th><th>Đồ họa thường dùng</th><th>Áp dụng trong SMASH COUNT</th></tr><tr><td><b>Linear</b></td><td>List, single-variable plot</td><td>Danh sách 10 cụm sân Tìm sân</td></tr><tr><td><b>Tabular</b></td><td>Spreadsheet, Sortable Table, Multi-Y plot</td><td>Lịch trống, Lịch sử đặt sân, Multi-Y</td></tr><tr><td><b>Hierarchical</b></td><td>Tree, Cascading Lists, Tree Table, Treemap</td><td>Khu vực → Cụm sân → Sân → Giờ</td></tr><tr><td><b>Network (organic)</b></td><td>Directed graph, flowchart</td><td>Luồng đặt sân Bước 1 → Bước 2 → Thanh toán</td></tr><tr><td><b>Geographic (spatial)</b></td><td>Map, schematic</td><td>Bản đồ 10 cụm sân Đà Nẵng (Local Zooming)</td></tr></table>`});
 L.push({t:"PDF 2 · 8 biến thị giác",h:`<div class="grp">Đồ họa thông tin · PDF 2 – Trang 8–9</div><h1>Các dữ liệu liên quan với nhau như thế nào?</h1><p style="font-size:16px;color:#555;margin-top:0">8 thuộc tính thị giác tiền chú ý (preattentive attributes) làm nổi bật dữ liệu:</p><div class="vis">${[
  ["Color hue","background:#f4a282"],
  ["Position & alignment","transform:translateY(-6px)"],
  ["Color brightness","background:#2b4f75"],
  ["Orientation","transform:rotate(28deg)"],
  ["Color saturation","background:#0b5ed7"],
  ["Size","transform:scale(.58)"],
  ["Texture","background:repeating-linear-gradient(45deg,#1f7a4d 0 3px,#fff 3px 6px)"],
  ["Shape","border-radius:50%"]
 ].map(v=>`<div><div class="g4"><i></i><i></i><i style="${v[1]}"></i><i></i></div>${v[0]}</div>`).join("")}</div><p style="font-size:15px">Trong SMASH COUNT: ô <b>Đã chọn</b> nổi bật nhờ Color hue & brightness; trạng thái <b>Bảo trì</b> dùng viền đứt (Texture); Treemap dùng <b>Size</b> + <b>Color hue</b>.</p>`});
 L.push({t:"PDF 2 · Tìm kiếm & Sắp xếp dữ liệu",h:`<div class="grp">Đồ họa thông tin · PDF 2 – Trang 10–14</div><h1>Tìm kiếm, Sắp xếp lại & Lọc dữ liệu</h1><div class="cols"><div class="box"><h4>Người dùng tìm kiếm như thế nào?</h4><p>• Xem tổng quan & xem chi tiết tại một điểm<br>• Kỹ thuật: <b>Scroll & pan</b>, <b>Zoom in/out</b>, <b>Mở và đóng</b> thành phần dữ liệu<br>• <b>Liên kết tìm kiếm bằng văn bản</b> với các khung nhìn dữ liệu</p></div><div class="box"><h4>8 cách sắp xếp lại dữ liệu</h4><p>Alphabetically · Numerically · By date or time · By physical location · By category or tag · Popularity (heavily vs lightly used) · User-designed arrangement · Completely random</p></div></div>`});

 pdf2Keys.forEach(k=>L.push(patSlide(k)));
 L.push({t:"PDF 2 · Bài tập đồ họa thông tin",h:`<div class="grp">Bài tập (PDF 2 · Trang 35)</div><h1>Bài tập đồ họa thông tin</h1><ul><li>1. Với mỗi vấn đề cần xem xét khi tạo sản phẩm đồ họa thông tin (5 vấn đề), cho <b>3 ví dụ</b></li><li>2. Cho <b>2 ví dụ</b> cho mỗi mẫu thiết kế: <i>Row Striping, Overview Plus Detail, Datatips, Dynamic Queries, Local Zooming</i></li></ul><p style="margin-top:20px"><a href="#/phat-trien" style="font-weight:800">Xem lời giải đầy đủ ngay trong trang Phát triển thêm →</a></p>`});
 return L;
}
function pgSlides(){
 const L=slides();SL=Math.max(0,Math.min(SL,L.length-1));
 return page(`<div class="deck"><div><div class="slide">${L[SL].h}<div class="foot" style="${SL===0?"display:none":""}"><span>SMASH COUNT · Giao tiếp Người – Máy</span><span>${SL+1} / ${L.length}</span></div></div>
 <div class="deckbar"><button data-act="slide" data-d="-1">← Trước</button><select id="slSel">${L.map((s,i)=>`<option value="${i}" ${i===SL?"selected":""}>${i+1}. ${s.t}</option>`).join("")}</select><span>${SL+1} / ${L.length}</span><button data-act="slide" data-d="1">Sau →</button></div></div></div>`,{});
}

/* ====== BẢNG TRA CỨU MẪU THIẾT KẾ ====== */
const LK={q:"",g:"all",col:"n",dir:1};
function lkRows(){
 let L=Object.entries(PAT).map(([id,p])=>({id,...p}));
 if(LK.g!=="all")L=L.filter(x=>x.g.startsWith(LK.g));
 if(LK.q)L=L.filter(x=>norm(x.n+" "+x.d+" "+x.place+" "+x.g+" "+x.src).includes(norm(LK.q)));
 return L.sort((a,b)=>String(a[LK.col]).localeCompare(String(b[LK.col]),"vi")*LK.dir);
}
function lkBody(){return lkRows().map(x=>`<tr><td><b>${x.n}</b>${x.ext?'<br><span style="font-size:10px;color:#6a3fd1;font-weight:700">Phát triển thêm</span>':""}</td><td>${x.g}</td><td>${x.d}</td><td>${x.place||""}</td><td>${x.src}</td><td><a href="${x.w}" data-pm="1"><b>Xem →</b></a></td></tr>`).join("")}
function pgLookup(){
 const g=["all","Form","Đồ họa","Bảng","Dữ liệu","Điều hướng","Quy trình","Hội thoại"];
 return page(`<div class="wrap"><div class="ptitle"><h1>Tra cứu tất cả ${Object.keys(PAT).length} mẫu thiết kế</h1><p>Khi giảng viên chỉ vào bất kỳ trang nào và hỏi “có kiểu thiết kế gì?”, tìm nhanh tại đây hoặc bật <b>Chế độ Mẫu thiết kế (phím P)</b> ngay trên trang đang xem.</p></div>
 <div class="tabs" style="align-items:center;justify-content:space-between"><div class="tabs" style="margin:0"${P("dynamic-queries")}>${g.map(x=>`<button class="chip ${LK.g===x?"on":""}" data-act="lkg" data-g="${x}">${x==="all"?"Tất cả":x}</button>`).join("")}</div><div class="search" style="margin:0;width:300px"${P("input-prompt")}><input id="lkq" placeholder="Lọc mẫu… (ví dụ: bảng, lọc, form, bản đồ)" value="${esc(LK.q)}" style="height:36px"></div></div>
 <table class="tbl stripe"${P("sortable-table row-striping")}><thead><tr>${[["n","Mẫu thiết kế"],["g","Nhóm"],["d","Mô tả"],["place","Có ở đâu trong web"],["src","Nguồn"]].map(c=>`<th class="s" data-act="lks" data-k="${c[0]}">${c[1]} ${LK.col===c[0]?(LK.dir>0?"▲":"▼"):""}</th>`).join("")}<th>Demo</th></tr></thead><tbody id="lkb">${lkBody()}</tbody></table>
 <p class="hint" style="margin-top:12px">Nhãn <b style="color:#d95324">màu cam</b> = mẫu có sẵn trong thiết kế Figma / áp dụng trực tiếp từ PDF; nhãn <b style="color:#6a3fd1">màu tím</b> = tính năng phát triển thêm để bao phủ 100% nội dung 2 file PDF.</p></div>`,{crumbs:[["Trang chủ","#/"],["Tra cứu mẫu thiết kế"]]});
}

/* ====== PHÁT TRIỂN THÊM & LỜI GIẢI BÀI TẬP ====== */
function parseDay(v){
 v=norm(v.trim());if(!v)return null;const base=new Date(2026,10,22);let d=null;
 if(/^(hom nay|nay|today)$/.test(v))d=base;
 else if(/^(ngay )?mai$/.test(v)){d=new Date(base);d.setDate(d.getDate()+1)}
 else if(/^(cn|chu nhat)$/.test(v))d=base;
 else{const t=v.match(/^t([2-7])$/)||(["hai","ba","tu","nam","sau","bay"].map((x,i)=>v==="thu "+x?[0,String(i+2)]:null).find(Boolean));
  if(t){const dow=+t[1]%7;d=new Date(base);for(let i=0;i<7&&d.getDay()!==dow;i++)d.setDate(d.getDate()+1)}
  else{const m=v.match(/^(\d{1,2})[\/\-. ](\d{1,2})(?:[\/\-. ](\d{2,4}))?$/);if(m){let y=m[3]?+m[3]:2026;if(y<100)y+=2000;d=new Date(y,+m[2]-1,+m[1]);if(d.getMonth()!==+m[2]-1)d=null}}}
 return d;
}
const fmtD=d=>["Chủ nhật","Thứ hai","Thứ ba","Thứ tư","Thứ năm","Thứ sáu","Thứ bảy"][d.getDay()]+", "+String(d.getDate()).padStart(2,"0")+"/"+String(d.getMonth()+1).padStart(2,"0")+"/"+d.getFullYear();
const AREAC={"Hải Châu":"#2f7d6a","Sơn Trà":"#3f6d9a","Ngũ Hành Sơn":"#8a6a3a","Thanh Khê":"#7a4f8c","Cẩm Lệ":"#b0643c","Liên Chiểu":"#4a7a3a"};

function mapSVG(list){
 const cs=list||COURTS;
 return `<svg viewBox="0 0 100 70" class="mapsvg"><rect width="100" height="70" fill="#cfe3f0"/><path d="M0 0H62C70 8 78 12 86 18 92 28 96 40 92 52 84 60 74 66 66 70H0Z" fill="#eef0e6" stroke="#c9cdb8" stroke-width=".3"/><path d="M48 70C52 60 60 56 62 50 64 44 60 40 66 34" fill="none" stroke="#7fb3d6" stroke-width="1.5"/><text x="82" y="46" font-size="2.8" fill="#6a97b5" transform="rotate(70 82 46)">Biển Đông</text><text x="48" y="61" font-size="2" fill="#5e93b5">Sông Hàn</text><text x="12" y="14" font-size="2.1" fill="#8b927d">LIÊN CHIỂU</text><text x="34" y="34" font-size="2.1" fill="#8b927d">THANH KHÊ</text><text x="49" y="45" font-size="2.1" fill="#8b927d">HẢI CHÂU</text><text x="72" y="24" font-size="2.1" fill="#8b927d">SƠN TRÀ</text><text x="36" y="60" font-size="2.1" fill="#8b927d">CẨM LỆ</text><text x="58" y="65" font-size="2.1" fill="#8b927d">NGŨ HÀNH SƠN</text>${cs.map(c=>{const px=(c.x*.9+3).toFixed(1),py=(c.y*.62+4).toFixed(1);return `<g class="pin" data-act="pin" data-id="${c.id}" data-tip="${esc(c.name)} · ${c.area} · ☆${String(c.rate).replace(".",",")} · từ ${vnd(c.price)}/giờ"><circle cx="${px}" cy="${py}" r="2.5" fill="${AREAC[c.area]}" stroke="#fff" stroke-width=".55"/><text x="${+px+3.2}" y="${+py+.8}" font-size="1.9" font-weight="700" fill="#1b1b1b">${esc(c.name.split(" ").slice(0,3).join(" "))}</text><text x="${+px+3.2}" y="${+py+2.9}" font-size="1.55" fill="#1f7a4d">${vnd(c.price)}/h</text></g>`}).join("")}</svg>`;
}
function bindLens(boxSel,lensSel){
 const box=$(boxSel),lens=$(lensSel);if(!box||!lens)return;
 const svg=$(".mapsvg",box);if(!svg)return;
 lens.innerHTML=svg.outerHTML;
 const lsvg=$("svg",lens);
 box.addEventListener("mousemove",e=>{
  const r=box.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,Z=3,R=84;
  lens.style.display="block";lens.style.left=x-R+"px";lens.style.top=y-R+"px";
  lsvg.style.width=r.width*Z+"px";lsvg.style.height=r.height*Z+"px";
  lsvg.style.left=-(x*Z-R)+"px";lsvg.style.top=-(y*Z-R)+"px";
 });
 box.addEventListener("mouseleave",()=>{lens.style.display="none"});
}

function pgDev(){
 const occ=i=>30+hsh("occ"+i)%65;
 const ovStrip=Array.from({length:28},(_,i)=>`<div data-act="ov" data-i="${i}" style="background:rgba(31,122,77,${.15+occ(i)/120})" data-tip="${String(22+i>30?22+i-30:22+i).padStart(2,"0")}/${22+i>30?12:11} · lấp đầy ${occ(i)}%"></div>`).join("");
 const areaSum=AREAS.map(a=>[a,COURTS.filter(c=>c.area===a)]);
 const tmap=areaSum.map(([a,cs])=>`<div class="col" style="flex:${cs.reduce((x,c)=>x+c.rev,0)}">${cs.map(c=>`<div class="t" style="flex:${c.rev};background:${AREAC[a]}" data-tip="${esc(c.name)} (${a}) · ${c.rev} triệu/tuần">${c.name.split(" ").slice(0,2).join(" ")}<small>${c.rev}tr · ${a}</small></div>`).join("")}</div>`).join("");
 const orders=Array.from({length:10},(_,i)=>({id:"SC-2611-"+String(50+i).padStart(4,"0"),h:16+hsh("o"+i)%6,san:1+hsh("s"+i)%4,p:100+(hsh("p"+i)%8)*10}));
 const illuTypes=[
  ["Ngoài trời","Mặt acrylic thoáng gió, có đèn tối",0,"Mỹ Khê, Ngũ Hành Sơn, Cẩm Lệ…"],
  ["Trong nhà","Có máy lạnh, không lo mưa nắng",1,"Hải Châu Dink Arena, Hòa Khánh"],
  ["Có mái che","Mái vòm che nắng mưa, gió tự nhiên",2,"Thanh Khê, Mân Thái, Liên Chiểu"]
 ];
 return page(`<div class="wrap dv"><div class="ptitle"><h1>Phát triển thêm & Giải bài tập 2 PDF</h1><p>Các mẫu thiết kế trong 2 file PDF mà bản Figma gốc chưa có (đánh dấu <span class="badge" style="margin:0">PHÁT TRIỂN THÊM</span>), kèm lời giải bài tập PDF 1, bài tập PDF 2 và bảng câu hỏi giảng viên thường hỏi.</p></div>

 <h2 class="sh">1. Dữ liệu phân cấp & nhiều chiều: Cascading Lists · Tree Table · Treemap</h2><p class="lead">Tổ chức dữ liệu 10 cụm sân theo phân cấp Khu vực → Cụm sân → Sân → Khung giờ.</p>
 <div class="demo"${P("cascading-lists",1)}><span class="badge">PHÁT TRIỂN THÊM</span><h3>Cascading Lists</h3><p class="how">Bấm lần lượt từng cột: Khu vực → Cụm sân → Sân → Khung giờ 22/11.</p><div class="casc" id="casc"></div></div>
 <div class="demo"${P("tree-table",1)}><span class="badge">PHÁT TRIỂN THÊM</span><h3>Tree Table</h3><p class="how">Bấm mũi tên ▸ / ▾ để mở hoặc thu gọn từng quận; số sân, giá thấp nhất và đánh giá gióng thẳng cột.</p><table class="tbl tt"><thead><tr><th>Khu vực / Cụm sân</th><th>Số sân</th><th>Giá từ</th><th>Đánh giá TB</th></tr></thead><tbody id="tt"></tbody></table></div>
 <div class="demo"${P("treemap datatips",1)}><span class="badge">PHÁT TRIỂN THÊM</span><h3>Treemap: doanh thu tuần theo khu vực → cụm sân</h3><p class="how">Diện tích hình chữ nhật = doanh thu tuần; màu sắc = khu vực. Rê chuột để xem chi tiết.</p><div class="treemap">${tmap}</div></div>

 <h2 class="sh">2. Đồ họa thông tin: Overview + Detail · Multi-Y · Data Brushing · Local Zooming</h2>
 <div class="demo"${P("overview-detail datatips",1)}><span class="badge">PHÁT TRIỂN THÊM</span><h3>Overview Plus Detail: mức lấp đầy 28 ngày tới</h3><p class="how">Khung viền đen phía trên là cửa sổ 7 ngày đang xem chi tiết bên dưới; bấm bất kỳ ngày nào ở dải 28 ngày để dịch chuyển.</p><div class="ov-strip" id="ovs">${ovStrip}</div><div class="det" id="det"></div></div>
 <div class="demo"${P("multi-y datatips",1)}><span class="badge">PHÁT TRIỂN THÊM</span><h3>Multi-Y Graph: lượt đặt và doanh thu chia sẻ trục ngày (X)</h3><p class="how">Hai biểu đồ khác đơn vị xếp thẳng theo cùng trục ngày; rê chuột để hiện đường gióng dọc đối chiếu cả hai chỉ số.</p><svg id="my" viewBox="0 0 700 330" style="width:100%"></svg></div>
 <div class="demo"${P("data-brushing datatips",1)}><span class="badge">PHÁT TRIỂN THÊM</span><h3>Data Brushing: biểu đồ giờ ↔ bảng đơn đặt</h3><p class="how">Bấm chọn một hoặc nhiều cột giờ (hoặc bấm trực tiếp vào một hàng trong bảng); khung nhìn còn lại lập tức tô sáng dữ liệu tương ứng.</p><div class="two"><div><div class="barchart" id="bc"></div><div style="height:26px"></div></div><table class="tbl"><thead><tr><th>Đơn</th><th>Giờ</th><th>Sân</th><th>Tiền</th></tr></thead><tbody id="bt">${orders.map(o=>`<tr data-act="brush" data-h="${o.h}" style="cursor:pointer"><td>${o.id}</td><td>${hh(o.h)}</td><td>Sân ${o.san}</td><td>${o.p}.000đ</td></tr>`).join("")}</tbody></table></div></div>
 <div class="demo"${P("local-zooming datatips",1)}><span class="badge">PHÁT TRIỂN THÊM</span><h3>Local Zooming + Datatips: bản đồ 10 cụm sân Đà Nẵng</h3><p class="how">Rê chuột trên bản đồ để phóng to cục bộ 3× bằng kính lúp (đọc rõ tên sân & giá mà không rời toàn cảnh Đà Nẵng); bấm chấm để mở trang Chi tiết sân.</p><div class="mapbox" id="map">${mapSVG()}<div class="lens" id="lens"></div></div></div>

 <h2 class="sh">3. Nhập liệu & Chọn trực quan: Forgiving · Structured · Illustrated Choices</h2>
 <div class="two">
  <div class="demo"${P("forgiving-format input-hints",1)}><span class="badge">PHÁT TRIỂN THÊM</span><h3>Forgiving Format: nhập ngày chơi tự do</h3><p class="how">Thử gõ: <code>mai</code>, <code>25/11</code>, <code>t6</code>, <code>chủ nhật</code>, <code>24-11-2026</code>.</p><input class="inp" id="fday" placeholder="Nhập ngày theo cách tự nhiên nhất…"><div class="hint" id="fdayo">Mốc hôm nay: Chủ nhật, 22/11/2026.</div></div>
  <div class="demo"${P("structured-format",1)}><span class="badge">PHÁT TRIỂN THÊM</span><h3>Structured Format: ngày sinh cố định cấu trúc</h3><p class="how">3 ô riêng biệt, tự lọc ký tự số và tự nhảy sang ô tiếp theo khi gõ đủ.</p><div class="dob"><input class="inp" maxlength="2" placeholder="dd"> / <input class="inp" maxlength="2" placeholder="mm"> / <input class="inp" style="width:92px" maxlength="4" placeholder="yyyy"></div><div class="hint">Phù hợp dữ liệu khuôn mẫu cố định (ngày sinh, mã OTP, số thẻ).</div></div>
 </div>
 <div class="demo"${P("illustrated-choices",1)}><span class="badge">PHÁT TRIỂN THÊM</span><h3>Illustrated Choices: chọn loại sân bằng hình ảnh trực quan</h3><p class="how">Thay vì chỉ ghi chữ khô khan, mỗi loại sân đi kèm hình minh họa màu mặt sân/không gian. Bấm chọn để mở Tìm sân đã lọc đúng loại đó.</p>
 <div class="illu-grid">${illuTypes.map((x,i)=>`<button type="button" class="illu-card ${i===0?"on":""}" data-act="illu" data-t="${x[0]}">${courtSVG(COURTS[0],x[2])}<b>${x[0]}</b><small>${x[1]} · ${x[3]}</small></button>`).join("")}</div></div>

 <h2 class="sh">4. Bài tập PDF 1: Kiểm thử khả năng sử dụng (2 người dùng mới)</h2>
 <div class="demo"><h3>Kịch bản kiểm thử & Đề xuất cải tiến giao diện</h3><p class="how">Nhóm 3 sinh viên · Quay video thao tác 2 người dùng mới · Ghi nhận thời gian, số lần bấm và lỗi gặp phải.</p>
 <table class="qa"><tr><th>Nhiệm vụ kiểm thử</th><th>Chỉ số đo</th><th>Mẫu thiết kế kiểm chứng</th></tr>
 <tr><td>1. Tìm cụm sân ở Hải Châu giá ≤ 150.000đ</td><td>Thời gian, số lần bấm</td><td>Dynamic Queries, Dropdown Chooser</td></tr>
 <tr><td>2. Đặt Sân 2 ngày CN 22/11 khung 18:00–20:00</td><td>Tỉ lệ hoàn thành / nhầm ô</td><td>Good Defaults, Data Spotlight, Datatips</td></tr>
 <tr><td>3. Nhập SĐT dạng <code>+84.905-000-123</code> rồi cố tình bỏ trống Email</td><td>Có hiểu lỗi & sửa ngay không?</td><td>Forgiving Format, Same-page Error Messages</td></tr>
 <tr><td>4. Tìm đơn đã hủy trong Lịch sử đặt sân</td><td>Thời gian tìm thấy</td><td>Dynamic Queries, Sortable Table, Jump to Item</td></tr>
 <tr><td>5. Xử lý khi mã VietQR hết hạn 10 phút</td><td>Có biết cách tạo lại mã?</td><td>Alert + Modal Panel</td></tr></table>
 <p style="font-size:13px;margin:14px 0 6px"><b>Đề xuất chỉnh sửa sau kiểm thử:</b></p><ul style="font-size:13px;margin:0;padding-left:20px;line-height:1.8"><li><b>Bổ sung Autocompletion</b> cho ô tìm sân để người dùng không cần nhớ chính xác tên cụm sân.</li><li><b>Bổ sung Fill-in-the-Blanks</b> và <b>Forgiving Format</b> ở Bước 2 giúp sửa nhanh giờ/sân và gõ SĐT tự nhiên không bị báo lỗi vặt.</li><li><b>Thêm chế độ Bản đồ (Local Zooming)</b> ngay trong Tìm sân để người dùng mới ở Đà Nẵng biết sân nào gần nhà mình nhất.</li></ul></div>

 <h2 class="sh">5. Bài tập PDF 2: Lời giải đầy đủ (3 ví dụ / vấn đề & 2 ví dụ / mẫu)</h2>
 <div class="demo"><h3>Phần 1 · 5 vấn đề khi tạo sản phẩm đồ họa thông tin (mỗi vấn đề 3 ví dụ)</h3>
 <table class="qa"><tr><th style="width:26%">Vấn đề</th><th>3 ví dụ minh họa</th></tr>${LESSON.ex2Five.map(x=>`<tr><td><b>${x[0]}</b></td><td>${x[1]}</td></tr>`).join("")}</table>
 <h3 style="margin-top:22px">Phần 2 · 2 ví dụ cho mỗi mẫu thiết kế được yêu cầu</h3>
 <table class="qa"><tr><th style="width:26%">Mẫu thiết kế</th><th>2 ví dụ thực tế (SMASH COUNT & ứng dụng quen thuộc)</th></tr>${LESSON.ex2Patterns.map(x=>`<tr><td><b>${x[0]}</b></td><td>${x[1]}</td></tr>`).join("")}</table></div>

 <h2 class="sh">6. Câu hỏi giảng viên có thể hỏi khi chấm bài</h2>
 <div class="demo"><table class="qa"><tr><th style="width:32%">Câu hỏi giảng viên</th><th>Gợi ý trả lời chuẩn theo PDF</th></tr>
 <tr><td>“Trang <b>Trang chủ</b> có những kiểu thiết kế nào?”</td><td>Global & Utility Navigation, Clear Entry Points (“Bạn muốn làm gì hôm nay?”), Illustrated Choices (ảnh mặt sân), Local Zooming nhẹ khi rê chuột, Fat Menus khi mở Khám phá.</td></tr>
 <tr><td>“Trang <b>Tìm sân</b> có gì?”</td><td>Breadcrumbs, Dynamic Queries (bộ lọc cập nhật tức thì), Good Defaults (ngày mặc định), Autocompletion + Input Prompt (ô tìm kiếm), Dropdown Chooser (sắp xếp), Illustrated Choices, Datatips (rê số giờ trống), Local Zooming (chế độ Bản đồ).</td></tr>
 <tr><td>“Trang <b>Chi tiết sân</b> có gì?”</td><td>Breadcrumbs, Overview Plus Detail (thư viện ảnh 1 lớn + 2 nhỏ), Good Defaults (chọn sẵn CN 22/11 & Sân 2), Data Spotlight + Datatips (rê lưới lịch), Sequence Map (Sân trước / Sân tiếp theo).</td></tr>
 <tr><td>“Trang <b>Đặt sân Bước 2</b> có gì?”</td><td>Wizard / Stepwise (1–2–3), Fill-in-the-Blanks, Good Defaults (điền sẵn thông tin & VietQR), Forgiving Format (SĐT), Input Hints, Input Prompt, Same-page Error Messages, Modal Panel xác nhận.</td></tr>
 <tr><td>“Trang <b>Lịch sử đặt sân</b> có gì?”</td><td>Breadcrumbs, Dynamic Queries (tab trạng thái), Jump to Item (ô nhảy tới đơn), Sortable Table (bấm tiêu đề cột), Row Striping (tô màu hàng xen kẽ).</td></tr>
 <tr><td>“Tại sao đôi khi <b>không dùng Row Striping</b>?”</td><td>(PDF 2 tr.28) Khi bảng có ít cột và dữ liệu ngắn, mắt tự bám dòng dễ dàng; thêm màu xen kẽ làm giao diện rối không cần thiết. Chỉ nên dùng cho bảng nhiều cột như Lịch sử 6 cột.</td></tr>
 <tr><td>“Khác nhau giữa <b>Input Hints</b> và <b>Input Prompt</b>?”</td><td>Input Hints đặt <i>bên ngoài</i> ô nhập (luôn thấy để giải thích mục đích/ví dụ); Input Prompt đặt <i>bên trong</i> ô nhập (placeholder, tiết kiệm diện tích và biến mất khi gõ).</td></tr></table></div></div>`,{crumbs:[["Trang chủ","#/"],["Phát triển thêm"]]});
}

function initDev(){
 /* 1. Cascading Lists */
 const cs={a:"Sơn Trà",c:"my-khe",s:2};
 const drawC=()=>{const el=$("#casc");if(!el)return;
  const col=(t,items,key,cur)=>`<div class="c"><h6>${t}</h6>${items.map(x=>`<div class="i ${cur===x[0]?"on":""}" data-act="casc" data-k="${key}" data-v="${x[0]}">${x[1]}<span>${x[2]||""}</span></div>`).join("")}</div>`;
  const cl=cs.a?COURTS.filter(c=>c.area===cs.a):[];
  const sans=cs.c?Array.from({length:Math.min(cById(cs.c).n,4)},(_,i)=>i+1):[];
  const hrs=cs.s?HOURS.map(h=>[h,hh(h),slotState(cs.c,22,cs.s,h)==="T"?"Trống":"Kín"]):[];
  el.innerHTML=col("Khu vực",AREAS.map(a=>[a,a,"›"]),"a",cs.a)+col("Cụm sân",cl.map(c=>[c.id,c.name.split(" ").slice(0,3).join(" "),"›"]),"c",cs.c)+col("Sân",sans.map(s=>[s,"Sân "+s,"›"]),"s",cs.s)+col("Khung giờ 22/11",hrs,"h",null)};
 window.__casc=(k,v)=>{if(k==="a"){cs.a=v;cs.c=cs.s=null}else if(k==="c"){cs.c=v;cs.s=null}else if(k==="s")cs.s=+v;drawC()};drawC();

 /* 2. Tree Table */
 const open=new Set(["Sơn Trà","Hải Châu"]);
 const drawT=()=>{$("#tt").innerHTML=AREAS.map(a=>{const cl=COURTS.filter(c=>c.area===a),o=open.has(a);
  return `<tr style="font-weight:800;background:#f7faf8"><td><span class="ex" data-act="tt" data-a="${a}">${o?"▾":"▸"}</span>${a}</td><td>${cl.reduce((x,c)=>x+c.n,0)} sân</td><td>${vnd(Math.min(...cl.map(c=>c.price)))}</td><td>☆ ${(cl.reduce((x,c)=>x+c.rate,0)/cl.length).toFixed(1).replace(".",",")}</td></tr>`+(o?cl.map(c=>`<tr><td style="padding-left:38px"><a href="#/san/${c.id}">${c.name}</a></td><td>${c.n} sân</td><td>${vnd(c.price)}</td><td>☆ ${String(c.rate).replace(".",",")}</td></tr>`).join(""):"")}).join("")};
 window.__tt=a=>{open.has(a)?open.delete(a):open.add(a);drawT()};drawT();

 /* 3. Overview + Detail */
 let ws=0;const drawO=()=>{
  $$("#ovs div").forEach((d,i)=>d.classList.toggle("ov-win",i>=ws&&i<ws+7));
  $("#det").innerHTML=Array.from({length:7},(_,k)=>{const i=ws+k,v=30+hsh("occ"+i)%65,dd=22+i,lb=dd>30?String(dd-30).padStart(2,"0")+"/12":dd+"/11";
   return `<div class="col" data-tip="Ngày ${lb}: ${v}% khung giờ đã được đặt"><b>${v}%</b><i style="height:${v*1.25}px;opacity:${.45+v/160}"></i><span style="margin-top:6px;color:var(--mut)">${lb}</span></div>`}).join("")};
 window.__ov=i=>{ws=Math.max(0,Math.min(21,i-3));drawO()};drawO();

 /* 4. Multi-Y Graph */
 (()=>{const svg=$("#my");let o="";const n=14,W=700,x0=54,dx=(W-x0-10)/n;const bk=i=>20+hsh("b"+i)%40,rv=i=>Math.round(bk(i)*1.5*(.9+(hsh("r"+i)%20)/100));
  o+=`<text x="4" y="16" font-size="11" font-weight="700" fill="#1f7a4d">Lượt đặt</text><text x="4" y="186" font-size="11" font-weight="700" fill="#4f8f69">Doanh thu (tr)</text>`;
  o+=`<line x1="${x0}" y1="150" x2="${W}" y2="150" stroke="#bbb"/><line x1="${x0}" y1="300" x2="${W}" y2="300" stroke="#bbb"/>`;
  let pts=[];for(let i=0;i<n;i++){const x=x0+dx*i+dx/2;pts.push(`${x},${150-bk(i)*2.1}`);
   o+=`<rect x="${x-dx*.3}" y="${300-rv(i)*1.35}" width="${dx*.6}" height="${rv(i)*1.35}" rx="2" fill="#8ec1a3"/>`;
   o+=`<text x="${x}" y="318" font-size="10" text-anchor="middle" fill="#666">${22+i>30?String(22+i-30).padStart(2,"0")+"/12":22+i}</text>`}
  o+=`<polyline points="${pts.join(" ")}" fill="none" stroke="#1f7a4d" stroke-width="2.5"/>`;
  for(let i=0;i<n;i++){const x=x0+dx*i+dx/2;o+=`<circle cx="${x}" cy="${150-bk(i)*2.1}" r="3.5" fill="#1f7a4d"/>`}
  o+=`<line id="gl" x1="0" y1="10" x2="0" y2="300" stroke="#d95324" stroke-dasharray="4" visibility="hidden"/>`;
  for(let i=0;i<n;i++){const x=x0+dx*i;o+=`<rect x="${x}" y="0" width="${dx}" height="305" fill="transparent" data-gx="${x+dx/2}" data-tip="Ngày ${22+i>30?String(22+i-30).padStart(2,"0")+"/12":22+i+"/11"} · ${bk(i)} lượt đặt · ${rv(i)} triệu đ"/>`}
  svg.innerHTML=o;
  svg.addEventListener("mouseleave",()=>{$("#gl")?.setAttribute("visibility","hidden")});
 })();

 /* 5. Data Brushing */
 const sel=new Set(["18"]);const cnt={};[16,17,18,19,20,21].forEach(h=>cnt[h]=0);$$("#bt tr").forEach(r=>cnt[r.dataset.h]++);
 const drawB=()=>{$("#bc").innerHTML=Object.keys(cnt).map(h=>`<div class="b ${sel.has(h)?"sel":""}" data-act="brush" data-h="${h}" style="height:${cnt[h]*38+14}px" data-tip="${hh(+h)}: ${cnt[h]} đơn (bấm để chọn/bỏ)"><span>${h}h</span></div>`).join("");$$("#bt tr").forEach(r=>r.classList.toggle("brush",sel.has(r.dataset.h)))};
 window.__brush=h=>{sel.has(h)?sel.delete(h):sel.add(h);drawB()};drawB();

 /* 6. Local Zooming Lens */
 bindLens("#map","#lens");

 /* 7. Forgiving & Structured */
 $("#fday").addEventListener("input",e=>{const d=parseDay(e.target.value);$("#fdayo").textContent=e.target.value?(d?"Hệ thống hiểu là: "+fmtD(d):"Chưa nhận diện được — thử “mai”, “25/11”, “t6” hoặc “24-11-2026”."):"Mốc hôm nay: Chủ nhật, 22/11/2026."});
 const dob=$$(".dob input");dob.forEach((i,k)=>i.addEventListener("input",()=>{i.value=i.value.replace(/\D/g,"");if(i.value.length===i.maxLength&&dob[k+1])dob[k+1].focus()}));
}
