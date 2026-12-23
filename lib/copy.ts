// The words of the page, in both languages. The page is one; only the words change.
// The Romanian words set the shape (see `Shape`): a line or a card that is missing in Hungarian fails the build.
// The two privacy pages and the 404 page (app/not-found.tsx) keep their own text.
// Romanian: Mark's approved texts, moved here word for word (2026-12-23).

export type Lang = "ro" | "hu";

export const HOME: Record<Lang, string> = { ro: "/", hu: "/hu" };
export const PRIVACY: Record<Lang, string> = { ro: "/confidentialitate", hu: "/hu/adatvedelem" };

export type Tier = "mat" | "featured" | "vip";

type Plan = {
  tier: Tier;
  name: string;
  price: string;
  availability: string;
  recommended: string[];
  includes: string[];
  badge?: string;
  topChip?: string;
  ask: string;
};

type Plans = [Plan, Plan, Plan];

const roPlans: Plans = [
  {
    tier: "featured",
    name: "Weekendul întreg",
    price: "1.290",
    availability: "Vineri–duminică sau luni",
    topChip: "Premium",
    badge: "Sub 145 lei de persoană dacă sunteți 9",
    recommended: [
      "Ziua cuiva drag, cu toți prietenii",
      "Un weekend cu prietenii, acasă sau la cabană",
      "Sărbătorile acasă",
    ],
    includes: [
      "Jacuzzi de 9 persoane, cu jeturi și lumini",
      "Încălzire cu GPL, fără lemne și fără foc",
      "Apă nouă, umplută la voi",
      "Livrare, montaj și strângere",
    ],
    ask: "Am văzut site-ul. Vreau weekendul întreg. Este liber pe data de ",
  },
  {
    tier: "mat",
    name: "Patru zile, de luni până joi",
    price: "990",
    availability: "Luni–joi · 4 zile",
    badge: "Cu 190 lei mai mult decât o seară, îl aveți patru zile.",
    recommended: ["Serile de după muncă, cu familia"],
    includes: ["Tot ce are weekendul"],
    ask: "Am văzut site-ul. Vreau patru zile, de luni până joi. Sunt libere zilele de ",
  },
  {
    tier: "mat",
    name: "O seară în timpul săptămânii",
    price: "800",
    availability: "Luni–joi · 24 de ore",
    recommended: ["O surpriză în doi", "O zi de naștere în mijlocul săptămânii"],
    includes: ["Tot ce are weekendul"],
    ask: "Am văzut site-ul. Vreau o seară în timpul săptămânii, pe data de ",
  },
];

const huPlans: Plans = [
  {
    tier: "featured",
    name: "Az egész hétvége",
    price: "1290",
    availability: "Péntektől vasárnapig vagy hétfőig",
    topChip: "Prémium",
    badge: "Fejenként 145 lej alatt, ha kilencen vagytok",
    recommended: [
      "Egy szerettetek születésnapja, az összes baráttal",
      "Egy hétvége a barátokkal, otthon vagy a hétvégi háznál",
      "Az ünnepek otthon",
    ],
    includes: [
      "9 személyes jacuzzi, masszázsfúvókákkal és fényekkel",
      "Gázfűtés, fa és tűz nélkül",
      "Friss víz, nálatok töltjük fel",
      "Szállítás, felállítás és összepakolás",
    ],
    ask: "Láttam a honlapot. Az egész hétvégét szeretném. Szabad a jacuzzi ezen a hétvégén: ",
  },
  {
    tier: "mat",
    name: "Négy nap, hétfőtől csütörtökig",
    price: "990",
    availability: "Hétfő–csütörtök · 4 nap",
    badge: "190 lejjel több, mint egy este, és négy napig a tiétek.",
    recommended: ["Munka utáni esték a családdal"],
    includes: ["Minden, ami a hétvégénél"],
    ask: "Láttam a honlapot. Négy napot szeretnék, hétfőtől csütörtökig. Szabadok ezek a napok: ",
  },
  {
    tier: "mat",
    name: "Egy este hét közben",
    price: "800",
    availability: "Hétfő–csütörtök · 24 óra",
    recommended: ["Meglepetés kettesben", "Születésnap a hét közepén"],
    includes: ["Minden, ami a hétvégénél"],
    ask: "Láttam a honlapot. Egy estét szeretnék hét közben, ezen a napon: ",
  },
];

const ro = {
  meta: {
    title: "Jacuzzi de închiriat, Huedin (Cluj) | APUS Wellness",
    description:
      "Jacuzzi de 9 persoane, adus la casa sau cabana voastră din zona Huedin. Nu e un ciubăr pe lemne: noi livrăm, montăm, umplem cu apă și încălzim.",
    keywords: [
      "jacuzzi mobil",
      "închiriere jacuzzi Cluj",
      "jacuzzi Huedin",
      "jacuzzi la cabană",
      "wellness Munții Apuseni",
      "experiențe private wellness",
      "APUS Wellness & Spa",
    ],
    ogTitle: "APUS Wellness & Spa — Apusul, adus la tine.",
    ogLocale: "ro_RO",
    schema:
      "Închiriere jacuzzi mobil de 9 persoane în zona Huedin, jud. Cluj: noi livrăm, montăm, umplem cu apă și încălzim cu GPL.",
    // under the tagline, on the picture a shared link shows
    share: "Jacuzzi de 9 persoane · apă la 38° · zona Huedin",
  },
  // The first line of the WhatsApp message tells which page the lead came from.
  whatsapp: "Am văzut site-ul. Este liber jacuzziul pe data de ",
  call: "Sunați-ne",
  write: "Scrieți pe WhatsApp",
  nav: {
    services: "Servicii",
    prices: "Prețuri",
    contact: "Contact",
    openMenu: "Deschide meniu",
    other: "Magyar",
  },
  hero: {
    alt: "Jacuzzi-ul APUS acoperit, pe remorcă, între brazi",
    label: "JACUZZI DE ÎNCHIRIAT · ZONA HUEDIN",
    headline: ["Apusul,", "adus", "la tine."],
    sub: "Un jacuzzi de 9 persoane, adus la casa sau la cabana voastră, pentru seara în care stați toți împreună, fără telefoane. Noi livrăm, montăm, umplem cu apă și încălzim.",
    price: "Weekendul: 1.290 lei",
    perPerson: "sub 145 lei de persoană dacă sunteți 9",
    reviewsCount: (n: number) => `${n} recenzii pe Google`,
    allReviews: "Citește toate recenziile",
  },
  how: {
    label: "Cum funcționează",
    title: "Ritualul",
    cards: [
      {
        title: "Ne spuneți data și locul",
        body: "Ne sunați sau ne scrieți pe WhatsApp. Vă spunem dacă data e liberă și ce trebuie pregătit: un robinet și o priză.",
      },
      {
        title: "Noi aducem și încălzim",
        body: "Nu e un ciubăr pe lemne: e jacuzzi cu GPL, adus, umplut și încălzit de noi, cu apă nouă pentru fiecare grup. Iarna, încălzirea durează 3–4 ore, așa că venim din timp.",
      },
      {
        title: "Voi vă bucurați de seară",
        body: "Stați în apă la 38°, cu jeturile și luminile pornite. Nu puneți pe foc și nu cărați lemne. La final golim apa și strângem tot, fără să lăsăm urme.",
      },
    ],
  },
  gallery: {
    label: "În imagini",
    title: "Voi alegeți locul.",
    titleEm: "Noi aducem restul.",
    viewer: "Pozele APUS, pe tot ecranul",
    close: "Închide",
    prev: "Poza anterioară",
    next: "Poza următoare",
    count: (n: number, all: number) => `${n} din ${all}`,
    chapters: [
      { title: "Seara", line: "Restul serii e al vostru." },
      { title: "Locul", line: "Apa la 38°, fără lemne și fără foc." },
      { title: "Drumul", line: "Livrăm oriunde vă duce drumul." },
    ],
    alt: {
      searaAlbastra:
        "Jacuzzi cu apa albastră și abur la ora albastră, în curtea unei pensiuni, cu turla bisericii din sat luminată în spate",
      apusPergola: "Jacuzzi cu apa limpede sub o pergolă de lemn, la apus",
      searaFelinar:
        "Jacuzzi luminat albastru la căderea serii, cu un copac desfrunzit și un felinar de stradă în sat",
      searaBrazi: "Jacuzzi cu apa portocalie noaptea, sub brazi înalți",
      cabanaToamna:
        "Jacuzzi deschis cu jeturile pornite în fața unei cabane, între mesteceni aurii, toamna",
      varaCamp:
        "Jacuzzi cu apa albastră și jeturile pornite, vara, cu un gard de tuia și dealuri întinse în spate",
      buleUmbrela: "Apa cu bule în jacuzzi, sub umbrelă, cu pridvorul cabanei și copaci aurii în spate",
      varaBule: "Apa cu bule în jacuzzi, vara, cu tuia și câmpul întins în spate",
      artarRosu:
        "Remorca cu jacuzzi-ul în curtea unei vile, cu câteva frunze roșii de arțar în prim-plan",
      drumMunte:
        "Land Rover-ul tractând remorca cu jacuzzi-ul pe un drum de țară, cu lan de porumb și munți în spate",
      sosireCabana: "Land Rover-ul și remorca cu jacuzzi-ul, ajunse pe gazonul din fața cabanei",
      drumPadure:
        "Mașină tractând remorca cu jacuzzi-ul APUS peste un pod, pe un drum forestier din Munții Apuseni",
    },
  },
  reviews: {
    label: "Recenzii",
    title: "Serile lor, în cuvintele lor.",
    count: (n: number) => `${n} recenzii pe Google`,
    stars: (n: number) => `${n} din 5 stele`,
    unnamed: "Recenzie Google",
    less: "Mai puțin",
    more: "Citește tot",
    note: "Toate recenziile cu text de pe profilul nostru Google, nefiltrate, în limba în care au fost scrise.",
    see: "Vezi-le pe Google",
  },
  pricing: {
    label: "Pachete",
    title: "Prețuri clare, fără surprize.",
    includesAll:
      "Prețul include livrarea, montajul, încălzirea cu GPL și strângerea, până la 30 km de Huedin.",
    recommended: "Recomandat pentru",
    includes: "Include",
    ask: "Întrebați de o dată",
    note: "Pentru locații la peste 30 km de Huedin se adaugă o taxă de transport.",
    plans: roPlans,
  },
  needs: {
    label: "Înainte de rezervare",
    title: "De ce aveți nevoie",
    list: [
      "Acces plan, lat de cel puțin 2,40 m, până la locul jacuzzi-ului.",
      "Un robinet: îl umplem cu apa voastră, cam 1.800 de litri.",
      "O priză obișnuită de 220 V, pentru pompă, filtrare și lumini.",
    ],
    note: "Peste 30 km de Huedin se adaugă o taxă de transport.",
  },
  contact: {
    label: "Contact",
    title: "Spuneți-ne despre seara voastră.",
    sub: ["Ne trebuie doar data și locul.", "Restul facem noi."],
    orForm: "Sau lăsați-ne datele și vă sunăm noi:",
    fields: {
      name: { label: "Nume", placeholder: "Numele vostru" },
      phone: { label: "Telefon (WhatsApp)", placeholder: "+40 7XX XXX XXX" },
      location: { label: "Localitatea", placeholder: "ex. Mărișel" },
      period: { label: "Data dorită", placeholder: "ex. 11–13 decembrie" },
    },
    // Mark reads this in his inbox, so it stays in Romanian on both pages.
    subject: (period: string) => `Rezervare nouă APUS — ${period}`,
    notSet: "Formularul nu este configurat încă. Sunați-ne direct.",
    failed: "A apărut o eroare. Încercați din nou.",
    offline: "Nu am putut trimite mesajul. Verificați conexiunea.",
    sent: "Mulțumim. Vă sunăm noi.",
    sending: "Se trimite...",
    submit: "Verifică Disponibilitatea",
    micro: "Vă sunăm ca să vă spunem dacă data e liberă și ce trebuie pregătit.",
    phones: "Telefoanele noastre:",
    second: "Istvan",
  },
  footer: {
    tagline: "Apusul, adus la tine.",
    register: (cui: string, reg: string) => `CUI ${cui}, nr. registrul comerțului ${reg}`,
    office: "Sediul social:",
    phone: "Telefon:",
    sal: "ANPC: soluționarea alternativă a litigiilor",
    place: "Munții Apuseni, România",
    privacy: "Confidențialitate",
    cookies: "Setări cookie-uri",
  },
  bar: { call: "Sunați" },
  cookies: {
    region: "Cookie-uri",
    text: "Folosim cookie-uri ca să vedem cum e folosit site-ul. Le pornim doar dacă sunteți de acord.",
    more: "Detalii",
    no: "Refuz",
    yes: "Accept",
  },
} as const;

// The same keys, lists of the same length, functions with the same arguments; the words are free.
// A tier picks a card's look, so it stays as it is.
type Shape<T> = T extends string
  ? T extends Tier ? T : string
  : T extends (...args: infer A) => string
    ? (...args: A) => string
    : { [K in keyof T]: Shape<T[K]> };

export type Copy = Shape<typeof ro>;

const hu: Copy = {
  meta: {
    title: "Jacuzzibérlés Kalotaszegen, Kolozs megye | APUS Wellness",
    description:
      "9 személyes jacuzzi, házhoz vagy hétvégi házhoz szállítva Kalotaszegen. Nem fatüzelésű dézsa: mi visszük, felállítjuk, feltöltjük vízzel és felfűtjük.",
    keywords: [
      "jacuzzi bérlés",
      "jakuzzi bérlés Kolozsvár",
      "jacuzzi kölcsönzés Kolozs megye",
      "jacuzzi Bánffyhunyad",
      "jacuzzi Kalotaszeg",
      "mobil jacuzzi",
      "APUS Wellness & Spa",
    ],
    ogTitle: "APUS Wellness & Spa | Házhoz visszük a naplementét.",
    ogLocale: "hu_RO",
    schema:
      "Mobil, 9 személyes jacuzzi bérlése Kalotaszegen, Kolozs megyében: mi szállítjuk, felállítjuk, vízzel feltöltjük és gázzal felfűtjük.",
    share: "9 személyes jacuzzi · 38 fokos víz · Kalotaszeg",
  },
  whatsapp: "Láttam a honlapot. Szabad a jacuzzi ezen a napon: ",
  call: "Hívjatok minket",
  write: "Írjatok WhatsAppon",
  nav: {
    services: "Szolgáltatás",
    prices: "Árak",
    contact: "Kapcsolat",
    openMenu: "Menü megnyitása",
    other: "Română",
  },
  hero: {
    alt: "Az APUS jacuzzi letakarva, utánfutón, fenyők között",
    label: "BÉRELHETŐ JACUZZI · KALOTASZEG",
    headline: ["Házhoz", "visszük", "a naplementét."],
    sub: "9 személyes jacuzzi nálatok otthon vagy a hétvégi háznál, arra az estére, amikor mind együtt vagytok, telefon nélkül. Mi visszük, felállítjuk, feltöltjük vízzel és felfűtjük.",
    price: "Egy hétvége: 1290 lej",
    perPerson: "fejenként 145 lej alatt, ha kilencen vagytok",
    reviewsCount: (n) => `${n} Google-értékelés`,
    allReviews: "Az összes értékelés",
  },
  how: {
    label: "Hogyan működik",
    title: "A rituálé",
    cards: [
      {
        title: "Megmondjátok, mikor és hol",
        body: "Felhívtok, vagy írtok WhatsAppon. Megmondjuk, szabad-e az a nap, és mit kell előkészíteni: egy vízcsapot és egy konnektort.",
      },
      {
        title: "Mi visszük és felfűtjük",
        body: "Nem fatüzelésű dézsa, hanem gázzal fűtött jacuzzi. Mi visszük, feltöltjük és felfűtjük, minden társaságnak friss vízzel. Télen a felfűtés 3–4 óra, ezért jóval korábban érkezünk.",
      },
      {
        title: "Ti élvezitek az estét",
        body: "38 fokos vízben ültök, mennek a masszázsfúvókák, égnek a fények. Nem kell tüzelnetek, és nem kell fát hordanotok. A végén leengedjük a vizet, és nyom nélkül összepakolunk mindent.",
      },
    ],
  },
  gallery: {
    label: "Képekben",
    title: "Ti választjátok a helyet.",
    titleEm: "Mi visszük a többit.",
    viewer: "Az APUS képei teljes képernyőn",
    close: "Bezárás",
    prev: "Előző kép",
    next: "Következő kép",
    count: (n, all) => `${n} / ${all}`,
    chapters: [
      { title: "Az este", line: "Az este többi része a tiétek." },
      { title: "A hely", line: "38 fokos víz, fa és tűz nélkül." },
      { title: "Az út", line: "Odavisszük, bárhová visz az utatok." },
    ],
    alt: {
      searaAlbastra:
        "Jacuzzi kék vízzel és gőzzel szürkületkor egy panzió udvarán, mögötte a falu kivilágított templomtornya",
      apusPergola: "Jacuzzi tiszta vízzel egy fából készült pergola alatt, naplementekor",
      searaFelinar: "Kék fényű jacuzzi estefelé, egy lombtalan fával és egy utcai lámpával a faluban",
      searaBrazi: "Jacuzzi narancssárga vízzel éjszaka, magas fenyők alatt",
      cabanaToamna: "Nyitott jacuzzi bekapcsolt fúvókákkal egy hétvégi ház előtt, aranyló nyírfák között, ősszel",
      varaCamp: "Jacuzzi kék vízzel és bekapcsolt fúvókákkal nyáron, mögötte tujasor és dombok",
      buleUmbrela: "Bugyogó víz a jacuzziban napernyő alatt, mögötte a hétvégi ház tornáca és aranyló fák",
      varaBule: "Bugyogó víz a jacuzziban nyáron, mögötte tuják és a mező",
      artarRosu: "Az utánfutó a jacuzzival egy villa udvarán, előtérben néhány piros juharlevél",
      drumMunte: "A Land Rover húzza az utánfutót a jacuzzival egy mezei úton, mögötte kukoricás és hegyek",
      sosireCabana: "A Land Rover és az utánfutó a jacuzzival megérkezett a hétvégi ház elé, a fűre",
      drumPadure: "Autó húzza az APUS jacuzzit egy hídon át, erdei úton az Erdélyi-szigethegységben",
    },
  },
  reviews: {
    label: "Értékelések",
    title: "Az ő estéik, az ő szavaikkal.",
    count: (n) => `${n} Google-értékelés`,
    stars: (n) => `5 csillagból ${n}`,
    unnamed: "Google-értékelés",
    less: "Kevesebb",
    more: "Teljes szöveg",
    note: "A Google-profilunk összes szöveges értékelése, válogatás nélkül, azon a nyelven, amelyen írták.",
    see: "Megnézem a Google-on",
  },
  pricing: {
    label: "Csomagok",
    title: "Világos árak, meglepetés nélkül.",
    includesAll:
      "Az árban benne van a szállítás, a felállítás, a gázfűtés és az összepakolás, Bánffyhunyadtól 30 km-ig.",
    recommended: "Erre ajánljuk",
    includes: "Benne van",
    ask: "Időpontot kérek",
    note: "Bánffyhunyadtól 30 km-nél messzebb szállítási díjat is számolunk.",
    plans: huPlans,
  },
  needs: {
    label: "Foglalás előtt",
    title: "Mire van szükség",
    list: [
      "Sík, legalább 2,40 m széles út a jacuzzi helyéig.",
      "Egy vízcsap: a ti vizetekkel töltjük fel, kb. 1800 literrel.",
      "Egy sima 220 V-os konnektor a szivattyúnak, a szűrésnek és a fényeknek.",
    ],
    note: "Bánffyhunyadtól 30 km-nél messzebb szállítási díjat is számolunk.",
  },
  contact: {
    label: "Kapcsolat",
    title: "Meséljetek az estétekről.",
    sub: ["Csak a nap és a hely kell.", "A többi a mi dolgunk."],
    orForm: "Vagy hagyjátok meg az adataitokat, és visszahívunk:",
    fields: {
      name: { label: "Név", placeholder: "A nevetek" },
      phone: { label: "Telefon (WhatsApp)", placeholder: "+40 7XX XXX XXX" },
      location: { label: "Helység", placeholder: "pl. Kalotaszentkirály" },
      period: { label: "Melyik nap", placeholder: "pl. január 8–10." },
    },
    subject: (period) => `Rezervare nouă APUS (pagina maghiară) — ${period}`,
    notSet: "Az űrlap még nincs beállítva. Hívjatok közvetlenül.",
    failed: "Hiba történt. Próbáljátok újra.",
    offline: "Nem sikerült elküldeni az üzenetet. Nézzétek meg az internetkapcsolatot.",
    sent: "Köszönjük. Hívunk titeket.",
    sending: "Küldés...",
    submit: "Szabad-e az a nap?",
    micro: "Felhívunk, és megmondjuk, szabad-e az a nap, és mit kell előkészíteni.",
    phones: "Telefonszámaink:",
    second: "István",
  },
  footer: {
    tagline: "Házhoz visszük a\u00a0naplementét.", // "a" stays with its word when the line breaks
    register: (cui, reg) => `Adószám (CUI): ${cui}, cégjegyzékszám: ${reg}`,
    office: "Székhely:",
    phone: "Telefon:",
    sal: "ANPC: a fogyasztói viták alternatív rendezése",
    place: "Erdélyi-szigethegység, Románia",
    privacy: "Adatvédelem",
    cookies: "Sütibeállítások",
  },
  bar: { call: "Hívás" },
  cookies: {
    region: "Sütik (cookie-k)",
    text: "Sütikkel (cookie-kkal) nézzük meg, hogyan használják a honlapot. Csak akkor kapcsoljuk be őket, ha beleegyeztek.",
    more: "Részletek",
    no: "Elutasítom",
    yes: "Elfogadom",
  },
};

export const COPY: Record<Lang, Copy> = { ro, hu };

// The sections the menu and the footer link to; the ids are the same on both pages.
export function sections(lang: Lang): { href: string; text: string }[] {
  const { nav } = COPY[lang];
  return [
    { href: "#servicii", text: nav.services },
    { href: "#preturi", text: nav.prices },
    { href: "#contact", text: nav.contact },
  ];
}
