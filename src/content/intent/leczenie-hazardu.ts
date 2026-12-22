import type { IntentPageContent } from "./types";

/**
 * /leczenie-hazardu — gambling disorder (22.12.2026). The owner expected the
 * page on Dec 9, 2026 (the homepage row „Hazard i inne uzależnienia
 * behawioralne” has no link yet). Built the way the articles are: the
 * centre's own facts first, then Polish institutions, then RCPsych/WHO.
 *
 * Nothing about Insieme is new copy. Every line comes from one of these:
 *   I  the live site (Dec 22, 2026): the FAQ „Czy leczycie tylko uzależnienie
 *      od alkoholu?” (patologiczny hazard), the FAQ on mixed groups (one group
 *      for alcohol, drugs, medicines and gambling; the owner, Dec 8), the FAQ
 *      „Czy w ośrodku można mieć telefon?” (gambling: phone rules set
 *      individually), the homepage row (psychological functions of the
 *      behaviour, regaining control), the team bios (Szymon Korzeniowski,
 *      Sylwia Niemirowska: behavioural addictions), the sick-leave article
 *      (gambling: an ordinary L4, no code C).
 *   P  /cennik and the other service pages: minimum 4 weeks, ok. 160 h,
 *      nocleg, wyżywienie, całodobowa opieka, price on the phone (Dec 18),
 *      8–12 in the group, 10–12 months outpatient, psychiatric qualification.
 *      The live pages no longer say the therapy is CBT, so this one does not.
 *   W  WHO, ICD-11 MMS 2025-01 (SimpleTabulation): 6C50 Gambling disorder in
 *      the block „Disorders due to addictive behaviours”; 6C50.0 offline,
 *      6C50.1 online.
 *   R  RCPsych, „Uzależnienie od hazardu” (Polish translation): loss of
 *      control, gambling despite harm, more important than anything else;
 *      gambling disorder often comes with other mental health problems,
 *      treated too, with medicines where needed; controlled gambling is hard,
 *      many stop completely; blocking access to online gambling.
 *      https://www.rcpsych.ac.uk/mental-health/translations/polish/gambling-disorder
 *   K1 KBPN, „Gdy hazard staje się problemem” (2014), kcpu.gov.pl: what
 *      gambling is, its forms, warning signs (lying, chasing losses,
 *      borrowing), harms, change tips (little cash, cards at home, a trusted
 *      person manages money, avoid places and people, talk to the bank about
 *      repayment), advice for relatives, where to get help.
 *      https://kcpu.gov.pl/wp-content/uploads/2022/11/gdy-hazard-staje-sie-problemem.pdf
 *   K2 IPiN/KBPN, „Zaburzenia uprawiania hazardu i inne tak zwane nałogi
 *      behawioralne” (2016), „Terapia” (I. Jelonkiewicz): over half misuse
 *      substances, many have depression and anxiety; GA helps most with
 *      professional treatment; group and individual therapy. „Farmakoterapia”
 *      (B. Habrat): the usual aim is to stop gambling altogether.
 *   K3 CBOS for KCPU, „Oszacowanie rozpowszechnienia… hazardu… 2023/2024”
 *      (May 2024), Streszczenie pp. 6–8: 31,7% play for money; lottery,
 *      scratch cards, SMS lotteries, slot machines; 35 319 people gambling
 *      pathologically, up 30% in five years; the highest-risk profile is a
 *      young man up to 24; demo casinos five times more common among
 *      problem gamblers.
 *      https://kcpu.gov.pl/wp-content/uploads/2024/06/Hazard_2024_raport_FIN_wersja-poprawiona2-1.pdf
 *   M  mp.pl, dr n. med. Bohdan T. Woronowicz, „Hazard patologiczny”: money
 *      as the „substance”, the DSM criteria, diagnosis by interview (with
 *      relatives, with consent), the Lie-Bet questions.
 *      https://www.mp.pl/pacjent/psychiatria/uzaleznienia/71343,hazard-patologiczny
 *   N  pacjent.gov.pl, „Leczenie ambulatoryjne dorosłych” (15.04.2025):
 *      addiction clinics treat gambling, no referral, free of charge.
 *   T  801 889 880, „Telefon Zaufania – uzależnienia behawioralne”, daily
 *      17–22 also at weekends (uzaleznieniabehawioralne.pl, Dec 22, 2026;
 *      PKDP list 2024). 112, 116 123 and 800 70 2222 as in the article
 *      manual's table (verified Dec 4, 2026). Outside numbers are never
 *      tel: links.
 *
 * Photos: gallery 3096fc74 (the salon with the flip charts) and fe14495c (the
 * house across the pond), used on no other page so far.
 */
export const leczenieHazarduDefaults: IntentPageContent = {
  path: "/leczenie-hazardu",
  // Talks about the stay: shows the pre-Christmas note (content/promo.ts).
  stayPromo: true,
  metaTitle: "Leczenie hazardu pod Warszawą — prywatny ośrodek | Insieme",
  metaDescription:
    "Leczenie uzależnienia od hazardu: po czym je poznać, na czym polega terapia i gdzie szukać pomocy. Minimum 4 tygodnie terapii stacjonarnej pod Warszawą.",
  breadcrumbHome: "Strona główna",
  breadcrumbLabel: "Leczenie hazardu",

  intro: {
    title: "Leczenie uzależnienia od hazardu w prywatnym ośrodku pod Warszawą",
    lead: [
      // W, K1
      "Uzależnienie od hazardu jest chorobą, tak jak uzależnienie od alkoholu czy narkotyków. Światowa Organizacja Zdrowia zalicza je do zaburzeń związanych z zachowaniami nałogowymi. Dotyczy gier, w których wynik zależy od przypadku, a stawką są pieniądze — w punktach, w salonach gier i w internecie.",
      // I
      "Wyjaśniamy, po czym poznać, że granie wymknęło się spod kontroli, na czym polega leczenie i jak wygląda terapia w ośrodku Insieme w Magdalence pod Warszawą.",
    ],
    summaryTitle: "W skrócie",
    summary: [
      // I, K2
      "Podstawą leczenia jest psychoterapia uzależnień, grupowa i indywidualna. Detoks nie jest potrzebny, chyba że oprócz grania jest też alkohol, narkotyki albo leki.",
      // I (FAQ, homepage row)
      "W Insieme osoby uzależnione od hazardu są w jednej grupie z osobami uzależnionymi od alkoholu, narkotyków i leków. Pracujemy nad tym, jaką funkcję pełni granie, i nad odzyskaniem kontroli.",
      // P
      "Pobyt trwa minimum 4 tygodnie, z noclegiem, wyżywieniem i całodobową opieką; cenę podamy w rozmowie telefonicznej. Potem proponujemy terapię ambulatoryjną.",
      // N, T
      "Bezpłatnie i bez skierowania hazard leczą poradnie leczenia uzależnień na NFZ. Telefon zaufania dla osób z uzależnieniami behawioralnymi: 801 889 880, codziennie 17–22.",
    ],
    // Gallery 3096fc74 (Insieme14), Dec 22, 2026.
    image: {
      src: "https://pub-7cd457c9efba4cce91cde88695676368.r2.dev/gallery/2026/3096fc74-22d2-4a79-8a7a-b755c83e419f-full.jpg",
      alt: "Salon ośrodka z narożną sofą, fotelami i tablicami do zajęć, z oknami na las",
      caption: "Salon ośrodka w Magdalence, z tablicami do zajęć grupowych.",
    },
  },

  explain: {
    id: "objawy",
    meta: "Rozpoznanie",
    title: "Kiedy granie staje się uzależnieniem",
    intro: [
      // K3, M
      "Na pieniądze gra prawie co trzecia osoba w Polsce w wieku od 15 lat, w większości bez szkody dla siebie. Problem zaczyna się wtedy, gdy gra przestaje być rozrywką: służy rozładowaniu napięcia, ucieczce od kłopotów albo odegraniu się.",
      // K3
      "Prawie wszyscy grający uważają, że nie mają problemu z hazardem. Według badania CBOS dla KCPU z 2024 r. co dziesiąty gracz może nie wiedzieć, że wchodzi na ścieżkę ryzyka. Dlatego warto znać konkretne sygnały:",
    ],
    pointsTitle: "Objawy uzależnienia",
    points: [
      {
        title: "Myślenie o grze",
        // M (DSM: preoccupation)
        body: "Wracasz myślami do wygranych, planujesz kolejną grę, zastanawiasz się, skąd wziąć na nią pieniądze.",
      },
      {
        title: "Coraz wyższe stawki",
        // M (DSM: tolerance)
        body: "Żeby poczuć to samo napięcie, stawiasz coraz więcej albo grasz coraz częściej.",
      },
      {
        title: "Odgrywanie się",
        // M, K1
        body: "Po przegranej wracasz do gry, żeby odzyskać pieniądze. Przekonanie, że „zaraz się odegrasz”, każe grać dalej.",
      },
      {
        title: "Nieudane próby przerwania",
        // M (DSM)
        body: "Postanawiasz ograniczyć granie albo przestać, ale się nie udaje. Przy próbach pojawia się niepokój i rozdrażnienie.",
      },
      {
        title: "Ukrywanie i pożyczanie",
        // M, K1
        body: "Okłamujesz bliskich, ile grasz i ile tracisz. Pożyczasz pieniądze, żeby spłacić długi albo grać dalej.",
      },
      {
        title: "Gra mimo szkód",
        // R, W
        body: "Grasz dalej, choć tracisz pieniądze, zaufanie bliskich albo pracę. Gra staje się ważniejsza niż inne sprawy.",
      },
    ],
    closing: [
      // W, R
      "Nie musisz rozpoznawać u siebie wszystkich sześciu objawów. Klasyfikacja ICD-11 Światowej Organizacji Zdrowia (kod 6C50) opisuje to zaburzenie trzema cechami: utratą kontroli nad graniem, grą ważniejszą niż inne sprawy i graniem mimo szkód. Diagnozę stawia specjalista.",
      // M (Lie-Bet)
      "Na początek pomagają dwa pytania: czy czujesz potrzebę stawiania coraz większych kwot i czy zdarzyło ci się skłamać innym, jak ważna jest dla ciebie gra? Jedno „tak” to powód, by porozmawiać ze specjalistą.",
    ],
  },

  steps: {
    id: "leczenie",
    label: "Metody leczenia",
    title: "Z czego składa się leczenie",
    lead: [
      // K2, I
      "Leczenie hazardu ma te same etapy co leczenie innych uzależnień, ale zwykle bez detoksu: nie ma substancji, którą trzeba odstawić. Ważną częścią są za to pieniądze, długi i relacje z bliskimi.",
    ],
    steps: [
      {
        title: "Diagnoza i kwalifikacja",
        // M, K2
        body: "Rozmowa ze specjalistą i konsultacja psychiatryczna pozwalają ocenić, w co i jak długo grasz, jakie są szkody i długi oraz czy towarzyszy temu picie, branie, depresja albo lęk. Za zgodą pacjenta w diagnozie pomaga też rozmowa z bliskimi.",
      },
      {
        title: "Psychoterapia uzależnień",
        // I, K2, R
        body: "Praca grupowa i indywidualna pomaga zrozumieć, jaką funkcję pełni granie, rozpoznać myśli, które je podtrzymują (np. „mam większe szanse niż inni”, „zaraz się odegram”), radzić sobie z chęcią gry i przygotować się na sytuacje ryzyka.",
      },
      {
        title: "Leczenie współistniejących problemów",
        // K2, R
        body: "Ponad połowa osób uzależnionych od hazardu nadużywa też substancji, a wiele ma nasilone objawy depresji i lęku. Wtedy leczy się także je, czasem z pomocą leków przepisanych przez psychiatrę.",
      },
      {
        title: "Kontynuacja i grupy wsparcia",
        // I, K2
        body: "Po terapii stacjonarnej dalsza praca ambulatoryjna pomaga utrwalać zmiany. Wsparciem mogą być mityngi Anonimowych Hazardzistów, które działają podobnie jak AA, najlepiej równolegle z terapią.",
      },
    ],
    // K2 (Habrat), R
    note: "Celem leczenia jest często całkowite zaprzestanie gry: kontrolowane granie bywa trudne do utrzymania, podobnie jak przy uzależnieniu od alkoholu czy narkotyków.",
    link: { label: "Zobacz program terapii", href: "/program" },
  },

  statement: {
    id: "pieniadze",
    label: "Pieniądze",
    // M, K1
    statement: "W hazardzie nie ma substancji do odstawienia. Ograniczyć trzeba dostęp do pieniędzy i do gry.",
    body: [
      // M
      "Przy hazardzie rolę substancji odgrywają pieniądze. Dlatego na czas leczenia i po nim warto zmienić to, co ułatwia powrót do gry.",
      // K1
      "Poradnik Krajowego Biura ds. Przeciwdziałania Narkomanii (dziś Krajowe Centrum Przeciwdziałania Uzależnieniom) radzi m.in.:",
    ],
    points: [
      {
        title: "Pieniądze",
        // K1
        body: "Noś przy sobie niewielką gotówkę, zostawiaj karty w domu, a zarządzanie pieniędzmi na jakiś czas powierz zaufanej osobie.",
      },
      {
        title: "Miejsca i dostęp",
        // K1, R
        body: "Unikaj miejsc i osób związanych z graniem. Przy grze w internecie zablokuj dostęp do stron i aplikacji hazardowych.",
      },
      {
        title: "Długi",
        // K1
        body: "Porozmawiaj z bankiem albo pożyczkodawcą o rozłożeniu spłaty, zamiast próbować odegrać straty.",
      },
    ],
    // T (manual table)
    closing:
      "Jeśli pojawiają się myśli samobójcze, nie zostawaj z nimi w pojedynkę. W sytuacji zagrożenia życia zadzwoń pod 112. Bezpłatnie i całą dobę możesz też zadzwonić pod 116 123 albo 800 70 2222.",
  },

  cards: {
    id: "gry",
    label: "Gry",
    title: "Od jakich gier można się uzależnić",
    // K1, K3
    lead: "Hazard to gry, w których wynik zależy od przypadku, a stawką są pieniądze. Według badania CBOS dla KCPU z 2024 r. Polacy najczęściej grają w gry liczbowe, zdrapki, loterie SMS-owe i na automatach.",
    cards: [
      {
        title: "Zakłady bukmacherskie",
        // K1
        body: "Zakłady na wyniki meczów i innych wydarzeń, w punktach przyjmowania zakładów i w internecie.",
      },
      {
        title: "Automaty i kasyna",
        // K1, K3
        body: "W salonach gier, kasynach i w internecie. Osoby z objawami uzależnienia ponad pięć razy częściej niż grający bezpiecznie grają też w darmowe wersje „demo” kasyn internetowych.",
      },
      {
        title: "Loterie i gry liczbowe",
        // K3
        body: "Najpopularniejsze gry na pieniądze w Polsce: w gry liczbowe gra ok. 21% osób w wieku od 15 lat, w zdrapki ok. 16%. Większość grających robi to bezpiecznie, ale u części gra przestaje być rozrywką.",
      },
      {
        title: "Hazard razem z alkoholem lub lekami",
        // K2, I
        body: "Jeśli oprócz grania pijesz, bierzesz narkotyki albo leki uspokajające, powiedz o tym w pierwszej rozmowie. Wtedy lekarz ocenia, czy przed terapią potrzebny jest detoks.",
      },
    ],
    // K3
    note: "Według badania dla KCPU hazard patologiczny uprawia w Polsce ok. 35 tys. osób, o 30% więcej niż pięć lat wcześniej. Najbardziej zagrożeni są młodzi mężczyźni do 24. roku życia.",
  },

  feature: {
    id: "w-insieme",
    label: "W Insieme",
    title: "Jak wygląda leczenie hazardu w Insieme",
    body: [
      // I, P
      "Leczenie rozpoczynamy od rozmowy telefonicznej i wstępnej kwalifikacji. Następnie pacjent spotyka się z lekarzem psychiatrą, który ocenia jego stan zdrowia i to, czy przed terapią potrzebny jest detoks — przy samym hazardzie zwykle nie jest.",
      // I, P
      "Przez minimum 4 tygodnie pacjent uczestniczy w intensywnej terapii stacjonarnej w kameralnej grupie, razem z osobami uzależnionymi od alkoholu, narkotyków i leków. Zasady korzystania z telefonu przy hazardzie ustalamy indywidualnie. Po pobycie proponujemy kontynuację leczenia ambulatoryjnego.",
    ],
    // Gallery fe14495c (Insieme1), Dec 22, 2026.
    image: {
      src: "https://pub-7cd457c9efba4cce91cde88695676368.r2.dev/gallery/2026/fe14495c-a2af-47dd-a957-0d36bbb290af-full.jpg",
      alt: "Dom ośrodka w Magdalence widziany przez drzewa ogrodu, z oczkiem wodnym na pierwszym planie",
    },
    facts: [
      { value: "28 dni", label: "Minimum stacjonarnie" },
      { value: "8–12", label: "Osób w grupie" },
      { value: "10–12 mies.", label: "Program ambulatoryjny" },
      { value: "Psychiatra", label: "Kwalifikacja" },
    ],
    link: { label: "Zobacz program terapii", href: "/program" },
  },

  proof: {
    id: "zespol-i-opinie",
    label: "Zespół i opinie",
    title: "Kto prowadzi leczenie",
    // I (team bios)
    lead: "Do programu kwalifikuje lekarz psychiatra, a każdy pacjent ma swojego terapeutę prowadzącego. W zespole są specjaliści, którzy pracują zarówno z uzależnieniami od substancji, jak i z uzależnieniami behawioralnymi.",
    teamIds: [
      "8c5ca7dd-82e8-40ab-9737-47e42441a612", // Szymon Korzeniowski, lekarz psychiatra
      "73d3768a-ba95-433e-a4e1-06287ad5a07f", // Sylwia Niemirowska, specjalista psychoterapii uzależnień
    ],
    link: { label: "Poznaj cały zespół", href: "/zespol" },
  },

  faq: {
    label: "Pytania",
    title: "Pytania o leczenie hazardu",
    lead: "Odpowiedzi na pytania, które słyszymy najczęściej. Jeśli nie ma tu Twojego — zadzwoń.",
    // Shown once the „hazard” category has published questions.
    category: "hazard",
  },
  related: {
    label: "Czytaj dalej",
    title: "Powiązane tematy",
    linkLabel: "Czytaj",
    links: [
      {
        title: "Dla rodziny",
        body: "Co możesz zrobić, gdy uzależniona jest bliska osoba — także wtedy, gdy nie chce się leczyć.",
        href: "/dla-rodziny",
      },
      {
        title: "Terapia weekendowa",
        body: "Terapia w weekendy w centrum Warszawy, także przy uzależnieniu od hazardu. Rusza w lutym 2027 r.",
        href: "/cennik/terapia-weekendowa",
      },
      {
        title: "Cennik",
        body: "Co obejmuje pobyt w Insieme i ile kosztują konsultacje przed leczeniem.",
        href: "/cennik",
      },
    ],
  },
  call: {
    title: "Porozmawiaj o swojej sytuacji",
    body: "Rozmowa jest bezpłatna, nie wymaga podawania nazwiska i nie zobowiązuje do przyjazdu.",
    ctaLabel: "Zadzwoń",
  },
};
