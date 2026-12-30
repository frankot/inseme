import { NFZ_ARTICLE_HREF } from "@/content/artykul-nfz";

import type { IntentPageContent } from "./types";

/**
 * /terapia-uzaleznien-warszawa — the Warsaw page (30.12.2026). Search Console
 * 27.10–20.12.2026: 159 queries with „warszawa”, 10 600 impressions, 37
 * clicks (0,35%). The main one, „terapia uzależnień warszawa”, 806
 * impressions at 9,4; „leczenie uzależnień warszawa” 367 at 11,4; „odwyk
 * warszawa” 287 at 8,8. Google answers it with therapist directories and NFZ
 * clinics, so the page says plainly where each form of treatment happens.
 *
 * Kept off this page so the pages don't compete: „ośrodek … warszawa” (the
 * homepage's title, position 3–4), detox in Warsaw (/detoks-i-kwalifikacja,
 * whose title already says Warszawa) and one substance in Warsaw (the four
 * treatment pages, linked from the cards).
 *
 * Nothing about Insieme is new copy. Every line comes from one of these:
 *   O  /osrodek (CMS, published Dec 22): Magdalenka, about 15 km south of
 *      Warsaw, also easy from Lotnisko Chopina, parking on site, directions
 *      before arrival; the forest „odsunąć się od codziennego środowiska”;
 *      salon with a fireplace, garden, oranżeria, sauna, siłownia.
 *      The homepage's ośrodek section: „20 min” from Warsaw and the airport.
 *   C  src/content/oferty.ts (/cennik): konsultacja u psychoterapeuty 250 zł
 *      and u psychiatry 450 zł, on site or online; konsultacja dla bliskich
 *      250/300 zł; terapia weekendowa in central Warsaw, 12 weekends, 192 h,
 *      Sat–Sun 8 h, from February 2027, price on the phone; terapia
 *      ambulatoryjna 10–12 months (no place stated, so none here).
 *   P  the stay as on the other service pages: minimum 4 weeks, ok. 160 h,
 *      nocleg, wyżywienie, całodobowa opieka, 8–12 in the group, price on the
 *      phone (Dec 18), admission usually the same or the next week, adults
 *      only, no active psychosis (the owner, Dec 8), visits on Sundays after
 *      the first 7 days, phones that don't disturb sessions, rules with the
 *      lead therapist, L4 for the whole stay at no charge, one mixed group
 *      (the live FAQ, Dec 30), both consultations credited within 14 days
 *      (oferty.ts).
 *   H  the homepage rows „W czym pomagamy” (the centre's copy, 14.11.2026).
 *   N  NFZ, Informator o terminach leczenia (api.nfz.gov.pl, app-itl-api,
 *      case 1, province 07, locality WARSZAWA), fetched Dec 30, 2026, data
 *      „update 2026-11”: 22 poradnie terapii uzależnienia od alkoholu i
 *      współuzależnienia, average wait 0–178 days, 12 of 22 over 30 days;
 *      8 poradnie for psychoactive substances, 0–32 days; alcohol detox
 *      wards: MONAR, ul. Marywilska 44 (0 days) and IPiN, ul. Sobieskiego 9
 *      (no data); substances detox: ul. Nowowiejska 27, 51 waiting, average
 *      31 days; 6 day wards Mon–Fri, 0–37 days; 2 stationary alcohol wards
 *      (Marywilska 44, Kolska 2/4), 0–3 days. Refresh every few months.
 *   F  the live FAQ: no referral for a poradnia, usually needed for a ward.
 *   W  Warszawski Ośrodek Interwencji Kryzysowej, woik.waw.pl/kontakt (Dec
 *      30, 2026): Dział Interwencji Kryzysowej, ul. 6 Sierpnia 1/5, 514 202
 *      619, open around the clock. Outside numbers are never tel: links.
 *
 * Photos: gallery 39f1a309 (the house and terrace among the pines) and
 * 506f39bd (a bright room facing the forest), used on no other page.
 */
export const terapiaUzaleznienWarszawaDefaults: IntentPageContent = {
  path: "/terapia-uzaleznien-warszawa",
  // Talks about the stay: shows the holiday note while it lasts (content/promo.ts).
  stayPromo: true,
  metaTitle: "Terapia uzależnień Warszawa — ośrodek 15 km od miasta | Insieme",
  metaDescription:
    "Terapia uzależnień dla osób z Warszawy: ośrodek 15 km od miasta, terapia weekendowa w centrum od lutego, konsultacje online. Przyjęcie zwykle w tym lub kolejnym tygodniu.",
  breadcrumbHome: "Strona główna",
  breadcrumbLabel: "Terapia uzależnień Warszawa",

  intro: {
    title: "Terapia uzależnień w Warszawie i pod Warszawą",
    lead: [
      // O, C
      "Insieme to prywatny ośrodek terapii uzależnień w Magdalence, około 15 km na południe od Warszawy. Od lutego 2027 r. w centrum Warszawy rusza nasza terapia weekendowa, a konsultację możesz odbyć na miejscu albo online.",
      // N
      "Wyjaśniamy, z jakich form leczenia możesz skorzystać, mieszkając w Warszawie, jak szybko można zacząć i czym to się różni od leczenia na NFZ.",
    ],
    summaryTitle: "W skrócie",
    summary: [
      // P, O
      "Pobyt w ośrodku trwa minimum 4 tygodnie: ok. 160 godzin terapii, nocleg, wyżywienie i całodobowa opieka, około 15 km od Warszawy. Cenę podamy w rozmowie telefonicznej.",
      // C
      "Od lutego 2027 r. w centrum Warszawy rusza terapia weekendowa: 12 weekendów, 192 godziny zajęć w soboty i niedziele, bez przerywania pracy.",
      // C, P
      "Konsultację u psychoterapeuty (250 zł) umówisz zwykle w tym albo w przyszłym tygodniu, na miejscu albo online. Przyjęcie do ośrodka jest zwykle możliwe w tym samym albo w kolejnym tygodniu.",
      // N, F
      "Na NFZ terapia jest bezpłatna, a do poradni nie potrzeba skierowania. W 12 z 22 warszawskich poradni terapii uzależnienia od alkoholu czeka się średnio dłużej niż miesiąc (NFZ, listopad 2026).",
    ],
    // Gallery 39f1a309 (HiRes 2022 TK1 0021), Dec 30, 2026.
    image: {
      src: "https://pub-7cd457c9efba4cce91cde88695676368.r2.dev/gallery/2026/39f1a309-ee59-4129-bc78-7c8f09844570-full.jpg",
      alt: "Dom ośrodka Insieme w Magdalence z tarasem i porośniętą bluszczem elewacją, wśród sosen",
      caption: "Ośrodek w Magdalence, około 15 km na południe od Warszawy.",
    },
  },

  explain: {
    id: "formy-leczenia",
    meta: "Formy leczenia",
    title: "Z czego możesz skorzystać, mieszkając w Warszawie",
    intro: [
      // C, P
      "Leczenie możesz zacząć od konsultacji, od razu od pobytu w ośrodku albo, od lutego, od terapii weekendowej w Warszawie. Formę dobieramy razem w pierwszej rozmowie.",
      // C (weekend: „Dla kogo”), narkomanii (steps lead)
      "Wybór zależy od rodzaju uzależnienia i tego, jak długo trwa, od stanu zdrowia i od tego, czy możesz na kilka tygodni przerwać pracę.",
    ],
    pointsTitle: "Formy leczenia",
    points: [
      {
        title: "Konsultacja u psychoterapeuty",
        // C
        body: "250 zł, w Magdalence albo online, zwykle w tym albo w przyszłym tygodniu. Dla osób, które nie wiedzą jeszcze, czy potrzebują leczenia w ośrodku.",
      },
      {
        title: "Pobyt w ośrodku",
        // P, O
        body: "Minimum 4 tygodnie w Magdalence: terapia grupowa w kameralnej grupie 8–12 osób i sesje indywidualne, nocleg, wyżywienie i całodobowa opieka.",
      },
      {
        title: "Terapia weekendowa w centrum Warszawy",
        // C
        body: "12 weekendów po 16 godzin zajęć, w soboty i niedziele. Dla osób, które potrzebują intensywnego leczenia, a nie mogą przerwać pracy. Rusza w lutym 2027 r.",
      },
      {
        title: "Terapia ambulatoryjna po pobycie",
        // C
        body: "Grupa raz w tygodniu i co najmniej dwie sesje indywidualne w miesiącu, zwykle przez 10–12 miesięcy, także po leczeniu w innym ośrodku.",
      },
      {
        title: "Konsultacja dla bliskich",
        // C
        body: "250 zł dla jednej osoby, 300 zł dla dwóch, na miejscu albo online. Także wtedy, gdy osoba uzależniona nie chce się leczyć.",
      },
      {
        title: "Detoks, jeśli jest potrzebny",
        // P (koszt), detoks-i-kwalifikacja
        body: "Nie prowadzimy go na miejscu. Pomagamy zorganizować detoks we współpracującej placówce albo wskazujemy oddział w szpitalu.",
      },
    ],
    link: { label: "Wszystkie formy i ceny", href: "/cennik" },
  },

  steps: {
    id: "przyjecie",
    label: "Przyjęcie",
    title: "Od telefonu do przyjęcia",
    lead: [
      // narkomanii (timeline lead)
      "Tak zwykle wygląda droga od pierwszej rozmowy do pierwszego dnia terapii. Kolejność i terminy ustalamy w rozmowie, a w sprawach zdrowia ostatnie zdanie ma lekarz.",
    ],
    steps: [
      {
        title: "Telefon",
        when: "dziś",
        // P
        body: "Opowiesz, co się dzieje, a my powiemy, jaka forma pomocy będzie odpowiednia. Nie potrzebujesz skierowania i nie musisz podawać nazwiska.",
      },
      {
        title: "Konsultacja wstępna u psychiatry",
        when: "przed przyjęciem",
        // C, P
        body: "Lekarz ocenia stan zdrowia i to, czy przed terapią potrzebny jest detoks. Konsultacja kosztuje 450 zł; jeśli pobyt zacznie się w ciągu 14 dni, wliczamy ją w jego cenę.",
      },
      {
        title: "Detoks, jeśli jest potrzebny",
        when: "od kilku dni do kilku tygodni",
        // narkomanii (timeline)
        body: "Pomagamy go zorganizować w placówce partnera albo wskazujemy oddział detoksykacyjny w szpitalu. Przy narkotykach i lekach trwa zwykle dłużej niż przy alkoholu.",
      },
      {
        title: "Przyjazd do Magdalenki",
        when: "zwykle w tym samym albo w kolejnym tygodniu",
        // O, P
        body: "Ośrodek jest około 15 km na południe od Warszawy, z dogodnym dojazdem także z Lotniska Chopina. Na miejscu jest parking, a dokładne wskazówki dojazdu dostaniesz przed przyjazdem.",
      },
    ],
    // P (the owner, Dec 8)
    note: "Leczymy wyłącznie osoby pełnoletnie i nie przyjmujemy osób w aktywnej psychozie: wtedy pierwszym krokiem jest leczenie szpitalne.",
    link: { label: "Kroki i koszty przed przyjęciem", href: "/cennik/program-stacjonarny#przed-przyjeciem" },
  },

  statement: {
    id: "blisko-warszawy",
    label: "Blisko Warszawy",
    // O
    statement: "15 km od Warszawy: na tyle blisko, żeby łatwo dojechać, i na tyle daleko, żeby odsunąć się od codzienności.",
    body: [
      // O
      "Ośrodek leży w lesie, na uboczu. Na kilka tygodni zmieniasz otoczenie: odsuwasz się od codziennych obowiązków i od sytuacji związanych z uzależnieniem.",
      // P
      "Bliscy z Warszawy mogą cię odwiedzać. Najważniejsze zasady pobytu:",
    ],
    points: [
      {
        title: "Odwiedziny",
        // P (the owner, Dec 8)
        body: "W niedziele, po pierwszych 7 dniach pobytu.",
      },
      {
        title: "Telefon",
        // P (FAQ)
        body: "Tak, ale nie może zakłócać zajęć. Szczegóły ustalasz z terapeutą prowadzącym.",
      },
      {
        title: "Zwolnienie lekarskie",
        // P (the sick leave article)
        body: "Lekarz może wystawić je na cały okres leczenia, bez dodatkowej opłaty.",
      },
    ],
    // W
    closing:
      "Jeśli dzieje się coś złego teraz, zadzwoń pod 112. W Warszawie całą dobę działa też Dział Interwencji Kryzysowej Warszawskiego Ośrodka Interwencji Kryzysowej, ul. 6 Sierpnia 1/5, tel. 514 202 619.",
  },

  cards: {
    id: "co-leczymy",
    label: "Co leczymy",
    title: "Leczenie uzależnień od alkoholu, narkotyków, leków i hazardu",
    // FAQ (mixed groups)
    lead: "Nie dzielimy grup według rodzaju uzależnienia: w jednej grupie pracują osoby uzależnione od alkoholu, narkotyków, leków i hazardu. Mechanizmy uzależnienia, trudności emocjonalne i problemy z utrzymaniem abstynencji są wspólne.",
    cards: [
      {
        title: "Uzależnienie od alkoholu",
        // H
        body: "Pomagamy zrozumieć mechanizmy uzależnienia i odzyskać kontrolę nad swoim życiem. Łączymy terapię grupową z indywidualną pracą z psychoterapeutą.",
        link: { label: "Odwyk alkoholowy", href: "/leczenie-alkoholizmu" },
      },
      {
        title: "Uzależnienie od narkotyków",
        // H
        body: "Pomagamy osobom uzależnionym od narkotyków i innych substancji psychoaktywnych. Pracujemy nad mechanizmami uzależnienia i trwałą zmianą zachowań.",
        link: { label: "Odwyk narkotykowy", href: "/leczenie-narkomanii" },
      },
      {
        title: "Uzależnienie od leków",
        // H
        body: "Pomagamy osobom uzależnionym od leków uspokajających, nasennych i przeciwbólowych. Łączymy psychoterapię ze wsparciem psychiatrycznym, gdy jest potrzebne.",
        link: { label: "Leczenie lekomanii", href: "/leczenie-lekomanii" },
      },
      {
        title: "Hazard i inne uzależnienia behawioralne",
        // H
        body: "Pomagamy osobom uzależnionym od hazardu i innych zachowań. Terapia koncentruje się na mechanizmach uzależnienia i zmianie nawyków.",
        link: { label: "Leczenie hazardu", href: "/leczenie-hazardu" },
      },
    ],
    // H
    note: "Wspieramy również bliskich osób uzależnionych: pomagamy zrozumieć problem i odnaleźć się w trudnej sytuacji.",
    link: { label: "Pomoc dla rodziny", href: "/dla-rodziny" },
  },

  feature: {
    id: "osrodek",
    label: "Ośrodek",
    title: "Ośrodek w Magdalence pod Warszawą",
    body: [
      // O
      "Insieme to kameralny dom w sosnowym lesie, a nie oddział szpitalny. Terapia grupowa odbywa się w salonie z kominkiem, sesje indywidualne w osobnych pomieszczeniach. Do dyspozycji pacjentów są ogród, oranżeria, sauna i siłownia.",
      // P
      "Przez minimum 4 tygodnie pacjent mieszka w ośrodku i uczestniczy w intensywnej terapii stacjonarnej. Po zakończeniu pobytu proponujemy kontynuację leczenia ambulatoryjnego.",
    ],
    // Gallery 506f39bd („Jasny pokój z widokiem na las”), Dec 30, 2026.
    image: {
      src: "https://pub-7cd457c9efba4cce91cde88695676368.r2.dev/gallery/2026/506f39bd-9239-43b5-bc22-bdf3b1b17396-full.webp",
      alt: "Jasny pokój w ośrodku z dwoma łóżkami i dużym oknem na las",
    },
    facts: [
      { value: "15 km", label: "Od Warszawy" },
      { value: "8–12", label: "Osób w grupie" },
      { value: "4 tygodnie", label: "Minimum w ośrodku" },
      { value: "24/7", label: "Opieka" },
    ],
    link: { label: "Zobacz ośrodek i dojazd", href: "/osrodek" },
  },

  koszt: {
    id: "koszt",
    eyebrow: "Koszt i terminy",
    title: "Ile kosztuje terapia i jak szybko można zacząć",
    // C, P
    lead: "Pierwsza rozmowa nic nie kosztuje. Jeśli nie wiesz jeszcze, czy potrzebny jest pobyt w ośrodku, możesz zacząć od konsultacji u psychoterapeuty, także online.",
    link: { label: "Pełny cennik", href: "/cennik" },
    steps: [
      {
        title: "Rozmowa telefoniczna",
        price: "bezpłatnie",
        body: "Opowiesz, co się dzieje, a my powiemy, jaka forma pomocy będzie odpowiednia. Nie musisz podawać nazwiska.",
      },
      {
        title: "Konsultacja u psychoterapeuty",
        price: "250 zł",
        priceNote: "na miejscu albo online",
        body: "Gdy nie wiesz jeszcze, czy potrzebujesz leczenia w ośrodku. Jeśli w ciągu 14 dni zaczniesz u nas pobyt, wliczamy 250 zł w jego cenę.",
        link: { label: "Konsultacja u psychoterapeuty", href: "/cennik/konsultacja-u-psychoterapeuty" },
      },
      {
        title: "Leczenie",
        price: "Zapytaj o cenę",
        priceNote: "podamy ją w rozmowie telefonicznej",
        body: "Pobyt w ośrodku trwa minimum 4 tygodnie, z noclegiem, wyżywieniem i całodobową opieką. Terapia weekendowa w centrum Warszawy rusza w lutym 2027 r. Cenę obu form podamy w rozmowie, razem z najbliższym terminem. Detoks, jeśli jest potrzebny, jest płatny osobno.",
        link: { label: "Formy leczenia", href: "/cennik#leczenie" },
      },
    ],
    compareTitle: "Terapia uzależnień w Warszawie: NFZ i Insieme",
    // N, F
    compare: [
      { label: "Skierowanie", nfz: "do poradni nie, na oddział zwykle tak", insieme: "nie jest potrzebne" },
      {
        label: "Czas oczekiwania",
        nfz: "poradnie: 0–178 dni, w 12 z 22 ponad miesiąc; 2 oddziały stacjonarne: do 3 dni",
        insieme: "przyjęcie zwykle w tym samym albo w kolejnym tygodniu",
      },
      {
        label: "Bez przerywania pracy",
        nfz: "oddziały dzienne od poniedziałku do piątku",
        insieme: "terapia weekendowa w centrum Warszawy, od lutego 2027 r.",
      },
      {
        label: "Detoks",
        nfz: "alkoholowy (Marywilska 44) bez kolejki, od substancji średnio 31 dni",
        insieme: "u partnera albo w szpitalu, nie na miejscu",
      },
      { label: "Koszt", nfz: "bezpłatnie", insieme: "cenę podamy w rozmowie telefonicznej" },
    ],
    compareNote:
      "Średnie czasy oczekiwania w Warszawie według Informatora o terminach leczenia NFZ, dla poradni i oddziałów stacjonarnych terapii uzależnienia od alkoholu oraz oddziałów detoksykacji (dane za listopad 2026 r., sprawdzone 30 grudnia 2026 r.). Terminy zmieniają się co miesiąc.",
    nfzLink: { label: "Odwyk na NFZ", href: NFZ_ARTICLE_HREF },
  },

  proof: {
    id: "zespol-i-opinie",
    label: "Zespół i opinie",
    title: "Kto prowadzi leczenie",
    lead: "Do programu kwalifikuje lekarz psychiatra, a każdy pacjent ma swojego terapeutę prowadzącego. Zespół tworzą psychoterapeuci i specjaliści psychoterapii uzależnień, pracujący pod superwizją.",
    teamIds: [
      "2b55f8a7-34b5-4447-b81d-fcd1f30bde8c", // Aleksandra Latosiewicz-Kordek, lekarka psychiatra
      "73d3768a-ba95-433e-a4e1-06287ad5a07f", // Sylwia Niemirowska, specjalista psychoterapii uzależnień
    ],
    link: { label: "Poznaj cały zespół", href: "/zespol" },
  },

  faq: {
    label: "Pytania",
    title: "Pytania osób z Warszawy",
    lead: "Odpowiedzi na pytania, które słyszymy najczęściej. Jeśli nie ma tu Twojego — zadzwoń.",
    // Shown once the „warszawa” category has published questions.
    category: "warszawa",
  },
  related: {
    label: "Czytaj dalej",
    title: "Powiązane tematy",
    linkLabel: "Czytaj",
    links: [
      {
        title: "Terapia weekendowa",
        body: "12 weekendów terapii w centrum Warszawy, bez przerywania pracy. Rusza w lutym 2027 r.",
        href: "/cennik/terapia-weekendowa",
      },
      {
        // The anchor carries the detox page's query, „detoks alkoholowy warszawa”.
        title: "Detoks alkoholowy w Warszawie",
        body: "Kiedy przed terapią potrzebny jest detoks i gdzie go zrobić w Warszawie: prywatnie i na NFZ.",
        href: "/detoks-i-kwalifikacja",
      },
      {
        // Article W1, published in December 2026; „Odwyk na NFZ” stays linked from „Koszt i terminy”.
        title: "Pomoc w uzależnieniu w Warszawie",
        body: "Gdzie w Warszawie szukać bezpłatnej pomocy: poradnie NFZ w każdej dzielnicy, detoks, mityngi AA i Al-Anon, telefony zaufania.",
        href: "/porady/pomoc-w-uzaleznieniu-warszawa",
      },
    ],
  },
  call: {
    title: "Porozmawiaj o swojej sytuacji",
    body: "Rozmowa jest bezpłatna, nie wymaga podawania nazwiska i nie zobowiązuje do przyjazdu.",
    ctaLabel: "Zadzwoń",
  },
};
