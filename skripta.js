const FB = "https://www.facebook.com/pezicelvedin/";

// Novi tekst: dodaj red ovdje. „kratko“ je riječ na točku. Polje "link" je opcionalno (direktan link na objavu).
const OBJAVE = [
  {kratko:"Ogledalo Kur'ana", vrsta:"Predavanje", tema:"Vjerovanje", naslov:"Vjernik u ogledalu Kur'ana", tekst:"Isječci: „Ne klanjam, ali sam bolji od onih što klanjaju“ i „Zbog roštilja i utakmice ljudi ostavljaju namaz“."},
  {kratko:"Dunjaluk", vrsta:"Predavanje", tema:"Svakodnevnica", naslov:"Deset savjeta muslimanu sadašnjice", tekst:"Isječak: „Biti vjernik ne znači odreći se dunjaluka: pazi na svoj rejting“."},
  {kratko:"Halal zarada", vrsta:"Pitanje", tema:"Svakodnevnica", naslov:"Da li je halal zarada od kupovine i preprodaje automobila?", tekst:"Odgovor u kratkom videu."},
  {kratko:"Dova", vrsta:"Tekst", tema:"Namaz i dova", naslov:"Samo dovi svojim riječima", tekst:"Veoma često dobivam pitanja na kalup: ima li posebna dova za nafaku, za brak, za ženidbu, za uspjeh djece, za potomstvom, za posao…"},
  {kratko:"Mestve", vrsta:"Tekst", tema:"Namaz i dova", naslov:"Propis potiranja po mestvama – čarapama", tekst:"S obzirom na to da se u zimskom periodu često koristi olakšica potiranja po mestvama ili čarapama, u ovom tekstu navest ćemo osnovne propise o tome…"},
  {kratko:"Imena djece", vrsta:"Tekst", tema:"Porodica", naslov:"Dvadeset osnovnih propisa vezanih za nadijevanje imena djetetu", tekst:"Islam veliku pažnju posvećuje odgoju djeteta, te pravima djeteta kod njegovih roditelja…"},
  {kratko:"Razvod", vrsta:"Tekst", tema:"Porodica", naslov:"Ne poigravaj se razvodom!", tekst:"Prema jasnim dokazima Kur'ana i Sunneta dva su razvoda braka opoziva, treći razvod je neopoziv…"},
  {kratko:"Odgoj", vrsta:"Tekst", tema:"Porodica", naslov:"Sve je do nas!", tekst:"Smatram da je jedna od najvećih obaveza svih nas odgoj budućih naraštaja…"},
  {kratko:"Urok", vrsta:"Tekst", tema:"Vjerovanje", naslov:"10 načina kako se zaštititi od sihra i uroka", tekst:"1. Ispravno i čvrsto vjerovanje u Allaha. 2. Kontinuirano učenje jutarnjeg i večernjeg zikra. 3. Redovno i skrušeno obavljanje namaza. 4. Čvrst oslonac na Allaha…"},
  {kratko:"Kucanje u drvo", vrsta:"Tekst", tema:"Vjerovanje", naslov:"Kucanje u drvo da bi se zaštitili od uroka", tekst:"U našem narodu poznat je običaj da kada se govori o nečemu lijepom, na čemu bi nam drugi mogli zavidjeti ili to ureknuti, ljudi rukom kucaju tri puta od drvo…"},
  {kratko:"Zakletva", vrsta:"Tekst", tema:"Vjerovanje", naslov:"Osnovni propisi o zakletvi koje treba da poznaje svaki musliman", tekst:"Šta je zakletva? Zakletva je potvrđivanje nečega (izrečenog stava ili informacije) uz spominjanje Allaha ili Njegovih imena i svojstava…"},
  {kratko:"Hrana i piće", vrsta:"Tekst", tema:"Svakodnevnica", naslov:"20 osnovnih propisa vezanih za bonton konzumiranja hrane i pića", tekst:"1. Vjerodostojni hadisi preporučuju da na početku jela i pića treba spomenuti Allaha riječima „Bismillah“. 2. Jesti i piti desnom rukom…"},
  {kratko:"Dijaspora", vrsta:"Tekst", tema:"Svakodnevnica", naslov:"10 bratskih savjeta onima koji dolaze na odmor iz dijaspore", tekst:"1. Dobro nama došli u Bosnu i Hercegovinu…"},
  {kratko:"Nova godina", vrsta:"Tekst", tema:"Svakodnevnica", naslov:"10 razloga zašto ja neću slaviti Novu godinu", tekst:"Tekst o tome zašto autor ne obilježava Novu godinu."}
];

const HADISI = [
  ["Dok je neki čovjek išao putem, naišao je na putu na granu s trnjem pa ju je sklonio. Uzvišeni Allah ga je za to pohvalio i oprostio mu grijehe.","Prenosi Ebu Hurejra, radijallahu anhu (Muslim)"],
  ["Ko je uskraćen za blagost uskraćen je za svako dobro.","Prenosi Džerir, radijallahu anhu (Muslim)"],
  ["Primjer vjernika u njihovoj međusobnoj ljubavi, samilosti i saosjećanju je kao primjer jednog tijela. Kada neki njegov organ oboli, i ostali organi međusobno osjećaju nesanicu i vrućicu.","Prenosi Nu'man b. Bešir, radijallahu anhu (Muslim)"],
  ["Sadaka nikada nije umanjila imetak, a Allah čovjeku koji oprašta samo ugled povećava. Nikada niko nije radi Allaha ponizan bio, a da ga Allah nije uzdigao.","Prenosi Ebu Hurejra, radijallahu anhu (Muslim)"]
];

const $ = s => document.querySelector(s);
// "Kur'an" i "čarape" se nalaze i kad se kuca bez kvačica i apostrofa
const norm = s => s.toLowerCase().replace(/đ/g,"dj").normalize("NFD").replace(/[\u0300-\u036f'’]/g,"");


const TAU = Math.PI*2;
const mirno = matchMedia("(prefers-reduced-motion: reduce)").matches;
const stegni = (x,a=0,b=1) => Math.min(b,Math.max(a,x));

function el(tag, props = {}, ...djeca){ const e = Object.assign(document.createElement(tag), props); e.append(...djeca); return e; }
const vanjski = o => ({href:o.link||FB, target:"_blank", rel:"noopener", textContent:o.link?"Otvori objavu":"Potraži na njegovom Facebooku"});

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
const P = platno($("#zvijezda")), prolaz = $("#prolaz"), slika = $("#slika"), foto = $("#slika img");
const FOTO = {w:1198, h:1800, x:.435, y:.425}; // veličina slike i mjesto lica na njoj
const pocetak = performance.now();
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
    sjaj.addColorStop(0,`rgba(255,138,76,${.5*vidi*ulaz})`); sjaj.addColorStop(.4,`rgba(255,120,70,${.14*vidi*ulaz})`); sjaj.addColorStop(1,"rgba(255,120,70,0)");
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
const krug = $("#krug"), T = platno($("#krug canvas")), N = OBJAVE.length;
let cilj = 3, mjesto = cilj, birano = -1;
const dugmad = OBJAVE.map((o,i) => { const b = el("button",{type:"button",textContent:o.kratko}); b.onclick = () => { if(!vuceno) idi(cilj+razlika(i,cilj)); }; krug.append(b); return b; });
const razlika = (i,m) => { const d = ((i-m)%N+N)%N; return d>N/2 ? d-N : d; };
function idi(m){ cilj = m; pokaziTemu(((Math.round(m)%N)+N)%N); if(mirno) mjesto = cilj; trazi(); }
function pokaziTemu(i){
  if(i===birano) return; birano = i; const o = OBJAVE[i];
  $("#tema-vrsta").textContent = o.vrsta; $("#tema-naslov").textContent = o.naslov; $("#tema-tekst").textContent = o.tekst;
  Object.assign($("#tema-link"), vanjski(o));
  dugmad.forEach((b,j) => b.setAttribute("aria-current", j===i));
}
function crtajTocak(){
  mjesto += (cilj-mjesto)*.14; if(Math.abs(cilj-mjesto)<.002) mjesto = cilj;
  const uski = innerWidth<=860, R = uski ? 152 : 214;
  dugmad.forEach((b,i) => {
    const d = razlika(i,mjesto), a = Math.abs(d);
    b.style.transform = `rotate(${d*13}deg) translateX(${R}px)`;
    b.style.opacity = stegni(1.08-a*.24); b.style.visibility = a>(uski?3.3:4.2) ? "hidden" : "visible";
  });
  const {c,w} = T, s = w/2, r = s*.96, i = Math.max(0,birano);
  c.clearRect(0,0,w,w); c.lineWidth = 1;
  // svaka tema ima svoju zvijezdu
  const n = 6+(i%5)*2, k = Math.max(2,Math.floor(n/2)-1), kut = mjesto*13*Math.PI/180;
  zvijezda(c,s,s,r,28,9,-kut,"rgba(247,220,235,.2)");
  zvijezda(c,s,s,r*.76,n,k,-kut,"rgba(247,220,235,.8)");
  zvijezda(c,s,s,r*.76,n,k-1,-kut,"rgba(247,220,235,.42)");
  zvijezda(c,s,s,r*.4,n,k,kut,"rgba(255,138,76,.95)");
  c.strokeStyle = "rgba(247,220,235,.4)"; for(const q of [r,r*.76]){ c.beginPath(); c.arc(s,s,q,0,TAU); c.stroke(); }
  return mjesto !== cilj;
}
let vuce = null, vuceno = false;
krug.addEventListener("pointerdown", e => { vuceno = false; vuce = {x:e.clientX,y:e.clientY,m:cilj}; });
addEventListener("pointermove", e => { if(!vuce) return;
  const d = e.pointerType==="touch" ? e.clientX-vuce.x : e.clientY-vuce.y;
  if(Math.abs(d)>8) vuceno = true;
  if(vuceno) idi(vuce.m-d/52);
});
for(const v of ["pointerup","pointercancel"]) addEventListener(v, () => { if(vuce && vuceno) idi(Math.round(cilj)); vuce = null; });
$("#naprijed").onclick = () => idi(Math.round(cilj)+1);
$("#nazad").onclick = () => idi(Math.round(cilj)-1);

/* Crta se samo kad se nešto mijenja */
let zakazano = false;
function trazi(){ if(!zakazano){ zakazano = true; requestAnimationFrame(kadar); } }
function kadar(t){ zakazano = false; const a = crtajProlaz(t), b = crtajTocak(); if(a||b) trazi(); }
addEventListener("scroll", trazi, {passive:true});
addEventListener("resize", () => { P.mjeri(); T.mjeri(); trazi(); });
idi(cilj);

/* 3. Spisak i pretraga */
const redovi = OBJAVE.map(o => {
  const d = el("details", {}, el("summary", {}, el("h3",{textContent:o.naslov}), el("span",{textContent:o.vrsta})),
    el("div",{className:"vise"}, el("p",{textContent:o.tekst}), el("a",vanjski(o))));
  $("#lista").append(d);
  return {d, trag:norm([o.kratko,o.vrsta,o.naslov,o.tekst,o.tema].join(" "))};
});
$("#upit").oninput = () => {
  const rijeci = norm($("#upit").value).split(/\s+/).filter(Boolean); let n = 0;
  for(const {d,trag} of redovi){ const ima = rijeci.every(r=>trag.includes(r)); d.hidden = !ima; n += ima; }
  $("#nista").hidden = n > 0;
};

/* 4. Hadisi */
let h = 0;
$("#dalje").onclick = () => { h=(h+1)%HADISI.length; $("#hadis-tekst").textContent="„"+HADISI[h][0]+"“"; $("#hadis-izvor").textContent=HADISI[h][1]; };

/* 5. Račun */
const km = n => { const [c,d] = n.toFixed(2).split("."); return c.replace(/\B(?=(\d{3})+$)/g,".") + (d==="00"?"":","+d) + " KM"; };
$("#cijena").oninput = $("#kutija").oninput = () => {
  const broj = id => Math.max(0, parseFloat($(id).value.replace(",",".")) || 0), mj = broj("#cijena")*broj("#kutija")*30;
  $("#mjesec").textContent = km(mj); $("#godina").textContent = km(mj*12);
};
