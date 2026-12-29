exports.FB = "https://www.facebook.com/pezicelvedin/";
exports.IG = "https://www.instagram.com/pezic_elvedin/";

// NOVI VIDEO: dodaj ga pod predavanje iz kojeg je, ili dodaj novo predavanje. "link" je link na video, "slika" slika za red na početnoj.
exports.predavanja = [
  { naziv:"Deset savjeta muslimanu sadašnjice", slika:"plava-2.jpg", alt:"Dr. Elvedin Pezić u plavoj košulji govori iz fotelje",
    videi:[{t:"Iman je najskuplja stvar koju imaš", slika:"plava-2.jpg"},{t:"Biti vjernik ne znači odreći se dunjaluka: pazi na svoj rejting", slika:"plava.jpg"}] },
  { naziv:"Vjernik u ogledalu Kur'ana", slika:"predavanje.jpg", alt:"Dr. Elvedin Pezić drži predavanje ispred crvene zavjese",
    videi:[{t:"„Ne klanjam, ali sam bolji od onih što klanjaju“", slika:"predavanje.jpg"},{t:"Zbog roštilja i utakmice ljudi ostavljaju namaz", slika:"govor.jpg"}] },
  { naziv:"Pitanja i odgovori", slika:"portret.jpg", alt:"Dr. Elvedin Pezić se smije za drvenim stolom",
    videi:[{t:"Da li je halal zarada od kupovine i preprodaje automobila?", slika:"portret.jpg"}] }
];

// NOVA SLIKA: ubaci je u folder "slike" i dodaj red ovdje.
exports.galerija = [
  { slika:"portret.jpg", w:1198, h:1800, opis:"U studiju" },
  { slika:"mekka-selfie.jpg", w:1184, h:1456, opis:"Kiša u časnoj Mekki" },
  { slika:"predavanje.jpg", w:1184, h:860, opis:"Predavanje „Vjernik u ogledalu Kur'ana“" },
  { slika:"mekka-boja.jpg", w:1184, h:1090, opis:"Kiša u Mekki nakon jacije namaza" },
  { slika:"plava.jpg", w:1184, h:764, opis:"Predavanje „Deset savjeta muslimanu sadašnjice“" },
  { slika:"govor.jpg", w:1184, h:860, opis:"Predavanje „Vjernik u ogledalu Kur'ana“" }
];

exports.hadisi = [
  ["Dok je neki čovjek išao putem, naišao je na putu na granu s trnjem pa ju je sklonio. Uzvišeni Allah ga je za to pohvalio i oprostio mu grijehe.","Prenosi Ebu Hurejra, radijallahu anhu (Muslim)"],
  ["Ko je uskraćen za blagost uskraćen je za svako dobro.","Prenosi Džerir, radijallahu anhu (Muslim)"],
  ["Primjer vjernika u njihovoj međusobnoj ljubavi, samilosti i saosjećanju je kao primjer jednog tijela. Kada neki njegov organ oboli, i ostali organi međusobno osjećaju nesanicu i vrućicu.","Prenosi Nu'man b. Bešir, radijallahu anhu (Muslim)"],
  ["Sadaka nikada nije umanjila imetak, a Allah čovjeku koji oprašta samo ugled povećava. Nikada niko nije radi Allaha ponizan bio, a da ga Allah nije uzdigao.","Prenosi Ebu Hurejra, radijallahu anhu (Muslim)"],
  ["Od najgorih ljudi su dvoličnjaci, koji jednima dolaze s jednim, a drugima s drugim licem.","Prenosi Ebu Hurejra, radijallahu anhu (Muslim)"],
  ["Veličina nagrade srazmjerna je veličini iskušenja, i zato Allah, kada zavoli neke ljude, stavi ih na razne kušnje, pa ko bude zadovoljan time, Allah će biti zadovoljan njime, a ko se bude srdio zbog toga, njemu pripada Allahova srdžba.","Prenosi Enes, radijallahu anhu (Tirmizi, 2398, koji kaže da je hasen)"]
];

// PITANJA: "o" su njegove riječi iz objava, prepisane tačno. "tekst" je slug teksta iz kojeg je odgovor.
exports.pitanja = [
  { p:"Smijem li se zakleti majkom, životom ili Kabom?", o:["Islam strogo zabranjuje sve vrste zaklinjanja, izuzev zaklinjanja Allahom, nekim Njegovim lijepim imenom ili svojstvom."], tekst:"zaklinjanje" },
  { p:"Da li kucanje u drvo čuva od uroka?", o:["Od uroka se štitimo dovama i zikrovima.","Musliman kada vidi nešto lijepo kaže „Mašallah“ i ne kuca u drvo."], tekst:"kucanje-u-drvo" },
  { p:"Smijem li prati veš ili rezati nokte noću?", o:["Ne postoje šerijatski dokazi koji zabranjuju u određenom periodu u toku dana i noći prati veš, rezati nokte, šišati kosu, kao što ne postoje validni dokazi da je to pokuđeno činiti u nekim danima sedmice."] },
  { p:"Moram li uz farz klanjati i sunnete?", o:["Bitno je da klanjaš obavezne farz namaze, to je ono što ti je strogo naređeno, a ako uz farze klanjaš i sunnete to je bolje!"] },
  { p:"A zakleti se Kur'anom?", o:["Zabrana zaklinjanja nečim mimo Allaha ne odnosi se na zaklinjanje Kur'anom, jer je Kur'an Allahov govor."], tekst:"zaklinjanje" },
  { p:"Smije li se brada skraćivati?", o:["Velik broj učenjaka smatrao je na osnovu vjerodostojnih predaja od ashaba da ako dužina brade prelazi dužinu šake da se ono što prelazi šaku može skratiti."], tekst:"brada" },
  { p:"Šta da proučim prije spavanja?", o:["Prije spavanja prouči Ajetul-Kursijju pa će ti Allah poslati meleka čuvara, i šejtan ti se neće približavati dok ne osvaneš!"] },
  { p:"Šta ako se desi sihr?", o:["Ako se desi sihr, liječiti se samo na ispravan način učenjem rukje, daleko od bilo kakvih hamajlija i zapisa."], tekst:"zastita-od-sihra-i-uroka" },
  { p:"Da li je halal zarada od kupovine i preprodaje automobila?", o:[], video:"" }
];

// PISMA: samo ona koja je sam objavio, bez imena. Pravopis je dotjeran.
exports.pisma = [
  { t:"Vaše riječi, pojašnjenja i savjeti su mi u mnogim situacijama pomogli da jasnije razumijem vjeru i da se podsjetim onoga što je ispravno.", ko:"Slušalac iz Krajine" },
  { t:"Ja sam se odlučila na hidžab prije svega zahvaljujući Allahu tebareke ve teala, a onda i Vama koji ste me jednom rečenicom ohrabrili na tako nešto.", ko:"Sestra koja živi u tuđini" }
];
