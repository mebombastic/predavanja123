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

/* Crta se samo kad se nešto mijenja */
let zakazano = false;
function trazi(){ if(!zakazano && prolaz){ zakazano = true; requestAnimationFrame(kadar); } }
function kadar(t){ zakazano = false; if(!prolaz) return; if(crtajProlaz(t)) trazi(); }
addEventListener("scroll", trazi, {passive:true});
addEventListener("resize", () => { if(prolaz){ P.mjeri(); trazi(); } });

function pocetna(){
  prolaz = $("#prolaz"); if(!prolaz) return;
  P = platno($("#zvijezda")); slika = $("#slika"); foto = $("#slika img"); pocetak = performance.now();
  trazi();
}

/* 2. Pretraga tekstova */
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

/* 3. Račun za cigarete */
function racun(){
  if(!$("#cijena")) return;
  const km = n => { const [c,d] = n.toFixed(2).split("."); return c.replace(/\B(?=(\d{3})+$)/g,".") + (d==="00"?"":","+d) + " KM"; };
  const broj = id => Math.max(0, parseFloat($(id).value.replace(",",".")) || 0);
  $("#cijena").oninput = $("#kutija").oninput = () => { const mj = broj("#cijena")*broj("#kutija")*30; $("#mjesec").textContent = km(mj); $("#godina").textContent = km(mj*12); };
}

/* 4. Tabovi, redovi koji se listaju i kandilji */
function redovi(){
  document.querySelectorAll(".strelice").forEach(s => {
    const red = $("#"+s.dataset.za), d = [...s.children];
    red.stanje = () => { const kraj = red.scrollWidth-red.clientWidth; s.hidden = kraj < 8; d[0].disabled = red.scrollLeft < 8; d[1].disabled = red.scrollLeft > kraj-8; upali(red); };
    d.forEach(b => b.onclick = () => red.scrollBy({left:+b.dataset.s*[...red.children].find(x => !x.hidden).offsetWidth, behavior:mirno?"auto":"smooth"}));
    red.onscroll = red.stanje;
  });
  document.querySelectorAll(".tabovi").forEach(t => {
    const red = $("#"+t.dataset.za), opis = $("#opis-teme"), d = [...t.children];
    const biraj = b => {
      d.forEach(x => x.setAttribute("aria-pressed", x===b));
      for(const x of red.children) x.hidden = b.dataset.tema && x.dataset.tema !== b.dataset.tema;
      if(opis) opis.textContent = JSON.parse(opis.dataset.opisi)[b.dataset.tema] || "";
      red.scrollLeft = 0; if(red.stanje) red.stanje();
    };
    d.forEach(b => b.onclick = () => biraj(b)); biraj(d[0]);
  });
  document.querySelectorAll(".strelice").forEach(s => $("#"+s.dataset.za).stanje());
  document.querySelectorAll(".vrata").forEach(v => v.onpointerenter = v.onfocus = () => svijetli(v));
}
// Gori kandilj na vratima koja su najbliže sredini ekrana, ili na onima preko kojih je miš
const svijetli = v => { for(const x of v.parentNode.children) x.classList.toggle("gori", x===v); };
function upali(red){
  if(red.id !== "arkada") return;
  const v = [...red.children].filter(x => !x.hidden), cilj = innerWidth/2, kraj = red.scrollWidth-red.clientWidth;
  if(red.scrollLeft < 8) return svijetli(v[0]);
  if(red.scrollLeft > kraj-8) return svijetli(v[v.length-1]);
  const od = x => { const o = x.getBoundingClientRect(); return Math.abs(o.left+o.width/2-cilj); };
  svijetli(v.reduce((a,b) => od(b) < od(a) ? b : a));
}
addEventListener("resize", () => document.querySelectorAll(".strelice").forEach(s => $("#"+s.dataset.za).stanje()));

/* 5. Moj put. Ako preglednik ne da pamćenje, vrijedi dok je stranica otvorena. */
let put = {}; try { put = JSON.parse(localStorage.getItem("moj-put")) || {}; } catch {}
const zapamti = () => { try { localStorage.setItem("moj-put", JSON.stringify(put)); } catch {} };
function napredak(){
  const a = $(".clanak[data-slug]"); if(!a) return;
  const t = a.querySelector(".tekst").getBoundingClientRect(), s = a.dataset.slug, p = Math.round(100*stegni((innerHeight-t.top)/t.height));
  if(p > (put[s]||0)){ put[s] = p; zapamti(); }
}
function mojPut(){
  const k = [...document.querySelectorAll(".korak")]; if(!k.length) return;
  const gotov = x => (put[x.dataset.slug]||0) >= 95, n = k.filter(gotov).length, poceto = k.some(x => put[x.dataset.slug]);
  k.forEach(x => { const p = put[x.dataset.slug]||0; x.classList.toggle("gotov", gotov(x)); x.querySelector("em").textContent = gotov(x) ? "Pročitano" : p ? p+" %" : "Nije počet"; });
  const d = k.find(x => !gotov(x)) || k[0], dalje = $("#put-dalje"), obrisi = $("#put-obrisi");
  if(poceto) $("#put-stanje").textContent = n===k.length ? "Svi tekstovi su pročitani." : `Pročitano ${n} od ${k.length}. Pamti se samo na ovom uređaju.`;
  dalje.href = d.getAttribute("href"); dalje.textContent = !poceto ? "Počni čitati" : n===k.length ? "Čitaj ponovo" : "Nastavi čitati";
  obrisi.hidden = !poceto; obrisi.onclick = () => { put = {}; zapamti(); mojPut(); $("#put-stanje").textContent = "Obrisano. Počni od prvog teksta."; dalje.focus(); };
}

/* 6. Pretraga cijele stranice */
function pretraga(){
  const u = $("#trazi-sve"); if(!u) return;
  const sve = JSON.parse($("#indeks").textContent).map(x => ({...x, a:norm(x.n), b:norm(x.n+" "+x.o+" "+x.t+" "+x.v)}));
  u.oninput = () => {
    const r = norm(u.value).split(/\s+/).filter(Boolean), mjesto = $("#rezultati"); mjesto.replaceChildren();
    if(!r.length){ $("#broj").textContent = ""; return; }
    // prvo ono što ima riječ u naslovu
    const n = sve.filter(x => r.every(w => x.b.includes(w))).sort((x,y) => r.every(w => y.a.includes(w)) - r.every(w => x.a.includes(w)));
    $("#broj").textContent = n.length ? "Pronađeno: "+n.length : "Nema ništa pod tim pojmom. Probaj kraću riječ.";
    mjesto.append(...n.slice(0,40).map(x => {
      const a = document.createElement("a"), van = x.u.startsWith("http"); a.className = "nadjeno"; a.href = !van && window.PREGLED ? "#"+x.u : x.u;
      if(van){ a.target = "_blank"; a.rel = "noopener"; }
      for(const [t,s] of [["small",x.v],["strong",x.n],["span",x.o]]){ const d = document.createElement(t); d.textContent = s; a.append(d); }
      return a;
    }));
  };
  u.focus({preventScroll:true});
}
// Otvara pitanje ili dio stranice na koji link pokazuje
function sidro(){
  const id = window.PREGLED ? location.hash.split("#")[2] : location.hash.slice(1), d = id && document.getElementById(id); if(!d) return;
  if(d.matches("details")) d.open = true;
  requestAnimationFrame(() => d.scrollIntoView({behavior:"instant", block:"start"}));
}

/* 7. Zaglavlje i meni na telefonu */
const naVrhu = () => document.body.classList.toggle("pomjereno", scrollY > 30);
function meni(otvoren){ document.body.classList.toggle("meni-otvoren", otvoren); const b = $(".meni"); b.setAttribute("aria-expanded", otvoren); b.textContent = otvoren ? "Zatvori" : "Meni"; }
addEventListener("scroll", () => { naVrhu(); napredak(); }, {passive:true});
addEventListener("click", e => { const b = $(".biblioteka"); if(b.open && !b.contains(e.target)) b.open = false; if(e.target.closest(".vrh nav a")) meni(false); });
addEventListener("keydown", e => { const b = $(".biblioteka"); if(e.key==="Escape" && b.open){ b.open = false; b.firstElementChild.focus(); return; } if(e.key==="Escape" && document.body.classList.contains("meni-otvoren")){ meni(false); $(".meni").focus(); } });
matchMedia("(min-width: 1061px)").addEventListener("change", () => meni(false));
document.documentElement.classList.add("js");

function pokreni(){ $(".meni").onclick = () => meni(!document.body.classList.contains("meni-otvoren")); meni(false); naVrhu(); pocetna(); tekstovi(); racun(); redovi(); mojPut(); pretraga(); sidro(); }
if(!window.PREGLED) pokreni();
