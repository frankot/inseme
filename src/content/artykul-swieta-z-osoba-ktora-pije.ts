/**
 * „Święta z osobą, która pije: jak się przygotować” — seed source for
 * `npm run seed:article:swieta` (R1 in plans/INSIEME_PLAN_TRESCI_v2.md, main
 * phrase „święta z alkoholikiem”, read by a therapist). Once seeded, the
 * database row is what the site renders; editing here changes nothing live
 * unless the seed is re-run with --reset.
 *
 * Every outside claim below was read in the source itself on Dec 4, 2026:
 *  - PARPA leaflet „Jak nadmierne picie wpływa na funkcjonowanie rodziny?”
 *    (2019, republished by KCPU in 2024): guarding the drinker „podczas
 *    wspólnych wyjść i uroczystości, aby nie piła wcale lub piła mało” is a
 *    form of control; „wiele z tych reakcji przynosi jedynie krótkoterminowe
 *    efekty poprawy i nie ma wpływu na zaprzestanie picia”; „Nawet jeśli od
 *    osoby pijącej słyszysz, że to Twoja wina, nie daj sobie tego wmówić”;
 *    set boundaries and say „nie”; be consistent, no threats you are not
 *    ready to carry out; police and OPS/OIK when there is violence; taking
 *    on all responsibility „uniemożliwia pojawienie się w rodzinie głębszego
 *    kryzysu, który stwarzałby szansę na zmianę”.
 *  - PARPA leaflet „Jak nadużywanie alkoholu przez rodzica wpływa na
 *    dzieci?” (same series): no signal that children are responsible; do not
 *    burden them; do not use them in relations with the drinking partner;
 *    „Nie ukrywaj przed dziećmi picia… Mów im o tym, co się dzieje”; „Ucz je,
 *    że o wszystko można pytać”; do not tell them what to feel; Alateen.
 *  - HSE (Ireland), „How to talk to someone about their problem drinking”
 *    (reviewed 01.09.2025): pick a time when the person is in a good mood and
 *    has not been drinking; not first thing in the morning or hungover; write
 *    down what you will say; specific examples incl. „I felt scared last
 *    night when you were shouting after drinking”; be consistent; family can
 *    organise alcohol-free occasions; do not keep the drinking a secret.
 *  - Harvard Health blog, Grinspoon, „Navigating the holidays in recovery”
 *    (2017): freely flowing alcohol and family conflicts make the holidays
 *    stressful in recovery; some limit time at family events, bring sober
 *    friends, skip them or plan extra therapy sessions; some families go
 *    alcohol-free; accept a refusal of a drink and move on.
 *  - Hendershot et al. 2011 (PMC full text, via Europe PMC): high-risk
 *    situation = any context that confers vulnerability; examples are
 *    negative affect, diminished self-efficacy, conditioned drug cues,
 *    physiological states. It does NOT list interpersonal conflict, so the
 *    text takes conflicts from Harvard instead.
 *  - NIDA „Treatment and Recovery” (already verified for the co-po-wyjsciu
 *    article): relapse does not mean treatment failed; resume, modify or try
 *    another treatment.
 *  - NHS „Alcohol poisoning” (reviewed 04.06.2026): symptoms (confusion,
 *    slurred speech, vomiting, pale or blue-tinged skin, slow or irregular
 *    breathing, seizure, loss of consciousness); call the emergency number;
 *    stay with them, sit them up or recovery position, check breathing, keep
 *    warm; no more alcohol, no coffee, no cold shower, do not make them sick.
 *  - NIAAA Polish leaflet on alcohol overdose (June 2021): BAC can keep
 *    rising after the last drink, also when unconscious; assuming they will
 *    sleep it off is dangerous; choking on vomit; cold showers and coffee do
 *    not reverse it; tell the paramedics what and how much, other drugs,
 *    medicines; alcohol with sleeping pills, benzodiazepines or opioids
 *    raises the risk of overdose.
 *  - mp.pl „Ostre zatrucie alkoholem” (WUM psychiatry clinic): deeply drunk
 *    person in the „pozycja boczna bezpieczna” against choking.
 *  - Ustawa o Policji art. 15aa (wording reused from the published
 *    przymusowe-leczenie-alkoholika article); ustawa o wychowaniu
 *    w trzeźwości art. 23 (same article).
 *  - niebieskalinia.info homepage: „Bezpłatny telefon czynny przez całą
 *    dobę”, 800 120 002. 116111.pl: free, „o każdej porze dnia i nocy”, chat.
 *    gov.pl (Ministerstwo Cyfryzacji, 29.07.2025): 116 123 free, anonymous,
 *    „całodobowo”, adults only. Centrum Wsparcia 800 70 2222 and KCPU
 *    800 199 990 (daily 16.00–21.00) as verified on Nov 30 for co-po-wyjsciu.
 *  - Al-Anon WSO blog „Holidays Preparations” (2020): groups generally still
 *    meet during the holidays, local and virtual. al-anon.org.pl: meetings in
 *    Poland, Alateen, Polish-language online meetings.
 *  - pacjent.gov.pl „Leczenie ambulatoryjne dorosłych”: no referral to
 *    a poradnia leczenia uzależnień, which treats współuzależnieni too
 *    (verified for co-po-wyjsciu).
 *
 * Internal facts: the withdrawal paragraph reuses the live
 * /detoks-i-kwalifikacja text (hours to onset, seizures in the first 48 h,
 * 112 for seizures, hallucinations, confusion, chest pain). The consultation
 * CTA repeats the one in the przymusowe article (/cennik prices).
 *
 * Advice with no outside source, for the therapist to confirm or cut:
 *  - plan B details (where to go with the children, who picks you up) and
 *    „nie wsiadaj do samochodu z osobą, która piła”;
 *  - agreeing with a child where to go if it gets unpleasant;
 *  - the drinks line names water, juice and tea on purpose. Whether to
 *    mention alcohol-free beer for someone in recovery is the therapist's
 *    call; the text leaves it out.
 *
 * Before publishing:
 *  1. A therapist reads the whole text; a doctor reads „Kiedy od razu
 *     dzwonić pod 112”.
 *  2. „Z praktyki ośrodka” is written from a 10-minute talk with a therapist.
 *  3. Check the helpline hours again around 20.12 (holiday hours can
 *     differ, especially KCPU's), and whether the phone and consultations
 *     run between 24 and 26.12.
 *  4. Set a reviewer in /admin/articles. Publish by ~10.12 so Google has time
 *     to index it before the holidays.
 */
import type { ArticleSeed } from "./article-seed";

const KCPU_RODZINA =
  "https://kcpu.gov.pl/wp-content/uploads/2024/11/Jak-nadmierne-picie-wplywa-na-funkcjonowanie-rodziny-broszura.pdf";
const KCPU_DZIECI =
  "https://kcpu.gov.pl/wp-content/uploads/2024/11/Jak-naduzywanie-alkoholu-przez-rodzica-wplywa-na-dzieci-broszura.pdf";
const HSE =
  "https://www2.hse.ie/living-well/alcohol/if-someones-problem-drinking-affects-you/how-to-talk-to-someone/";
const HARVARD = "https://www.health.harvard.edu/blog/navigating-holidays-recovery-2017121412931";
const HENDERSHOT = "https://pmc.ncbi.nlm.nih.gov/articles/PMC3163190/";
const NIDA =
  "https://nida.nih.gov/publications/drugs-brains-behavior-science-addiction/treatment-recovery";
const NHS = "https://www.nhs.uk/conditions/alcohol-poisoning/";
const NIAAA = "https://www.niaaa.nih.gov/sites/default/files/publications/Alcohol_overdose_Polish.pdf";
const MP_ZATRUCIE = "https://www.mp.pl/pacjent/psychiatria/uzaleznienia/81259,ostre-zatrucie-alkoholem";
const POLICJA = "https://api.sejm.gov.pl/eli/acts/DU/2025/636/text.pdf";
const USTAWA = "https://api.sejm.gov.pl/eli/acts/DU/2023/2151/text.html";
const PORADNIA = "https://pacjent.gov.pl/leczenie-ambulatoryjne-doroslych";
const NIEBIESKA_LINIA = "https://niebieskalinia.info/";
const TELEFON_116111 = "https://116111.pl/";
const TELEFON_116123 =
  "https://www.gov.pl/web/cyfryzacja/infolinia-116-123--pierwsza-pomoc-psychologiczna-w-zasiegu-telefonu-i-internetu2";
const CENTRUM_WSPARCIA = "https://centrumwsparcia.pl/";
const KCPU = "https://kcpu.gov.pl/";
const ALANON_SWIETA = "https://al-anon.org/blog/holidays-preparations-setting-boundaries-expectations/";
const ALANON_PL = "https://al-anon.org.pl/";

/** An external link that opens in a new tab, like the other articles'. */
const ext = (href: string, label: string) => `<a href="${href}" target="_blank">${label}</a>`;

export const swietaArticleSeed: ArticleSeed = {
  slug: "swieta-z-osoba-ktora-pije",
  categories: ["dla-bliskich", "alkohol"],
  title: "Święta z osobą, która pije: jak się przygotować",
  excerpt:
    "Wiesz już, że przy świątecznym stole ktoś będzie pił? Co ustalić wcześniej, jak zadbać o dzieci i o siebie, i kiedy od razu dzwonić pod 112.",
  metaTitle: "Święta z alkoholikiem: jak się przygotować i co ustalić",
  metaDescription:
    "Jak przygotować się na święta z osobą, która pije: rozmowa przed świętami, granice, plan B, dzieci przy stole i kiedy dzwonić pod 112.",
  sources: [
    {
      title: "PARPA/KCPU: Jak nadmierne picie wpływa na funkcjonowanie rodziny? (broszura)",
      url: KCPU_RODZINA,
    },
    {
      title: "PARPA/KCPU: Jak nadużywanie alkoholu przez rodzica wpływa na dzieci? (broszura)",
      url: KCPU_DZIECI,
    },
    { title: "HSE: How to talk to someone about their problem drinking (2025)", url: HSE },
    { title: "Grinspoon P. Navigating the holidays in recovery. Harvard Health Blog, 2017", url: HARVARD },
    {
      title:
        "Hendershot CS, Witkiewitz K, George WH, Marlatt GA. Relapse prevention for addictive behaviors. Substance Abuse Treatment, Prevention, and Policy 2011;6:17",
      url: HENDERSHOT,
    },
    { title: "NIDA: Treatment and Recovery. Drugs, Brains, and Behavior: The Science of Addiction, lipiec 2020", url: NIDA },
    { title: "NHS: Alcohol poisoning (2026)", url: NHS },
    { title: "NIAAA: Przedawkowanie alkoholu — zrozumienie zagrożeń (2021, wersja polska)", url: NIAAA },
    { title: "Medycyna Praktyczna dla pacjentów: Ostre zatrucie alkoholem", url: MP_ZATRUCIE },
    {
      title: "Ustawa z dnia 6 kwietnia 1990 r. o Policji, tekst jednolity Dz.U. z 2025 r. poz. 636 (art. 15aa)",
      url: POLICJA,
    },
    {
      title:
        "Ustawa z dnia 26 października 1982 r. o wychowaniu w trzeźwości i przeciwdziałaniu alkoholizmowi, tekst jednolity Dz.U. z 2023 r. poz. 2151 (art. 23)",
      url: USTAWA,
    },
    { title: "pacjent.gov.pl: Leczenie ambulatoryjne dorosłych", url: PORADNIA },
    { title: "Al-Anon Family Groups: Holidays Preparations – Setting boundaries & expectations", url: ALANON_SWIETA },
    { title: "Grupy Rodzinne Al-Anon i Alateen w Polsce: mityngi", url: ALANON_PL },
    { title: "Niebieska Linia: Ogólnopolskie Pogotowie dla Osób Doznających Przemocy Domowej", url: NIEBIESKA_LINIA },
    { title: "116 111: Telefon zaufania dla dzieci i młodzieży", url: TELEFON_116111 },
    { title: "Ministerstwo Cyfryzacji: Infolinia 116 123 (29.07.2025)", url: TELEFON_116123 },
    { title: "Centrum Wsparcia dla osób dorosłych w kryzysie psychicznym: 800 70 2222", url: CENTRUM_WSPARCIA },
    { title: "Krajowe Centrum Przeciwdziałania Uzależnieniom: infolinia 800 199 990", url: KCPU },
  ],
  sections: [
    {
      kind: "text",
      html: `
        <p><strong>Nie masz wpływu na to, czy bliska osoba będzie piła w święta. Masz wpływ na to, jak się do nich przygotujesz: co ustalisz wcześniej, gdzie postawisz granicę i co zrobisz, jeśli zacznie pić.</strong> Taki plan chroni przede wszystkim Ciebie i dzieci.</p>
        <p><strong>W skrócie:</strong></p>
        <ul>
          <li>Porozmawiaj przed świętami, kiedy bliska osoba nie piła. Nie przy stole i nie na kacu.</li>
          <li>Zapowiadaj tylko takie granice, których dotrzymasz, i przygotuj plan B.</li>
          <li>Nie pilnuj jej kieliszka. Zadbaj o siebie i o dzieci.</li>
          <li>Przy przemocy albo objawach zatrucia alkoholem dzwoń pod <a href="tel:112">112</a>.</li>
        </ul>

        <h2>Dlaczego pilnowanie przy stole nie wystarcza</h2>
        <p>Wiele rodzin próbuje przetrwać święta, pilnując osoby pijącej: ile wypiła, czy nie dolewa sobie, czy nie wychodzi „na chwilę”. Broszura Krajowego Centrum Przeciwdziałania Uzależnieniom opisuje pilnowanie bliskiej osoby podczas wspólnych wyjść i uroczystości, „aby nie piła wcale lub piła mało”, jako jedną z form kontroli. Wiele takich reakcji daje tylko krótkotrwałą poprawę i nie wpływa na to, czy osoba uzależniona przestanie pić (${ext(KCPU_RODZINA, "KCPU")}).</p>
        <p>Ta sama broszura przypomina, że picie bliskiej osoby nie jest Twoją winą, nawet jeśli słyszysz od niej co innego. Zamiast pilnować jej kieliszka, zdecyduj wcześniej, za co odpowiadasz Ty: za swoje granice, swoje bezpieczeństwo i dzieci. Jak pomagać, żeby nie szkodzić, piszemy w tekście <a href="/porady/jak-pomoc-osobie-uzaleznionej">Jak pomóc osobie uzależnionej</a> i na stronie <a href="/dla-rodziny">dla rodziny</a>.</p>
      `,
    },
    {
      kind: "steps",
      heading: "Co zrobić przed świętami",
      steps: [
        {
          title: "Porozmawiaj wcześniej, kiedy nie piła",
          description:
            "Wybierz moment, gdy bliska osoba jest w dobrym nastroju i nie piła. Unikaj rozmowy rano i na kacu. Zapisz, co chcesz powiedzieć, wtedy łatwiej zachować spokój. Mów o konkretnych sytuacjach i o tym, co czujesz, na przykład: „Bałam się w zeszłą Wigilię, kiedy po alkoholu zacząłeś krzyczeć”.",
        },
        {
          title: "Zdecyduj, na co się zgadzasz",
          description:
            "Możesz zorganizować święta bez alkoholu, skrócić wspólny czas, spotkać się w innym miejscu albo spędzić je osobno. Każda z tych decyzji jest w porządku. Masz prawo powiedzieć „nie” temu, co krzywdzi Ciebie i dzieci.",
        },
        {
          title: "Powiedz to jasno i dotrzymaj słowa",
          description:
            "Na przykład: „Jeśli przyjdziesz po alkoholu albo zaczniesz pić przy stole, poproszę Cię, żebyś wyszedł”. Zapowiadaj tylko to, co naprawdę zrobisz. Groźby bez pokrycia uczą, że Twoje słowa nic nie znaczą.",
        },
        {
          title: "Przygotuj plan B",
          description:
            "Ustal, co zrobisz, jeśli bliska osoba zacznie pić: dokąd pojedziesz z dziećmi, kto Cię odbierze, do kogo zadzwonisz. Nie wsiadaj do samochodu z osobą, która piła, i nie pozwól jej wieźć dzieci.",
        },
        {
          title: "Nie zostawaj z tym sama lub sam",
          description:
            "Powiedz o swoim planie jednej zaufanej osobie z rodziny. Ukrywanie picia bliskiej osoby nie pomaga ani jej, ani Tobie.",
        },
      ],
    },
    {
      kind: "text",
      html: `
        <p>Tak radzi irlandzka publiczna służba zdrowia: rozmawiać, gdy bliska osoba nie piła, mówić o konkretnych sytuacjach, być konsekwentnym, organizować spotkania bez alkoholu i nie trzymać picia w tajemnicy (${ext(HSE, "HSE")}). O granicach i o tym, żeby nie grozić konsekwencjami, na które nie jesteś gotowy lub gotowa, piszą też autorzy broszury KCPU (${ext(KCPU_RODZINA, "KCPU")}). Jak przygotować samą rozmowę, krok po kroku, opisujemy w tekście <a href="/porady/jak-przekonac-osobe-uzalezniona-do-leczenia">Jak przekonać osobę uzależnioną do podjęcia leczenia</a>.</p>

        <h2>Dzieci przy świątecznym stole</h2>
        <p>Dzieci widzą więcej, niż dorośli myślą. Broszura o dzieciach w rodzinach z problemem alkoholowym radzi, żeby nie ukrywać przed nimi picia rodzica i mówić im, co się dzieje, uczyć je, że o wszystko można pytać, i nie mówić im, co mają czuć do pijącej mamy czy taty (${ext(KCPU_DZIECI, "KCPU")}).</p>
        <ul>
          <li>Powiedz dziecku wprost, że picie dorosłego nie jest jego winą i że nie musi nikogo pilnować.</li>
          <li>Ustal z nim, do kogo może podejść albo dokąd pójść, jeśli zrobi się nieprzyjemnie.</li>
          <li>Nie wciągaj dzieci w sprawy z pijącym partnerem lub partnerką. Nie proś, żeby coś przekazały albo pilnowały, ile ktoś wypił.</li>
        </ul>
        <p>Starsze dzieci i nastolatki mogą same zadzwonić pod bezpłatny telefon zaufania <a href="tel:116111">116 111</a>, o każdej porze dnia i nocy, albo napisać na czacie (${ext(TELEFON_116111, "116111.pl")}). Dla nastolatków z rodzin, w których ktoś pije, są też spotkania Alateen (${ext(ALANON_PL, "al-anon.org.pl")}).</p>

        <h2>Gdy bliska osoba jest po leczeniu i nie pije</h2>
        <p>Święta bywają trudne także dla osób, które nie piją. Alkohol jest na wyciągnięcie ręki, a przy stole wracają dawne pretensje i konflikty (${ext(HARVARD, "Harvard Health")}). Badacze zapobiegania nawrotom nazywają takie okoliczności sytuacjami wysokiego ryzyka: to na przykład trudne emocje, spadek wiary we własne siły albo bodźce kojarzone z piciem, takie jak alkohol na stole (${ext(HENDERSHOT, "Hendershot i in., 2011")}).</p>
        <ul>
          <li><strong>Zapytaj, czego potrzebuje,</strong> zamiast decydować za nią. Może woli stół bez alkoholu, krótszą wizytę albo przyjść z kimś, kto też nie pije.</li>
          <li><strong>Zadbaj o zwykłe napoje</strong>, takie jak woda, soki czy herbata, i przyjmij „nie piję” bez pytań i namawiania.</li>
          <li><strong>Uszanuj jej plan.</strong> Jeśli wyjdzie wcześniej, zadzwoni do swojego terapeuty albo pojedzie na mityng, robi to, co pomaga jej utrzymać trzeźwość.</li>
        </ul>
        <p>Jeśli mimo wszystko dojdzie do picia, nie oznacza to, że leczenie poszło na marne. To sygnał, żeby do niego wrócić albo je zmienić (${ext(NIDA, "NIDA")}). W Insieme przyjmujemy także osoby, które już się leczyły.</p>

        <h2>Kiedy od razu dzwonić pod 112</h2>
        <p><strong>Przemoc.</strong> Jeśli ktoś jest w niebezpieczeństwie, dzwoń pod <a href="tel:112">112</a>. Jeśli osoba stosująca przemoc stwarza zagrożenie dla życia lub zdrowia domowników, policjant może nakazać jej natychmiastowe opuszczenie wspólnie zajmowanego mieszkania i zakazać zbliżania się do niego (${ext(POLICJA, "art. 15aa ustawy o Policji")}). Bezpłatny, całodobowy telefon dla osób doznających przemocy domowej i jej świadków: ${ext(NIEBIESKA_LINIA, "Niebieska Linia")}, <a href="tel:800120002">800 120 002</a>.</p>
        <p><strong>Zatrucie alkoholem.</strong> Dzwoń pod <a href="tel:112">112</a>, jeśli osoba po alkoholu jest splątana, bełkocze albo nie da się jej dobudzić, wymiotuje, ma drgawki, oddycha wolno lub nieregularnie, ma bladą albo sinawą skórę lub traci przytomność (${ext(NHS, "NHS")}, ${ext(NIAAA, "NIAAA")}). Do przyjazdu pomocy:</p>
        <ul>
          <li>nie zostawiaj jej samej, bo może zachłysnąć się wymiocinami;</li>
          <li>jeśli jest przytomna, posadź ją; jeśli straciła przytomność, ale oddycha, ułóż ją w pozycji bocznej bezpiecznej, sprawdzaj oddech i okryj ją kocem (${ext(NHS, "NHS")}, ${ext(MP_ZATRUCIE, "mp.pl")});</li>
          <li>nie dawaj jej więcej alkoholu ani kawy, nie wkładaj pod zimny prysznic i nie wywołuj wymiotów (${ext(NHS, "NHS")});</li>
          <li>nie zakładaj, że „się wyśpi”: stężenie alkoholu we krwi może rosnąć jeszcze po ostatnim kieliszku, także we śnie (${ext(NIAAA, "NIAAA")});</li>
          <li>powiedz dyspozytorowi, co i ile wypiła i jakie bierze leki. Alkohol z lekami nasennymi, uspokajającymi albo opioidami zwiększa ryzyko przedawkowania (${ext(NIAAA, "NIAAA")}).</li>
        </ul>
        <p><strong>Nagłe odstawienie po długim piciu.</strong> Jeśli ktoś pije codziennie i na święta nagle przestaje, objawy odstawienia pojawiają się zwykle w ciągu kilku do kilkunastu godzin od ostatniego picia. Drgawki zdarzają się najczęściej w pierwszych 48 godzinach. Jeśli pojawiają się drgawki, omamy, splątanie albo ból w klatce piersiowej, dzwoń pod <a href="tel:112">112</a>. Bezpieczne odstawienie lepiej zaplanować z lekarzem. Przeczytaj, <a href="/detoks-i-kwalifikacja">kiedy potrzebny jest detoks</a>.</p>
      `,
    },
    {
      kind: "cards",
      heading: "Gdzie zadzwonić w święta",
      cards: [
        {
          title: "112",
          description: "Numer alarmowy: przemoc, zatrucie alkoholem, drgawki, utrata przytomności.",
        },
        {
          title: "800 120 002 — Niebieska Linia",
          description: "Dla osób doznających przemocy domowej i jej świadków. Bezpłatnie, całą dobę.",
        },
        {
          title: "116 111 — dzieci i młodzież",
          description: "Telefon zaufania, bezpłatnie, o każdej porze dnia i nocy. Jest też czat na 116111.pl.",
        },
        {
          title: "116 123 — dorośli w kryzysie",
          description: "Pierwsza pomoc psychologiczna przez telefon. Bezpłatnie, anonimowo, całą dobę.",
        },
        {
          title: "800 70 2222 — Centrum Wsparcia",
          description: "Dla dorosłych w kryzysie psychicznym. Bezpłatnie, całą dobę.",
        },
        {
          title: "800 199 990 — KCPU",
          description: "Bezpłatna infolinia Krajowego Centrum Przeciwdziałania Uzależnieniom, codziennie 16.00–21.00.",
        },
      ],
    },
    {
      kind: "text",
      html: `
        <h2>Zadbaj też o siebie</h2>
        <p>Grupy Al-Anon dla rodzin i przyjaciół osób pijących zwykle spotykają się także w święta (${ext(ALANON_SWIETA, "Al-Anon")}). W Polsce są mityngi stacjonarne i polskojęzyczne mityngi internetowe (${ext(ALANON_PL, "al-anon.org.pl")}).</p>
        <p>Członkowie rodziny osoby uzależnionej mają prawo do bezpłatnej terapii współuzależnienia w placówkach prowadzonych przez samorząd, a dzieci do bezpłatnej pomocy psychologicznej i socjoterapeutycznej (${ext(USTAWA, "art. 23 ustawy o wychowaniu w trzeźwości")}). Do poradni leczenia uzależnień nie potrzebujesz skierowania (${ext(PORADNIA, "pacjent.gov.pl")}).</p>

        <h2>Po świętach: czas na rozmowę o leczeniu</h2>
        <p>Jeśli te święta pokazały, że dalej tak być nie może, nie musisz czekać na kolejne. Broszura KCPU zwraca uwagę, że branie wszystkiego na siebie i ukrywanie skutków picia odsuwa kryzys, który mógłby stać się szansą na zmianę (${ext(KCPU_RODZINA, "KCPU")}).</p>
        <p>Jak zacząć, piszemy w tekście <a href="/porady/jak-przekonac-osobe-uzalezniona-do-leczenia">Jak przekonać osobę uzależnioną do podjęcia leczenia</a>. Gdy bliska osoba odmawia, a jej picie rozbija rodzinę, sprawdź, jak działa <a href="/porady/przymusowe-leczenie-alkoholika">przymusowe leczenie alkoholika</a>. Możliwości leczenia opisujemy w tekstach <a href="/porady/odwyk-na-nfz">Odwyk na NFZ</a> i <a href="/porady/ile-kosztuje-odwyk">Ile kosztuje odwyk prywatnie</a>, a leczenie w Insieme na stronie <a href="/leczenie-alkoholizmu">leczenie alkoholizmu</a>.</p>

        <h2>Z praktyki ośrodka</h2>
        <p>[DO UZUPEŁNIENIA PRZEZ TERAPEUTĘ PRZED PUBLIKACJĄ: 3–5 zdań własnymi słowami. Z czym rodziny dzwonią przed świętami i po nich, co pomaga im przejść ten czas i co zwykle nie działa.]</p>
      `,
    },
    {
      kind: "cta",
      heading: "Konsultacja dla bliskich",
      text: "Spotkanie z psychoterapeutą Insieme, na miejscu albo online: 250 zł dla jednej osoby, 300 zł dla dwóch. Pomaga zrozumieć, jak działa uzależnienie, przygotować rozmowę o leczeniu i plan dalszych kroków, który uwzględnia też Wasze bezpieczeństwo. Możesz przyjść, nawet jeśli bliska osoba nie chce się leczyć.",
      buttonLabel: "Szczegóły konsultacji",
      buttonHref: "/cennik#konsultacja-dla-bliskich",
    },
    {
      kind: "faq",
      heading: "Pytania bliskich",
      category: "rodzina",
    },
  ],
};
