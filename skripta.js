"use strict";
const $ = s => document.querySelector(s);
const TAU = Math.PI*2;
const mirno = matchMedia("(prefers-reduced-motion: reduce)").matches;
const stegni = (x,a=0,b=1) => Math.min(b,Math.max(a,x));
// "Kur'an" i "čarape" se nalaze i kad se kuca bez kvačica i apostrofa
const norm = s => s.toLowerCase().replace(/đ/g,"dj").normalize("NFD").replace(/[\u0300-\u036f'’]/g,"");

/* Zvijezda: n tačaka na krugu, svaka spojena s k-tom sljedećom. Sredina ostaje prazna (poluprečnik r*cos(PI*k/n)). */
function zvijezda(c, x, y, r, n, k, kut, boja, crtano = 1){
  c.strokeStyle = boja; c.beginPath();
  for(let i=0;i<n;i++){
    const a = kut+i*TAU/n, b = a+k*TAU/n;
    const x1=x+r*Math.cos(a), y1=y+r*Math.sin(a), x2=x+r*Math.cos(b), y2=y+r*Math.sin(b);
    c.moveTo(x1,y1); c.lineTo(x1+(x2-x1)*crtano, y1+(y2-y1)*crtano);
  }
  c.stroke();
}
function platno(cv){
  const c = cv.getContext("2d"), v = {c, w:0, h:0};
  v.mjeri = () => { const d = Math.min(2,devicePixelRatio||1); v.w=cv.clientWidth; v.h=cv.clientHeight; cv.width=v.w*d; cv.height=v.h*d; c.setTransform(d,0,0,d,0,0); };
  v.mjeri(); return v;
}

/* 1. Prolaz kroz zvijezdu u portret. Zvijezda ima 12 krakova, kao rešetka na zidu iza njega. */
const FOTO = {w:1198, h:1800, x:.435, y:.425}; // veličina slike i mjesto lica na njoj
let pocetak = performance.now(), P, prolaz, slika, foto;
function crtajProlaz(t){
  const {c,w,h} = P, uski = w <= 860;
  const p = mirno ? 1 : stegni(scrollY/Math.max(1,prolaz.offsetHeight-innerHeight)), z = stegni(p/.85);
  const ulaz = mirno ? 1 : 1-Math.pow(1-stegni((t-pocetak)/1700),3);
  // slika: desna strana na računaru, cijeli ekran na telefonu
  const sirina = uski ? w : w*.6, m = Math.max(sirina/FOTO.w, h/FOTO.h), fw = FOTO.w*m, fh = FOTO.h*m;
  const lijevo = uski ? stegni(w/2-FOTO.x*fw, w-fw, 0) : w-fw, gore = stegni(h*.44-FOTO.y*fh, h-fh, 0);
  Object.assign(foto.style, {width:fw+"px", height:fh+"px", left:lijevo+"px", top:gore+"px"});
  const x = lijevo+FOTO.x*fw, y = gore+FOTO.y*fh;
  const pocetni = Math.min(h*.2, w*.31), krajnji = Math.hypot(Math.max(x,w-x), Math.max(y,h-y))*1.03;
  const otvor = pocetni*Math.pow(krajnji/pocetni, z*z*(3-2*z))*ulaz, R = otvor*2, vidi = 1-stegni((z-.5)/.45), kut = -Math.PI/2+z*.7+(1-ulaz)*.8;
  slika.style.clipPath = z>=1 ? "none" : `circle(${otvor}px at ${x}px ${y}px)`;
  c.clearRect(0,0,w,h);
  if(vidi>0){
    const sjaj = c.createRadialGradient(x,y,otvor,x,y,otvor*2.1+1);
    sjaj.addColorStop(0,`rgba(255,138,76,${.3*vidi*ulaz})`); sjaj.addColorStop(.4,`rgba(255,120,70,${.08*vidi*ulaz})`); sjaj.addColorStop(1,"rgba(255,120,70,0)");
    c.fillStyle = sjaj; c.beginPath(); c.rect(0,0,w,h); c.arc(x,y,Math.max(0,otvor),0,TAU,true); c.fill();
    // {12/4} dodiruje otvor tačno na pola poluprečnika
    for(const [r,k,a,l] of [[1,4,.95,1.4],[1.155,4,.5,1],[1.155,3,.4,1],[1.55,4,.38,1],[1.55,3,.3,1],[2.2,4,.2,1],[2.2,3,.16,1],[3.1,4,.1,1]]){
      c.lineWidth = l;
      zvijezda(c,x,y,R*r,12,k,kut*(r===1.155?-1:1)+(r===1.55?Math.PI/12:0),`rgba(247,226,205,${a*vidi})`,ulaz);
    }
    c.strokeStyle = `rgba(255,138,76,${vidi})`; c.lineWidth = 2; c.beginPath(); c.arc(x,y,otvor,0,TAU); c.stroke();
  }
  return ulaz < 1;
}

/* 2. Točak tema */
let krug, T, N, dugmad = [], cilj = 3, mjesto = 3, birano = -1, vuce = null, vuceno = false, paljenje;
const razlika = (i,m) => { const d = ((i-m)%N+N)%N; return d>N/2 ? d-N : d; };
function idi(m){ cilj = m; pokaziTemu(((Math.round(m)%N)+N)%N); if(mirno) mjesto = cilj; trazi(); }
function pokaziTemu(i){
  if(i===birano) return; birano = i; const o = TEME[i], l = $("#tema-link");
  $("#tema-kratko").textContent = o.k; $("#tema-naslov").textContent = o.n; $("#tema-dalje").textContent = o.p ? "Pročitaj" : "Na Facebooku";
  l.href = o.p && window.PREGLED ? "#"+o.l : o.l;
  if(o.p) l.removeAttribute("target"); else { l.target = "_blank"; l.rel = "noopener"; }
  dugmad.forEach((b,j) => b.setAttribute("aria-current", j===i));
  // kandilj se nakratko ugasi pa ponovo upali
  l.classList.remove("gori"); clearTimeout(paljenje); paljenje = setTimeout(() => l.classList.add("gori"), mirno ? 0 : 160);
}
/* Polumjesec stoji, a osmokraka zvijezda (rub el-hizb) u njemu se okreće s temama */
function osmokraka(c, x, y, r, kut){
  c.beginPath();
  for(let i=0;i<16;i++){ const q = kut+i*TAU/16, d = i%2 ? r*Math.cos(TAU/8)/Math.cos(TAU/16) : r; c.lineTo(x+d*Math.cos(q), y+d*Math.sin(q)); }
  c.closePath();
}
function crtajTocak(){
  mjesto += (cilj-mjesto)*.14; if(Math.abs(cilj-mjesto)<.002) mjesto = cilj;
  const {c,w} = T, s = w/2, r = s*.97, uski = innerWidth<=860, korak = uski ? 19 : 13, R = r+(uski?4:14);
  dugmad.forEach((b,i) => {
    const d = razlika(i,mjesto), a = Math.abs(d);
    b.style.transform = `rotate(${d*korak}deg) translateX(${R}px)`;
    b.style.opacity = stegni(1.08-a*.24); b.style.visibility = a>(uski?3.3:4.2) ? "hidden" : "visible";
  });
  c.clearRect(0,0,w,w); c.lineJoin = "round";
  const zlato = c.createLinearGradient(0,0,w*.7,w); zlato.addColorStop(0,"#fbeccb"); zlato.addColorStop(1,"#c99a62");
  const g = Math.acos(.8/.96), x = s+r*.2, u = Math.atan2(.96*Math.sin(g), .6);
  c.fillStyle = zlato; c.beginPath(); c.arc(s,s,r*.96,g,TAU-g); c.arc(x,s,r*Math.hypot(.6,.96*Math.sin(g)),-u,u,true); c.closePath(); c.fill();
  const kut = mjesto*korak*Math.PI/180, z = r*.66;
  c.fillStyle = "#10243a"; osmokraka(c,x,s,z,-kut); c.fill(); c.strokeStyle = zlato; c.lineWidth = uski?1.6:2.2; c.stroke();
  c.lineWidth = 1; zvijezda(c,x,s,z*.9,16,6,-kut,"rgba(246,227,195,.6)");
  c.strokeStyle = "rgba(246,227,195,.75)"; osmokraka(c,x,s,z*.72,-kut+TAU/16); c.stroke();
  c.fillStyle = "#ff8a4c"; osmokraka(c,x,s,z*.27,kut); c.fill();
  return mjesto !== cilj;
}
addEventListener("pointermove", e => { if(!vuce) return;
  const d = e.pointerType==="touch" ? e.clientX-vuce.x : e.clientY-vuce.y;
  if(Math.abs(d)>8) vuceno = true;
  if(vuceno) idi(vuce.m-d/52);
});
for(const v of ["pointerup","pointercancel"]) addEventListener(v, () => { if(vuce && vuceno){ idi(Math.round(cilj)); setTimeout(() => vuceno = false); } vuce = null; });

/* Crta se samo kad se nešto mijenja */
let zakazano = false;
function trazi(){ if(!zakazano && prolaz){ zakazano = true; requestAnimationFrame(kadar); } }
function kadar(t){ zakazano = false; if(!prolaz) return; const a = crtajProlaz(t), b = crtajTocak(); if(a||b) trazi(); }
addEventListener("scroll", trazi, {passive:true});
addEventListener("resize", () => { if(prolaz){ P.mjeri(); T.mjeri(); trazi(); } });

function pocetna(){
  prolaz = $("#prolaz"); if(!prolaz) return;
  P = platno($("#zvijezda")); slika = $("#slika"); foto = $("#slika img"); pocetak = performance.now();
  krug = $("#krug"); T = platno($("#krug canvas")); N = TEME.length; birano = -1; mjesto = cilj;
  dugmad = TEME.map((o,i) => { const b = document.createElement("button"); b.type = "button"; b.textContent = o.k; b.onclick = () => { if(!vuceno) idi(cilj+razlika(i,cilj)); }; krug.append(b); return b; });
  krug.onpointerdown = e => { vuceno = false; vuce = {x:e.clientX,y:e.clientY,m:cilj}; };
  $("#naprijed").onclick = () => idi(Math.round(cilj)+1);
  $("#nazad").onclick = () => idi(Math.round(cilj)-1);
  idi(cilj);
}

/* 3. Pretraga tekstova */
function tekstovi(){
  const upit = $("#upit"); if(!upit) return;
  const redovi = [...document.querySelectorAll(".red")].map(d => ({d, trag:norm(d.textContent+" "+d.dataset.trag+" "+d.dataset.tema)}));
  const dugm = [...document.querySelectorAll("#filter button")]; let tema = "";
  const filtriraj = () => {
    const rijeci = norm(upit.value).split(/\s+/).filter(Boolean); let n = 0;
    for(const {d,trag} of redovi){ const ima = (!tema||d.dataset.tema===tema) && rijeci.every(r => trag.includes(r)); d.hidden = !ima; n += ima; }
    $("#nista").hidden = n > 0;
  };
  upit.oninput = filtriraj;
  dugm.forEach(b => b.onclick = () => { tema = b.dataset.tema; dugm.forEach(x => x.setAttribute("aria-pressed", x===b)); filtriraj(); });
}

/* 4. Galerija */
function galerija(){
  const d = $("#uvecano"); if(!d) return;
  const sve = [...document.querySelectorAll(".galerija button")]; let i = 0;
  const pokazi = n => { i = (n+sve.length)%sve.length; const s = sve[i].querySelector("img"), v = d.querySelector("img"); v.src = s.src; v.alt = s.alt; d.querySelector("p").textContent = s.alt; };
  sve.forEach((b,n) => b.onclick = () => { pokazi(n); d.showModal(); });
  d.querySelectorAll("button").forEach(b => b.onclick = () => +b.dataset.k ? pokazi(i + +b.dataset.k) : d.close());
  d.onclick = e => { if(e.target===d) d.close(); };
  d.onkeydown = e => { if(e.key==="ArrowRight") pokazi(i+1); if(e.key==="ArrowLeft") pokazi(i-1); };
}

/* 5. Račun za cigarete */
function racun(){
  if(!$("#cijena")) return;
  const km = n => { const [c,d] = n.toFixed(2).split("."); return c.replace(/\B(?=(\d{3})+$)/g,".") + (d==="00"?"":","+d) + " KM"; };
  const broj = id => Math.max(0, parseFloat($(id).value.replace(",",".")) || 0);
  $("#cijena").oninput = $("#kutija").oninput = () => { const mj = broj("#cijena")*broj("#kutija")*30; $("#mjesec").textContent = km(mj); $("#godina").textContent = km(mj*12); };
}

/* 6. Tabovi i redovi koji se listaju */
function redovi(){
  document.querySelectorAll(".strelice").forEach(s => {
    const red = $("#"+s.dataset.za), d = [...s.children];
    red.stanje = () => { const kraj = red.scrollWidth-red.clientWidth; s.hidden = kraj < 8; d[0].disabled = red.scrollLeft < 8; d[1].disabled = red.scrollLeft > kraj-8; };
    d.forEach(b => b.onclick = () => red.scrollBy({left:+b.dataset.s*[...red.children].find(x => !x.hidden).offsetWidth, behavior:mirno?"auto":"smooth"}));
    red.onscroll = red.stanje;
  });
  document.querySelectorAll(".tabovi").forEach(t => {
    const red = $("#"+t.dataset.za), d = [...t.children];
    const biraj = b => {
      d.forEach(x => x.setAttribute("aria-pressed", x===b));
      for(const x of red.children) x.hidden = b.dataset.tema && x.dataset.tema !== b.dataset.tema;
      red.scrollLeft = 0; if(red.stanje) red.stanje();
    };
    d.forEach(b => b.onclick = () => biraj(b)); biraj(d[0]);
  });
  document.querySelectorAll(".strelice").forEach(s => $("#"+s.dataset.za).stanje());
}
addEventListener("resize", () => document.querySelectorAll(".strelice").forEach(s => $("#"+s.dataset.za).stanje()));

/* 7. Zaglavlje i meni na telefonu */
const naVrhu = () => document.body.classList.toggle("pomjereno", scrollY > 30);
function meni(otvoren){ document.body.classList.toggle("meni-otvoren", otvoren); const b = $(".meni"); b.setAttribute("aria-expanded", otvoren); b.textContent = otvoren ? "Zatvori" : "Meni"; }
addEventListener("scroll", naVrhu, {passive:true});
addEventListener("keydown", e => { if(e.key==="Escape" && document.body.classList.contains("meni-otvoren")){ meni(false); $(".meni").focus(); } });
matchMedia("(min-width: 861px)").addEventListener("change", () => meni(false));
document.documentElement.classList.add("js");

function pokreni(){ $(".meni").onclick = () => meni(!document.body.classList.contains("meni-otvoren")); meni(false); naVrhu(); pocetna(); tekstovi(); galerija(); racun(); redovi(); }
if(!window.PREGLED) pokreni();
