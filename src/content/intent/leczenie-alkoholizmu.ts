import { NFZ_ARTICLE_HREF } from "@/content/artykul-nfz";

/** Article A1, published Nov 3, 2026 (`src/content/artykul-wszywka.ts`). */
const WSZYWKA_ARTICLE_HREF = "/porady/wszywka-alkoholowa-esperal";

import type { IntentPageContent } from "./types";

/**
 * /leczenie-alkoholizmu — the hub of the alcohol topic cluster (SEO strategy
 * §3.5). Intent: "leczenie alkoholizmu prywatnie", "odwyk Warszawa", "czy to
 * już uzależnienie", "esperal".
 *
 * Deliberately not a retelling of /program: the programme gets the feature
 * slot and a link. The rest is what /program does not cover — how dependence
 * is recognised, what treatment is made of in general, medication, choosing a
 * place.
 *
 * ⚠️ Placeholder copy. Needs a therapist's read, the doctor's read of the
 * medication band, and the lawyer's (art. 14) before launch. Photos are the
 * site's placeholders.
 */
export const leczenieAlkoholizmuDefaults: IntentPageContent = {
  path: "/leczenie-alkoholizmu",
  // Talks about the stay: shows the pre-Christmas note (content/promo.ts).
  stayPromo: true,
  metaTitle: "Odwyk alkoholowy pod Warszawą — prywatny ośrodek | Insieme",
  metaDescription:
    "Odwyk alkoholowy w Magdalence pod Warszawą: 4 tygodnie terapii stacjonarnej z noclegiem, wyżywieniem i całodobową opieką. Konsultacja od 250 zł.",
  breadcrumbHome: "Strona główna",
  breadcrumbLabel: "Leczenie alkoholizmu",

  intro: {
    title: "Prywatny ośrodek leczenia alkoholizmu pod Warszawą",
    lead: [
      "Uzależnienie od alkoholu to choroba, a nie brak silnej woli. Ma swoje objawy, przebieg i metody leczenia — podstawą jest psychoterapia uzależnień, czasem wspierana leczeniem farmakologicznym.",
      "Wyjaśniamy, po czym poznać, że picie przestało być wyborem, z czego składa się leczenie, jak wygląda odwyk alkoholowy w ośrodku pod Warszawą i o co zapytać, zanim wybierzesz miejsce terapii.",
    ],
    summaryTitle: "W skrócie",
    summary: [
      "Uzależnienie rozpoznaje lekarz lub terapeuta na podstawie kryteriów diagnostycznych, a nie liczby wypitych butelek.",
      "Podstawą leczenia jest psychoterapia uzależnień. Leki mogą ją wspierać, ale jej nie zastępują.",
      "Jeśli odstawienie alkoholu grozi powikłaniami, leczenie zaczyna się od detoksu pod opieką lekarza.",
    ],
    // The new photo series (Insieme7–12, 24, 25, IMG_0381), Dec 9, 2026: the
    // owner asked for the therapy room on every subpage instead of the old shots.
    image: {
      src: "https://pub-7cd457c9efba4cce91cde88695676368.r2.dev/gallery/2026/9ad766c4-2fb1-4f6f-a637-08437e2e5721-full.jpg",
      alt: "Sala terapeutyczna z fotelami ustawionymi w krąg przy dużych oknach, w głębi kominek i część wypoczynkowa",
      caption: "Salon, w którym codziennie spotyka się grupa terapeutyczna.",
    },
  },

  explain: {
    id: "objawy",
    meta: "Rozpoznanie",
    title: "Kiedy picie staje się uzależnieniem",
    intro: [
      "Granica rzadko jest wyraźna. Wiele osób przez lata pije „jak wszyscy”, a zmiana przychodzi stopniowo — alkohol z czegoś, po co się sięga, staje się czymś, bez czego trudno funkcjonować.",
      "Lekarze i terapeuci korzystają z kryteriów diagnostycznych. O uzależnieniu mówi się, gdy w ciągu ostatniego roku przez dłuższy czas występowały co najmniej trzy z sześciu objawów wymienionych obok.",
    ],
    pointsTitle: "Objawy uzależnienia",
    points: [
      {
        title: "Silna potrzeba picia",
        body: "Głód alkoholowy: przymus, napięcie, myśli, które wracają do picia.",
      },
      {
        title: "Utrata kontroli",
        body: "Trudno przewidzieć, kiedy picie się zacznie, ile go będzie i kiedy się skończy.",
      },
      {
        title: "Objawy odstawienia",
        body: "Drżenie rąk, poty, niepokój i bezsenność po przerwaniu picia — oraz sięganie po alkohol, żeby je złagodzić.",
      },
      {
        title: "Zmiana tolerancji",
        body: "Żeby poczuć ten sam efekt, potrzeba coraz więcej alkoholu.",
      },
      {
        title: "Zaniedbywanie innych spraw",
        body: "Coraz więcej czasu zajmuje picie i dochodzenie do siebie. Zainteresowania, obowiązki i relacje schodzą na dalszy plan.",
      },
      {
        title: "Picie mimo szkód",
        body: "Alkohol szkodzi zdrowiu, pracy lub rodzinie, a picie trwa, choć te skutki są widoczne.",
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
      "Nie każdy potrzebuje wszystkich etapów — od czego zacząć, zależy od stanu zdrowia, przebiegu picia i sytuacji życiowej. Najważniejsza jest terapia: to w niej zmienia się sposób reagowania na emocje i radzenia sobie z głodem alkoholowym.",
    ],
    steps: [
      {
        title: "Diagnoza i kwalifikacja",
        body: "Rozmowa z lekarzem i terapeutą: jak długo i jak intensywnie trwa picie, czy były objawy odstawienia, jakie są choroby współistniejące i przyjmowane leki.",
      },
      {
        title: "Detoks, jeśli jest potrzebny",
        body: "Bezpieczne przejście przez odstawienie pod opieką medyczną. Detoks przygotowuje do leczenia, ale nim nie jest.",
      },
      {
        title: "Psychoterapia uzależnień",
        body: "Praca grupowa i indywidualna prowadzona przez specjalistów psychoterapii uzależnień — trzon leczenia, w trybie stacjonarnym albo ambulatoryjnym.",
      },
      {
        title: "Kontynuacja i zapobieganie nawrotom",
        body: "Po intensywnym etapie leczenie trwa dalej: terapia ambulatoryjna, grupy wsparcia, plan na sytuacje ryzyka.",
      },
    ],
    link: { label: "Kiedy potrzebny jest detoks", href: "/detoks-i-kwalifikacja" },
  },

  statement: {
    id: "leki",
    label: "Esperal i leki",
    statement:
      "Leki mogą być pomocne jako część planu leczenia. Same w sobie nie są planem.",
    // The implant left the market in autumn 2026 (MZ replies to interpellations
    // 18953 and 19628); the article in WSZYWKA_ARTICLE_HREF carries the sources.
    body: [
      "Wiele rodzin zaczyna od pytania o wszywkę. Od jesieni 2026 r. implantu z disulfiramem (potocznie Esperalu) nie ma jednak w Polsce w obrocie, a według Ministerstwa Zdrowia nie da się go też sprowadzić z zagranicy. Dostępne pozostają tabletki z disulfiramem, na receptę.",
      "Disulfiram nie zmniejsza głodu alkoholowego. Sprawia, że picie po jego przyjęciu wywołuje silne, nieprzyjemne i potencjalnie groźne objawy — działa więc odstraszająco, dopóki ktoś sam chce go stosować.",
    ],
    points: [
      {
        title: "Nie leczy uzależnienia",
        body: "Nie zmienia przyczyn picia ani sposobu radzenia sobie z emocjami. Bez terapii problem zwykle wraca, gdy działanie leku mija.",
      },
      {
        title: "Wymaga badania i zgody",
        body: "Decyzję podejmuje lekarz po badaniu, a pacjent musi wiedzieć, co przyjmuje. Podawanie leku bez wiedzy osoby pijącej jest niebezpieczne.",
      },
      {
        title: "Są też inne leki",
        body: "Naltrekson i akamprozat mogą pomagać utrzymać abstynencję, a nalmefen ograniczyć picie. Ich dobór zależy od stanu zdrowia i zawsze należy do lekarza.",
      },
    ],
    closing:
      "Jeśli osoba z wszywką albo przyjmująca disulfiram wypiła alkohol i ma duszność, ból w klatce piersiowej lub traci przytomność, dzwoń pod 112.",
  },

  cards: {
    id: "wybor-osrodka",
    label: "Wybór miejsca",
    title: "Jak wybrać ośrodek leczenia uzależnień",
    lead: "Różnice między ośrodkami nie zawsze widać na pierwszy rzut oka. Pięć pytań pomaga je porównać — niezależnie od tego, czy wybierasz leczenie prywatne, czy w ramach NFZ.",
    cards: [
      {
        title: "Kto i na jakiej podstawie leczy?",
        body: "Sprawdź wpis placówki w rejestrze RPWDL i zapytaj, czy terapię prowadzą certyfikowani specjaliści psychoterapii uzależnień.",
      },
      {
        title: "Jak wygląda kwalifikacja?",
        body: "Czy przed przyjęciem rozmawia z Tobą lekarz i co się dzieje, jeśli potrzebny jest detoks.",
      },
      {
        title: "Ile trwa pobyt i jaka jest grupa?",
        body: "Długość programu, liczba osób w grupie i liczba sesji indywidualnych mówią więcej niż opis wnętrz.",
      },
      {
        title: "Co po wyjściu?",
        body: "Najtrudniejsze bywają pierwsze miesiące w domu. Zapytaj o dalszą terapię i o wsparcie dla rodziny.",
      },
      {
        title: "Co obejmuje cena?",
        body: "Poproś o konkretną kwotę przed przyjazdem i zapytaj, co jest w niej zawarte, a co płatne osobno.",
      },
    ],
    link: { label: "Leczenie bezpłatne — odwyk na NFZ", href: NFZ_ARTICLE_HREF },
  },

  feature: {
    id: "w-insieme",
    label: "W Insieme",
    title: "Jak leczymy uzależnienie od alkoholu w Insieme",
    body: [
      "Leczenie zaczyna się od rozmowy telefonicznej i kwalifikacji przez lekarza psychiatrę. Jeśli potrzebny jest detoks, pomagamy go zorganizować na współpracującym prywatnym oddziale.",
      "Potem przez minimum 4 tygodnie pracujesz w małej grupie w Magdalence pod Warszawą, a po powrocie do domu kontynuujesz terapię w programie ambulatoryjnym.",
    ],
    image: {
      src: "https://pub-7cd457c9efba4cce91cde88695676368.r2.dev/gallery/2026/be21f0f0-6f32-42ef-b385-12bb140697a3-full.jpg",
      alt: "Rozmowa w dwóch żółtych fotelach w jednym z pokoi ośrodka",
    },
    facts: [
      { value: "28 dni", label: "Minimum stacjonarnie" },
      { value: "8–12", label: "Osób w grupie" },
      { value: "10–12 mies.", label: "Program ambulatoryjny" },
      { value: "Psychiatra", label: "Kwalifikacja" },
    ],
    link: { label: "Zobacz program terapii", href: "/program" },
  },

  faq: {
    label: "Pytania",
    title: "Pytania o leczenie alkoholizmu",
    lead: "Odpowiedzi na pytania, które słyszymy najczęściej. Jeśli nie ma tu Twojego — zadzwoń.",
    category: "alkohol",
  },
  related: {
    label: "Czytaj dalej",
    title: "Powiązane tematy",
    linkLabel: "Czytaj",
    // Four at most (CMS limit). /detoks-i-kwalifikacja gave its card to the
    // Esperal article: the steps band above already links to it. „Dla rodziny”
    // gave its card to /cennik on Dec 30, 2026: the footer links it on every
    // page, and the price list had no link from this page.
    links: [
      {
        title: "Wszywka (Esperal) niedostępna",
        body: "Dlaczego implantu z disulfiramem nie ma w aptekach, czy wróci i co zamiast niego.",
        href: WSZYWKA_ARTICLE_HREF,
      },
      {
        title: "Cennik",
        body: "Co obejmuje cena pobytu, ile kosztują konsultacje i terapia po pobycie.",
        href: "/cennik",
      },
      {
        title: "Odwyk na NFZ",
        body: "Skierowanie, czas oczekiwania i różnice wobec leczenia prywatnego.",
        href: NFZ_ARTICLE_HREF,
      },
      {
        title: "Leczenie narkomanii",
        body: "Uzależnienie od narkotyków, dopalaczy i leków — objawy, detoks i terapia.",
        href: "/leczenie-narkomanii",
      },
    ],
  },
  call: {
    title: "Porozmawiaj o swojej sytuacji",
    body: "Rozmowa jest bezpłatna, nie wymaga podawania nazwiska i nie zobowiązuje do przyjazdu.",
    ctaLabel: "Zadzwoń",
  },
};
