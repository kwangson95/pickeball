/* ====== ROUTER ====== */
let lastPath="";
function route(){return (location.hash.replace(/^#/,"")||"/").split("?")[0]}
function render(keepScroll){
 const r=route(),app=$("#app");clearInterval(timer);timer=null;
 let m;
 if(r==="/")app.innerHTML=pgHome();
 else if(r==="/tim-san")app.innerHTML=pgFind();
 else if((m=r.match(/^\/san\/(.+)$/)))app.innerHTML=pgDetail(m[1]);
 else if(r==="/dat-san/1"){if(!cById(S.court))S.court="my-khe";app.innerHTML=pgBook1()}
 else if(r==="/dat-san/2")app.innerHTML=pgBook2();
 else if(r==="/thanh-toan"){app.innerHTML=pgPay();startTimer()}
 else if(r==="/lich-su")app.innerHTML=pgHist();
 else if(r==="/tai-khoan")app.innerHTML=pgAccount();
 else if(r==="/yeu-thich")app.innerHTML=pgFav();
 else if(r==="/kham-pha")app.innerHTML=pgExplore();
 else if(r==="/uu-dai")app.innerHTML=listPage("Ưu đãi","Giảm giá theo giờ, theo gói và cho người chơi mới. Áp dụng khi đặt sân qua SMASH COUNT.",OFFERS.map(x=>({...x,l:"#/tim-san"})));
 else if(r==="/clb")app.innerHTML=listPage("Câu lạc bộ","Tìm nhóm chơi cùng khu vực và trình độ. Mỗi câu lạc bộ sinh hoạt cố định tại một cụm sân.",CLUBS.map((x,i)=>({...x,b:"Xem sân sinh hoạt",l:"#/san/"+["my-khe","hai-chau","ngu-hanh-son","cam-le"][i]})));
 else if(r==="/giai-dau")app.innerHTML=listPage("Giải đấu","Các giải phong trào tại Đà Nẵng. Xem thể thức, lệ phí và địa điểm thi đấu.",TOURS.map((x,i)=>({...x,b:"Xem địa điểm",l:"#/san/"+["hai-chau","my-khe","ngu-hanh-son"][i]})));
 else if(r==="/chinh-sach")app.innerHTML=pgText("Chính sách và hỗ trợ",[["Hủy sân","Miễn phí nếu hủy trước giờ chơi 24 giờ. Sau mốc này, cụm sân giữ lại 50% phí."],["Hoàn tiền","Trong 3–5 ngày làm việc, về tài khoản ngân hàng đã dùng để thanh toán."],["Đổi giờ","Đổi một lần miễn phí nếu còn khung giờ trống và báo trước 12 giờ."],["Liên hệ hỗ trợ","Hotline 0236 000 0000 · 8:00–21:00 mỗi ngày."]]);
 else if(r==="/rieng-tu")app.innerHTML=pgText("Quyền riêng tư",[["Dữ liệu chúng tôi lưu","Họ tên, số điện thoại, email và lịch sử đặt sân để xác nhận đơn và hỗ trợ bạn."],["Cách chúng tôi dùng","Chỉ dùng để xử lý đặt sân, thanh toán và nhắc lịch. Không bán cho bên thứ ba."],["Thanh toán","Chúng tôi không lưu số thẻ. Chuyển khoản VietQR do ngân hàng của bạn xử lý."],["Quyền của bạn","Xem, sửa hoặc yêu cầu xóa dữ liệu bất cứ lúc nào qua hotline 0236 000 0000."]]);
 else if(r==="/ly-thuyet")app.innerHTML=pgSlides();
 else if(r==="/mau-thiet-ke")app.innerHTML=pgLookup();
 else if(r==="/phat-trien"){app.innerHTML=pgDev();initDev()}
 else app.innerHTML=pgHome();

 if(r==="/tim-san"){
  $("#rcount").textContent=`${filtered().length} cụm sân · Danh sách tự cập nhật khi bạn chọn bộ lọc · Chủ nhật, 22/11/2026`;
  if(S.F.view==="map")bindLens("#fmap","#flens");
 }
 decorate();
 if(!keepScroll&&lastPath!==r)window.scrollTo(0,0);
 lastPath=r;
}
function startTimer(){
 if(S.pay.state!=="wait")return;
 timer=setInterval(()=>{S.pay.left--;const e=$("#cd");if(e)e.textContent=fmtTime(S.pay.left);if(S.pay.left<=0){S.pay.state="expired";render(true)}},1000);
}

/* ====== NHÃN & THANH TỔNG HỢP MẪU THIẾT KẾ TRÊN TRANG ====== */
function decorate(){
 const seen=new Map();
 $$("[data-p]").forEach(el=>{
  const ids=el.dataset.p.split(" ").filter(i=>PAT[i]);
  if(!ids.length)return;
  const isExt=!!el.dataset.ext;
  ids.forEach(id=>{if(!seen.has(id))seen.set(id,{el,ext:isExt||!!PAT[id].ext})});
  /* gắn nút badge thật để bấm xem giải thích không bị kích hoạt link/nút bên dưới */
  if(!el.querySelector(":scope > .pbadge")){
   const b=document.createElement("button");
   b.type="button";
   b.className="pbadge"+(isExt?" ext":"");
   b.dataset.act="inspect";
   b.textContent=ids.map(i=>PAT[i].n).join(" + ")+(isExt?" · +":"");
   b.title="Bấm để xem giải thích mẫu thiết kế";
   el.appendChild(b);
  }
 });
 const bar=$("#pbarIn");
 if(bar){
  if(!seen.size){bar.innerHTML=`<span class="lbl">Chế độ Mẫu thiết kế</span><span class="pbar-tip">Trang này là slide trình chiếu — chuyển sang bất kỳ trang web nào để xem danh sách mẫu thiết kế trên trang đó.</span>`;return}
  bar.innerHTML=`<span class="lbl">Trang này có ${seen.size} mẫu thiết kế:</span>`+[...seen.entries()].map(([id,v])=>`<button type="button" class="pchip ${v.ext?"ext":""}" data-act="jumpPat" data-pid="${id}">${PAT[id].n}</button>`).join("")+`<span class="pbar-tip">Bấm nhãn để định vị & xem giải thích</span>`;
 }
}
function setPM(v){
 S.pm=v;document.body.classList.toggle("pm",v);
 const pb=$("#pmBtn");if(pb){pb.classList.toggle("on",v);
 pb.textContent=v?"Tắt chế độ Mẫu thiết kế":"Chế độ Mẫu thiết kế";}
 if(!v)$("#ppanel").classList.remove("open");
}
function showPatternIds(ids,isExt){
 const valid=ids.filter(i=>PAT[i]);if(!valid.length)return;
 $("#ppanel").innerHTML=`<button class="x" data-act="pclose" aria-label="Đóng">×</button>`+valid.map((id,i)=>{const p=PAT[id];const ext=isExt||p.ext;return `${i?"<hr>":""}<div class="grp ${ext?"ext":""}">${p.g}${ext?" · PHÁT TRIỂN THÊM":""}</div><h2>${p.n}</h2>
 <h5>Mô tả</h5><p>${p.d}</p><h5>Sử dụng khi</h5><p>${p.u}</p><h5>Tại sao?</h5><p>${p.y}</p><h5>Áp dụng trong website này</h5><p>${p.place||""}</p><div class="src"><b>Nguồn:</b> ${p.src}</div>`}).join("");
 $("#ppanel").classList.add("open");
}

/* ====== MODAL ====== */
function modal(html,cls){$("#modal").className="modal "+(cls||"");$("#modal").innerHTML=html;$("#ov").classList.add("open")}
function closeModal(){$("#ov").classList.remove("open")}
function confirmModal(){
 const s=sum();
 modal(`<button class="x" data-act="mclose">✕</button><h2>Xác nhận đặt sân?</h2><p>Sau khi xác nhận, bạn có 10 phút để thanh toán bằng VietQR. Quá thời gian, khung giờ sẽ được mở lại.</p><div class="box"><div><span>Sân</span><b>${s.c.name.split(" ").slice(0,2).join(" ")} · Sân ${S.san}</b></div><div><span>Thời gian</span><b>${dayShort(S.day)} ${S.day}/11/2026 · ${hh(s.hs[0])}–${hh(s.hs[s.hs.length-1]+1)}</b></div><div class="t"><span>Tổng cộng</span><b>${vnd(s.tot)}</b></div></div><div class="acts"><button class="btn ghost" data-act="mclose">Kiểm tra lại</button><button class="btn" data-act="goPay">Xác nhận và thanh toán</button></div>`,"");
}
function successModal(){
 const s=sum();
 modal(`<div class="ic">✓</div><h2>Đặt sân thành công</h2><p>Mã đơn SC-2611-0042 · Hẹn gặp bạn tại sân!</p><div class="box"><div><span>Sân</span><b>${s.c.name.split(" ").slice(0,2).join(" ")} · Sân ${S.san}</b></div><div><span>Thời gian</span><b>${dayShort(S.day)} ${S.day}/11/2026 · ${hh(s.hs[0])}–${hh(s.hs[s.hs.length-1]+1)}</b></div><div class="t"><span>Đã thanh toán</span><b>${vnd(s.tot)}</b></div></div><div class="acts"><a class="btn ghost" href="#/" data-act="mclose">Về trang chủ</a><a class="btn" href="#/lich-su" data-act="mclose">Xem lịch sử đặt sân</a></div>`,"c");
}
function validate(){
 const b=S.b,e={};
 if(!b.name.trim())e.name="Vui lòng nhập họ và tên.";
 if(!normPhone(b.phone))e.phone="Số điện thoại chưa đúng (cần 10 số, bắt đầu bằng 0). Ví dụ: 0905 000 123.";
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b.email.trim()))e.email="Email chưa đúng định dạng. Ví dụ: ten@example.com.";
 if(!b.agree)e.agree="Bạn cần đồng ý chính sách hủy sân để tiếp tục.";
 if(!S.hours.length)e.hours="Chưa chọn khung giờ — hãy chọn khung giờ trống ở trên hoặc quay lại Bước 1.";
 return e;
}
function normPhone(v){let d=v.replace(/[^\d+]/g,"");if(d.startsWith("+84"))d="0"+d.slice(3);else if(/^84\d{9}$/.test(d))d="0"+d.slice(2);if(/^0\d{9}$/.test(d))return d.replace(/(\d{4})(\d{3})(\d{3})/,"$1 $2 $3");return null}
function pick(san,hr){
 const c=cById(S.court);if(slotState(c.id,S.day,san,hr)!=="T")return;
 const h=S.hours;
 if(S.san!==san){S.san=san;S.hours=[hr];return}
 if(h.includes(hr)){if(hr===Math.min(...h)||hr===Math.max(...h))S.hours=h.filter(x=>x!==hr);else S.hours=[hr];return}
 if(h.length&&(hr===Math.min(...h)-1||hr===Math.max(...h)+1))S.hours=[...h,hr].sort((a,b)=>a-b);else S.hours=[hr];
}
function autoSanHours(san){
 const c=cById(S.court);
 for(const st of [18,16,17,19,20])if(st+1<=21&&slotState(c.id,S.day,san,st)==="T"&&slotState(c.id,S.day,san,st+1)==="T")return [st,st+1];
 for(const st of HOURS)if(slotState(c.id,S.day,san,st)==="T")return [st];
 return [];
}

/* ====== SỰ KIỆN ====== */
const ACT={
 inspect:(el,e)=>{e.preventDefault();e.stopPropagation();const p=el.closest("[data-p]");if(p)showPatternIds(p.dataset.p.split(" "),!!p.dataset.ext)},
 jumpPat:el=>{
  const id=el.dataset.pid;
  const target=$$("[data-p]").find(x=>x.dataset.p.split(" ").includes(id));
  if(target){target.scrollIntoView({behavior:"smooth",block:"center"});target.classList.remove("pfocus");void target.offsetWidth;target.classList.add("pfocus")}
  showPatternIds([id],!!PAT[id]?.ext);
 },
 fat:()=>$("#fat").classList.toggle("open"),
 fav:(el,e)=>{e.preventDefault();const id=el.dataset.id;S.fav.has(id)?S.fav.delete(id):S.fav.add(id);try{localStorage.setItem("sc_fav",JSON.stringify([...S.fav]))}catch{}if(route()==="/yeu-thich")render(true);else $$(`.heart[data-id="${id}"]`).forEach(h=>h.classList.toggle("on",S.fav.has(id)))},
 price:el=>{S.F.price=el.dataset.v;render(true)},
 time:el=>{S.F.time=el.dataset.v;render(true)},
 type:el=>{const v=el.dataset.v;S.F.type.has(v)?S.F.type.delete(v):S.F.type.add(v);render(true)},
 fview:el=>{S.F.view=el.dataset.v;render(true)},
 clear:()=>{S.F={areas:new Set(),price:"all",time:"all",type:new Set(),q:"",sort:S.F.sort,view:S.F.view};render(true)},
 slot:el=>{pick(+el.dataset.san,+el.dataset.hr);route()==="/dat-san/1"?render(true):refreshDetail()},
 day:el=>{S.day=+el.dataset.d;Object.assign(S,defaultSel(S.court,S.day));render(true)},
 day1:el=>{S.day=+el.dataset.d;Object.assign(S,defaultSel(S.court,S.day));render(true)},
 san1:el=>{S.san=+el.dataset.s;S.hours=autoSanHours(S.san);render(true)},
 gal:el=>{const g=$("#gal"),pal=g.dataset.pal.split(",").map(Number),i=+el.dataset.i;const p=[pal[i],...pal.filter((_,k)=>k!==i)];g.dataset.pal=p.join(",");g.innerHTML=galHTML(cById(g.dataset.id),p);decorate()},
 demoPhone:()=>{S.b.phone="+84.905-000-123";S.errs=null;render(true);const inp=$('input[data-f="phone"]');inp?.focus();setTimeout(()=>{const n=normPhone(S.b.phone);if(n&&inp){S.b.phone=n;inp.value=n}},700)},
 demoErr:()=>{S.b.name="";S.b.phone="12345";S.b.email="sai-dinh-dang";S.b.agree=false;S.errs=validate();render(true);window.scrollTo({top:0,behavior:"smooth"})},
 demoReset:()=>{S.b={name:"Nguyễn Minh Anh",phone:"0905 000 123",email:"minhanh@example.com",note:"Thuê thêm 2 vợt Pickleball.",agree:true};S.errs=null;render(true)},
 confirm:()=>{S.errs=validate();if(Object.keys(S.errs).length){render(true);window.scrollTo({top:0,behavior:"smooth"});return}S.errs=null;confirmModal()},
 mclose:()=>closeModal(),
 goPay:()=>{closeModal();S.pay={state:"wait",left:582};location.hash="#/thanh-toan"},
 focusf:el=>{const f=$("#f_"+el.dataset.k);f?.scrollIntoView({behavior:"smooth",block:"center"});$("input,textarea",f)?.focus()},
 paid:()=>{S.pay.state="paid";ORDERS[0].st="Đã thanh toán";ORDERS[0].a="Xem chi tiết";render(true);successModal()},
 expire:()=>{S.pay.state="expired";render(true)},
 renew:()=>{S.pay={state:"wait",left:600};render(true)},
 sort:el=>{const k=el.dataset.k;S.H.col===k?S.H.dir*=-1:(S.H.col=k,S.H.dir=1);render(true)},
 hf:el=>{S.H.f=el.dataset.f;render(true)},
 odetail:el=>{const o=ORDERS.find(x=>x.id===el.dataset.id);modal(`<button class="x" data-act="mclose">✕</button><h2>Chi tiết đơn ${o.id}</h2><div class="box"><div><span>Cụm sân</span><b>${o.c}</b></div><div><span>Vị trí</span><b>${o.s}</b></div><div><span>Thời gian</span><b>${o.t}</b></div><div><span>Trạng thái</span><b>${o.st}</b></div><div class="t"><span>Tổng tiền</span><b>${vnd(o.p)}</b></div></div><div class="acts">${canCancel(o)?`<button class="btn ghost" style="color:var(--red)" data-act="cancelAsk" data-id="${o.id}">Hủy đơn</button>`:""}<a class="btn ghost" href="#/san/${o.cid}" data-act="mclose">Xem sân</a><button class="btn" data-act="mclose">Đóng</button></div>`)},
 cancelAsk:el=>cancelModal(el.dataset.id),
 cancelDo:el=>{const o=ORDERS.find(x=>x.id===el.dataset.id);if(!o)return;const r=cancelInfo(o),why=($("#cwhy")||{}).value||"";
  o.st="Đã hủy";o.a="Đặt lại";o.why=why;o.refund=r.refund;if(o.id==="SC-2611-0042"&&S.pay.state==="wait")S.pay.state="expired";
  closeModal();render(true);
  modal(`<div class="ic">✓</div><h2>Đã hủy đơn ${o.id}</h2><p>${r.refund?`Số tiền hoàn ${vnd(r.refund)} sẽ về tài khoản ngân hàng trong 3–5 ngày làm việc.`:r.paid?"Đơn này không được hoàn tiền theo chính sách.":"Đơn chưa thanh toán nên bạn không bị trừ tiền."} Khung giờ đã được mở lại cho người khác.</p><div class="acts"><a class="btn ghost" href="#/san/${o.cid}" data-act="mclose">Đặt lại sân này</a><button class="btn" data-act="mclose">Đóng</button></div>`,"c")},
 accInfo:(el,e)=>{e.preventDefault();modal(`<button class="x" data-act="mclose">✕</button><h2>Thông tin cá nhân</h2><div class="box"><div><span>Họ và tên</span><b>${esc(S.b.name)}</b></div><div><span>Số điện thoại</span><b>${esc(S.b.phone)}</b></div><div><span>Email</span><b>${esc(S.b.email)}</b></div><div><span>Thành viên từ</span><b>09/2026</b></div></div><div class="acts"><button class="btn" data-act="mclose">Đóng</button></div>`)},
 accNoti:(el,e)=>{e.preventDefault();modal(`<button class="x" data-act="mclose">✕</button><h2>Cài đặt thông báo</h2><p>Bạn đang bật nhắc lịch chơi trước 2 giờ và thông báo xác nhận chuyển khoản VietQR qua Email.</p><div class="acts"><button class="btn" data-act="mclose">Đã hiểu</button></div>`)},
 accPay:(el,e)=>{e.preventDefault();modal(`<button class="x" data-act="mclose">✕</button><h2>Phương thức thanh toán</h2><p>Phương thức mặc định: <b>VietQR</b> (quét mã bằng ứng dụng ngân hàng, không lưu số thẻ).</p><div class="acts"><button class="btn" data-act="mclose">Đóng</button></div>`)},
 slide:el=>{SL+=+el.dataset.d;render(true)},
 lkg:el=>{LK.g=el.dataset.g;render(true)},
 lks:el=>{const k=el.dataset.k;LK.col===k?LK.dir*=-1:(LK.col=k,LK.dir=1);render(true)},
 pclose:()=>$("#ppanel").classList.remove("open"),
 casc:el=>window.__casc(el.dataset.k,el.dataset.v),
 tt:el=>window.__tt(el.dataset.a),
 ov:el=>window.__ov(+el.dataset.i),
 brush:el=>window.__brush(el.dataset.h),
 illu:el=>{S.F.type=new Set([el.dataset.t]);S.F.view="list";location.hash="#/tim-san"},
 pin:el=>location.hash="#/san/"+el.dataset.id
};

document.addEventListener("click",e=>{
 const t=e.target;
 const a=t.closest("[data-act]");
 /* Checkbox & Select xử lý ở sự kiện change để tránh gọi trùng 2 lần */
 if(a&&ACT[a.dataset.act]&&!(a.tagName==="INPUT"&&a.type==="checkbox")&&a.tagName!=="SELECT"){
  ACT[a.dataset.act](a,e);
 }
 const g=t.closest("a[data-pm]");if(g)setPM(true);
 if(!t.closest(".fat")&&!t.closest('[data-act="fat"]'))$("#fat")?.classList.remove("open");
 if(t.id==="ov")closeModal();
 const sg=t.closest(".sug div");if(sg){S.F.q=sg.dataset.v;render(true)}
 if(!t.closest(".search"))$("#sug")?.classList.remove("open");
});

document.addEventListener("change",e=>{
 const t=e.target;
 if(t.dataset.act==="area"){t.checked?S.F.areas.add(t.value):S.F.areas.delete(t.value);render(true)}
 if(t.id==="sortSel"){S.F.sort=t.value;updResults()}
 if(t.id==="slSel"){SL=+t.value;render(true)}
 if(t.dataset.f==="phone"){const n=normPhone(t.value);if(n){t.value=n;S.b.phone=n}}
 if(t.dataset.f==="agree")S.b.agree=t.checked;
 if(t.dataset.act==="fibSan"){S.san=+t.value;S.hours=autoSanHours(S.san);S.fibWarn=S.hours.length?"":"Sân này không còn khung giờ trống ngày đã chọn.";render(true)}
 if(t.dataset.act==="fibDay"){S.day=+t.value;S.hours=autoSanHours(S.san);S.fibWarn=S.hours.length?"":"Ngày này không còn khung giờ trống cho Sân "+S.san+".";render(true)}
 if(t.dataset.act==="fibHr"||t.dataset.act==="fibLen"){
  const st=+($('[data-act="fibHr"]').value),len=+($('[data-act="fibLen"]').value);
  const hs=Array.from({length:len},(_,i)=>st+i).filter(h=>h<=21);
  if(hs.length===len&&hs.every(h=>slotState(S.court,S.day,S.san,h)==="T")){S.hours=hs;S.fibWarn=""}
  else{S.fibWarn=`Khung ${hh(st)} (${len} giờ) ở Sân ${S.san} đang kín/bảo trì — vẫn giữ lựa chọn trước đó.`}
  render(true);
 }
});

document.addEventListener("input",e=>{
 const t=e.target;
 if(t.dataset.f&&t.dataset.f!=="agree")S.b[t.dataset.f]=t.value;
 if(t.id==="q"){S.F.q=t.value;updResults();sugest(t.value)}
 if(t.id==="jump")jump(t.value);
 if(t.id==="lkq"){LK.q=t.value;$("#lkb").innerHTML=lkBody()}
});

let sugI=-1;
function sugest(v){
 const el=$("#sug");if(!el)return;
 if(!v.trim()){el.classList.remove("open");return}
 const q=norm(v),items=[];
 COURTS.forEach(c=>{if(norm(c.name).includes(q))items.push([c.name,c.area])});
 AREAS.forEach(a=>{if(norm(a).includes(q))items.push([a,"Khu vực"])});
 sugI=-1;
 el.innerHTML=items.slice(0,6).map(i=>{const idx=norm(i[0]).indexOf(q);const n=idx>=0?esc(i[0].slice(0,idx))+"<mark>"+esc(i[0].slice(idx,idx+q.length))+"</mark>"+esc(i[0].slice(idx+q.length)):esc(i[0]);return `<div data-v="${esc(i[0])}">${n}<span>${i[1]}</span></div>`}).join("");
 el.classList.toggle("open",items.length>0);
}

document.addEventListener("keydown",e=>{
 if(e.target.id==="q"){const it=$$("#sug div");
  if((e.key==="ArrowDown"||e.key==="ArrowUp")&&it.length){e.preventDefault();sugI=(sugI+(e.key==="ArrowDown"?1:-1)+it.length)%it.length;it.forEach((d,i)=>d.classList.toggle("act",i===sugI))}
  if(e.key==="Enter"&&sugI>=0&&it[sugI]){S.F.q=it[sugI].dataset.v;render(true)}
  if(e.key==="Escape")$("#sug").classList.remove("open")}
 if(route()==="/ly-thuyet"&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){if(e.key==="ArrowRight"){SL++;render(true)}if(e.key==="ArrowLeft"){SL--;render(true)}}
 if((e.key==="p"||e.key==="P")&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))setPM(!S.pm);
 if(e.key==="Escape"){closeModal();$("#ppanel").classList.remove("open")}
});

function jump(v){
 const q=norm(v.trim());if(!q)return;
 let row=$$("#htbl tbody tr").find(r=>norm(r.textContent).includes(q));
 if(!row&&S.H.f!=="all"){S.H.f="all";const val=$("#jump").value;render(true);$("#jump").value=val;$("#jump").focus();row=$$("#htbl tbody tr").find(r=>norm(r.textContent).includes(q))}
 if(row){row.scrollIntoView({behavior:"smooth",block:"center"});$$("#htbl tr.flash").forEach(r=>r.classList.remove("flash"));row.classList.add("flash");setTimeout(()=>row.classList.remove("flash"),1800)}
}

/* datatip + data spotlight + multi-y guide */
const tip=$("#tip");
document.addEventListener("mouseover",e=>{
 const t=e.target.closest("[data-tip]");
 if(t){tip.textContent=t.dataset.tip;tip.style.display="block"}else tip.style.display="none";
 const g=e.target.closest("[data-gx]");
 const gl=$("#gl");
 if(gl){if(g){gl.setAttribute("x1",g.dataset.gx);gl.setAttribute("x2",g.dataset.gx);gl.setAttribute("visibility","visible")}else gl.setAttribute("visibility","hidden")}
 const s=$("#sg");
 if(s){
  $$("#sg [data-row],#sg [data-col]").forEach(x=>x.classList.remove("dim"));
  const c=e.target.closest(".slot");
  if(c){$$("#sg [data-row],#sg [data-col]").forEach(x=>{if(x.dataset.row!==c.dataset.row&&x.dataset.col!==c.dataset.col)x.classList.add("dim")})}
 }
});
document.addEventListener("mousemove",e=>{if(tip.style.display==="block"){tip.style.left=Math.min(e.clientX+14,innerWidth-290)+"px";tip.style.top=Math.min(e.clientY+16,innerHeight-60)+"px"}});
const pmBtn=$("#pmBtn");if(pmBtn)pmBtn.addEventListener("click",()=>setPM(!S.pm));
$("#ppanel").addEventListener("click",e=>e.stopPropagation());

/* ====== HỦY ĐƠN ====== */
const NOW=new Date(2026,10,22,11,14); /* thời điểm demo: 22/11/2026 11:14 */
function orderStart(o){const y=Math.floor(o.ts/10000),m=Math.floor(o.ts/100)%100-1,d=o.ts%100;const hm=(o.t.match(/(\d{2}):(\d{2})/)||[0,0,0]);return new Date(y,m,d,+hm[1],+hm[2])}
function canCancel(o){return (o.st==="Chờ thanh toán"||o.st==="Đã thanh toán")&&orderStart(o)>NOW}
function cancelInfo(o){
 const hrs=(orderStart(o)-NOW)/36e5,paid=o.st==="Đã thanh toán";
 if(!paid)return {hrs,paid,fee:0,refund:0,rule:"Đơn chưa thanh toán: hủy miễn phí, không phát sinh khoản thu."};
 if(hrs>=24)return {hrs,paid,fee:0,refund:o.p,rule:"Hủy trước giờ chơi từ 24 giờ: miễn phí, hoàn 100%."};
 const fee=Math.round(o.p*0.5);return {hrs,paid,fee,refund:o.p-fee,rule:"Hủy trong vòng 24 giờ trước giờ chơi: cụm sân giữ lại 50% phí."};
}
function cancelModal(id){
 const o=ORDERS.find(x=>x.id===id);if(!o)return;const r=cancelInfo(o);
 const hl=r.hrs>=48?Math.floor(r.hrs/24)+" ngày":Math.floor(r.hrs)+" giờ";
 modal(`<button class="x" data-act="mclose">✕</button><h2>Hủy đơn ${o.id}?</h2><p>${r.rule}</p>
 <div class="box"><div><span>Sân</span><b>${o.c} · ${o.s.split(" · ")[0]}</b></div><div><span>Thời gian</span><b>${o.t}</b></div><div><span>Còn lại đến giờ chơi</span><b>${hl}</b></div>${r.paid?`<div><span>Đã thanh toán</span><b>${vnd(o.p)}</b></div><div><span>Phí hủy</span><b style="color:${r.fee?"var(--red)":"inherit"}">${r.fee?"-"+vnd(r.fee):"0đ"}</b></div><div class="t"><span>Số tiền được hoàn</span><b>${vnd(r.refund)}</b></div>`:`<div class="t"><span>Phí hủy</span><b>0đ</b></div>`}</div>
 <div class="fl" style="margin:10px 0"><label for="cwhy" style="font-size:12px">Lý do hủy (không bắt buộc)</label><select id="cwhy" class="inp"><option value="">Chọn lý do…</option><option>Thay đổi lịch cá nhân</option><option>Đặt nhầm giờ hoặc sân</option><option>Thời tiết xấu</option><option>Lý do khác</option></select></div>
 <div class="acts"><button class="btn ghost" data-act="mclose">Giữ đơn</button><button class="btn" style="background:var(--red);border-color:var(--red)" data-act="cancelDo" data-id="${o.id}">Xác nhận hủy đơn</button></div>`);
}

window.addEventListener("hashchange",()=>{closeModal();render()});
render();
