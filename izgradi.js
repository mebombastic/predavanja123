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

const STRELICA = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const pitanje = q => `<details class="pitanje"><summary>${e(q.p)}</summary><div>${q.o.map(x => `<p>${e(x)}</p>`).join("")}${q.tekst ? `<a href="tekst-${q.tekst}.html">Cijeli tekst</a>` : q.video !== undefined ? `<p>Odgovor je u kratkom videu.</p><a href="${q.video||FB}" ${van}>Potraži na njegovom Facebooku</a>` : ""}</div></details>`;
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
dodaj("index.html","Dr. Elvedin Pezić","Predavanja, odgovori i tekstovi dr. Elvedina Pezića.","pocetna",`<section class="prolaz" id="prolaz">
  <div class="scena">
    <div class="slika" id="slika"><img src="slike/portret.jpg" width="1198" height="1800" alt="Dr. Elvedin Pezić se smije za drvenim stolom, u ljubičastoj košulji i crnoj beretki"></div>
    <canvas id="zvijezda" aria-hidden="true"></canvas>
    <div class="natpis">
      <h1>Vjera za svaki&nbsp;dan</h1>
      <p>Predavanja, odgovori i kratki tekstovi dr. Elvedina Pezića o namazu, porodici i običajima.</p>
      <a class="dugme" href="predavanja.html">Gledaj predavanja</a>
    </div>
  </div>
</section>
<section class="videi">
  <div class="videi-vrh"><h2>Novi videi</h2><div class="strelice"><button type="button" data-s="-1" aria-label="Prethodni videi">${STRELICA}</button><button type="button" data-s="1" aria-label="Sljedeći videi">${STRELICA}</button></div></div>
  <div class="red-videa" id="red-videa" tabindex="0" role="group" aria-label="Novi videi">${predavanja.flatMap(p => p.videi.map(v => `<a href="${v.link||FB}" ${van}>${img(v.slika,"",LAZY)}<span class="oznaka">${e(p.naziv)}</span><strong>${e(v.t)}</strong></a>`)).join("")}</div>
  <a class="dalje-link" href="predavanja.html">Sva predavanja</a>
</section>
<section class="teme" id="teme">
  <h2>Okreni točak i izaberi temu</h2>
  <div class="tocak">
    <div class="krug" id="krug" role="group" aria-label="Teme"><canvas aria-hidden="true"></canvas></div>
    <div>
      <div class="tema-ploca" aria-live="polite"><span class="oznaka" id="tema-vrsta"></span><h3 id="tema-naslov"></h3><p id="tema-tekst"></p><a id="tema-link"></a></div>
      <div class="listaj"><button type="button" id="nazad">Prethodna</button><button type="button" id="naprijed">Sljedeća</button></div>
    </div>
  </div>
</section>
<section class="novo">
  <div>
    <h2>Novi tekstovi</h2>
    <ul class="kratka-lista">${puni.slice(0,4).map(t => `<li><a ${a(t)}><strong>${e(t.naslov)}</strong><span>${e(t.tema)}</span></a></li>`).join("")}</ul>
    <a class="dalje-link" href="tekstovi.html">Svi tekstovi</a>
  </div>
  <div>
    <h2>Kratki odgovori</h2>
    ${pitanja.slice(0,4).map(pitanje).join("")}
    <a class="dalje-link" href="pitanja.html">Sva pitanja</a>
  </div>
</section>
<section class="pisma" aria-label="Pisma slušalaca">
  ${pisma.map(p => `<figure><blockquote>„${e(p.t)}“</blockquote><figcaption>${e(p.ko)}</figcaption></figure>`).join("")}
  <p>Iz pisama koja je objavio na svojoj stranici. Pravopis je dotjeran.</p>
</section>
<section class="traka">
  <div class="traka-slike">${galerija.slice(1,4).map(g => `<a href="galerija.html">${img(g.slika,g.opis,LAZY)}</a>`).join("")}</div>
  <div class="traka-tekst"><h2>Iz galerije</h2><a class="dugme" href="galerija.html">Pogledaj sve slike</a></div>
</section>`);

/* Predavanja */
dodaj("predavanja.html","Predavanja","Videi s predavanja dr. Elvedina Pezića.","s-predavanja",`<div class="naslov"><h1>Predavanja</h1><p>Isječci poredani po predavanju iz kojeg su. Videi su na njegovom Facebooku.</p></div>
${predavanja.map(p => `<section class="predavanje">
  ${img(p.slika,p.alt)}
  <div><h2>${e(p.naziv)}</h2><ul class="kratka-lista">${p.videi.map(v => `<li><a href="${v.link||FB}" ${van}><strong>${e(v.t)}</strong><span>${v.link?"Gledaj":"Na Facebooku"}</span></a></li>`).join("")}</ul></div>
</section>`).join("\n")}`);

/* Tekstovi */
const teme = [...new Set(T.map(t => t.tema))];
dodaj("tekstovi.html","Tekstovi","Tekstovi dr. Elvedina Pezića o namazu, porodici, vjerovanju i svakodnevnici.","svijetla",`<div class="spisak">
  <div class="trazi">
    <h1>Tekstovi</h1>
    <label for="upit">Pretraži</label>
    <input id="upit" type="search" placeholder="npr. dova, razvod" autocomplete="off">
    <div class="filter" id="filter" role="group" aria-label="Tema"><button type="button" aria-pressed="true" data-tema="">Sve</button>${teme.map(t => `<button type="button" aria-pressed="false" data-tema="${e(t)}">${e(t)}</button>`).join("")}</div>
  </div>
  <div id="lista">
    ${T.map(t => `<a class="red" data-tema="${e(t.tema)}" data-trag="${e(t.kratko)}" ${a(t)}><h2>${e(t.naslov)}</h2><p>${e(t.uvod)}</p><span>${t.tijelo?"Pročitaj":"Nastavak na Facebooku"}</span></a>`).join("\n    ")}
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
  dodaj(url(t), t.naslov, t.uvod, "svijetla", `<article class="clanak">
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
<div class="galerija">${galerija.map((g,i) => `<button type="button" data-i="${i}">${img(g.slika,g.opis,i>2?LAZY:"")}<span>${e(g.opis)}</span></button>`).join("")}</div>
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

const TOCAK = `<script>window.TEME=${JSON.stringify(T.map(t => ({k:t.kratko,v:t.tema,n:t.naslov,u:t.uvod,l:url(t),p:!!t.tijelo}))).replace(/</g,"\\u003c")}</script>`;
const glava = (n,o) => `<!doctype html>
<html lang="bs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(n)}</title>
<meta name="description" content="${e(o)}">
<!-- Ukloniti tek kada autor odobri stranicu -->
<meta name="robots" content="noindex">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><path fill='%230b4a66' d='M0 0h32v32H0z'/><path fill='%23ff8a4c' d='m16 4 3.500 6h6.900L23 16l3.400 6h-6.900L16 28l-3.500-6H5.600L9 16l-3.400-6h6.900z'/></svg>">`;
const puniNaslov = (f,s) => f==="index.html" ? s.naslov+": predavanja, tekstovi i odgovori" : s.naslov+" | dr. Elvedin Pezić";

for (const f of fs.readdirSync(__dirname)) if (/^tekst-.*\.html$/.test(f) && !stranice[f]) fs.unlinkSync(path.join(__dirname,f));
for (const [f,s] of Object.entries(stranice))
  fs.writeFileSync(path.join(__dirname,f), `${glava(puniNaslov(f,s),s.opis)}
<link rel="stylesheet" href="stil.css">
</head>
<body class="${s.klasa}">
${s.tijelo}
${f==="index.html"?TOCAK+"\n":""}<script src="skripta.js"></script>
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
<style>${css}</style></head><body><div id="app"></div>${TOCAK}
<script>window.PREGLED=true;const SLIKE=${j(slike)},STR=${j(S)};</script>
<script>${fs.readFileSync(path.join(__dirname,"skripta.js"),"utf8")}
function otvori(){const f=location.hash.slice(1)||"index.html",s=STR[f]||STR["index.html"];document.title=s.n;document.body.className=s.k;
document.querySelector("#app").innerHTML=s.t.replace(/src="(slike\\/[^"]+)"/g,(_,p)=>'src="'+SLIKE[p]+'"').replace(/href="([a-z-]+\\.html)"/g,'href="#$1"');
scrollTo({top:0,behavior:"instant"});pokreni();}
addEventListener("hashchange",otvori);otvori();</script></body></html>`);
}
