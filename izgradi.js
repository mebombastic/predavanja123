// Pravi sve stranice iz foldera "sadrzaj".  Pokretanje: node izgradi.js
// node izgradi.js pregled <fajl>  pravi i jedan fajl u kojem rade sve stranice (za slanje na pregled)
const fs = require("fs"), path = require("path");
const T = require("./sadrzaj/tekstovi.js"), { FB, IG, predavanja, hadisi, pitanja, pisma } = require("./sadrzaj/ostalo.js");
const SURE = require("./sadrzaj/sure.js"), IZRAZI = require("./sadrzaj/izrazi.js");
const e = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const van = 'target="_blank" rel="noopener"';
const url = t => t.tijelo ? `tekst-${t.slug}.html` : (t.link || FB);
const a = t => `href="${url(t)}"${t.tijelo ? "" : " "+van}`;
// Meni. "Biblioteka" se otvara i sadrži podstranice.
const BIBLIOTEKA = [["moj-put.html","Moj put"],["tekstovi.html","Tekstovi po temi"],["sure.html","Sure"],["arapski.html","Arapski izrazi"],["hadisi.html","Hadisi"],["in-english.html","In English"]];
const MENI = [["predavanja.html","Predavanja"],["pitanja.html","Pitanja"],["pretraga.html","Pretraga"]];
const VELICINE = { "portret.jpg":[1198,1800], "plava.jpg":[1184,764], "predavanje.jpg":[1184,860], "govor.jpg":[1184,860] };
const img = (s, alt, x="") => { const [w,h] = VELICINE[s] || [1184,652]; return `<img src="slike/${s}" width="${w}" height="${h}" alt="${e(alt)}"${x}>`; };
const LAZY = ' loading="lazy"';

const STRELICA = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const pitanje = (q, i, svi) => `<details class="pitanje"${svi && svi.length===pitanja.length ? ` id="pitanje-${i+1}"` : ""}><summary>${e(q.p)}</summary><div>${q.o.map(x => `<p>${e(x)}</p>`).join("")}${q.tekst ? `<a href="tekst-${q.tekst}.html">Cijeli tekst</a>` : q.video !== undefined ? `<p>Odgovor je u kratkom videu.</p><a href="${q.video||FB}" ${van}>Potraži na njegovom Facebooku</a>` : ""}</div></details>`;
const strelice = (za, sta) => `<div class="strelice" data-za="${za}"><button type="button" data-s="-1" aria-label="Prethodno: ${sta}">${STRELICA}</button><button type="button" data-s="1" aria-label="Sljedeće: ${sta}">${STRELICA}</button></div>`;
const tabovi = (za, lista) => `<div class="tabovi" data-za="${za}" role="group" aria-label="Teme">${lista.map(([v,n],i) => `<button type="button" aria-pressed="${!i}" data-tema="${e(v)}">${e(n)}</button>`).join("")}</div>`;
const video = (v, p) => `<a class="video" data-tema="${e(p.naziv)}" href="${v.link||FB}" ${van}><span class="kadar">${img(v.slika,"",LAZY)}</span><span class="video-tekst"><strong>${e(v.t)}</strong><small>${e(p.naziv)}</small><em>${v.link?"Gledaj":"Gledaj na Facebooku"}</em></span></a>`;
// Vrata: luk s kandiljem, po jedna za svaku temu
const LUK = "M16 440V182C16 116 72 88 112 60 132 46 144 32 150 10 156 32 168 46 188 60 228 88 284 116 284 182V440Z";
const VRATA = `<svg class="skriveno" aria-hidden="true"><defs><radialGradient id="svjetlost" cx="150" cy="150" r="270" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffc58f"/><stop offset=".22" stop-color="#c8703c"/><stop offset=".6" stop-color="#4d2c22"/><stop offset="1" stop-color="#14212a"/></radialGradient></defs></svg>`;
const vrata = t => `<a class="vrata" data-tema="${e(t.tema)}" ${a(t)}><svg viewBox="0 0 300 440" preserveAspectRatio="none" aria-hidden="true"><path class="tama" d="${LUK}"/><path class="sjaj" d="${LUK}" fill="url(#svjetlost)"/><path class="rub" d="M16 440V182C16 116 72 88 112 60 132 46 144 32 150 10 156 32 168 46 188 60 228 88 284 116 284 182V440M0 182h22v9H0M300 182h-22v9h22M0 428h24v12M300 428h-24v12"/></svg><svg class="kandilj" viewBox="0 0 60 150" aria-hidden="true"><path class="lanac" d="M30 0v72M30 72 20 91M30 72l10 19"/><path class="staklo" d="M20 91h20c-1 8-4 10-4 14 10 3 16 9 14 18-2 9-11 14-20 14s-18-5-20-14c-2-9 4-15 14-18 0-4-3-6-4-14Z"/><path class="lanac" d="M24 137h12l-3 7h-6Z"/></svg><span class="vrata-tekst"><strong>${e(t.kratko)}</strong><small>${e(t.naslov)}</small><em>${t.tijelo?"Pročitaj":"Na Facebooku"}</em></span></a>`;
const OPIS_TEME = { "Vjerovanje":"O zaklinjanju, zakletvi, sihru i uroku.", "Svakodnevnica":"O bradi, hrani, cigaretama, Novoj godini i odmoru iz dijaspore.", "Namaz i dova":"O dovi svojim riječima i potiranju po čarapama.", "Porodica":"O imenima, odgoju djece i razvodu." };
const veza = (u,n,f) => `<a href="${u}"${u===f||(u==="tekstovi.html"&&f.startsWith("tekst-"))?' aria-current="page"':""}>${n}</a>`;
const zaglavlje = f => `<header class="vrh">
  <a class="ime" href="index.html"${f==="index.html"?' aria-current="page"':""}>dr. Elvedin Pezić</a>
  <button type="button" class="meni" aria-expanded="false" aria-controls="meni">Meni</button>
  <nav id="meni" aria-label="Glavni meni"><a class="istrazi" href="index.html#teme">Istraži</a><details class="biblioteka"><summary${BIBLIOTEKA.some(([u]) => u===f)||f.startsWith("tekst-")?' class="ovdje"':""}>Biblioteka</summary><div>${BIBLIOTEKA.map(([u,n]) => veza(u,n,f)).join("")}</div></details>${MENI.map(([u,n]) => veza(u,n,f)).join("")}<a class="pitaj" href="kontakt.html"${f==="kontakt.html"?' aria-current="page"':""}>Postavi pitanje</a><a class="dugme" href="moj-put.html">Počni učiti</a></nav>
</header>`;
const podnozje = `<footer>
  <div><a class="ime" href="index.html">dr. Elvedin Pezić</a><nav aria-label="Meni u podnožju">${[...MENI,...BIBLIOTEKA,["kontakt.html","Kontakt"]].map(([u,n]) => `<a href="${u}">${n}</a>`).join("")}<a href="${FB}" ${van}>Facebook</a><a href="${IG}" ${van}>Instagram</a></nav></div>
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
  ${VRATA}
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
    ${T.map(t => `<a class="red${t.tijelo?" cijeli":""}" data-tema="${e(t.tema)}" data-trag="${e(t.kratko)}" ${a(t)}><span><strong>${e(t.naslov)}</strong><small>${e(t.uvod)}</small></span><em>${t.tijelo?"Pročitaj":"Na Facebooku"}</em></a>`).join("\n    ")}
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
  dodaj(url(t), t.naslov, t.uvod, "s-tekst", `<article class="clanak" data-slug="${t.slug}">
  <a class="natrag" href="tekstovi.html">Svi tekstovi</a>
  <h1>${e(t.naslov)}</h1>${t.podnaslov?`\n  <p class="podnaslov">${e(t.podnaslov)}</p>`:""}
  <div class="tekst">${t.tijelo.map(pasus).join("\n")}</div>${t.racun?racun:""}
  <p class="izvor">Priredio: Elvedin Pezić, decembar 2026.${t.izvor?` Izvor: ${e(t.izvor)}.`:""} <a href="${t.link||FB}" ${van}>${t.link?"Originalna objava":"Njegov Facebook"}</a></p>
</article>
<a class="sljedeci" ${a(s)}><span>Sljedeći tekst</span><strong>${e(s.naslov)}</strong></a>`);
});

/* Pitanja */
dodaj("pitanja.html","Pitanja","Pitanja o vjeri i odgovori iz objava dr. Elvedina Pezića.","s-pitanja",`<div class="pitanja"><div><h1>Pitanja</h1><p>Odgovori su njegove riječi, prenesene iz objava. Pitanja su sastavljena prema tim objavama. Ako nema tvog pitanja, piši mu.</p><a class="dugme" href="kontakt.html">Pošalji pitanje</a></div><div>${pitanja.map(pitanje).join("")}</div></div>`);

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

/* Moj put: šta je pročitano pamti se samo u pregledniku posjetioca */
dodaj("moj-put.html","Moj put","Pet cijelih tekstova dr. Elvedina Pezića, redom, s oznakom dokle si stigao.","s-put",`<div class="put"><div><h1>Moj put</h1><p id="put-stanje" aria-live="polite">Počni od prvog teksta. Stranica pamti dokle si stigao, bez prijave i samo na ovom uređaju.</p><a class="dugme" id="put-dalje" href="${url(puni[0])}">Počni čitati</a><button type="button" class="dugme obris" id="put-obrisi" hidden>Počni ispočetka</button></div>
<ol class="koraci">${puni.map(t => `<li><a class="korak" data-slug="${t.slug}" href="${url(t)}"><span><strong>${e(t.naslov)}</strong><small>${e(t.tema)}</small></span><em>Nije počet</em></a></li>`).join("")}</ol></div>`);

/* Sure */
const spisakAlat = (lista, opis, primjer) => `<div class="filter" id="filter" role="group" aria-label="${opis}">${lista.map(([v,n],i) => `<button type="button" aria-pressed="${!i}" data-tema="${e(v)}">${e(n)}</button>`).join("")}</div>
  <div class="trazi"><label for="upit">Pretraži</label><input id="upit" type="search" placeholder="${primjer}" autocomplete="off"></div>`;
dodaj("sure.html","Sure","Svih 114 kur'anskih sura, s brojem ajeta.","s-sure",`<div class="naslov"><h1>Sure</h1><p>Svih 114 sura po redu. Sura se otvara na stranici quran.com, gdje možeš uključiti bosanski prijevod.</p></div>
<div class="spisak">
  ${spisakAlat([["","Sve"],["Mekanska","Mekanske"],["Medinska","Medinske"]],"Mjesto objave","npr. Jasin ili 36")}
  <div id="lista" class="sure">${SURE.map(([n,ar,x,m],i) => { const v = m==="k"?"Mekanska":"Medinska"; return `<a class="red sura" data-tema="${v}" data-trag="${i+1} ${e(n.replace(/[-']/g,""))}" href="https://quran.com/${i+1}" ${van}><b>${i+1}</b><span><strong>${e(n)}</strong><small>${v}, ${x} ajeta</small></span><i lang="ar" dir="rtl">${ar}</i></a>`; }).join("")}
    <p id="nista" role="status" hidden>Nema sure pod tim imenom. Probaj kraće ili upiši broj.</p></div>
</div>`);

/* Arapski izrazi */
dodaj("arapski.html","Arapski izrazi","Česti arapski izrazi, s pismom i značenjem.","s-arapski",`<div class="naslov"><h1>Arapski izrazi</h1><p>Česti izrazi i pojmovi, kako se pišu i šta znače.</p></div>
${IZRAZI.map(([g,l]) => `<section class="izrazi"><h2>${e(g)}</h2><dl>${l.map(([n,ar,z]) => `<div><dt><i lang="ar" dir="rtl">${ar}</i>${e(n)}</dt><dd>${e(z)}</dd></div>`).join("")}</dl></section>`).join("\n")}
<p class="biljeska">Kratka objašnjenja sastavljena su za ovu stranicu i nisu njegove riječi.</p>`);

/* In English */
dodaj("in-english.html","In English","A short guide in English to this site about Dr. Elvedin Pezić.","s-english",`<article class="clanak" lang="en"><h1>In English</h1><div class="tekst"><p>Dr. Elvedin Pezić is a Bosnian lecturer. He speaks and writes about faith in everyday life: prayer, family, belief and customs. His lectures and texts are in Bosnian.</p><p>This is an unofficial site and a design proposal. He has not published or approved it.</p></div>
<ul class="vodic">${[["predavanja.html","Lectures","Short clips, grouped by the lecture they come from"],["tekstovi.html","Texts","Articles by topic, five of them in full"],["pitanja.html","Questions","Short answers taken from his posts"],["hadisi.html","Hadiths","Hadiths he has shared"],["sure.html","Surahs","All 114, opening on quran.com, where you can choose English"],["kontakt.html","Contact","His Facebook and Instagram"]].map(([u,n,o]) => `<li><a href="${u}"><strong>${n}</strong><span>${o}</span></a></li>`).join("")}</ul></article>`);

/* Pretraga cijele stranice */
const ravno = x => typeof x === "string" ? x : (x.ol||x.ul).join(" ");
const INDEKS = [
  ...T.map(t => ({ v:"Tekst", n:t.naslov, o:t.uvod, t:[t.kratko,t.tema,...(t.tijelo||[]).map(ravno)].join(" "), u:url(t) })),
  ...pitanja.map((q,i) => ({ v:"Pitanje", n:q.p, o:q.o[0]||"Odgovor je u kratkom videu.", t:q.o.join(" "), u:`pitanja.html#pitanje-${i+1}` })),
  ...predavanja.flatMap(p => p.videi.map(v => ({ v:"Video", n:v.t, o:p.naziv, t:"", u:v.link||FB }))),
  ...hadisi.map(h => ({ v:"Hadis", n:h[0], o:h[1], t:"", u:"hadisi.html" })),
  ...IZRAZI.flatMap(([,l]) => l.map(([n,,z]) => ({ v:"Arapski izraz", n, o:z, t:"", u:"arapski.html" }))),
  ...SURE.map((s,i) => ({ v:"Sura", n:`${i+1}. ${s[0]}`, o:`${s[2]} ajeta`, t:s[0].replace(/[-']/g,""), u:`https://quran.com/${i+1}` }))
];
dodaj("pretraga.html","Pretraga","Pretraži tekstove, pitanja, videe, hadise i sure.","s-pretraga",`<div class="naslov"><h1>Pretraga</h1></div>
<div class="pretraga"><label for="trazi-sve">Tekstovi, pitanja, videi, hadisi i sure</label><input id="trazi-sve" type="search" placeholder="npr. dova" autocomplete="off">
<p class="bez-js">Pretraga radi kad stranicu otvoriš u Safariju ili Chromeu.</p>
<p id="broj" role="status"></p><div id="rezultati"></div>
<script type="application/json" id="indeks">${JSON.stringify(INDEKS).replace(/</g,"\\u003c")}</script></div>`);

const glava = (n,o) => `<!doctype html>
<html lang="bs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<script>document.documentElement.classList.add("js")</script>
<title>${e(n)}</title>
<meta name="description" content="${e(o)}">
<!-- Ukloniti tek kada autor odobri stranicu -->
<meta name="robots" content="noindex">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><path fill='%2307131a' d='M0 0h32v32H0z'/><path fill='%23ff8a4c' d='M7 28V15c0-6 7-7 9-12 2 5 9 6 9 12v13z'/></svg>">`;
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
  // Sve stranice su i u samom HTML-u, da se vide i tamo gdje JavaScript ne radi (npr. pregled podijeljenog fajla na iPhoneu)
  // Meni bez JavaScripta je zasebna "stranica" za svaku stranicu, pa "Zatvori" vraća tačno tamo gdje si bio
  const veze = h => h.replace(/src="(slike\/[^"]+)"/g,(_,p)=>`src="${slike[p]}"`).replace(/href="([a-z-]+\.html)(#[a-z0-9-]+)?"/g,(_,p,x)=>`href="${x||"#"+p}"`);
  const dugmeMeni = /<button type="button" class="meni"[^>]*>Meni<\/button>/;
  const bezJs = Object.entries(stranice).map(([f,s]) => `<div class="str ${s.klasa}" id="${f}">${veze(s.tijelo).replace(/<script type="application\/json"[\s\S]*?<\/script>/,"").replace(dugmeMeni,`<a class="meni" href="#meni-${f}">Meni</a>`)}</div>
<div class="str meni-otvoren" id="meni-${f}">${veze(zaglavlje(f)).replace(dugmeMeni,`<a class="meni" href="#${f}">Zatvori</a>`)}</div>`).join("\n");
  fs.writeFileSync(process.argv[3], `${glava("Dr. Elvedin Pezić","")}
<style>${css}</style><style>.str{display:none}.str[id="index.html"],.str:target,.str:has(:target){display:block}
body:has(.str:not([id="index.html"]):target) .str[id="index.html"],body:has(.str:not([id="index.html"]) :target) .str[id="index.html"]{display:none}</style></head><body><div id="app">${bezJs}</div>
<script>window.PREGLED=true;const SLIKE=${j(slike)},STR=${j(S)};</script>
<script>${fs.readFileSync(path.join(__dirname,"skripta.js"),"utf8")}
function otvori(){const f=location.hash.slice(1).split("#")[0]||"index.html",s=STR[f]||STR["index.html"];document.title=s.n;document.body.className=s.k;
document.querySelector("#app").innerHTML=s.t.replace(/src="(slike\\/[^"]+)"/g,(_,p)=>'src="'+SLIKE[p]+'"').replace(/href="([a-z-]+\\.html)(#[a-z0-9-]+)?"/g,'href="#$1$2"');
scrollTo({top:0,behavior:"instant"});pokreni();}
addEventListener("hashchange",otvori);otvori();</script></body></html>`);
}
