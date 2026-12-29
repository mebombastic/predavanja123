// Pravi sve stranice iz foldera "sadrzaj".  Pokretanje: node izgradi.js
// node izgradi.js pregled <fajl>  pravi i jedan fajl u kojem rade sve stranice (za slanje na pregled)
const fs = require("fs"), path = require("path");
const T = require("./sadrzaj/tekstovi.js"), { FB, IG, predavanja, galerija, hadisi, pitanja, pisma } = require("./sadrzaj/ostalo.js");
const e = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const van = 'target="_blank" rel="noopener"';
const url = t => t.tijelo ? `tekst-${t.slug}.html` : (t.link || FB);
const a = t => `href="${url(t)}"${t.tijelo ? "" : " "+van}`;
const MENI = [["predavanja.html","Predavanja"],["tekstovi.html","Tekstovi"],["pitanja.html","Pitanja"],["galerija.html","Galerija"],["hadisi.html","Hadisi"],["kontakt.html","Kontakt"]];
const VELICINE = Object.fromEntries(galerija.map(g => [g.slika,[g.w,g.h]]));
const img = (s, alt, x="") => { const [w,h] = VELICINE[s] || [1184,652]; return `<img src="slike/${s}" width="${w}" height="${h}" alt="${e(alt)}"${x}>`; };
const LAZY = ' loading="lazy"';

const STRELICA = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const pitanje = q => `<details class="pitanje"><summary>${e(q.p)}</summary><div>${q.o.map(x => `<p>${e(x)}</p>`).join("")}${q.tekst ? `<a href="tekst-${q.tekst}.html">Cijeli tekst</a>` : q.video !== undefined ? `<p>Odgovor je u kratkom videu.</p><a href="${q.video||FB}" ${van}>Potraži na njegovom Facebooku</a>` : ""}</div></details>`;
const strelice = (za, sta) => `<div class="strelice" data-za="${za}"><button type="button" data-s="-1" aria-label="Prethodno: ${sta}">${STRELICA}</button><button type="button" data-s="1" aria-label="Sljedeće: ${sta}">${STRELICA}</button></div>`;
const tabovi = (za, lista) => `<div class="tabovi" data-za="${za}" role="group" aria-label="Teme">${lista.map(([v,n],i) => `<button type="button" aria-pressed="${!i}" data-tema="${e(v)}">${e(n)}</button>`).join("")}</div>`;
// Osmokraka zvijezda kao oznaka na početku ajeta (rub el-hizb)
const HIZB = '<svg class="hizb" viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><path d="M8 8h24v24H8zM20 3l17 17-17 17L3 20z"/></svg>';
const video = (v, p) => `<a class="video" data-tema="${e(p.naziv)}" href="${v.link||FB}" ${van}><span class="kadar">${img(v.slika,"",LAZY)}</span><span class="video-tekst"><strong>${e(v.t)}</strong><small>${e(p.naziv)}</small><em>${v.link?"Gledaj":"Gledaj na Facebooku"}</em></span></a>`;
// Vrata: luk s kandiljem, po jedna za svaku temu
const LUK = "M16 440V182C16 116 72 88 112 60 132 46 144 32 150 10 156 32 168 46 188 60 228 88 284 116 284 182V440Z";
const VRATA = `<svg class="skriveno" aria-hidden="true"><defs><radialGradient id="svjetlost" cx="150" cy="150" r="270" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffc58f"/><stop offset=".22" stop-color="#c8703c"/><stop offset=".6" stop-color="#4d2c22"/><stop offset="1" stop-color="#14212a"/></radialGradient></defs></svg>`;
const vrata = t => `<a class="vrata" data-tema="${e(t.tema)}" ${a(t)}><svg viewBox="0 0 300 440" preserveAspectRatio="none" aria-hidden="true"><path class="tama" d="${LUK}"/><path class="sjaj" d="${LUK}" fill="url(#svjetlost)"/><path class="rub" d="M16 440V182C16 116 72 88 112 60 132 46 144 32 150 10 156 32 168 46 188 60 228 88 284 116 284 182V440M0 182h22v9H0M300 182h-22v9h22M0 428h24v12M300 428h-24v12"/></svg><svg class="kandilj" viewBox="0 0 60 150" aria-hidden="true"><path class="lanac" d="M30 0v72M30 72 20 91M30 72l10 19"/><path class="staklo" d="M20 91h20c-1 8-4 10-4 14 10 3 16 9 14 18-2 9-11 14-20 14s-18-5-20-14c-2-9 4-15 14-18 0-4-3-6-4-14Z"/><path class="lanac" d="M24 137h12l-3 7h-6Z"/></svg><span class="vrata-tekst"><strong>${e(t.kratko)}</strong><small>${e(t.naslov)}</small><em>${t.tijelo?"Pročitaj":"Na Facebooku"}</em></span></a>`;
// Zvijezde na nebu: uvijek isti raspored
let sjeme = 7; const nas = () => (sjeme = (sjeme*16807)%2147483647)/2147483647;
const NEBO = `<svg class="nebo" viewBox="0 0 1400 700" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${Array.from({length:130},() => `<circle cx="${(nas()*1400).toFixed(0)}" cy="${(nas()*560).toFixed(0)}" r="${(.4+nas()*nas()*1.500).toFixed(1)}" opacity="${(.25+nas()*.6).toFixed(2)}"/>`).join("")}</svg><svg class="mjesec" viewBox="0 0 100 100" aria-hidden="true"><path d="M66 8A44 44 0 1 0 92 66 36 36 0 1 1 66 8Z"/></svg>`;
const OPIS_TEME = { "Vjerovanje":"O zaklinjanju, zakletvi, sihru i uroku.", "Svakodnevnica":"O bradi, hrani, cigaretama, Novoj godini i odmoru iz dijaspore.", "Namaz i dova":"O dovi svojim riječima i potiranju po čarapama.", "Porodica":"O imenima, odgoju djece i razvodu." };
const zaglavlje = f => `<header class="vrh">
  <a class="ime" href="index.html"${f==="index.html"?' aria-current="page"':""}>dr. Elvedin Pezić</a>
  <button type="button" class="meni" aria-expanded="false" aria-controls="meni">Meni</button>
  <nav id="meni" aria-label="Glavni meni">${MENI.map(([u,n]) => `<a href="${u}"${u===f||(u==="tekstovi.html"&&f.startsWith("tekst-"))?' aria-current="page"':""}>${n}</a>`).join("")}</nav>
</header>`;
const podnozje = `<footer>
  <div><a class="ime" href="index.html">dr. Elvedin Pezić</a><nav aria-label="Meni u podnožju">${MENI.map(([u,n]) => `<a href="${u}">${n}</a>`).join("")}<a href="${FB}" ${van}>Facebook</a><a href="${IG}" ${van}>Instagram</a></nav></div>
  <p>Ovo je nezvanična stranica i prijedlog dizajna. Dr. Elvedin Pezić je nije objavio niti odobrio. Tekstovi, citati i slike preuzeti su s njegovih javnih objava i pripadaju njemu, odnosno njihovim autorima.</p>
</footer>`;

const stranice = {};
const dodaj = (f, naslov, opis, klasa, main) => stranice[f] = { naslov, opis, klasa, tijelo:`${zaglavlje(f)}\n<main>\n${main}\n</main>\n${podnozje}` };

/* Početna */
const puni = T.filter(t => t.tijelo);
const teme = Object.keys(OPIS_TEME).filter(x => T.some(t => t.tema===x)); for (const t of T) if (!teme.includes(t.tema)) teme.push(t.tema);
dodaj("index.html","Dr. Elvedin Pezić","Predavanja, odgovori i tekstovi dr. Elvedina Pezića.","pocetna",`<section class="prolaz" id="prolaz">
  <div class="scena">
    <div class="slika" id="slika"><img src="slike/portret.jpg" width="1198" height="1800" alt="Dr. Elvedin Pezić se smije za drvenim stolom, u ljubičastoj košulji i crnoj beretki"></div>
    <canvas id="zvijezda" aria-hidden="true"></canvas>
    <div class="natpis">
      <h1>Vjera za svaki&nbsp;dan</h1>
      <p>Predavanja, odgovori i kratki tekstovi dr. Elvedina Pezića o namazu, porodici i običajima.</p>
      <div class="dugmad"><a class="dugme" href="predavanja.html">Gledaj predavanja</a><a class="dugme obris" href="pitanja.html">Pitanja i odgovori</a></div>
    </div>
  </div>
</section>
<section class="pisma" aria-label="Pisma slušalaca">
  <div class="pisma-red">${pisma.map(p => `<figure><blockquote>${e(p.t)}</blockquote><figcaption>${e(p.ko)}</figcaption></figure>`).join("")}</div>
  <p>Iz pisama koja je objavio na svojoj stranici. Pravopis je dotjeran.</p>
</section>
<section class="ciklusi">
  <div class="sredina"><h2>Predavanja</h2><p>Kratki isječci s predavanja i odgovori na pitanja koja mu ljudi šalju.</p></div>
  <div class="ciklus-red">${predavanja.map(p => `<a class="ciklus" href="predavanja.html">${img(p.slika,p.alt,LAZY)}<span><small>${p.videi.length===1?"1 video":p.videi.length+" videa"}</small><strong>${e(p.naziv)}</strong></span></a>`).join("")}</div>
</section>
<section class="noc" id="teme">
  ${NEBO}${VRATA}
  <h2 class="skriveno">Teme</h2>
  ${tabovi("arkada", teme.map(t => [t,t]))}
  <p class="opis-teme" id="opis-teme" aria-live="polite" data-opisi="${e(JSON.stringify(OPIS_TEME))}">${e(OPIS_TEME[teme[0]]||"")}</p>
  <div class="arkada" id="arkada" tabindex="0" role="group" aria-label="Tekstovi po temama">${T.map(vrata).join("")}</div>
  <div class="ispod"><a class="dugme obris" href="tekstovi.html">Svi tekstovi</a>${strelice("arkada","tekstovi")}</div>
</section>
<section class="kratko">
  <h2>Kratki odgovori</h2>
  <div>${pitanja.slice(0,5).map(pitanje).join("")}<a class="dugme obris" href="pitanja.html">Sva pitanja</a></div>
</section>
<section class="prati-ga">
  <div class="sredina"><h2>Prati ga svaki dan</h2><p>Tekstove objavljuje na Facebooku, a kratke videe i odgovore na Instagramu.</p><div class="dugmad"><a class="dugme" href="${FB}" ${van}>Facebook</a><a class="dugme obris" href="${IG}" ${van}>Instagram</a></div></div>
  <div class="slike-red" id="slike-red" tabindex="0" role="group" aria-label="Slike">${galerija.map(g => `<a href="galerija.html">${img(g.slika,g.opis,LAZY)}</a>`).join("")}</div>
  <div class="ispod"><a class="dugme obris" href="galerija.html">Sve slike</a>${strelice("slike-red","slike")}</div>
</section>`);

/* Predavanja */
dodaj("predavanja.html","Predavanja","Videi s predavanja dr. Elvedina Pezića.","s-predavanja",`<div class="naslov"><h1>Predavanja</h1><p>Izaberi predavanje, pa isječak iz njega. Videi se otvaraju na njegovom Facebooku.</p></div>
${tabovi("videi",[["","Sve"],...predavanja.map(p => [p.naziv,p.naziv])])}
<div class="videi" id="videi">${predavanja.flatMap(p => p.videi.map(v => video(v,p))).join("")}</div>`);

/* Tekstovi */
dodaj("tekstovi.html","Tekstovi","Tekstovi dr. Elvedina Pezića o namazu, porodici, vjerovanju i svakodnevnici.","s-tekstovi",`<div class="naslov"><h1>Tekstovi</h1></div>
<div class="spisak">
  <div class="filter" id="filter" role="group" aria-label="Tema"><button type="button" aria-pressed="true" data-tema="">Sve</button>${teme.map(t => `<button type="button" aria-pressed="false" data-tema="${e(t)}">${e(t)}</button>`).join("")}</div>
  <div class="trazi"><label for="upit">Pretraži</label><input id="upit" type="search" placeholder="npr. dova, razvod" autocomplete="off"></div>
  <div id="lista">
    ${T.map(t => `<a class="red${t.tijelo?" cijeli":""}" data-tema="${e(t.tema)}" data-trag="${e(t.kratko)}" ${a(t)}>${HIZB}<span><strong>${e(t.naslov)}</strong><small>${e(t.uvod)}</small></span><em>${t.tijelo?"Pročitaj":"Na Facebooku"}</em></a>`).join("\n    ")}
    <p id="nista" role="status" hidden>Nema ništa pod tim pojmom. Probaj kraću riječ ili drugu temu.</p>
  </div>
</div>`);

const racun = `<div class="racun">
  <div><label for="cijena">Cijena kutije (KM)</label><input id="cijena" inputmode="decimal" value="6,30"></div>
  <div><label for="kutija">Kutija dnevno</label><input id="kutija" inputmode="decimal" value="1"></div>
  <div><span>Za 30 dana</span><output id="mjesec" for="cijena kutija">189 KM</output></div>
  <div class="ukupno"><span>Za godinu</span><output id="godina" for="cijena kutija">2.268 KM</output></div>
</div>`;
const pasus = p => typeof p === "string" ? `<p>${e(p)}</p>` : p.ol ? `<ol>${p.ol.map(x => `<li>${e(x)}</li>`).join("")}</ol>` : `<ul>${p.ul.map(x => `<li>${e(x)}</li>`).join("")}</ul>`;
puni.forEach((t,i) => {
  const s = puni[(i+1)%puni.length];
  dodaj(url(t), t.naslov, t.uvod, "s-tekst", `<article class="clanak">
  <a class="natrag" href="tekstovi.html">Svi tekstovi</a>
  <h1>${e(t.naslov)}</h1>${t.podnaslov?`\n  <p class="podnaslov">${e(t.podnaslov)}</p>`:""}
  <div class="tekst">${t.tijelo.map(pasus).join("\n")}</div>${t.racun?racun:""}
  <p class="izvor">Priredio: Elvedin Pezić, decembar 2026.${t.izvor?` Izvor: ${e(t.izvor)}.`:""} <a href="${t.link||FB}" ${van}>${t.link?"Originalna objava":"Njegov Facebook"}</a></p>
</article>
<a class="sljedeci" ${a(s)}><span>Sljedeći tekst</span><strong>${e(s.naslov)}</strong></a>`);
});

/* Pitanja */
dodaj("pitanja.html","Pitanja","Pitanja o vjeri i odgovori iz objava dr. Elvedina Pezića.","s-pitanja",`<div class="pitanja"><div><h1>Pitanja</h1><p>Odgovori su njegove riječi, prenesene iz objava. Pitanja su sastavljena prema tim objavama. Ako nema tvog pitanja, piši mu.</p><a class="dugme" href="kontakt.html">Pošalji pitanje</a></div><div>${pitanja.map(pitanje).join("")}</div></div>`);

/* Galerija */
dodaj("galerija.html","Galerija","Slike dr. Elvedina Pezića.","s-galerija",`<div class="naslov"><h1>Galerija</h1></div>
<div class="galerija">${galerija.map((g,i) => `<button type="button" data-i="${i}">${img(g.slika,g.opis,i>2?LAZY:"")}</button>`).join("")}</div>
<dialog id="uvecano" aria-label="Uvećana slika"><img alt=""><p></p><div><button type="button" data-k="-1">Prethodna</button><button type="button" data-k="1">Sljedeća</button><button type="button" data-k="0">Zatvori</button></div></dialog>`);

/* Hadisi */
const [h0, ...hx] = hadisi;
dodaj("hadisi.html","Hadisi","Hadisi koje dijeli dr. Elvedin Pezić.","s-hadisi",`<section class="hadis"><img src="slike/mekka.jpg" width="1184" height="1090" alt="Vjernici ispred Harema u Mekki noću, pod reflektorima i kišom">
  <div><h1>Hadisi</h1><blockquote>„${e(h0[0])}“</blockquote><p>${e(h0[1])}</p></div></section>
<div class="hadisi">${hx.map(h => `<figure><blockquote>„${e(h[0])}“</blockquote><figcaption>${e(h[1])}</figcaption></figure>`).join("")}</div>`);

/* Kontakt */
dodaj("kontakt.html","Kontakt","Gdje pratiti dr. Elvedina Pezića i kako mu pisati.","s-kontakt",`<section class="prati"><h1>Prati ga ili mu piši</h1><ul>
  <li><a href="${IG}" ${van}>@pezic_elvedin</a><span>Instagram: kratki videi i odgovori na pitanja</span></li>
  <li><a href="${FB}" ${van}>Elvedin Pezić</a><span>Facebook: tekstovi svaki dan. Tu mu možeš poslati i e-mail, dugmetom „Send Email“.</span></li>
</ul></section>`);

const glava = (n,o) => `<!doctype html>
<html lang="bs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(n)}</title>
<meta name="description" content="${e(o)}">
<!-- Ukloniti tek kada autor odobri stranicu -->
<meta name="robots" content="noindex">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><path fill='%2307131a' d='M0 0h32v32H0z'/><path fill='%23ff8a4c' d='m16 4 3.500 6h6.900L23 16l3.400 6h-6.900L16 28l-3.500-6H5.600L9 16l-3.400-6h6.900z'/></svg>">`;
const puniNaslov = (f,s) => f==="index.html" ? s.naslov+": predavanja, tekstovi i odgovori" : s.naslov+" | dr. Elvedin Pezić";

for (const f of fs.readdirSync(__dirname)) if (/^tekst-.*\.html$/.test(f) && !stranice[f]) fs.unlinkSync(path.join(__dirname,f));
for (const [f,s] of Object.entries(stranice))
  fs.writeFileSync(path.join(__dirname,f), `${glava(puniNaslov(f,s),s.opis)}
<link rel="stylesheet" href="stil.css">
</head>
<body class="${s.klasa}">
${s.tijelo}
<script src="skripta.js"></script>
</body>
</html>
`);
console.log(Object.keys(stranice).length, "stranica");

if (process.argv[2] === "pregled") {
  const b = p => fs.readFileSync(path.join(__dirname,p)).toString("base64");
  const css = fs.readFileSync(path.join(__dirname,"stil.css"),"utf8").replace(/url\((fontovi\/[^)]+)\)/g,(_,p)=>`url(data:font/woff2;base64,${b(p)})`).replaceAll("url(slike/resetka.svg)",()=>`url(data:image/svg+xml;base64,${b("slike/resetka.svg")})`);
  const slike = {}, sve = Object.values(stranice).map(s=>s.tijelo).join("");
  for (const m of sve.matchAll(/src="(slike\/[^"]+)"/g)) slike[m[1]] = "data:image/jpeg;base64,"+b(m[1]);
  const S = Object.fromEntries(Object.entries(stranice).map(([f,s]) => [f,{n:puniNaslov(f,s),k:s.klasa,t:s.tijelo}]));
  const j = x => JSON.stringify(x).replace(/</g,"\\u003c");
  fs.writeFileSync(process.argv[3], `${glava("Dr. Elvedin Pezić","")}
<style>${css}</style></head><body><div id="app"></div>
<script>window.PREGLED=true;const SLIKE=${j(slike)},STR=${j(S)};</script>
<script>${fs.readFileSync(path.join(__dirname,"skripta.js"),"utf8")}
function otvori(){const f=location.hash.slice(1)||"index.html",s=STR[f]||STR["index.html"];document.title=s.n;document.body.className=s.k;
document.querySelector("#app").innerHTML=s.t.replace(/src="(slike\\/[^"]+)"/g,(_,p)=>'src="'+SLIKE[p]+'"').replace(/href="([a-z-]+\\.html)"/g,'href="#$1"');
scrollTo({top:0,behavior:"instant"});pokreni();}
addEventListener("hashchange",otvori);otvori();</script></body></html>`);
}
