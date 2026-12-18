import { NFZ_ARTICLE_HREF } from "@/content/artykul-nfz";

import type { IntentPageContent } from "./types";

/**
 * /leczenie-lekomanii — medication dependence (3.12.2026). Search Console had
 * "leczenie lekomanii warszawa", "(prywatny) ośrodek leczenia lekomanii
 * warszawa" and "detoks lekowy / od benzodiazepin nfz" at positions 3–12 with
 * no page behind them (≈400 impressions in 36 days).
 *
 * Nothing here is new copy. Every line comes from one of these, reworded:
 *   O  the owner's answer, 3.12.2026: psychotherapy is much the same as for
 *      other substances; with medicines a detox comes first far more often;
 *      they cannot be stopped overnight or without a doctor; a patient on a
 *      reduction is on detox, so not sober; therapy starts once the medicines
 *      are stopped and the withdrawal syndrome, often very hard, is over.
 *   N  the live /leczenie-narkomanii (CMS, published 12.10.2026): structure,
 *      symptoms, steps, the Insieme feature and the call.
 *   D  the live /detoks-i-kwalifikacja (CMS, 14.11.2026) and the detoks FAQ:
 *      no detox on site, a partner clinic, benzodiazepines under a doctor, the
 *      NFZ ward at ul. Nowowiejska 27 (NFZ data, October 2026), the 112 line.
 *   W  the owner's comments (Dec 9, 2026): for detox from medicines we point
 *      people to hospital detox wards; she knows no private unit that does it
 *      properly, because detox from medicines is hard and demanding. The page
 *      no longer says the partner clinic handles it.
 *   H  the homepage row "Uzależnienie od leków" (centre's copy, 14.11.2026):
 *      sedatives, sleeping pills and painkillers.
 *   S1 mp.pl, lek. Weronika Rybicka, „Nadużywanie i uzależnienie od leków
 *      uspokajających i nasennych”, 06.08.2021 — drug names, the 4-week rule,
 *      ICD criteria, onset 1–2 days (alprazolam) to a dozen days (diazepam),
 *      gradual reduction under a doctor, switching to a long-acting drug,
 *      higher risk with alcohol, the combination's danger, stopping is not
 *      the end of the dependence.
 *      https://www.mp.pl/pacjent/psychiatria/uzaleznienia/277116,naduzywanie-i-uzaleznienie-od-lekow-uspokajajacych-i-nasennych
 *   S2 ChPL Xanax 0,25 mg (Rejestr Produktów Leczniczych, id 7200), pkt 4.2
 *      i 4.4 — at most 2–4 weeks, risk grows with dose and time, dependence
 *      also at therapeutic doses, gradual reduction, withdrawal symptoms.
 *      https://rejestry.ezdrowie.gov.pl/api/rpl/medicinal-products/7200/characteristic
 *   S3 mp.pl, J. Wojteczek, „To nie fentanyl stanowi w Polsce zagrożenie”,
 *      25.03.2025 (prof. Marcin Wojnar, WUM) — tramadol and oxycodone,
 *      tolerance builds fast, patients take more and more often.
 *      https://www.mp.pl/pacjent/psychiatria/aktualnosci/376101,to-nie-fentanyl-stanowi-w-polsce-zagrozenie
 *
 *   P  the owner, 3.12.2026: the stay (and its price, given on the phone
 *      since Dec 18) is the same for medication dependence; the figures are /cennik's (ok. 160 godzin, nocleg,
 *      wyżywienie, całodobowa opieka).
 *
 * Photos are the site's placeholders, as on the other intent pages.
 */
export const leczenieLekomaniiDefaults: IntentPageContent = {
  path: "/leczenie-lekomanii",
  // Talks about the stay: shows the pre-Christmas note (content/promo.ts).
  stayPromo: true,
  metaTitle: "Leczenie lekomanii pod Warszawą — prywatny ośrodek | Insieme",
  metaDescription:
    "Leczenie uzależnienia od leków uspokajających, nasennych i przeciwbólowych: detoks pod opieką lekarza, potem 4 tygodnie terapii stacjonarnej pod Warszawą.",
  breadcrumbHome: "Strona główna",
  breadcrumbLabel: "Leczenie lekomanii",

  intro: {
    title: "Leczenie lekomanii w prywatnym ośrodku pod Warszawą",
    lead: [
      // N (lead), H, S3
      "Uzależnienie od leków, potocznie lekomania, jest chorobą — tak jak uzależnienie od alkoholu czy narkotyków. Dotyczy przede wszystkim leków uspokajających, nasennych i opioidowych leków przeciwbólowych, a podstawą leczenia jest psychoterapia uzależnień.",
      // N (lead), O
      "Wyjaśniamy, po czym poznać uzależnienie od leków, dlaczego leczenie zwykle zaczyna się od detoksu i jak wygląda terapia w ośrodku Insieme w Magdalence pod Warszawą.",
    ],
    summaryTitle: "W skrócie",
    summary: [
      // O, N
      "W psychoterapii leczenie lekomanii niewiele różni się od leczenia innych uzależnień od substancji. Podstawą jest psychoterapia uzależnień, grupowa i indywidualna.",
      // O
      "Przy lekach dużo częściej niż przy innych substancjach przed terapią potrzebny jest detoks. Leków nie odstawia się z dnia na dzień ani bez kontroli lekarza.",
      // O
      "Terapię zaczyna się zwykle wtedy, gdy pacjent nie przyjmuje już leków i nie jest w zespole odstawiennym, który po lekach bywa bardzo dotkliwy.",
      // D, W, P
      "Insieme nie prowadzi detoksu na miejscu. Na detoks od leków wskazujemy szpitalne oddziały detoksykacyjne. Potem są 4 tygodnie terapii stacjonarnej z noclegiem, wyżywieniem i całodobową opieką; cenę podamy w rozmowie telefonicznej.",
    ],
    // Gallery photo 4db53ac6 (also on the homepage), Dec 9, 2026.
    image: {
      src: "https://pub-7cd457c9efba4cce91cde88695676368.r2.dev/gallery/2026/e4598c34-20ed-41a5-8ed0-df3259f23de8-full.jpg",
      alt: "Sala terapeutyczna z fotelami ustawionymi w krąg, tablicami do zajęć i oknami na ogród",
      caption: "Salon, w którym codziennie spotyka się grupa terapeutyczna.",
    },
  },

  explain: {
    id: "objawy",
    meta: "Rozpoznanie",
    title: "Kiedy przyjmowanie leków staje się uzależnieniem",
    intro: [
      // S2, S1
      "Leki uspokajające i nasenne zwykle przepisuje lekarz — na lęk, niepokój albo bezsenność. Według ich charakterystyk stosuje się je jak najkrócej, maksymalnie 2–4 tygodnie, bo ryzyko uzależnienia rośnie z dawką i czasem leczenia. Uzależnienie może się rozwinąć także przy dawkach zaleconych przez lekarza.",
      // N, S1
      "Kryteria są te same co przy alkoholu i narkotykach. O uzależnieniu mówi się, gdy w ciągu ostatniego roku przez dłuższy czas występowały co najmniej trzy z objawów wymienionych obok.",
    ],
    pointsTitle: "Objawy uzależnienia",
    points: [
      {
        title: "Silna potrzeba przyjmowania",
        body: "Odczuwasz silny głód lub przymus sięgnięcia po lek, któremu trudno się oprzeć.",
      },
      {
        title: "Utrata kontroli",
        body: "Masz trudność z decydowaniem, kiedy wziąć lek, ile go przyjąć i kiedy przestać, mimo wcześniejszych postanowień.",
      },
      {
        title: "Objawy odstawienia",
        body: "Po zmniejszeniu dawki albo odstawieniu leku pojawiają się dolegliwości, np. niepokój, drażliwość, bezsenność czy ból głowy. Kolejna dawka je łagodzi.",
      },
      {
        title: "Wzrost tolerancji",
        body: "Ta sama dawka działa słabiej, więc sięgasz po lek częściej albo zwiększasz dawkę.",
      },
      {
        title: "Zaniedbywanie innych spraw",
        body: "Coraz więcej czasu zajmuje Ci zdobywanie i przyjmowanie leków oraz dochodzenie do siebie. Zainteresowania i inne ważne sprawy schodzą na dalszy plan.",
      },
      {
        title: "Przyjmowanie mimo szkód",
        body: "Przyjmujesz lek dalej, choć widzisz jego negatywny wpływ na zdrowie, pamięć i codzienne życie.",
      },
    ],
    closing: [
      "Nie musisz rozpoznawać u siebie wszystkich sześciu objawów. W klasyfikacji ICD-10 wystąpienie co najmniej trzech w określonym czasie może wskazywać na uzależnienie. Diagnozę stawia specjalista.",
    ],
    link: { label: "Wypełnij test przesiewowy", href: "/testy" },
  },

  steps: {
    id: "leczenie",
    label: "Metody leczenia",
    title: "Z czego składa się leczenie",
    lead: [
      // O, N
      "Leczenie lekomanii obejmuje te same etapy co leczenie innych uzależnień. Różnica polega na tym, że przy lekach dużo częściej przed terapią potrzebny jest detoks: leków nie można odstawić z dnia na dzień ani bez kontroli lekarza.",
    ],
    steps: [
      {
        title: "Diagnoza i kwalifikacja",
        // N
        body: "Rozmowa ze specjalistą i konsultacja psychiatryczna pozwalają ocenić, jakie leki i w jakich dawkach są przyjmowane, od jak dawna, jaki jest stan zdrowia i czy przed terapią potrzebny jest detoks.",
      },
      {
        title: "Detoks pod opieką lekarza",
        // S1, W
        body: "Lekarz stopniowo zmniejsza dawki, dopasowując tempo do stanu pacjenta. Czasem najpierw zamienia lek krótko działający na długo działający. Taki detoks jest trudny i wymagający, dlatego wskazujemy szpitalne oddziały detoksykacyjne.",
      },
      {
        title: "Psychoterapia uzależnień",
        // O, N
        body: "Zaczyna się, gdy pacjent nie przyjmuje już leków i nie jest w zespole odstawiennym. Praca grupowa i indywidualna pomaga rozpoznać mechanizmy uzależnienia, radzić sobie z głodem i zmieniać utrwalone zachowania.",
      },
      {
        title: "Kontynuacja i zapobieganie nawrotom",
        // N
        body: "Po terapii stacjonarnej dalsza praca ambulatoryjna pomaga utrwalać zmiany, radzić sobie z wyzwalaczami i ograniczać ryzyko powrotu do przyjmowania leków.",
      },
    ],
    // S1
    note: "Samo odstawienie leków nie kończy uzależnienia. Dlatego po detoksie potrzebna jest terapia.",
    link: { label: "Kiedy potrzebny jest detoks", href: "/detoks-i-kwalifikacja" },
  },

  statement: {
    id: "najpierw-detoks",
    label: "Najpierw detoks",
    // O
    statement:
      "Pacjent na redukcji dawek to pacjent na detoksie. Terapię zaczynamy, gdy leki są już odstawione.",
    body: [
      // O
      "Leków uspokajających i nasennych nie odstawia się z dnia na dzień ani bez kontroli lekarza. Dopóki dawki są zmniejszane, pacjent jest na detoksie, czyli nie jest trzeźwy.",
      // O
      "Dlatego psychoterapię zaczyna się najczęściej wtedy, gdy pacjent nie przyjmuje już leków i minął zespół odstawienny. Po lekach bywa on bardzo dotkliwy.",
    ],
    points: [
      {
        title: "Objawy odstawienia",
        // S2
        body: "Według charakterystyki leku mogą to być m.in. ból głowy, bóle mięśni, skrajny lęk, napięcie, niepokój, dezorientacja i drażliwość, a w niektórych przypadkach omamy lub napady padaczki.",
      },
      {
        title: "Kiedy się pojawiają",
        // S1
        body: "Po lekach krótko działających, np. alprazolamie, zwykle po 1–2 dniach. Po długo działających, np. diazepamie, nawet po kilkunastu dniach.",
      },
      {
        title: "Tylko pod kontrolą lekarza",
        // D (statement)
        body: "Nagłe odstawienie niektórych leków, zwłaszcza benzodiazepin, może wywołać poważne objawy. Dlatego ich odstawianie powinno odbywać się pod kontrolą lekarza.",
      },
    ],
    // D (statement closing)
    closing:
      "W przypadku drgawek, zaburzeń świadomości lub nasilonych objawów odstawiennych konieczna jest pilna pomoc medyczna — w sytuacji zagrożenia życia zadzwoń pod numer 112.",
  },

  cards: {
    id: "leki",
    label: "Leki",
    title: "Od jakich leków można się uzależnić",
    // N (cards lead)
    lead: "Mechanizm uzależnienia jest podobny jak przy innych substancjach, ale różni się przebieg odstawienia i to, na co zwraca uwagę lekarz w kwalifikacji.",
    cards: [
      {
        title: "Leki uspokajające",
        // S1, N (card)
        body: "Benzodiazepiny, np. alprazolam, bromazepam, lorazepam, diazepam. Odstawia się je stopniowo, według planu lekarza — nigdy z dnia na dzień.",
      },
      {
        title: "Leki nasenne",
        // S1
        body: "Tzw. zetki: zolpidem, zopiklon, zaleplon. Działają podobnie do benzodiazepin. Je także odstawia się stopniowo i pod kontrolą lekarza.",
      },
      {
        title: "Opioidowe leki przeciwbólowe",
        // S3, N (opioid card)
        body: "Np. tramadol i oksykodon. Organizm szybko wytwarza na nie tolerancję. Odstawienie zwykle wymaga detoksu pod opieką lekarza przed rozpoczęciem terapii.",
      },
      {
        title: "Leki razem z alkoholem",
        // S1, FAQ narkotyki ("Biorę kilka substancji naraz")
        body: "U osób uzależnionych od alkoholu ryzyko uzależnienia od leków uspokajających jest większe, a łączenie obu może grozić nawet śpiączką. Powiedz o wszystkim w pierwszej rozmowie.",
      },
    ],
    // D (NFZ cards)
    note: "Na NFZ detoks od leków prowadzą oddziały detoksykacji od substancji psychoaktywnych, w Warszawie m.in. przy ul. Nowowiejskiej 27. Według danych NFZ w październiku 2026 czekało tam 70 osób, średnio 35 dni.",
    link: { label: "Leczenie bezpłatne — odwyk na NFZ", href: NFZ_ARTICLE_HREF },
  },

  feature: {
    id: "w-insieme",
    label: "W Insieme",
    title: "Jak wygląda leczenie lekomanii w Insieme",
    body: [
      // N (feature), W
      "Leczenie rozpoczynamy od rozmowy telefonicznej i wstępnej kwalifikacji. Następnie pacjent spotyka się z lekarzem psychiatrą, który ocenia jego stan zdrowia, przyjmowane leki i to, czy przed terapią potrzebny jest detoks. Jeśli tak, wskazujemy szpitalny oddział detoksykacyjny: detoks od leków jest trudny i wymagający. Po jego zakończeniu ustalamy termin przyjęcia do Insieme.",
      // N (feature), P
      "Po detoksie przez minimum 4 tygodnie pacjent uczestniczy w intensywnej terapii stacjonarnej w kameralnej grupie. Po zakończeniu pobytu proponujemy kontynuację leczenia ambulatoryjnego.",
    ],
    image: {
      src: "https://pub-7cd457c9efba4cce91cde88695676368.r2.dev/gallery/2026/aaea1051-a31b-46d9-bdf4-6cd24bf0cb25-full.jpg",
      alt: "Sala terapeutyczna z fotelami w kręgu, tablicami do zajęć i wyjściem do ogrodu",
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
    title: "Pytania o detoks i odstawianie leków",
    lead: "Odpowiedzi na pytania, które słyszymy najczęściej. Jeśli nie ma tu Twojego — zadzwoń.",
    // The detox questions already cover sedatives and sleeping pills. The two
    // about alcohol detox are left out (Dec 9, 2026, the owner's comment):
    // „Ile trwa detoks alkoholowy?” and „Ile kosztuje detoks alkoholowy?”.
    category: "detoks",
    exclude: ["f4411ae1-b511-4a31-ab2a-1d47c29cc5cb", "61a861cc-26b9-497c-9c83-c6cff9c85e6c"],
  },
  related: {
    label: "Czytaj dalej",
    title: "Powiązane tematy",
    linkLabel: "Czytaj",
    links: [
      {
        title: "Detoks i kwalifikacja",
        body: "Kiedy przed terapią potrzebny jest detoks i gdzie go zrobić — prywatnie i na NFZ.",
        href: "/detoks-i-kwalifikacja",
      },
      {
        title: "Cennik",
        body: "Ile kosztuje pobyt w Insieme, co obejmuje cena i konsultacje przed leczeniem.",
        href: "/cennik",
      },
      {
        title: "Dla rodziny",
        body: "Co możesz zrobić, gdy leki przyjmuje ktoś bliski — także wtedy, gdy nie chce się leczyć.",
        href: "/dla-rodziny",
      },
    ],
  },
  call: {
    title: "Porozmawiaj o swojej sytuacji",
    body: "Rozmowa jest bezpłatna, nie wymaga podawania nazwiska i nie zobowiązuje do przyjazdu.",
    ctaLabel: "Zadzwoń",
  },
};
