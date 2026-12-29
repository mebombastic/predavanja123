const FB = "https://www.facebook.com/pezicelvedin/";

// Novi tekst: dodaj red ovdje. Polje "link" je opcionalno (direktan link na objavu).
const OBJAVE = [
  {vrsta:"Predavanje", tema:"Vjerovanje", naslov:"Vjernik u ogledalu Kur'ana", tekst:"Isječci: „Ne klanjam, ali sam bolji od onih što klanjaju“ i „Zbog roštilja i utakmice ljudi ostavljaju namaz“."},
  {vrsta:"Predavanje", tema:"Svakodnevnica", naslov:"Deset savjeta muslimanu sadašnjice", tekst:"Isječak: „Biti vjernik ne znači odreći se dunjaluka: pazi na svoj rejting“."},
  {vrsta:"Pitanje", tema:"Svakodnevnica", naslov:"Da li je halal zarada od kupovine i preprodaje automobila?", tekst:"Odgovor u kratkom videu."},
  {vrsta:"Tekst", tema:"Namaz i dova", naslov:"Samo dovi svojim riječima", tekst:"Veoma često dobivam pitanja na kalup: ima li posebna dova za nafaku, za brak, za ženidbu, za uspjeh djece, za potomstvom, za posao…"},
  {vrsta:"Tekst", tema:"Namaz i dova", naslov:"Propis potiranja po mestvama – čarapama", tekst:"S obzirom na to da se u zimskom periodu često koristi olakšica potiranja po mestvama ili čarapama, u ovom tekstu navest ćemo osnovne propise o tome…"},
  {vrsta:"Tekst", tema:"Porodica", naslov:"Dvadeset osnovnih propisa vezanih za nadijevanje imena djetetu", tekst:"Islam veliku pažnju posvećuje odgoju djeteta, te pravima djeteta kod njegovih roditelja…"},
  {vrsta:"Tekst", tema:"Porodica", naslov:"Ne poigravaj se razvodom!", tekst:"Prema jasnim dokazima Kur'ana i Sunneta dva su razvoda braka opoziva, treći razvod je neopoziv…"},
  {vrsta:"Tekst", tema:"Porodica", naslov:"Sve je do nas!", tekst:"Smatram da je jedna od najvećih obaveza svih nas odgoj budućih naraštaja…"},
  {vrsta:"Tekst", tema:"Vjerovanje", naslov:"10 načina kako se zaštititi od sihra i uroka", tekst:"1. Ispravno i čvrsto vjerovanje u Allaha. 2. Kontinuirano učenje jutarnjeg i večernjeg zikra. 3. Redovno i skrušeno obavljanje namaza. 4. Čvrst oslonac na Allaha…"},
  {vrsta:"Tekst", tema:"Vjerovanje", naslov:"Kucanje u drvo da bi se zaštitili od uroka", tekst:"U našem narodu poznat je običaj da kada se govori o nečemu lijepom, na čemu bi nam drugi mogli zavidjeti ili to ureknuti, ljudi rukom kucaju tri puta od drvo…"},
  {vrsta:"Tekst", tema:"Vjerovanje", naslov:"Osnovni propisi o zakletvi koje treba da poznaje svaki musliman", tekst:"Šta je zakletva? Zakletva je potvrđivanje nečega (izrečenog stava ili informacije) uz spominjanje Allaha ili Njegovih imena i svojstava…"},
  {vrsta:"Tekst", tema:"Svakodnevnica", naslov:"20 osnovnih propisa vezanih za bonton konzumiranja hrane i pića", tekst:"1. Vjerodostojni hadisi preporučuju da na početku jela i pića treba spomenuti Allaha riječima „Bismillah“. 2. Jesti i piti desnom rukom…"},
  {vrsta:"Tekst", tema:"Svakodnevnica", naslov:"10 bratskih savjeta onima koji dolaze na odmor iz dijaspore", tekst:"1. Dobro nama došli u Bosnu i Hercegovinu…"},
  {vrsta:"Tekst", tema:"Svakodnevnica", naslov:"10 razloga zašto ja neću slaviti Novu godinu", tekst:"Tekst o tome zašto autor ne obilježava Novu godinu."}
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

const teme = ["Sve teme", ...new Set(OBJAVE.map(o => o.tema))];
let tema = teme[0];

function el(tag, props = {}, ...djeca){ const e = Object.assign(document.createElement(tag), props); e.append(...djeca); return e; }

const redovi = OBJAVE.map(o => {
  const d = el("details", {},
    el("summary", {}, el("span",{className:"vrsta",textContent:o.vrsta}), el("h3",{textContent:o.naslov})),
    el("div",{className:"vise"}, el("p",{textContent:o.tekst}),
      el("a",{href:o.link||FB, target:"_blank", rel:"noopener", textContent:o.link?"Otvori objavu":"Potraži na njegovom Facebooku"})));
  $("#lista").append(d);
  return {o, d, trag:norm([o.vrsta,o.naslov,o.tekst,o.tema].join(" "))};
});

function filtriraj(){
  const rijeci = norm($("#upit").value).split(/\s+/).filter(Boolean);
  let n = 0;
  for(const {o,d,trag} of redovi){
    const ima = (tema===teme[0]||o.tema===tema) && rijeci.every(r=>trag.includes(r));
    d.hidden = !ima; n += ima;
  }
  $("#nista").hidden = n > 0;
}
for(const t of teme){
  const b = el("button",{type:"button",textContent:t});
  b.setAttribute("aria-pressed", t===tema);
  b.onclick = () => { tema=t; for(const x of $("#teme").children) x.setAttribute("aria-pressed", x===b); filtriraj(); };
  $("#teme").append(b);
}
$("#upit").oninput = filtriraj;

let h = 0;
$("#dalje").onclick = () => { h=(h+1)%HADISI.length; $("#hadis-tekst").textContent="„"+HADISI[h][0]+"“"; $("#hadis-izvor").textContent=HADISI[h][1]; };

const km = n => { const [c,d] = n.toFixed(2).split("."); return c.replace(/\B(?=(\d{3})+$)/g,".") + (d==="00"?"":","+d) + " KM"; };
function racunaj(){
  const broj = id => Math.max(0, parseFloat($(id).value.replace(",",".")) || 0);
  const mj = broj("#cijena")*broj("#kutija")*30;
  $("#mjesec").textContent = km(mj); $("#godina").textContent = km(mj*12);
}
$("#cijena").oninput = $("#kutija").oninput = racunaj;
