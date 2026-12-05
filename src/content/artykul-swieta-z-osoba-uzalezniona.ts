/**
 * „Święta z osobą uzależnioną od alkoholu – czy kolejny raz musi być tak
 * samo?” — seed source for `npm run seed:article:swieta` (R1 in the content
 * plan, main phrase „święta z alkoholikiem”). Once seeded, the database row is
 * what the site renders; editing here changes nothing live unless the seed is
 * re-run with --reset.
 *
 * The client's own text (Markdown file of Dec 5, 2026). It replaces the
 * earlier draft „Święta z osobą, która pije: jak się przygotować” (slug
 * swieta-z-osoba-ktora-pije, never published), whose row was deleted.
 *
 * The wording is the client's. Only the form changed:
 *  - bold Markdown in headings and escaped dots removed;
 *  - the five points under „Co można zrobić jeszcze przed świętami?” are a
 *    step list headed by the lead-in sentence „Warto zadbać o kilka istotnych
 *    kwestii”;
 *  - the boundary message is a quote block;
 *  - links added: phone numbers as tel: links; the after-treatment article
 *    (/porady/co-po-wyjsciu-z-osrodka); the detox page, where the client wrote
 *    „w artykule dotyczącym detoksykacji alkoholowej”, now reads „na stronie
 *    dotyczącej detoksykacji alkoholowej” because it is a page, not an article;
 *    the consultation for relatives on /cennik; the court procedure
 *    (/porady/przymusowe-leczenie-alkoholika);
 *  - a closing phone box, worded like the other articles'.
 * Added on Dec 5 at the user's request, the only new wording: a short answer
 * before her introduction (bold lead, what can be decided, 112 with a jump
 * to the emergency section), drawn from her own sections. Her list of six
 * questions at the top was removed the same day: the page's „W tym tekście”
 * outline beside the text lists and links the sections. The „#kiedy-…” id
 * comes from lib/heading-anchors.ts at render time — rename that heading and
 * the link has to follow.
 *
 * Checked against sources already verified for the earlier draft (Dec 4,
 * 2026), listed under the article:
 *  - helplines: 800 120 002 free and round the clock (niebieskalinia.info);
 *    116 111 free, any time, chat (116111.pl); 116 123 and 116sos.pl (gov.pl,
 *    29.07.2025); 800 70 2222 free, round the clock; 800 199 990 daily
 *    16.00–21.00 (KCPU);
 *  - alcohol poisoning signs and what not to do: NHS, NIAAA (Polish leaflet),
 *    mp.pl (recovery position);
 *  - the police separating the person using violence: art. 15aa ustawy
 *    o Policji;
 *  - poradnie without referral, also for families: pacjent.gov.pl;
 *  - the court procedure for alcohol only: ustawa o wychowaniu w trzeźwości;
 *  - the consultation for relatives, 250 / 300 zł, on site or online, possible
 *    without the addicted person's consent: /cennik;
 *  - withdrawal danger signs: the live /detoks-i-kwalifikacja page.
 * The family themes (control, adapting family life to the drinking, children)
 * match the PARPA/KCPU leaflets on families and children.
 *
 * Before publishing:
 *  1. A doctor reads „Kiedy konieczna jest natychmiastowa interwencja?”
 *     (poisoning, CPR line, withdrawal).
 *  2. Publish „Co po wyjściu z ośrodka?” first or the same day: this text
 *     links to it.
 *  3. Set a reviewer in /admin/articles. At about 2 900 words it is well over
 *     the manual's 600–1200; the client chose this length.
 */
import type { ArticleSeed } from "./article-seed";

const KCPU_RODZINA =
  "https://kcpu.gov.pl/wp-content/uploads/2024/11/Jak-nadmierne-picie-wplywa-na-funkcjonowanie-rodziny-broszura.pdf";
const KCPU_DZIECI =
  "https://kcpu.gov.pl/wp-content/uploads/2024/11/Jak-naduzywanie-alkoholu-przez-rodzica-wplywa-na-dzieci-broszura.pdf";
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
const SOS_116 = "https://116sos.pl/";
const CENTRUM_WSPARCIA = "https://centrumwsparcia.pl/";
const KCPU = "https://kcpu.gov.pl/";
const ALANON_PL = "https://al-anon.org.pl/";

/** An external link that opens in a new tab, like the other articles'. */
const ext = (href: string, label: string) => `<a href="${href}" target="_blank">${label}</a>`;

export const swietaArticleSeed: ArticleSeed = {
  slug: "swieta-z-osoba-uzalezniona-od-alkoholu",
  categories: ["dla-bliskich", "alkohol"],
  title: "Święta z osobą uzależnioną od alkoholu – czy kolejny raz musi być tak samo?",
  excerpt:
    "Czy kolejne święta muszą wyglądać tak samo? Jak postawić granice osobie, która pije, chronić dzieci, wykorzystać ten czas na rozmowę o leczeniu i zadbać o siebie.",
  metaTitle: "Święta z alkoholikiem: granice, dzieci i rozmowa o leczeniu",
  metaDescription:
    "Święta z osobą uzależnioną od alkoholu: jak postawić granice, chronić dzieci, porozmawiać o leczeniu i kiedy dzwonić pod 112. Poradnik dla bliskich.",
  sources: [
    { title: "PARPA/KCPU: Jak nadmierne picie wpływa na funkcjonowanie rodziny? (broszura)", url: KCPU_RODZINA },
    { title: "PARPA/KCPU: Jak nadużywanie alkoholu przez rodzica wpływa na dzieci? (broszura)", url: KCPU_DZIECI },
    { title: "NHS: Alcohol poisoning (2026)", url: NHS },
    { title: "NIAAA: Przedawkowanie alkoholu — zrozumienie zagrożeń (2021, wersja polska)", url: NIAAA },
    { title: "Medycyna Praktyczna dla pacjentów: Ostre zatrucie alkoholem", url: MP_ZATRUCIE },
    {
      title: "Ustawa z dnia 6 kwietnia 1990 r. o Policji, tekst jednolity Dz.U. z 2025 r. poz. 636 (art. 15aa)",
      url: POLICJA,
    },
    {
      title:
        "Ustawa z dnia 26 października 1982 r. o wychowaniu w trzeźwości i przeciwdziałaniu alkoholizmowi, tekst jednolity Dz.U. z 2023 r. poz. 2151",
      url: USTAWA,
    },
    { title: "pacjent.gov.pl: Leczenie ambulatoryjne dorosłych", url: PORADNIA },
    { title: "Niebieska Linia: Ogólnopolskie Pogotowie dla Osób Doznających Przemocy Domowej", url: NIEBIESKA_LINIA },
    { title: "116 111: Telefon zaufania dla dzieci i młodzieży", url: TELEFON_116111 },
    { title: "Ministerstwo Cyfryzacji: Infolinia 116 123 (29.07.2025)", url: TELEFON_116123 },
    { title: "Centrum Wsparcia dla osób dorosłych w kryzysie psychicznym: 800 70 2222", url: CENTRUM_WSPARCIA },
    { title: "Krajowe Centrum Przeciwdziałania Uzależnieniom: infolinia 800 199 990", url: KCPU },
    { title: "Grupy Rodzinne Al-Anon i Alateen w Polsce", url: ALANON_PL },
  ],
  sections: [
    {
      kind: "text",
      html: `
        <p><strong>Jeżeli bliska osoba pije i nie leczy się, nawet najlepiej zaplanowane święta zwykle nie rozwiążą problemu. Nie zmieni tego ani zakaz alkoholu przy stole, ani pilnowanie jej kieliszka.</strong> Można natomiast zdecydować, w czym nie chce się już uczestniczyć: porozmawiać o leczeniu jeszcze przed świętami, postawić jasne granice i zapewnić dzieciom spokojne, bezpieczne miejsce. W razie przemocy albo objawów zatrucia alkoholem trzeba dzwonić pod <a href="tel:112">112</a> (<a href="#kiedy-konieczna-jest-natychmiastowa-interwencja">kiedy reagować natychmiast</a>).</p>
        <p>Święta Bożego Narodzenia to czas, z którym wiążą się oczekiwania dotyczące bliskości, spokoju i wspólnego spędzania czasu. Przygotowaniom do nich zazwyczaj towarzyszą radość, ekscytacja i przyjemność związana z pielęgnowaniem rodzinnych tradycji, a wspólne chwile sprzyjają budowaniu poczucia bezpieczeństwa, przynależności i wzajemnej bliskości.</p>
        <p>W rodzinach, w których obecny jest problem uzależnienia od alkoholu, perspektywa świąt często budzi jednak zupełnie inne emocje – napięcie, niepokój, lęk, złość, bezradność czy poczucie osamotnienia. Nadzieja na to, że tym razem będzie inaczej, przeplata się z obawą przed kolejnym rozczarowaniem. Zamiast radości pojawia się wzmożona czujność i potrzeba kontrolowania sytuacji. Już na etapie przygotowań pojawiają się pytania: czy tym razem uda się uniknąć awantury? Czy bliska osoba dotrzyma obietnicy, że nie będzie piła? Czy dzieci kolejny raz będą świadkami nieprzyjemnych sytuacji? Nierzadko największą ulgę przynosi po prostu zakończenie świąt.</p>
        <p>Warto jednak zastanowić się, o czym świadczy sama konieczność zadawania sobie takich pytań. Czy rzeczywiście problemem jest organizacja świąt, czy raczej sposób, w jaki funkcjonuje cała rodzina w związku z uzależnieniem jednej z bliskich osób?</p>
        <p>Jeżeli uzależnienie pozostaje nieleczone, nawet najlepiej zaplanowane święta nie rozwiążą problemu. Zamiast zastanawiać się nad tym, jak przetrwać kolejne rodzinne spotkanie, warto przyjrzeć się temu, jakie działania można podjąć, aby przestać podporządkowywać uzależnieniu bliskiej osoby własne życie – nie tylko w okresie świątecznym.</p>

        <h2>Kiedy organizacja świąt zaczyna być podporządkowana uzależnieniu</h2>
        <p>Funkcjonowanie w bliskiej relacji z osobą uzależnioną często wiąże się ze stopniowym dostosowywaniem własnego życia do jej zachowań. Z czasem coraz więcej decyzji podejmowanych przez członków rodziny uwzględnia to, czy bliska osoba będzie piła, w jakim będzie stanie i jakie mogą być konsekwencje jej zachowania.</p>
        <p>Szczególnie widoczne staje się to w okresie świątecznym. Pojawiają się próby kontrolowania ilości wypijanego alkoholu, ustalania zasad jego spożywania, negocjowania, ukrywania alkoholu czy angażowania innych członków rodziny w pilnowanie osoby uzależnionej. Niekiedy już na etapie przygotowań przewiduje się konieczność usprawiedliwiania jej zachowania przed gośćmi.</p>
        <p>Działania te są zrozumiałe – wynikają z potrzeby zachowania spokoju, ochrony bliskich i chęci spędzenia świąt zgodnie z własnymi wyobrażeniami. <strong>Nie rozwiązują jednak problemu, a sprawiają, że kolejny obszar życia rodziny zaczyna być podporządkowany uzależnieniu.</strong></p>
        <p>Nie powinno być zadaniem rodziny organizowanie świąt w taki sposób, aby osoba uzależniona mogła w nich uczestniczyć, a pozostali członkowie rodziny ponosili możliwie najmniejsze konsekwencje jej picia.</p>

        <h2>Czy wspólne spędzenie świąt jest konieczne?</h2>
        <p>W naszej kulturze święta mają szczególne znaczenie, a wspólne zasiadanie do stołu traktowane jest często jako rodzinny obowiązek. Przekonanie, że w święta należy być razem, bywa na tyle silne, że prowadzi do przekraczania własnych granic, rezygnowania z własnych potrzeb i godzenia się na sytuacje, które w innych okolicznościach zostałyby uznane za nieakceptowalne.</p>
        <p>Jeżeli bliska osoba pozostaje w aktywnym uzależnieniu, nie podejmuje leczenia, a jej dotychczasowe zachowania pozwalają przewidywać, że kolejnym świętom będzie towarzyszyło picie alkoholu i jego konsekwencje, warto rozważyć rezygnację ze wspólnego spędzania tego czasu.</p>
        <p>Nie oznacza to odrzucenia osoby uzależnionej, braku miłości czy chęci ukarania jej. Można jednocześnie kochać bliską osobę, dostrzegać jej cierpienie, chcieć jej pomóc i nie wyrażać zgody na dalsze funkcjonowanie w rzeczywistości podporządkowanej jej uzależnieniu.</p>

        <h2>Co można zrobić jeszcze przed świętami?</h2>
        <p>Jeżeli już przed świętami pojawiają się obawy związane z piciem bliskiej osoby, warto wykorzystać ten czas na rozmowę o potrzebie leczenia, a nie wyłącznie o zasadach obowiązujących podczas rodzinnego spotkania.</p>
        <p>Ustalenie, że w Wigilię nie będzie alkoholu albo że osoba uzależniona wypije jedynie określoną jego ilość, nie rozwiązuje problemu. Nawet jeżeli uda się uniknąć nieprzyjemnych sytuacji podczas jednego wieczoru, po świętach rodzina najprawdopodobniej wróci do tej samej rzeczywistości.</p>
      `,
    },
    {
      kind: "steps",
      heading: "Warto zadbać o kilka istotnych kwestii",
      steps: [
        {
          title: "Nazwanie problemu",
          description:
            "Rozmowa powinna dotyczyć konkretnych zachowań, ich konsekwencji oraz wpływu uzależnienia na funkcjonowanie całej rodziny.",
        },
        {
          title: "Wskazanie rozwiązania",
          description:
            "Jasne zakomunikowanie potrzeby podjęcia profesjonalnego leczenia zamiast przyjmowania kolejnych obietnic ograniczenia picia.",
        },
        {
          title: "Określenie własnych granic",
          description:
            "Brak możliwości decydowania o podjęciu leczenia przez bliską osobę nie oznacza braku możliwości podejmowania decyzji dotyczących własnego życia.",
        },
        {
          title: "Konsekwencja",
          description:
            "Przestrzeganie ustalonych granic, również w obliczu poczucia winy, presji rodziny czy kolejnych obietnic poprawy.",
        },
        {
          title: "Skorzystanie z profesjonalnego wsparcia",
          description:
            "Konsultacja z terapeutą uzależnień może pomóc w przygotowaniu rozmowy, określeniu granic i zaplanowaniu dalszych działań, szczególnie gdy dotychczasowe próby rozwiązania problemu nie przynosiły rezultatów.",
        },
      ],
    },
    {
      kind: "text",
      html: `
        <p>Rozmowę najlepiej przeprowadzić w momencie, w którym osoba uzależniona jest trzeźwa, a warunki pozwalają na spokojne i bezpieczne poruszenie tematu.</p>

        <h2>Jak może wyglądać postawienie zdrowej granicy?</h2>
        <p>Stawianie granic bywa mylone ze stawianiem ultimatum, wywieraniem presji czy kontrolowaniem zachowania drugiej osoby. Istotą zdrowej granicy jest jednak określenie tego, w czym samemu jest się gotowym uczestniczyć i na co nie wyraża się już zgody.</p>
        <p>Komunikat skierowany do osoby uzależnionej może brzmieć na przykład:</p>
        <blockquote><p><em>„Zależy mi na Tobie i chciałabym, żebyśmy mogli spędzać razem święta. Nie chcę jednak kolejny raz uczestniczyć w sytuacjach, które są konsekwencją Twojego picia. Uważam, że potrzebujesz profesjonalnej pomocy, i jestem gotowa wesprzeć Cię w podjęciu leczenia. Jeżeli jednak nie zdecydujesz się na podjęcie konkretnych kroków w tym kierunku, a nasze święta mają wyglądać tak jak dotychczas, nie będę w nich uczestniczyć”.</em></p></blockquote>
        <p>Ważne jest rozróżnienie pomiędzy deklaracją chęci zmiany a rzeczywistym podejmowaniem działań. Umówienie konsultacji, rozpoczęcie procesu kwalifikacji do leczenia czy podjęcie terapii są czymś innym niż kolejna obietnica, że od nowego roku wszystko będzie wyglądało inaczej.</p>
        <p>Samo rozpoczęcie leczenia nie oznacza również, że wspólne święta od razu staną się możliwe. Decyzja o ich organizacji powinna uwzględniać aktualną sytuację i bezpieczeństwo wszystkich członków rodziny.</p>

        <h2>Dzieci przy świątecznym stole – na czym rzeczywiście polega ich ochrona?</h2>
        <p>W rodzinach z problemem uzależnienia dorośli często starają się chronić dzieci poprzez ukrywanie przed nimi skutków picia, odwracanie ich uwagi, tłumaczenie zachowania rodzica czy podejmowanie prób niedopuszczenia do konfliktu w ich obecności.</p>
        <p>Dzieci jednak wyczuwają napięcie, obserwują zachowania dorosłych i zauważają zmiany w atmosferze panującej w domu. <strong>Nie muszą rozumieć mechanizmów uzależnienia, aby doświadczać jego konsekwencji.</strong> Szczególnie trudna jest dla nich rozbieżność pomiędzy wyobrażeniem świąt jako czasu bezpieczeństwa, bliskości i radości a rzeczywistością, której towarzyszą lęk, nieprzewidywalność i konieczność dostosowywania się do zachowania nietrzeźwego dorosłego.</p>
        <p>Jeżeli istnieją uzasadnione podstawy, aby przewidywać, że podczas świąt dojdzie do podobnych sytuacji, rzeczywista ochrona dzieci polega na zapewnieniu im możliwości spędzenia tego czasu w innym, bezpiecznym otoczeniu. Nie na przygotowywaniu ich do funkcjonowania w obecności nietrzeźwego rodzica.</p>
        <p>Dziecko nie powinno być angażowane w kontrolowanie osoby uzależnionej, przekazywanie jej komunikatów od innych członków rodziny czy poprawianie atmosfery w domu. Nie powinno również czuć się odpowiedzialne za samopoczucie dorosłych ani za to, czy rodzinne święta się udadzą.</p>
        <p>Warto natomiast rozmawiać z dziećmi o sytuacji rodzinnej w sposób dostosowany do ich wieku, pozostawiając im przestrzeń na przeżywanie własnych emocji i zadawanie pytań.</p>
        <p><strong>Prawo dziecka do spokojnych i bezpiecznych świąt jest ważniejsze niż zachowanie tradycji wspólnego zasiadania do stołu.</strong></p>

        <h2>Kiedy podczas świąt przelewa się czara goryczy</h2>
        <p>Nie każda sytuacja kryzysowa jest możliwa do przewidzenia. Niekiedy dopiero podczas rodzinnego spotkania dochodzi do eskalacji zachowań związanych z uzależnieniem lub ujawnienia rzeczywistej skali problemu.</p>
        <p>Poszczególni członkowie rodziny mogą mieć jedynie fragmentaryczną wiedzę na temat tego, jak funkcjonuje osoba uzależniona na co dzień. Wspólne spędzenie kilku dni pozwala niekiedy dostrzec zachowania, które wcześniej były ukrywane, bagatelizowane lub usprawiedliwiane.</p>
        <p>Kolejna awantura, niedotrzymana obietnica, nieprzyjemna sytuacja w obecności dzieci czy utrata kontroli nad piciem mogą sprawić, że przeleje się przysłowiowa czara goryczy.</p>
        <p>Choć takie doświadczenia są trudne, mogą również stanowić punkt zwrotny. Szczególnie ważne jest, aby po ustąpieniu bezpośredniego kryzysu nie pomniejszać znaczenia tego, co się wydarzyło, i nie odkładać rozmowy o leczeniu do następnego podobnego zdarzenia.</p>

        <h2>Święta jako moment do podjęcia interwencji</h2>
        <p>Okres świąteczny stwarza niekiedy warunki do wspólnego przyjrzenia się problemowi uzależnienia. W jednym miejscu spotykają się osoby, które na co dzień funkcjonują osobno, mają różne doświadczenia w relacji z osobą uzależnioną i nie zawsze rozmawiają o tym, co się dzieje.</p>
        <p>Obecność bliskich można wykorzystać do wypracowania spójnego stanowiska dotyczącego potrzeby leczenia oraz określenia tego, jakie zachowania nie będą dłużej akceptowane. Może to być dobry moment do przerwania dotychczasowych rodzinnych schematów, szczególnie tam, gdzie kolejne święta od lat kończą się w podobny sposób, a temat uzależnienia pozostaje niewypowiedziany.</p>
        <p>Nie chodzi jednak o spontaniczne organizowanie rodzinnej konfrontacji przy świątecznym stole, wyliczanie osobie uzależnionej wszystkich jej przewinień czy podejmowanie rozmowy, gdy znajduje się ona pod wpływem alkoholu.</p>
        <p>Interwencja powinna być przemyślana i mieć jasno określony cel – pomoc osobie uzależnionej w dostrzeżeniu rzeczywistej skali problemu, zmotywowanie jej do podjęcia leczenia oraz określenie dalszych działań członków rodziny.</p>
        <p>W przygotowaniu takiej rozmowy warto skorzystać ze wsparcia psychoterapeuty zajmującego się leczeniem uzależnień. Szczególnej ostrożności wymagają sytuacje, w których wcześniej dochodziło do agresji lub przemocy. Wówczas priorytetem jest bezpieczeństwo, a nie bezpośrednia konfrontacja.</p>

        <h2>Gdy bliska osoba jest w procesie zdrowienia</h2>
        <p>Zupełnie inaczej wygląda sytuacja, w której bliska osoba podjęła leczenie, utrzymuje abstynencję i pracuje nad zmianą dotychczasowego sposobu funkcjonowania.</p>
        <p>Szczególnie pierwsze święta po zakończeniu terapii stacjonarnej mogą stanowić ważne doświadczenie w procesie trzeźwienia. To często pierwszy od wielu lat kontakt z rodzinnymi tradycjami i sytuacjami towarzyskimi bez udziału alkoholu.</p>
        <p>Trudnością może być nie tylko obecność alkoholu na stole, ale również powrót do miejsc i sytuacji kojarzonych z piciem, kontakt z osobami, z którymi wcześniej spożywało się alkohol, czy napięcia wynikające z nierozwiązanych konfliktów rodzinnych.</p>
        <p>Dobrym rozwiązaniem będzie wspólne spędzenie tego czasu bez alkoholu, szczególnie na początkowym etapie zdrowienia. Ważne jest również respektowanie zaleceń terapeutycznych i indywidualnych decyzji dotyczących uczestnictwa w poszczególnych spotkaniach, czasu ich trwania czy potrzeby kontaktu z terapeutą lub grupą wsparcia.</p>
        <p>Nie oznacza to przejmowania przez rodzinę odpowiedzialności za utrzymywanie abstynencji, ale stworzenie warunków sprzyjających zdrowieniu osoby, która podejmuje konkretne działania na rzecz zmiany swojego życia.</p>
        <p>Jeżeli dojdzie do złamania abstynencji, istotne jest możliwie szybkie skontaktowanie się z terapeutą i określenie dalszego postępowania. Takie zdarzenie nie przekreśla dotychczasowej pracy, ale nie powinno być również bagatelizowane.</p>
        <p>Więcej na temat funkcjonowania po zakończeniu terapii stacjonarnej i znaczenia kontynuacji leczenia piszemy w <a href="/porady/co-po-wyjsciu-z-osrodka">artykule dotyczącym powrotu do codziennego życia po terapii</a>.</p>

        <h2>Kiedy konieczna jest natychmiastowa interwencja?</h2>
        <p>Niezależnie od decyzji dotyczących dalszego funkcjonowania rodziny i leczenia osoby uzależnionej istnieją sytuacje wymagające natychmiastowej reakcji.</p>
        <h3>Przemoc i zagrożenie bezpieczeństwa</h3>
        <p>W przypadku przemocy fizycznej, gróźb, agresji lub innych zachowań stwarzających bezpośrednie zagrożenie dla zdrowia i życia domowników należy skontaktować się ze służbami ratunkowymi pod numerem <a href="tel:112">112</a>.</p>
        <p>Uzależnienie od alkoholu nie usprawiedliwia stosowania przemocy. W sytuacji zagrożenia policja może zastosować środki umożliwiające odseparowanie osoby stosującej przemoc od pozostałych domowników.</p>
        <h3>Zatrucie alkoholem</h3>
        <p>Niektóre konsekwencje spożycia alkoholu mogą stanowić bezpośrednie zagrożenie życia. Szczególnie niepokojące są:</p>
        <ul>
          <li>utrata przytomności lub brak możliwości dobudzenia;</li>
          <li>wolny, nieregularny lub nieprawidłowy oddech;</li>
          <li>drgawki;</li>
          <li>nasilone zaburzenia świadomości;</li>
          <li>wymioty przy zaburzonej świadomości;</li>
          <li>sina lub bardzo blada skóra.</li>
        </ul>
        <p>W przypadku podejrzenia zatrucia alkoholem należy wezwać pomoc medyczną, dzwoniąc pod numer <a href="tel:112">112</a> lub <a href="tel:999">999</a>. Do czasu jej przyjazdu nie należy pozostawiać osoby bez opieki, o ile nie zagraża to własnemu bezpieczeństwu. Osobę nieprzytomną, która prawidłowo oddycha, należy ułożyć w pozycji bocznej bezpiecznej i kontrolować jej oddech. W przypadku braku prawidłowego oddechu konieczne jest rozpoczęcie resuscytacji zgodnie ze wskazówkami dyspozytora.</p>
        <p>Podawanie kawy, stosowanie zimnego prysznica czy pozostawienie osoby nietrzeźwej do momentu, aż się wyśpi, nie są sposobami leczenia zatrucia alkoholem.</p>
        <h3>Objawy alkoholowego zespołu abstynencyjnego</h3>
        <p>W przypadku osób pijących intensywnie lub regularnie zagrożenie może wynikać również z nagłego odstawienia alkoholu, na przykład w związku ze świętami czy rozmową z rodziną.</p>
        <p>Niektóre objawy alkoholowego zespołu abstynencyjnego, takie jak drgawki, omamy czy nasilone zaburzenia świadomości, wymagają natychmiastowej pomocy medycznej. W takich sytuacjach należy skontaktować się z numerem alarmowym <a href="tel:112">112</a> lub <a href="tel:999">999</a>.</p>
        <p>W przypadku długotrwałego, intensywnego picia sposób bezpiecznego odstawienia alkoholu powinien zostać wcześniej skonsultowany z lekarzem.</p>
        <p>Więcej na ten temat można przeczytać na stronie dotyczącej <a href="/detoks-i-kwalifikacja">detoksykacji alkoholowej</a>.</p>

        <h2>Gdzie szukać pomocy w okresie świątecznym?</h2>
        <p>W sytuacjach kryzysowych można korzystać z telefonów pomocowych i numerów alarmowych:</p>
        <ul>
          <li><strong><a href="tel:112">112</a> lub <a href="tel:999">999</a></strong> – bezpośrednie zagrożenie zdrowia i życia, zatrucie alkoholem, utrata przytomności, drgawki. W przypadku przemocy należy dzwonić pod numer 112.</li>
          <li><strong><a href="tel:800120002">800 120 002</a> – ${ext(NIEBIESKA_LINIA, "Niebieska Linia")}</strong> – całodobowe, bezpłatne wsparcie dla osób doznających przemocy domowej i jej świadków.</li>
          <li><strong><a href="tel:116111">116 111</a> – Telefon zaufania dla dzieci i młodzieży</strong> – bezpłatne, całodobowe wsparcie, również za pośrednictwem strony ${ext(TELEFON_116111, "116111.pl")}.</li>
          <li><strong><a href="tel:116123">116 123</a> – Telefon wsparcia dla osób dorosłych w kryzysie emocjonalnym</strong> – pomoc dostępna również na stronie ${ext(SOS_116, "116sos.pl")}.</li>
          <li><strong><a href="tel:800702222">800 70 2222</a> – ${ext(CENTRUM_WSPARCIA, "Centrum Wsparcia dla Osób Dorosłych w Kryzysie Psychicznym")}</strong> – całodobowe, bezpłatne wsparcie.</li>
          <li><strong><a href="tel:800199990">800 199 990</a> – Ogólnopolski Telefon Zaufania Uzależnienia</strong> – bezpłatne konsultacje, codziennie w godzinach 16:00–21:00, zgodnie z informacjami ${ext(KCPU, "Krajowego Centrum Przeciwdziałania Uzależnieniom")}.</li>
        </ul>

        <h2>Dbanie o siebie to coś więcej niż przetrwanie świąt</h2>
        <p>Wieloletnie funkcjonowanie w bliskiej relacji z osobą uzależnioną może prowadzić do stopniowego zaniedbywania własnych potrzeb. Duża część uwagi i energii koncentruje się wokół zachowania bliskiej osoby, przewidywania konsekwencji jej działań oraz podejmowania prób ich ograniczania. Z czasem nawet podejmowanie decyzji w oparciu o własne potrzeby może zacząć budzić poczucie winy.</p>
        <p>Dbanie o siebie nie powinno jednak sprowadzać się do poszukiwania sposobów na lepsze znoszenie trudnej rzeczywistości, ale obejmować podejmowanie działań na rzecz jej zmiany.</p>
        <p>W kontekście świąt może to oznaczać rezygnację z dotychczasowych tradycji, zorganizowanie świąt w innym miejscu, spędzenie ich w gronie osób, przy których można czuć się bezpiecznie, czy skorzystanie z profesjonalnego wsparcia.</p>
        <p>Nie trzeba czekać, aż osoba uzależniona zdecyduje się na leczenie, aby rozpocząć pracę nad poprawą jakości własnego życia. Bliscy mogą korzystać z konsultacji terapeutycznych, pomocy dostępnej w poradniach leczenia uzależnień oraz wsparcia grup samopomocowych, takich jak ${ext(ALANON_PL, "Al-Anon")}.</p>

        <h2>Po świętach – czy wszystko musi wrócić do wcześniejszego porządku?</h2>
        <p>Po okresie nasilonych trudności w rodzinach z problemem uzależnienia często następuje chwilowe uspokojenie sytuacji. Pojawiają się przeprosiny, obietnice poprawy i deklaracje ograniczenia picia. Z czasem emocje słabną, a rodzina stopniowo wraca do wcześniejszego sposobu funkcjonowania, mimo że problem pozostaje nierozwiązany.</p>
        <p>Warto wykorzystać doświadczenia ostatnich dni nie jako kolejny argument w rodzinnych konfliktach, ale jako podstawę do rozmowy o konieczności podjęcia leczenia.</p>
        <p>Jeżeli bliska osoba deklaruje gotowość do zmiany, istotne jest przełożenie tej deklaracji na konkretne działania – umówienie konsultacji, przeprowadzenie diagnozy i rozpoczęcie odpowiedniej formy leczenia.</p>
        <p>Jeżeli natomiast nie jest na to gotowa, pozostali członkowie rodziny nadal mogą podejmować działania dotyczące własnego życia, korzystać ze wsparcia i konsekwentnie przestrzegać ustalonych granic.</p>

        <h2>Z praktyki ośrodka</h2>
        <p>Niekiedy przez lata podejmowane są kolejne próby rozwiązania problemu uzależnienia, które w rzeczywistości polegają na ograniczaniu jego skutków, a nie na doprowadzeniu do zmiany. Okres świąteczny może szczególnie wyraźnie pokazać, w jak dużym stopniu życie całej rodziny zostało podporządkowane uzależnieniu jednej osoby.</p>
        <p>Szczególnie ważne jest wówczas dostrzeżenie różnicy pomiędzy pomaganiem osobie uzależnionej a dostosowywaniem się do jej uzależnienia. Nie zawsze można wpłynąć na moment, w którym bliska osoba podejmie decyzję o leczeniu, ale można zmienić własny sposób funkcjonowania w tej relacji.</p>
        <p>Święta nie muszą być kolejnym trudnym doświadczeniem, które pozostawi po sobie jedynie rozczarowanie. Mogą stać się początkiem rzeczywistych zmian, zarówno dla osoby uzależnionej, jak i dla jej bliskich.</p>

        <h2>Konsultacja dla bliskich w Insieme</h2>
        <p>Nie zawsze łatwo jest samodzielnie ocenić, jakie działania wobec osoby uzależnionej będą pomocne, a które mogą przyczyniać się do podtrzymywania dotychczasowego sposobu funkcjonowania.</p>
        <p>W Insieme istnieje możliwość skorzystania z <a href="/cennik#konsultacja-dla-bliskich">konsultacji z psychoterapeutą</a> zajmującym się leczeniem uzależnień, niezależnie od tego, czy bliska osoba dostrzega swój problem i jest gotowa na podjęcie leczenia.</p>
        <p>Podczas konsultacji możliwe jest:</p>
        <ul>
          <li>lepsze zrozumienie mechanizmów uzależnienia i ich wpływu na funkcjonowanie rodziny;</li>
          <li>przyjrzenie się dotychczasowym sposobom reagowania na zachowania osoby uzależnionej;</li>
          <li>określenie własnych potrzeb i granic;</li>
          <li>przygotowanie rozmowy dotyczącej podjęcia leczenia;</li>
          <li>zaplanowanie interwencji oraz dalszych działań;</li>
          <li>określenie indywidualnych potrzeb terapeutycznych członków rodziny.</li>
        </ul>
        <p>Konsultacje odbywają się stacjonarnie w ośrodku Insieme lub online.</p>
        <p>Koszt konsultacji dla jednej osoby wynosi 250 zł, a konsultacji dla dwóch osób – 300 zł.</p>
        <p>Kontakt z ośrodkiem: <strong><a href="tel:+48669916005">669 916 005</a></strong>.</p>

        <h2>Najczęściej zadawane pytania</h2>
        <h3>Czy rezygnacja ze wspólnych świąt nie pogorszy sytuacji osoby uzależnionej?</h3>
        <p>Nie można przewidzieć reakcji osoby uzależnionej, jednak decyzja bliskich o nieuczestniczeniu w sytuacjach związanych z jej piciem nie jest przyczyną uzależnienia. Można oferować wsparcie w podjęciu leczenia, jednocześnie nie zgadzając się na dalsze ponoszenie konsekwencji jej zachowań.</p>
        <h3>Czy wystarczy zorganizować święta bez alkoholu?</h3>
        <p>W przypadku aktywnego, nieleczonego uzależnienia nie stanowi to rozwiązania problemu. Organizacja świąt bez alkoholu jest natomiast wartościową formą wsparcia osoby, która podjęła leczenie i pozostaje w procesie zdrowienia.</p>
        <h3>Co zrobić, jeżeli pozostali członkowie rodziny nie zgadzają się na postawienie granicy?</h3>
        <p>Wypracowanie wspólnego stanowiska rodziny nie jest warunkiem podejmowania indywidualnych decyzji dotyczących własnego życia i bezpieczeństwa dzieci. Można określać i respektować własne granice niezależnie od decyzji pozostałych członków rodziny.</p>
        <h3>Czy święta są dobrym momentem na rozmowę o leczeniu?</h3>
        <p>Tak, jeżeli istnieją warunki do przeprowadzenia spokojnej i bezpiecznej rozmowy. Obecność bliskich może ułatwić przygotowanie interwencji, jednak nie należy prowadzić jej w sytuacji bezpośredniego zagrożenia ani z osobą znajdującą się pod wpływem alkoholu.</p>
        <h3>Czy można skontaktować się z Insieme w imieniu osoby uzależnionej?</h3>
        <p>Tak. Można uzyskać informacje dotyczące możliwości leczenia bliskiej osoby oraz skorzystać ze wsparcia dla siebie. Odbycie własnej konsultacji z terapeutą nie wymaga zgody osoby uzależnionej.</p>
        <h3>Czy można zmusić osobę uzależnioną do podjęcia leczenia?</h3>
        <p>Leczenie stacjonarne w Insieme jest dobrowolne. Polskie prawo przewiduje w określonych okolicznościach <a href="/porady/przymusowe-leczenie-alkoholika">procedurę sądowego zobowiązania do leczenia odwykowego</a> w przypadku uzależnienia od alkoholu. Niezależnie od możliwości skorzystania z tej procedury warto uzyskać profesjonalne wsparcie w zakresie motywowania do leczenia i określenia dalszych działań rodziny.</p>
        <h3>Gdzie można szukać bezpłatnego wsparcia dla siebie?</h3>
        <p>Między innymi w poradniach leczenia uzależnień działających w ramach NFZ, do których można zgłosić się bez skierowania, oraz w grupach samopomocowych Al-Anon. Skorzystanie z pomocy przez bliskich nie jest uzależnione od decyzji osoby uzależnionej o podjęciu leczenia.</p>
      `,
    },
    {
      kind: "cta",
      heading: "Chcesz porozmawiać o sytuacji bliskiej osoby?",
      text: "Zadzwoń. Rozmowa nie zobowiązuje do przyjazdu i nie musisz podawać nazwiska.",
      buttonLabel: "Zadzwoń: 669 916 005",
      buttonHref: "tel:+48669916005",
    },
  ],
};
