import { NFZ_ARTICLE_HREF } from "@/content/artykul-nfz";

import type { IntentPageContent } from "./types";

/**
 * /leczenie-narkomanii — the drug topic's hub, pulled forward from phase 2
 * (docs/SEO_LAUNCH_PLAN.md §4.1) because the old site ranked for "odwyk
 * narkotykowy" and `/odwyk-narkotykowy/` 308s here. Intent: "odwyk narkotykowy
 * Warszawa", "leczenie narkomanii prywatnie", "ośrodek dla narkomanów".
 *
 * Built from the old page (cognitive-behavioural therapy, help with
 * co-occurring depression and anxiety, comfort and calm) and the alcohol
 * page's structure. Keeps "odwyk narkotykowy" in the title and lead: it is
 * the phrase people search for, even though "leczenie" reads better.
 *
 * ⚠️ Placeholder copy. Needs a therapist's read, the doctor's read of the
 * detox and medication lines, and the lawyer's (art. 14) before launch.
 * Photos are the site's placeholders.
 *
 * Dec 8, 2026 (SEO rebuild, the user's picks): three optional sections after
 * „W Insieme” — the call-to-admission timeline (the owner's times: admission
 * the same or the next week, detox 3 days then straight to therapy),
 * „Ile kosztuje odwyk narkotykowy” with an NFZ comparison for DRUG treatment
 * (figures from the published NFZ article: NFZ data for Mazowieckie,
 * October 2026), and review totals with two team cards. Only facts already on
 * the site or confirmed by the owner.
 *
 * The owner's answers (Dec 8, 2026): adults only; no admission in active
 * psychosis (hospital first); no fixed number of clean days, the doctor
 * decides; detox lasts 3 days at least for alcohol and can take weeks for
 * opioids and tranquillisers. The detailed answers are FAQ rows („narkotyki”).
 *
 * The panel copy is the source for intro … feature: the client rewrote much of
 * it there, and on Dec 8, 2026 a dozen passages were reworded in the owner's
 * voice from her answers („co do zasady”, „ostatnie zdanie ma lekarz”, „nie
 * dzielimy grup według substancji”, „im bardziej jest «w ośrodku»…”). The
 * defaults below for those sections are the older seed.
 */
export const leczenieNarkomaniiDefaults: IntentPageContent = {
  path: "/leczenie-narkomanii",
  // States the 18 000 zł price: shows the pre-Christmas note (content/promo.ts).
  stayPromo: true,
  metaTitle: "Odwyk narkotykowy pod Warszawą — prywatny ośrodek | Insieme",
  metaDescription:
    "Odwyk narkotykowy pod Warszawą: minimum 4 tygodnie terapii stacjonarnej za 18 000 zł, bez skierowania, przyjęcie zwykle w tym samym albo kolejnym tygodniu. Konsultacja od 250 zł.",
  breadcrumbHome: "Strona główna",
  breadcrumbLabel: "Leczenie narkomanii",

  intro: {
    title: "Odwyk narkotykowy w prywatnym ośrodku pod Warszawą",
    lead: [
      "Przyznanie przed sobą, że potrzebujesz pomocy, to ogromny krok. Uzależnienie od narkotyków jest chorobą — ma swoje objawy, przebieg i metody leczenia, a podstawą jest psychoterapia uzależnień.",
      "Wyjaśniamy, po czym poznać uzależnienie, od czego zaczyna się leczenie i jak wygląda odwyk narkotykowy w ośrodku Insieme w Magdalence pod Warszawą.",
    ],
    summaryTitle: "W skrócie",
    summary: [
      "Uzależnienie rozpoznaje lekarz lub terapeuta na podstawie objawów, a nie rodzaju czy ilości przyjmowanej substancji.",
      "Podstawą leczenia jest psychoterapia uzależnień, w Insieme prowadzona w nurcie poznawczo-behawioralnym.",
      "Przy niektórych substancjach odstawienie wymaga opieki lekarza — wtedy leczenie zaczyna się od detoksu.",
      "Często razem z uzależnieniem leczy się też depresję i lęk, które mu towarzyszą.",
    ],
    // The new photo series (Insieme7–12, 24, 25, IMG_0381), Dec 9, 2026: the
    // owner asked for the therapy room on every subpage instead of the old shots.
    image: {
      src: "https://pub-7cd457c9efba4cce91cde88695676368.r2.dev/gallery/2026/465c1b32-f3a1-4c10-9a29-c442b5b7825a-full.jpg",
      alt: "Fotele ustawione w krąg w sali terapeutycznej, tablice do zajęć i przeszklone drzwi do ogrodu",
      caption: "Salon, w którym codziennie spotyka się grupa terapeutyczna.",
    },
  },

  explain: {
    id: "objawy",
    meta: "Rozpoznanie",
    title: "Kiedy branie staje się uzależnieniem",
    intro: [
      "Wiele osób zaczyna od „okazjonalnie” — na imprezie, żeby się skupić, odprężyć albo zasnąć. Zmiana przychodzi stopniowo: substancja z czegoś, po co się sięga, staje się czymś, bez czego trudno funkcjonować.",
      "Kryteria są te same dla marihuany, stymulantów, opioidów, dopalaczy i leków. O uzależnieniu mówi się, gdy w ciągu ostatniego roku przez dłuższy czas występowały co najmniej trzy z objawów wymienionych obok.",
    ],
    pointsTitle: "Objawy uzależnienia",
    points: [
      {
        title: "Silna potrzeba brania",
        body: "Głód substancji: przymus, napięcie, myśli, które wracają do kolejnej dawki.",
      },
      {
        title: "Utrata kontroli",
        body: "Trudno przewidzieć, kiedy branie się zacznie, ile go będzie i kiedy się skończy.",
      },
      {
        title: "Objawy odstawienia",
        body: "Niepokój, rozdrażnienie, bezsenność, spadek nastroju albo objawy fizyczne po przerwaniu — i sięganie po substancję, żeby je złagodzić.",
      },
      {
        title: "Zmiana tolerancji",
        body: "Żeby poczuć ten sam efekt, potrzeba coraz więcej albo coraz częściej.",
      },
      {
        title: "Zaniedbywanie innych spraw",
        body: "Coraz więcej czasu zajmuje zdobywanie, branie i dochodzenie do siebie. Praca, nauka i relacje schodzą na dalszy plan.",
      },
      {
        title: "Branie mimo szkód",
        body: "Substancja szkodzi zdrowiu, psychice, pracy lub rodzinie, a branie trwa, choć te skutki są widoczne.",
      },
    ],
    closing: [
      "Nie musisz samodzielnie stawiać sobie diagnozy. Test przesiewowy pomoże ocenić ryzyko, a rozmowa ze specjalistą — ustalić, co się dzieje.",
    ],
    link: { label: "Wypełnij test przesiewowy", href: "/testy" },
  },

  steps: {
    id: "leczenie",
    label: "Metody leczenia",
    title: "Z czego składa się leczenie",
    lead: [
      "Od czego zacząć, zależy od substancji, czasu i sposobu przyjmowania, stanu zdrowia i sytuacji życiowej. Najważniejsza jest terapia: to w niej zmienia się sposób reagowania na emocje, stres i głód substancji.",
    ],
    steps: [
      {
        title: "Diagnoza i kwalifikacja",
        body: "Rozmowa z lekarzem i terapeutą: jakie substancje, jak długo i jak często, czy były objawy odstawienia, jakie są choroby współistniejące i przyjmowane leki.",
      },
      {
        title: "Detoks, jeśli jest potrzebny",
        body: "Bezpieczne przejście przez odstawienie pod opieką medyczną — szczególnie przy opioidach i lekach uspokajających. Detoks przygotowuje do leczenia, ale nim nie jest.",
      },
      {
        title: "Psychoterapia uzależnień",
        body: "Praca grupowa i indywidualna w nurcie poznawczo-behawioralnym, prowadzona przez specjalistów psychoterapii uzależnień — trzon leczenia.",
      },
      {
        title: "Kontynuacja i zapobieganie nawrotom",
        body: "Po intensywnym etapie leczenie trwa dalej: terapia ambulatoryjna, grupy wsparcia, plan na sytuacje ryzyka i powrót do pracy lub nauki.",
      },
    ],
    link: { label: "Kiedy potrzebny jest detoks", href: "/detoks-i-kwalifikacja" },
  },

  statement: {
    id: "podwojna-diagnoza",
    label: "Depresja i lęk",
    statement:
      "Uzależnienie rzadko przychodzi samo. Leczymy je razem z tym, co mu towarzyszy.",
    body: [
      "U wielu osób uzależnionych od narkotyków występują też zaburzenia depresyjne lub lękowe. Czasem były wcześniej i substancja miała je łagodzić, czasem pojawiły się w wyniku brania.",
      "Jeśli leczy się tylko jedno, drugie często pociąga za sobą nawrót. Dlatego w kwalifikacji bierze udział lekarz psychiatra, a terapia obejmuje oba problemy.",
    ],
    points: [
      {
        title: "Ocena psychiatryczna",
        body: "Przed przyjęciem lekarz ocenia stan psychiczny i ustala, czy potrzebne jest leczenie farmakologiczne.",
      },
      {
        title: "Jedna terapia, dwa problemy",
        body: "W terapii uczysz się rozpoznawać, kiedy napięcie, smutek czy lęk popychają do brania, i radzić sobie z nimi inaczej.",
      },
      {
        title: "Leki tylko od lekarza",
        body: "Nie odstawiaj ani nie zmieniaj leków na własną rękę. Powiedz o nich w pierwszej rozmowie.",
      },
    ],
  },

  cards: {
    id: "substancje",
    label: "Substancje",
    title: "Z jakimi uzależnieniami się do nas zgłaszają",
    lead: "Mechanizm uzależnienia jest podobny niezależnie od substancji, ale różni się przebieg odstawienia i to, na co zwraca uwagę lekarz w kwalifikacji.",
    cards: [
      {
        title: "Marihuana",
        body: "Często bagatelizowana. Przy codziennym paleniu odstawienie daje rozdrażnienie, bezsenność i spadek nastroju.",
      },
      {
        title: "Stymulanty",
        body: "Amfetamina, kokaina, mefedron. Po odstawieniu częsty jest głęboki spadek nastroju i energii, który wymaga uwagi.",
      },
      {
        title: "Opioidy",
        body: "Odstawienie jest trudne fizycznie i zwykle wymaga detoksu pod opieką lekarza przed rozpoczęciem terapii.",
      },
      {
        title: "Dopalacze",
        body: "Skład bywa nieznany, a działanie nieprzewidywalne. W kwalifikacji ważne jest, co i jak długo było przyjmowane.",
      },
      {
        title: "Leki uspokajające i nasenne",
        body: "Benzodiazepiny i podobne leki odstawia się stopniowo, według planu lekarza — nigdy z dnia na dzień.",
      },
    ],
    link: { label: "Leczenie bezpłatne — odwyk na NFZ", href: NFZ_ARTICLE_HREF },
  },

  feature: {
    id: "w-insieme",
    label: "W Insieme",
    title: "Jak wygląda odwyk narkotykowy w Insieme",
    body: [
      "Leczenie zaczyna się od rozmowy telefonicznej i kwalifikacji przez lekarza psychiatrę. Jeśli potrzebny jest detoks, pomagamy go zorganizować na współpracującym prywatnym oddziale albo wskazujemy oddział detoksykacyjny w szpitalu.",
      "Potem przez minimum 4 tygodnie pracujesz w małej grupie w Magdalence pod Warszawą — w spokoju, z dala od miejsc i ludzi związanych z braniem — a po powrocie do domu kontynuujesz terapię w programie ambulatoryjnym.",
    ],
    image: {
      src: "https://pub-7cd457c9efba4cce91cde88695676368.r2.dev/gallery/2026/227de675-f3ac-4896-b116-aee051933f78-full.jpg",
      alt: "Rozmowa w żółtych fotelach w jednym z pokoi ośrodka",
    },
    facts: [
      { value: "28 dni", label: "Minimum stacjonarnie" },
      { value: "8–12", label: "Osób w grupie" },
      { value: "10–12 mies.", label: "Program ambulatoryjny" },
      { value: "Psychiatra", label: "Kwalifikacja" },
    ],
    link: { label: "Zobacz program terapii", href: "/program" },
  },

  timeline: {
    id: "od-telefonu-do-przyjecia",
    label: "Terminy",
    title: "Od telefonu do przyjęcia",
    lead: [
      "Tak zwykle wygląda droga od pierwszej rozmowy do pierwszego dnia terapii. Co do zasady nie ma jednej ścieżki dla wszystkich: kolejność i terminy ustalamy w rozmowie, a w sprawach zdrowia ostatnie zdanie ma lekarz.",
    ],
    steps: [
      {
        title: "Telefon",
        when: "dziś",
        body: "Opowiesz, co i jak długo bierzesz i czy były wcześniejsze próby leczenia. Nie potrzebujesz skierowania i nie musisz podawać nazwiska.",
      },
      {
        title: "Konsultacja wstępna u psychiatry",
        when: "przed przyjęciem",
        body: "Lekarz ocenia stan zdrowia, ryzyko powikłań odstawienia i to, czy przed terapią potrzebny jest detoks. Konsultacja kosztuje 450 zł; jeśli pobyt zacznie się w ciągu 14 dni, wliczamy ją w jego cenę.",
      },
      {
        title: "Detoks, jeśli jest potrzebny",
        when: "od kilku dni do kilku tygodni",
        body: "Gdy odstawienie wymaga opieki lekarza, pomagamy zorganizować detoks w placówce partnera albo wskazujemy oddział detoksykacyjny w szpitalu. Przy narkotykach i lekach uspokajających trwa zwykle dłużej niż przy alkoholu, czasem kilka tygodni: zależy od substancji, dawek, czasu brania i stanu zdrowia. Po nim zaczynasz terapię.",
      },
      {
        title: "Przyjęcie do ośrodka",
        when: "zwykle w tym samym albo w kolejnym tygodniu",
        body: "Przyjeżdżasz do Magdalenki i zaczynasz terapię stacjonarną, która trwa minimum 4 tygodnie. Termin ustalamy w pierwszej rozmowie; jeśli potrzebny jest detoks, przyjmujemy cię zaraz po nim.",
      },
    ],
    note: "Warunkiem rozpoczęcia terapii jest kilkudniowy lub dłuższy okres bez substancji, zależnie od tego, co było brane. Leczymy wyłącznie osoby pełnoletnie i nie przyjmujemy osób w aktywnej psychozie: wtedy pierwszym krokiem jest leczenie szpitalne.",
    link: { label: "Kroki i koszty przed przyjęciem", href: "/cennik/program-stacjonarny#przed-przyjeciem" },
  },

  koszt: {
    id: "koszt",
    eyebrow: "Koszt",
    title: "Ile kosztuje odwyk narkotykowy",
    lead: "Pierwsza rozmowa nic nie kosztuje. Cena leczenia zależy od formy, którą dobieramy wspólnie: od terapii weekendowej po pobyt w ośrodku (minimum 4 tygodnie).",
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
        price: "10–18 tys. zł",
        priceNote: "zależnie od formy leczenia",
        body: "Pobyt w ośrodku trwa minimum 4 tygodnie, a 4 tygodnie kosztują 18 000 zł z noclegiem, wyżywieniem i całodobową opieką. Terapia weekendowa w centrum Warszawy to 10 000 zł miesięcznie (start w lutym 2027 r.). Detoks, jeśli jest potrzebny, jest płatny osobno.",
        link: { label: "Formy leczenia i ceny", href: "/cennik#leczenie" },
      },
    ],
    compareTitle: "Odwyk narkotykowy na NFZ i w Insieme",
    compare: [
      { label: "Skierowanie", nfz: "do poradni nie, na oddział tak", insieme: "nie jest potrzebne" },
      {
        label: "Czas oczekiwania",
        nfz: "w poradniach do ok. 3,5 tygodnia, na oddziałach terapii do 5 tygodni",
        insieme: "przyjęcie zwykle w tym samym albo w kolejnym tygodniu",
      },
      {
        label: "Detoks",
        nfz: "osobny oddział; w Warszawie średnio 5 tygodni czekania",
        insieme: "u partnera albo w szpitalu; czas zależy od substancji",
      },
      {
        label: "Długość leczenia",
        nfz: "zależnie od oddziału; ośrodki rehabilitacyjne często wiele miesięcy",
        insieme: "minimum 4 tygodnie w ośrodku, potem terapia ambulatoryjna",
      },
      { label: "Koszt", nfz: "bezpłatnie", insieme: "18 000 zł za 4 tygodnie w ośrodku" },
    ],
    compareNote:
      "Kolejki według danych NFZ dla województwa mazowieckiego za październik 2026 r.; ośrodki rehabilitacyjne w większości przyjmują bez kolejki. Obie ścieżki opierają się na psychoterapii uzależnień.",
    nfzLink: { label: "Odwyk narkotykowy na NFZ", href: `${NFZ_ARTICLE_HREF}#odwyk-narkotykowy-na-nfz` },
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
    title: "Pytania o leczenie narkomanii",
    lead: "Odpowiedzi na pytania, które słyszymy najczęściej. Jeśli nie ma tu Twojego — zadzwoń.",
    category: "narkotyki",
  },
  related: {
    label: "Czytaj dalej",
    title: "Powiązane tematy",
    linkLabel: "Czytaj",
    links: [
      {
        title: "Detoks i kwalifikacja",
        body: "Kiedy przed terapią potrzebny jest detoks i jak wygląda kwalifikacja lekarska.",
        href: "/detoks-i-kwalifikacja",
      },
      {
        title: "Dla rodziny",
        body: "Co możesz zrobić, gdy bierze ktoś bliski — także wtedy, gdy nie chce się leczyć.",
        href: "/dla-rodziny",
      },
      {
        title: "Jak pomóc osobie uzależnionej",
        body: "Dlaczego niektóre formy pomocy oddalają decyzję o leczeniu i co działa zamiast nich.",
        href: "/porady/jak-pomoc-osobie-uzaleznionej",
      },
    ],
  },
  call: {
    title: "Porozmawiaj o swojej sytuacji",
    body: "Rozmowa jest bezpłatna, nie wymaga podawania nazwiska i nie zobowiązuje do przyjazdu.",
    ctaLabel: "Zadzwoń",
  },
};
