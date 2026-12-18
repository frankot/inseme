/**
 * Every offer, with its price, in one place: /cennik shows each as a short
 * card and /cennik/<slug> gives each its own page (Dec 8, 2026, at the user's
 * request: a simple price list, details one click away).
 *
 * Where the text comes from:
 *  - stationary programme, the two consultations, the psychiatric
 *    consultation, detox, Rodzina PLUS, extending the stay, medicines, the
 *    deposit: the wording that was live on /cennik (client-approved prices:
 *    the cost article, Nov 11, and the client's consultation offer, Nov 25
 *    and 27, 2026);
 *  - outpatient therapy: the owner's price (Dec 5, 2026), the length unified
 *    to 10–12 months, the user's answer that people treated elsewhere can
 *    join after a qualifying conversation, and the owner's own wording from
 *    the „Co po wyjściu z ośrodka?” article;
 *  - the day ward: the programme author's description (Dec 9, 2026),
 *    condensed at the user's request: 12 weekends, 8 + 8 hours, 192 hours, a
 *    psychotherapist of one's own, who it is for, the team. Kept from the
 *    client's earlier text (Dec 8) and the user's answers: the start „w lutym
 *    2027” with the date depending on sign-ups, first come first served, a
 *    free qualifying conversation. Its price is given on the phone (Dec 18,
 *    see `OfferPrice`). Left out: the programme's
 *    own name from that text, its closing slogans and its list of advantages
 *    (art. 14: informing, not advertising). The owner's comments (Dec 9,
 *    2026): it is „Terapia weekendowa”, not „oddział dzienny” (the address
 *    moved from /cennik/oddzial-dzienny, see next.config.ts); the sessions are
 *    in therapy rooms in central Warsaw, not in Magdalenka; and the page leads
 *    with what it is an alternative to: the standard (NFZ) day ward, Monday
 *    to Friday, which takes a person out of work and daily life. The author's
 *    „zwykle sześć miesięcy” for that day ward was dropped: no source;
 *  - detox and the qualifying consultation: the live /detoks-i-kwalifikacja
 *    page and the old payment block. The qualifying consultation
 *    („Konsultacja wstępna”) is still booked only after a phone call, as the
 *    client asked.
 *  - consultations renamed Dec 8, 2026 (the user's call): the 250 zł one is
 *    „Konsultacja u psychoterapeuty”, the 450 zł qualifying one before
 *    admission is „Konsultacja wstępna”, and „Konsultacja u psychiatry” is a
 *    separate 450 zł visit not tied to admission, not credited towards a stay,
 *    on site or online. The old /cennik/konsultacja-psychiatryczna redirects
 *    to /cennik/konsultacja-wstepna (next.config.ts).
 *
 * The anchors (`anchor`) are the ids the old one-page /cennik used, so links
 * like /cennik#konsultacja-dla-bliskich still land on the right card.
 */

export type OfferLink = { label: string; href: string };

/** One tariff line: what, the amount on the right, one sentence under it. */
export type PriceItem = {
  title: string;
  amount?: string;
  amountUnit?: string;
  /** Instead of an amount, e.g. „pacjent wykupuje sam”. */
  noAmount?: string;
  body: string;
  link?: OfferLink;
};

export type OfferSection =
  | { kind: "text"; id?: string; title: string; paragraphs: string[]; links?: OfferLink[] }
  | { kind: "points"; id?: string; title: string; lead?: string; items: { title: string; body: string }[] }
  | { kind: "prices"; id?: string; title: string; lead?: string; items: PriceItem[]; note?: string }
  | {
      kind: "table";
      id?: string;
      title: string;
      lead?: string;
      columns: [string, string];
      rows: { label: string; values: [string, string] }[];
      note?: string;
    };

export type OfferGroup = "leczenie" | "konsultacje" | "inne";

/**
 * An offer's price: an amount, or „Zapytaj o cenę” and the phone number.
 * The stationary programme and the weekend therapy are priced on the phone
 * since Dec 18, 2026 (the owner's e-mail: callers who already know the
 * price do not call, and the call is where Insieme is strongest). No amount
 * of either, nor anything that gives one away (a deposit in złoty, a price
 * per hour, a range ending at it), goes on the site, in the page data or in
 * a meta description. The consultations, outpatient therapy, detox and
 * Rodzina PLUS keep their amounts. `note` says where the price is given.
 */
export type OfferPrice =
  | { amount: string; unit?: string; note?: string }
  | { onCall: true; note: string };

export type Offer = {
  slug: string;
  group: OfferGroup;
  /** The old /cennik anchor, kept on the card. */
  anchor: string;
  /** On the card and in the breadcrumb. */
  name: string;
  /** A short note over the card, e.g. the start date of a new programme. */
  badge?: string;
  price: OfferPrice;
  /** One line on the /cennik card. */
  short: string;
  metaTitle: string;
  metaDescription: string;
  /** The page's h1. */
  title: string;
  lead: string;
  facts: { label: string; value: string }[];
  includesTitle: string;
  includes: string[];
  includesNote?: string;
  sections: OfferSection[];
  booking: {
    title: string;
    body: string;
    /** The callback form's placement: how the inbox tells requests apart. */
    placement: string;
    formHeading?: string;
    formText?: string;
    /** The form button, when „Poproś o telefon” is the wrong word. */
    submitLabel?: string;
  };
  related: string[];
};

const MAGDALENKA = "ośrodek Insieme, Świerkowa 13, Magdalenka pod Warszawą";

export const OFFERS: readonly Offer[] = [
  {
    slug: "program-stacjonarny",
    group: "leczenie",
    anchor: "terapia",
    name: "Program stacjonarny",
    price: {
      onCall: true,
      note: "Podamy ją w rozmowie, razem z najbliższym wolnym terminem przyjęcia.",
    },
    short: "Ok. 160 godzin terapii, nocleg, wyżywienie i opieka zespołu przez całą dobę.",
    metaTitle: "Program stacjonarny: minimum 4 tygodnie w ośrodku | Insieme",
    metaDescription:
      "Minimum 4 tygodnie terapii uzależnień w ośrodku pod Warszawą: ok. 160 godzin terapii, nocleg, wyżywienie i całodobowa opieka. Cenę podamy przez telefon.",
    title: "Program stacjonarny: minimum 4 tygodnie terapii w ośrodku pod Warszawą",
    lead: "Cztery tygodnie intensywnej terapii uzależnienia w Magdalence pod Warszawą, z noclegiem, wyżywieniem i opieką zespołu przez całą dobę. Po pobycie leczenie można kontynuować w terapii ambulatoryjnej.",
    facts: [
      { label: "Czas trwania", value: "minimum 4 tygodnie" },
      { label: "Terapia", value: "ok. 160 godzin" },
      { label: "Miejsce", value: MAGDALENKA },
      { label: "Skierowanie", value: "nie jest potrzebne" },
    ],
    includesTitle: "W cenie pobytu",
    includes: [
      "ok. 160 godzin terapii: grupa, psychoedukacja i warsztaty od poniedziałku do soboty, w niedzielę w mniejszym wymiarze",
      "terapeuta prowadzący i co najmniej jedna 50-minutowa sesja indywidualna w tygodniu, a w razie potrzeby sesje interwencyjne",
      "konsultacje u lekarza psychiatry w trakcie pobytu, gdy są potrzebne",
      "całodobowa opieka zespołu terapeutycznego",
      "zakwaterowanie przez 4 tygodnie i pełne wyżywienie",
      "konsultacja z terapeutą dla rodziny lub bliskich",
      "zwolnienie lekarskie, zaświadczenie o leczeniu i pisemne podsumowanie terapii z zaleceniami",
      "sauna, siłownia, ogród i leśne otoczenie",
    ],
    includesNote:
      "Pokoje są najczęściej trzyosobowe i przestronne. To świadomy wybór: wspólne mieszkanie jest częścią terapii i daje uczestnikom wzajemne wsparcie. Dlatego cena wynika z programu, a nie ze standardu pokoju.",
    sections: [
      {
        kind: "prices",
        id: "przed-przyjeciem",
        title: "Przed przyjęciem",
        lead: "Nie każdy przechodzi przez wszystkie kroki. Kolejność ustalamy w pierwszej rozmowie.",
        items: [
          {
            title: "Rozmowa telefoniczna",
            noAmount: "bezpłatnie",
            body: "Opowiemy, jak przebiega program, podamy najbliższy wolny termin i powiemy, czy przed przyjęciem potrzebne są dodatkowe kroki.",
          },
          {
            title: "Konsultacja wstępna u psychiatry",
            amount: "450 zł",
            body: "Lekarz ocenia, czy program jest dla pacjenta odpowiedni i czy przed przyjęciem potrzebny jest detoks. Jeśli pobyt zacznie się w ciągu 14 dni od konsultacji, 450 zł wliczamy w jego cenę.",
            link: { label: "Więcej o konsultacji wstępnej", href: "/cennik/konsultacja-wstepna" },
          },
          {
            title: "Detoks, jeśli jest potrzebny",
            amount: "ok. 4 500 zł",
            amountUnit: "za 3 doby",
            body: "Krok opcjonalny, przed programem. Nie prowadzimy go w Insieme: pomagamy go zorganizować we współpracującej placówce, która ustala jego zakres i koszt, albo wskazujemy oddział detoksykacyjny w szpitalu.",
            link: { label: "Więcej o detoksie", href: "/cennik/detoks" },
          },
          {
            title: "Zadatek",
            noAmount: "połowa ceny",
            body: "Rezerwuje termin przyjęcia. Pozostałą kwotę rozliczamy zgodnie z ustaleniami przed rozpoczęciem terapii.",
          },
        ],
        note: "W ośrodku prywatnym szybki termin przyjęcia jest często najważniejszą różnicą wobec kilkutygodniowego czekania na NFZ. Zadatek zabezpiecza ten termin dla konkretnego pacjenta, a gdy terapia się zaczyna, jest po prostu częścią ceny. Zasady zwrotu, także gdy pobyt kończy się wcześniej, przedstawiamy przed rezerwacją.",
      },
      {
        kind: "table",
        title: "Miesiąc w ośrodku a miesiąc terapii w gabinecie",
        lead: "W prywatnym gabinecie jedna sesja z psychoterapeutą uzależnień kosztuje zwykle 250–300 zł. Przy jednym spotkaniu w tygodniu to około 4 godziny terapii w miesiącu.",
        columns: ["Gabinet, raz w tygodniu", "Insieme, 4 tygodnie"],
        rows: [
          { label: "Godziny terapii", values: ["ok. 4", "ok. 160"] },
          { label: "Nocleg i wyżywienie", values: ["—", "w cenie"] },
          { label: "Terapeuci poza sesjami", values: ["—", "przez całą dobę"] },
        ],
        note: "To nie znaczy, że terapia w gabinecie jest gorsza. To inna intensywność, dobrana do innej sytuacji, a po pobycie w ośrodku zwykle następny krok.",
      },
      {
        kind: "points",
        title: "Za co płacisz",
        lead: "Część ceny to sam pobyt: miesiąc zakwaterowania z pełnym wyżywieniem. Drugą częścią jest praca zespołu, w dużej mierze niewidoczna dla pacjenta, choć to od niej zależy jakość terapii.",
        items: [
          {
            title: "Zespół przez całą dobę",
            body: "Terapeuci są w ośrodku także poza zajęciami: przy posiłkach, w czasie wolnym i wieczorem. Gdy dzieje się coś trudnego, mogą od razu zareagować, bez czekania na kolejne zajęcia.",
          },
          {
            title: "Terapeuta prowadzący",
            body: "Jedna osoba odpowiada za cały proces pacjenta: zbiera obserwacje zespołu, wyznacza cele, sprawdza postępy i zmienia plan, gdy trzeba. Ta praca trwa także między sesjami.",
          },
          {
            title: "Kwalifikacje i superwizja",
            body: "Terapię prowadzą specjaliści psychoterapii uzależnień i instruktorzy terapii uzależnień z certyfikatem albo w trakcie szkolenia. Zespół regularnie omawia każdego pacjenta, a zewnętrzny superwizor sprawdza, czy terapia idzie we właściwym kierunku.",
          },
          {
            title: "Kameralna grupa",
            body: "W małej grupie każdy pacjent dostaje więcej uwagi. Koszt pracy zespołu rozkłada się wtedy na mniej osób, co widać w cenie.",
          },
        ],
      },
      {
        kind: "prices",
        id: "rodzina-plus",
        title: "Rozszerzenie dla rodziny",
        items: [
          {
            title: "Rodzina PLUS",
            amount: "1 000 zł",
            body: "Rozszerzone wsparcie dla bliskich osoby, która jest w programie. Jedna konsultacja z terapeutą dla rodziny jest już w cenie pobytu.",
          },
        ],
      },
      {
        kind: "prices",
        title: "Co jest płatne osobno",
        items: [
          {
            title: "Przedłużenie pobytu",
            noAmount: "koszt podajemy wcześniej",
            body: "Jeśli przebieg terapii wskaże, że warto zostać dłużej, decydujemy o tym wspólnie z pacjentem.",
          },
          {
            title: "Leki",
            noAmount: "pacjent wykupuje sam",
            body: "Leki zalecone przez psychiatrę i świadczenia medyczne spoza programu.",
          },
        ],
      },
      {
        kind: "text",
        id: "po-pobycie",
        title: "Po pobycie",
        paragraphs: [
          "Minimum 4 tygodnie w ośrodku to pierwszy, intensywny etap leczenia. Jego naturalną kontynuacją jest terapia ambulatoryjna: spotkania w grupie raz w tygodniu i sesje indywidualne, zwykle przez 10–12 miesięcy.",
        ],
        links: [
          { label: "Terapia ambulatoryjna", href: "/cennik/terapia-ambulatoryjna" },
          { label: "Jak wygląda program terapii", href: "/program" },
        ],
      },
    ],
    booking: {
      title: "Zanim podejmiesz decyzję, poznasz wszystkie koszty.",
      body: "W pierwszej rozmowie podamy cenę i najbliższy wolny termin przyjęcia albo konsultacji, opowiemy, jak przebiega program, i powiemy, czy przed przyjęciem potrzebne są dodatkowe kroki, na przykład detoks. Nie potrzebujesz skierowania, a gdy jest wolne miejsce, przyjęcie bywa możliwe nawet następnego dnia.",
      placement: "cennik-program-stacjonarny",
    },
    related: ["terapia-ambulatoryjna", "terapia-weekendowa", "konsultacja-u-psychoterapeuty"],
  },
  {
    slug: "terapia-weekendowa",
    group: "leczenie",
    anchor: "terapia-weekendowa",
    name: "Terapia weekendowa",
    badge: "Start: luty 2027",
    price: { onCall: true, note: "Podamy ją w bezpłatnej rozmowie kwalifikacyjnej." },
    short: "12 weekendów, 192 godziny terapii w centrum Warszawy: zajęcia w soboty i niedziele przez około 3 miesiące. Rusza w lutym 2027 r.",
    metaTitle: "Terapia weekendowa uzależnień w centrum Warszawy | Insieme",
    metaDescription:
      "Weekendowa terapia uzależnień w centrum Warszawy: 12 weekendów, 192 godziny terapii bez przerywania pracy. Start w lutym 2027 r. Cenę podamy przez telefon.",
    title: "Weekendowa terapia uzależnień w centrum Warszawy",
    lead: "Intensywne leczenie uzależnień w 12 weekendowych zjazdach: 8 godzin zajęć w sobotę i 8 w niedzielę. To alternatywa dla oddziału dziennego od poniedziałku do piątku: w tygodniu dalej pracujesz, uczysz się i zajmujesz bliskimi.",
    facts: [
      { label: "Czas trwania", value: "12 weekendów, około 3 miesiące" },
      { label: "Zajęcia", value: "soboty i niedziele, po 8 godzin, od rana do popołudnia" },
      { label: "Łącznie", value: "24 dni terapeutyczne, 192 godziny zajęć" },
      { label: "Miejsce", value: "gabinety terapeutyczne w centrum Warszawy" },
      { label: "Start", value: "luty 2027 r." },
      { label: "Kwalifikacja", value: "bezpłatna rozmowa kwalifikacyjna" },
    ],
    includesTitle: "Co obejmuje program",
    includes: [
      "psychoterapia grupowa w kameralnych grupach: mechanizmy i psychologiczna funkcja nałogu, głód, emocje, wstyd i poczucie winy, relacje, zapobieganie nawrotom",
      "stały psychoterapeuta prowadzący przez cały program: czuwa nad przebiegiem leczenia i pomaga omówić to, co dzieje się w grupie i w codziennym życiu",
      "psychoedukacja: wiedza o uzależnieniu, sytuacjach ryzyka i regulacji emocji",
      "konsultacja psychiatryczna w razie wskazań klinicznych",
      "indywidualny plan dalszego zdrowienia na zakończenie programu",
      "przerwy między blokami zajęć, kawa, herbata, woda i drobny poczęstunek podczas każdego zjazdu",
    ],
    includesNote:
      "Program prowadzi zespół psychologów, psychoterapeutów i certyfikowanych specjalistów psychoterapii uzależnień oraz lekarz psychiatra. Praca zespołu podlega regularnej superwizji klinicznej.",
    sections: [
      {
        kind: "text",
        title: "Alternatywa dla oddziału dziennego od poniedziałku do piątku",
        paragraphs: [
          "Standardowy oddział dzienny, także ten na NFZ, prowadzi zajęcia od poniedziałku do piątku, przez kilka godzin dziennie. Na czas leczenia trzeba więc zwykle przerwać pracę i odłożyć większość codziennych obowiązków. Nie każdy może tak zrobić.",
          "Terapia weekendowa jest dla tych osób. To intensywny program, skupiony w 12 weekendowych zjazdach po 16 godzin zajęć. W tygodniu dalej pracujesz, uczysz się i zajmujesz bliskimi, a to, nad czym pracujesz na terapii, możesz od razu sprawdzać w codziennym życiu.",
        ],
        links: [{ label: "Program stacjonarny: minimum 4 tygodnie w ośrodku", href: "/cennik/program-stacjonarny" }],
      },
      {
        kind: "text",
        title: "Dla kogo",
        paragraphs: [
          "Dla osób uzależnionych od alkoholu, narkotyków lub leków, a także od hazardu, zakupów, internetu, mediów społecznościowych lub gier.",
          "Szczególnie wtedy, gdy potrzebne jest intensywne leczenie, a zajęcia od poniedziałku do piątku nie wchodzą w grę ze względu na pracę, naukę lub opiekę nad bliskimi. Można tu zacząć leczenie albo kontynuować je po wcześniejszej terapii.",
        ],
      },
      {
        kind: "text",
        id: "start-i-zapisy",
        title: "Start programu i zapisy",
        paragraphs: [
          "Program rusza w lutym 2027 r. Dokładny termin rozpoczęcia zależy od liczby zgłoszeń.",
          "Liczy się kolejność zgłoszeń, a warunkiem przyjęcia jest bezpłatna rozmowa kwalifikacyjna. Sprawdzamy w niej, czy ta forma leczenia jest dla Ciebie odpowiednia. Jeśli najpierw potrzebny jest detoks, stabilizacja stanu psychicznego albo leczenie całodobowe, powiemy, od czego zacząć.",
          "Dokładne godziny zajęć podamy przy zapisie.",
        ],
        links: [{ label: "Detoks i kwalifikacja", href: "/detoks-i-kwalifikacja" }],
      },
    ],
    booking: {
      title: "Zapisz się na listę",
      body: "Osoby zainteresowane programem zapraszamy do kontaktu w celu uzyskania informacji o cenie, terminach, zasadach kwalifikacji i warunkach uczestnictwa. Zostaw numer telefonu: oddzwonimy i umówimy bezpłatną rozmowę kwalifikacyjną. O miejscu na liście decyduje kolejność zgłoszeń.",
      // The placement keeps its old key: the inbox and analytics group by it.
      placement: "oddzial-dzienny",
      formHeading: "Zapis na terapię weekendową",
      formText: "Podaj numer i porę, o której możemy zadzwonić.",
      submitLabel: "Zapisz się",
    },
    related: ["program-stacjonarny", "terapia-ambulatoryjna", "konsultacja-u-psychoterapeuty"],
  },
  {
    slug: "terapia-ambulatoryjna",
    group: "leczenie",
    anchor: "po-pobycie",
    name: "Terapia ambulatoryjna",
    price: { amount: "1 700–2 200 zł", unit: "miesięcznie" },
    short: "Program dalszego zdrowienia: grupa raz w tygodniu i co najmniej dwie sesje indywidualne w miesiącu.",
    metaTitle: "Terapia ambulatoryjna uzależnień po ośrodku: cena | Insieme",
    metaDescription:
      "Terapia ambulatoryjna po pobycie w ośrodku: grupa raz w tygodniu i co najmniej dwie sesje indywidualne w miesiącu, 1 700–2 200 zł miesięcznie.",
    title: "Terapia ambulatoryjna: program dalszego zdrowienia",
    lead: "Po pobycie w ośrodku leczenie trwa dalej. Terapia ambulatoryjna to w Insieme program dalszego zdrowienia, czyli terapia podstawowa: spotkania w grupie raz w tygodniu i sesje indywidualne, zwykle przez 10–12 miesięcy.",
    facts: [
      { label: "Czas trwania", value: "zwykle 10–12 miesięcy" },
      { label: "Grupa", value: "raz w tygodniu" },
      { label: "Sesje indywidualne", value: "co najmniej dwie w miesiącu" },
      { label: "Dla kogo", value: "po pobycie w Insieme albo w innym ośrodku, po rozmowie kwalifikacyjnej" },
    ],
    includesTitle: "Program obejmuje",
    includes: [
      "cotygodniową terapię grupową",
      "co najmniej dwie sesje indywidualne w miesiącu",
      "pracę nad sytuacjami ryzyka i zapobieganiem złamaniu abstynencji",
    ],
    includesNote: "Cena zależy od liczby konsultacji indywidualnych.",
    sections: [
      {
        kind: "text",
        title: "Dla kogo",
        paragraphs: [
          "Dla osób po pobycie w Insieme, a także po leczeniu stacjonarnym w innym ośrodku. O przyjęciu decyduje rozmowa kwalifikacyjna.",
          "W wielu poradniach ten etap nazywa się terapią pogłębioną. W Insieme to terapia podstawowa, prowadzona jako terapia ambulatoryjna.",
        ],
      },
      {
        kind: "text",
        title: "Co daje kontynuacja terapii",
        paragraphs: [
          "Kontynuacja terapii po zakończeniu pobytu w ośrodku pozwala rozwijać i utrwalać umiejętności zdobyte podczas leczenia stacjonarnego. Spotkania grupowe dają możliwość wymiany doświadczeń z osobami będącymi na podobnym etapie zdrowienia oraz bieżącego omawiania trudności pojawiających się w codziennym życiu.",
          "Regularny kontakt z terapeutą pomaga odpowiednio wcześnie rozpoznawać sygnały ostrzegawcze i podejmować działania, które pozwalają zapobiec złamaniu abstynencji.",
        ],
        links: [
          { label: "Program stacjonarny", href: "/cennik/program-stacjonarny" },
          { label: "Jak wygląda program terapii", href: "/program" },
        ],
      },
    ],
    booking: {
      title: "Chcesz kontynuować terapię?",
      body: "Zadzwoń albo zostaw numer. Opowiemy o programie i umówimy rozmowę kwalifikacyjną.",
      placement: "cennik-terapia-ambulatoryjna",
    },
    related: ["program-stacjonarny", "terapia-weekendowa", "konsultacja-u-psychoterapeuty"],
  },
  {
    slug: "konsultacja-u-psychoterapeuty",
    group: "konsultacje",
    anchor: "konsultacja-u-psychoterapeuty",
    name: "Konsultacja u psychoterapeuty",
    price: { amount: "250 zł", unit: "z psychoterapeutą, na miejscu albo online" },
    short: "Gdy widzisz u siebie problem i nie wiesz, czy potrzebujesz leczenia w ośrodku.",
    metaTitle: "Konsultacja u psychoterapeuty uzależnień: 250 zł | Insieme",
    metaDescription:
      "Konsultacja u psychoterapeuty uzależnień w Insieme: 250 zł, na miejscu pod Warszawą albo online. Dowiesz się, jakiej pomocy potrzebujesz.",
    title: "Konsultacja u psychoterapeuty uzależnień",
    lead: "Dla osoby, która widzi u siebie problem z alkoholem, narkotykami, lekami albo innym nałogiem i nie wie, jakiej pomocy potrzebuje.",
    facts: [
      { label: "Z kim", value: "psychoterapeuta" },
      { label: "Forma", value: "na miejscu albo online" },
      { label: "Termin", value: "zwykle w tym albo w przyszłym tygodniu" },
      { label: "Płatność", value: "przelewem albo na miejscu" },
    ],
    includesTitle: "Na konsultacji",
    includes: [
      "psychoterapeuta wstępnie rozpoznaje problem",
      "wskazuje, jaka forma leczenia będzie odpowiednia",
      "wychodzisz z zestawem zaleceń, co zrobić dalej",
    ],
    includesNote:
      "Nie zobowiązuje do leczenia w Insieme. Jeśli w ciągu 14 dni od konsultacji zaczniesz u nas pobyt, wliczamy 250 zł w jego cenę.",
    sections: [
      {
        kind: "text",
        title: "Co dalej po konsultacji",
        paragraphs: [
          "Jeśli zalecana jest terapia w ośrodku, kolejnym krokiem jest konsultacja wstępna u psychiatry, czyli kwalifikacja do programu. Możesz też wybrać inną formę pomocy, na przykład terapię weekendową albo terapię ambulatoryjną.",
        ],
        links: [
          { label: "Program stacjonarny", href: "/cennik/program-stacjonarny" },
          { label: "Terapia weekendowa", href: "/cennik/terapia-weekendowa" },
        ],
      },
    ],
    booking: {
      title: "Umówimy konsultację",
      body: "Zostaw numer i wybierz porę. Oddzwonimy i ustalimy termin, na miejscu albo online.",
      placement: "cennik-konsultacja-u-psychoterapeuty",
    },
    related: ["konsultacja-u-psychiatry", "konsultacja-dla-bliskich", "program-stacjonarny"],
  },
  {
    slug: "konsultacja-dla-bliskich",
    group: "konsultacje",
    anchor: "konsultacja-dla-bliskich",
    name: "Konsultacja dla bliskich",
    price: { amount: "250 zł", unit: "300 zł dla dwóch osób" },
    short: "Gdy nie wiesz, jak pomóc bliskiej osobie, także jeśli ona nie chce się leczyć.",
    metaTitle: "Konsultacja dla bliskich osoby uzależnionej: 250 zł | Insieme",
    metaDescription:
      "Konsultacja z psychoterapeutą dla rodziny i bliskich osoby uzależnionej: 250 zł, 300 zł dla dwóch osób, na miejscu albo online. Także gdy nie chce się leczyć.",
    title: "Konsultacja dla bliskich osoby uzależnionej",
    lead: "Dla rodziny i bliskich osoby uzależnionej: gdy nie wiecie, jak reagować na jej zachowanie, jak z nią rozmawiać albo jak poradzić sobie z narastającym kryzysem.",
    facts: [
      { label: "Z kim", value: "psychoterapeuta" },
      { label: "Forma", value: "na miejscu albo online" },
      { label: "Dla kogo", value: "jedna albo dwie osoby" },
      { label: "Termin", value: "zwykle w tym albo w przyszłym tygodniu" },
    ],
    includesTitle: "Na konsultacji",
    includes: [
      "zrozumienie, jak działa uzależnienie",
      "przyjrzenie się temu, jak reagujecie dotąd",
      "przygotowanie rozmowy o leczeniu",
      "plan dalszych kroków, który uwzględnia też wasze bezpieczeństwo",
    ],
    includesNote:
      "Możesz przyjść, nawet jeśli bliska osoba nie chce się leczyć. Do własnej konsultacji nie potrzebujesz jej zgody.",
    sections: [
      {
        kind: "text",
        title: "Gdy bliska osoba zacznie leczenie",
        paragraphs: [
          "Jeśli bliska osoba rozpocznie pobyt w Insieme, jedna konsultacja z terapeutą dla rodziny jest już w cenie pobytu. Szersze wsparcie dla bliskich daje pakiet Rodzina PLUS.",
        ],
        links: [
          { label: "Rodzina PLUS", href: "/cennik/program-stacjonarny#rodzina-plus" },
          { label: "Pomoc dla rodziny", href: "/dla-rodziny" },
          { label: "Jak pomóc osobie uzależnionej", href: "/porady/jak-pomoc-osobie-uzaleznionej" },
        ],
      },
    ],
    booking: {
      title: "Umówimy konsultację",
      body: "Zostaw numer i wybierz porę. Oddzwonimy i ustalimy termin, na miejscu albo online.",
      placement: "cennik-konsultacja-dla-bliskich",
    },
    related: ["konsultacja-u-psychoterapeuty", "konsultacja-u-psychiatry", "program-stacjonarny"],
  },
  {
    slug: "konsultacja-u-psychiatry",
    group: "konsultacje",
    anchor: "konsultacja-u-psychiatry",
    name: "Konsultacja u psychiatry",
    price: { amount: "450 zł", unit: "z lekarzem psychiatrą, na miejscu albo online" },
    short: "Gdy chcesz, żeby lekarz ocenił twój stan zdrowia i leki i doradził, jak się leczyć.",
    metaTitle: "Konsultacja u psychiatry w uzależnieniu: 450 zł | Insieme",
    metaDescription:
      "Konsultacja u lekarza psychiatry w Insieme: 450 zł, na miejscu pod Warszawą albo online. Ocena stanu zdrowia, przegląd leków i zalecenia, jak się leczyć.",
    title: "Konsultacja u lekarza psychiatry",
    lead: "Dla osoby, która martwi się swoim piciem, braniem albo lekami i chce, żeby lekarz ocenił jej stan zdrowia, przyjmowane leki i doradził, jaka forma leczenia będzie odpowiednia.",
    facts: [
      { label: "Z kim", value: "lekarz psychiatra" },
      { label: "Forma", value: "na miejscu albo online" },
      { label: "Kiedy", value: "niezależnie od przyjęcia do ośrodka" },
    ],
    includesTitle: "Na konsultacji",
    includes: [
      "ocena stanu zdrowia",
      "przegląd przyjmowanych leków, także ryzyka przy ich odstawianiu",
      "zalecenie, jaka forma leczenia będzie odpowiednia",
    ],
    includesNote:
      "To osobna wizyta: nie jest kwalifikacją do programu stacjonarnego i nie wliczamy jej w cenę pobytu. Przed przyjęciem do ośrodka umawiamy konsultację wstępną.",
    sections: [
      {
        kind: "text",
        title: "Konsultacja u psychiatry a konsultacja wstępna",
        paragraphs: [
          "Konsultacja wstępna to kwalifikacja do programu stacjonarnego: umawiamy ją po rozmowie telefonicznej, gdy zaczynasz leczenie w ośrodku. Konsultacja u psychiatry jest dla osób, które chcą porady lekarza niezależnie od tej decyzji.",
          "Jeśli nie wiesz jeszcze, jakiej pomocy potrzebujesz, możesz zacząć od konsultacji u psychoterapeuty.",
        ],
        links: [
          { label: "Konsultacja wstępna", href: "/cennik/konsultacja-wstepna" },
          { label: "Konsultacja u psychoterapeuty", href: "/cennik/konsultacja-u-psychoterapeuty" },
        ],
      },
    ],
    booking: {
      title: "Umówimy konsultację",
      body: "Zostaw numer i wybierz porę. Oddzwonimy i ustalimy termin, na miejscu albo online.",
      placement: "cennik-konsultacja-u-psychiatry",
    },
    related: ["konsultacja-u-psychoterapeuty", "konsultacja-dla-bliskich", "konsultacja-wstepna"],
  },
  {
    slug: "konsultacja-wstepna",
    group: "inne",
    anchor: "konsultacja-wstepna",
    name: "Konsultacja wstępna",
    price: { amount: "450 zł", unit: "u psychiatry, kwalifikacja do programu stacjonarnego" },
    short: "Przed przyjęciem lekarz psychiatra ocenia, czy program jest dla pacjenta odpowiedni. Umawiamy ją po rozmowie telefonicznej.",
    metaTitle: "Konsultacja wstępna u psychiatry przed odwykiem: 450 zł | Insieme",
    metaDescription:
      "Konsultacja wstępna u lekarza psychiatry przed leczeniem w ośrodku: 450 zł. Lekarz ocenia, czy program jest odpowiedni i czy potrzebny jest detoks.",
    title: "Konsultacja wstępna: kwalifikacja u psychiatry przed przyjęciem",
    lead: "Lekarz psychiatra ocenia, czy program stacjonarny jest dla pacjenta odpowiedni i czy przed przyjęciem potrzebne są inne kroki, na przykład detoks.",
    facts: [
      { label: "Z kim", value: "lekarz psychiatra" },
      { label: "Kiedy", value: "przed przyjęciem do ośrodka" },
      { label: "Jak umówić", value: "po rozmowie telefonicznej" },
    ],
    includesTitle: "Na konsultacji",
    includes: [
      "ocena stanu zdrowia i ryzyka powikłań odstawienia",
      "decyzja, czy potrzebny jest detoks, czy można od razu zacząć terapię",
      "kwalifikacja do programu stacjonarnego",
    ],
    includesNote: "Jeśli pobyt zacznie się w ciągu 14 dni od konsultacji, 450 zł wliczamy w jego cenę.",
    sections: [
      {
        kind: "text",
        title: "Najpierw rozmowa telefoniczna",
        paragraphs: [
          "Konsultację wstępną umawiamy po rozmowie telefonicznej: najpierw ustalamy, czy i kiedy jest potrzebna. Rozmowa jest bezpłatna i nie zobowiązuje do rozpoczęcia terapii.",
          "Jeśli chcesz porozmawiać z psychiatrą niezależnie od przyjęcia do ośrodka, umów konsultację u psychiatry.",
        ],
        links: [
          { label: "Program stacjonarny", href: "/cennik/program-stacjonarny" },
          { label: "Konsultacja u psychiatry", href: "/cennik/konsultacja-u-psychiatry" },
          { label: "Detoks i kwalifikacja", href: "/detoks-i-kwalifikacja" },
        ],
      },
    ],
    booking: {
      title: "Zacznij od rozmowy",
      body: "Zadzwoń albo zostaw numer. Po rozmowie umówimy konsultację wstępną, jeśli będzie potrzebna.",
      placement: "cennik-konsultacja-wstepna-kwalifikacja",
    },
    related: ["program-stacjonarny", "detoks", "konsultacja-u-psychiatry"],
  },
  {
    slug: "detoks",
    group: "inne",
    anchor: "detoks",
    name: "Detoks u partnera",
    price: { amount: "ok. 4 500 zł", unit: "za 3 doby" },
    short: "Nie prowadzimy go w Insieme. Pomagamy go zorganizować we współpracującej placówce.",
    metaTitle: "Ile kosztuje detoks przed odwykiem? Ok. 4 500 zł | Insieme",
    metaDescription:
      "Detoks przed terapią w ośrodku: ok. 4 500 zł za 3 doby we współpracującej placówce. Insieme pomaga go zorganizować, a o potrzebie decyduje lekarz.",
    title: "Detoks przed terapią: koszt i organizacja",
    lead: "Detoks to leczenie objawów odstawienia pod nadzorem medycznym. Nie zastępuje terapii, tylko do niej przygotowuje. Nie prowadzimy go w Insieme: pomagamy go zorganizować we współpracującej placówce albo wskazujemy oddział detoksykacyjny w szpitalu.",
    facts: [
      { label: "Koszt", value: "ok. 4 500 zł za 3 doby" },
      { label: "Gdzie", value: "we współpracującej placówce albo w szpitalu" },
      { label: "Kto decyduje", value: "lekarz psychiatra" },
      { label: "Po detoksie", value: "przyjęcie na program stacjonarny" },
    ],
    includesTitle: "Dobrze wiedzieć",
    includes: [
      "nie każdy potrzebuje detoksu: jeśli picie było okresowe, a po przerwie nie pojawiają się objawy odstawienia, terapię często można zacząć bez niego",
      "o tym, czy detoks jest potrzebny, decyduje lekarz psychiatra w konsultacji wstępnej",
      "zakres i koszt detoksu ustala placówka, która go prowadzi; ok. 4 500 zł to koszt 3 dób, zwykle wystarczających przy alkoholu, a przy narkotykach i lekach uspokajających detoks bywa dłuższy, nawet kilka tygodni",
      "nagłe przerwanie długotrwałego picia albo przyjmowania leków uspokajających może grozić drgawkami i majaczeniem",
      // The owner's comment, Dec 9, 2026.
      "przy uzależnieniu od leków wskazujemy szpitalne oddziały detoksykacyjne: detoks od leków jest trudny i wymagający",
    ],
    sections: [
      {
        kind: "text",
        title: "Kiedy dzwonić pod 112",
        paragraphs: [
          "Jeśli w trakcie odstawienia pojawiają się drgawki, omamy, splątanie albo ból w klatce piersiowej, dzwoń pod 112.",
        ],
        links: [
          { label: "Detoks i kwalifikacja: objawy, przeciwwskazania, przebieg", href: "/detoks-i-kwalifikacja" },
          { label: "Program stacjonarny", href: "/cennik/program-stacjonarny" },
        ],
      },
    ],
    booking: {
      title: "Pomożemy zorganizować detoks",
      body: "Zadzwoń albo zostaw numer. Powiemy, jak wygląda kwalifikacja i organizacja detoksu przed przyjęciem do ośrodka.",
      placement: "cennik-detoks",
    },
    related: ["program-stacjonarny", "konsultacja-wstepna"],
  },
];

/** Card groups on /cennik, in this order. */
export const OFFER_GROUPS: readonly { id: OfferGroup; title: string }[] = [
  { id: "leczenie", title: "Leczenie" },
  { id: "konsultacje", title: "Konsultacje" },
  { id: "inne", title: "Przed przyjęciem do ośrodka" },
];

export const offerHref = (slug: string) => `/cennik/${slug}`;

export function getOffer(slug: string): Offer | undefined {
  return OFFERS.find((offer) => offer.slug === slug);
}
