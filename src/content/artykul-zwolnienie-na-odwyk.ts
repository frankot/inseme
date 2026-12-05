/**
 * „Odwyk a praca: zwolnienie lekarskie, kod na L4, czy pracodawca się dowie”
 * — seed source for `npm run seed:article:zwolnienie` (article N3 in
 * plans/INSIEME_PLAN_TRESCI_v2.md, template: „Standard artykułu” in
 * plans/INSIEME_PLAN_TRESCI.md). Once seeded, the database row is what the site
 * renders; editing here changes nothing live unless the seed is re-run with
 * --reset. The cover photo is set in the panel and a re-run leaves it alone.
 *
 * Legal state as of Nov 21, 2026. Every rule is from the current consolidated
 * text, read in full (Sejm ELI PDFs, extracted Nov 21, 2026):
 *  - ustawa zasiłkowa, Dz.U. 2026 poz. 854 (stan prawny 17.06.2026): art. 4
 *    ust. 1 (30/90 days), art. 6 ust. 2 pkt 2 (stationary addiction treatment
 *    treated as illness; lit. a alcohol, lit. b drugs), art. 8 (182 days),
 *    art. 11 ust. 1 (80%), art. 12 ust. 2 pkt 1 (no benefit during urlop
 *    bezpłatny), art. 16 (no benefit for the first 5 days when caused by
 *    alcohol abuse), art. 17 ust. 1–1b (paid work / activity contrary to the
 *    purpose, wording from 13.04.2026), art. 55 ust. 3 (contents of the e-ZLA),
 *    art. 55 ust. 4 pkt 1 (direct examination), art. 57 (codes A–E; only B and
 *    D can be left out on the patient's written request), art. 58 ust. 1 (the
 *    payer gets the e-ZLA without the ICD-10 number, pkt 9 — everything else in
 *    art. 55 ust. 3 reaches the employer, including the address of stay, the
 *    doctor's name and the address where they practise), art. 59 ust. 5d–5e
 *    (duty to give the real address of stay and report a change within 3 days),
 *    art. 68 (control by ZUS and the payer);
 *  - Kodeks pracy, Dz.U. 2026 poz. 1245 (stan prawny 27.08.2026): art. 22[1],
 *    22[1b] § 1, 41, 52 § 1, 53 § 1, 92 § 1 pkt 1 and § 3 pkt 2, 174 § 1–2,
 *    229 § 2 and § 4. The later amendment Dz.U. 2026 poz. 1046 (in force
 *    5.11.2026) was not checked article by article — the lawyer should;
 *  - rozporządzenie MPiPS z 15.05.1996 (Dz.U. 2014 poz. 1632), § 2 ust. 2
 *    (notify the employer by the 2nd day of absence);
 *  - ustawa o prawach pacjenta (Dz.U. 2024 poz. 581) art. 13–14, ustawa
 *    o zawodach lekarza (Dz.U. 2026 poz. 37) art. 40, ustawa o wychowaniu
 *    w trzeźwości (Dz.U. 2023 poz. 2151) art. 21 ust. 2, art. 31 ust. 6 pkt 9
 *    (the court curator works with the employer „w razie potrzeby”).
 * Data: ZUS, „Absencja chorobowa w 2025 r.” (Warszawa 2026), section VI–VII:
 * 10,0 tys. code-C certificates (0,04% of all), 99,6 tys. days; 73,9% of
 * men's code-C certificates were F10; ZUS calls filling the C field
 * obligatory; F10 was the top cause of men's hospital absence (306,9 tys.
 * days) plus 65,0 tys. days for women. The comparison „C days < F10 hospital
 * days” is ours and holds whatever the overlap.
 * ZUS FAQ (pacjent) confirms the employer's e-ZLA has no disease number.
 *
 * Deliberately NOT claimed, because no primary source settles it: whether a
 * stay under art. 6 ust. 2 pkt 2 gets code C and the 5-day exclusion. The
 * statute lists the stay separately from „niezdolność … spowodowana
 * nadużyciem alkoholu”; the only source saying „no C for odwyk” is a blog. The
 * text says the law doesn't settle it and the doctor decides. No hospital
 * 70% rate: the current art. 11 and art. 92 say 80% with no hospital rate.
 *
 * Insieme facts (from the cost article and the FAQ seed, client-approved):
 * the centre's doctor issues the sick note for the stay at no extra charge;
 * the stay lasts 4 weeks.
 *
 * Legal review: Kancelaria Prawna 5M Legal, comments dated 02.12.2026
 * („20261202_komentarze do artykulu.docx”). Every recommended wording was
 * applied as given (Dec 4, 2026), with a dash or two set as „–”. Three more
 * lines were brought in line with the same comments: the meta description
 * („możesz dostać L4”, not „należy się”), „Co do zasady bez twojej zgody…”
 * in the body (as in the FAQ answer) and „Co do zasady chroni przed
 * wypowiedzeniem” on the sick-leave card. The firm asked for „Z praktyki
 * ośrodka” to be filled in; with no therapist text yet, the placeholder was
 * removed so the article could go live. Published with the contribution note
 * „Artykuł sporządzony przy udziale Kancelarii Prawnej 5M Legal”.
 *
 * Still open:
 *  1. Ask the centre: does its doctor put code C on alcohol patients' notes,
 *     and which address appears as „adres miejsca udzielania świadczeń”?
 *     If the answer changes anything, adjust „Kod C” and „Co widzi pracodawca”.
 *  2. „Z praktyki ośrodka”: 3–5 sentences from a therapist (how worry about
 *     work delays the decision, how patients arrange the absence), added in
 *     the panel and published with „Opublikuj zmiany”.
 */
import type { ArticleSeed } from "./article-seed";

const ZASILKOWA = "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000854";
const KP = "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260001245";
const USPRAWIEDLIWIANIE = "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20140001632";
const PRAWA_PACJENTA = "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20240000581";
const ZAWOD_LEKARZA = "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20260000037";
const TRZEZWOSC = "https://isap.sejm.gov.pl/isap.nsf/DocDetails.xsp?id=WDU20230002151";
const ZUS_FAQ = "https://www.zus.pl/ezla/najczesciej-zadawane-pytania/pacjent";
const ZUS_RAPORT =
  "https://www.zus.pl/documents/10182/39590/Raport+Absencja+chorobowa+w+2025+roku.pdf/b2b8893f-049d-0782-1787-415168d381b3";
const ZUS_ZMIANY =
  "https://www.zus.pl/-/nowe-przepisy-w-zasi%C5%82kach-i-orzekaniu-co-si%C4%99-zmienia-i-od-kiedy-";
const KCPU = "https://kcpu.gov.pl/";

/** An external link that opens in a new tab, like the NFZ article's. */
const ext = (href: string, label: string) => `<a href="${href}" target="_blank">${label}</a>`;

export const zwolnienieNaOdwykArticleSeed: ArticleSeed = {
  slug: "zwolnienie-lekarskie-na-odwyk",
  categories: ["prawo", "leczenie"],
  contributionNote: "Artykuł sporządzony przy udziale Kancelarii Prawnej 5M Legal",
  title: "Odwyk a praca: zwolnienie lekarskie, kod na L4, czy pracodawca się dowie",
  excerpt:
    "Pobyt w odpowiedniej placówce stacjonarnej w celu leczenia uzależnienia od alkoholu lub narkotyków może być na mocy prawa traktowany na równi z niezdolnością do pracy z powodu choroby. Wyjaśniamy, kiedy przysługuje L4, jakie informacje widzi pracodawca, co oznacza kod C i jak chronią cię przepisy.",
  metaTitle: "Zwolnienie lekarskie na odwyk: czy pracodawca się dowie?",
  metaDescription:
    "Na czas odwyku w ośrodku stacjonarnym możesz dostać L4. Pracodawca nie zobaczy diagnozy, ale widzi m.in. kod C, adres lekarza i twój adres pobytu.",
  sources: [
    {
      title: "Ustawa z 25 czerwca 1999 r. o świadczeniach pieniężnych z ubezpieczenia społecznego w razie choroby i macierzyństwa (Dz.U. 2026 poz. 854)",
      url: ZASILKOWA,
    },
    { title: "Ustawa z 26 czerwca 1974 r. – Kodeks pracy (Dz.U. 2026 poz. 1245)", url: KP },
    {
      title: "Rozporządzenie MPiPS z 15 maja 1996 r. w sprawie sposobu usprawiedliwiania nieobecności w pracy (Dz.U. 2014 poz. 1632)",
      url: USPRAWIEDLIWIANIE,
    },
    { title: "Ustawa z 6 listopada 2008 r. o prawach pacjenta i Rzeczniku Praw Pacjenta (Dz.U. 2024 poz. 581)", url: PRAWA_PACJENTA },
    { title: "Ustawa z 5 grudnia 1996 r. o zawodach lekarza i lekarza dentysty (Dz.U. 2026 poz. 37)", url: ZAWOD_LEKARZA },
    {
      title: "Ustawa z 26 października 1982 r. o wychowaniu w trzeźwości i przeciwdziałaniu alkoholizmowi (Dz.U. 2023 poz. 2151)",
      url: TRZEZWOSC,
    },
    { title: "ZUS: Najczęściej zadawane pytania dotyczące e-ZLA – pacjent", url: ZUS_FAQ },
    { title: "ZUS: Absencja chorobowa w 2025 r., Warszawa 2026", url: ZUS_RAPORT },
    { title: "ZUS: Nowe przepisy w zasiłkach i orzekaniu – co się zmienia i od kiedy, 13 stycznia 2026 r.", url: ZUS_ZMIANY },
  ],
  sections: [
    {
      kind: "text",
      html: `
        <p><strong>Na czas leczenia w ośrodku stacjonarnym możesz otrzymać zwolnienie lekarskie, ponieważ w określonych przypadkach prawo traktuje pobyt na terapii uzależnienia na równi z niezdolnością do pracy z powodu choroby.</strong> Pracodawca nie zobaczy na L4 rozpoznania, bo kod choroby do niego nie trafia. Widzi natomiast daty, ewentualny kod literowy (np. C), nazwisko lekarza z adresem, pod którym przyjmuje, i adres, pod którym przebywasz w czasie zwolnienia. Z tych danych czasem da się czegoś domyślić, ale żądać od ciebie podania diagnozy pracodawcy nie wolno.</p>
        <p><strong>W skrócie:</strong></p>
        <ul>
          <li>Pobyt w stacjonarnym ośrodku leczenia uzależnienia od alkoholu albo narkotyków, prowadzonym przez podmiot leczniczy, ustawa traktuje na równi z chorobą. Dostajesz zwolnienie i co do zasady 80% wynagrodzenia, jeśli masz za sobą co najmniej 30 dni nieprzerwanego ubezpieczenia chorobowego.</li>
          <li>Pracodawca nie widzi kodu choroby. Widzi okres zwolnienia, kod literowy, dane lekarza z adresem placówki i twój adres pobytu.</li>
          <li>Kod C oznacza niezdolność do pracy spowodowaną nadużyciem alkoholu: za pierwsze 5 dni nie dostajesz pieniędzy. Nie możesz poprosić lekarza, żeby go pominął. Kod nie dotyczy narkotyków, leków ani hazardu.</li>
          <li>W czasie zwolnienia pracodawca co do zasady nie może wypowiedzieć ci umowy o pracę, ale umowa na czas określony kończy się w ustalonym terminie.</li>
        </ul>
        <p>Stan prawny na 21 listopada 2026 r. Jeśli przepisy się zmienią, zaktualizujemy ten tekst.</p>

        <h2>Czy na odwyk dostanę zwolnienie lekarskie?</h2>
        <p>Tak, jeśli leczysz się w ośrodku stacjonarnym prowadzonym przez podmiot leczniczy. Ustawa zasiłkowa traktuje „na równi z niezdolnością do pracy z powodu choroby” niemożność wykonywania pracy z powodu pobytu w stacjonarnym zakładzie lecznictwa odwykowego w celu leczenia uzależnienia od alkoholu oraz pobytu w szpitalu albo innym zakładzie leczniczym udzielającym stacjonarnych i całodobowych świadczeń zdrowotnych w celu leczenia uzależnienia od środków odurzających lub substancji psychotropowych (${ext(ZASILKOWA, "art. 6 ust. 2 pkt 2 lit. a i b ustawy zasiłkowej")}). Masz więc takie same prawa jak przy każdym innym L4, również ten sam warunek: pieniądze za czas zwolnienia przysługują po 30 dniach nieprzerwanego ubezpieczenia chorobowego (art. 4 ust. 1 pkt 1 ustawy zasiłkowej, art. 92 § 3 pkt 2 Kodeksu pracy). Leczenia uzależnienia od hazardu ten przepis nie wymienia. Wtedy lekarz wystawia zwolnienie na zwykłych zasadach, jeśli stwierdzi niezdolność do pracy.</p>
        <p>Zwolnienie wystawia lekarz po bezpośrednim badaniu (art. 55 ust. 4). Może to być lekarz prywatnego ośrodka, bo L4 nie zależy od tego, czy leczysz się na NFZ. W Insieme zwolnienie lekarskie na czas pobytu wystawia lekarz, bez dodatkowej opłaty.</p>
        <p>Inaczej jest przy terapii ambulatoryjnej, czyli spotkaniach w poradni, między którymi chodzisz do pracy. Tam zwolnienie nie należy się z samego faktu leczenia. Lekarz wystawia je tylko wtedy, gdy stwierdzi niezdolność do pracy. Jak wybrać formę leczenia i ile się na nie czeka, opisujemy w tekście <a href="/porady/odwyk-na-nfz">o odwyku na NFZ</a>.</p>

        <h2>Ile zapłacą mi za czas odwyku?</h2>
        <p>Co do zasady 80% wynagrodzenia. Jeśli pracujesz na umowie o pracę, przez pierwsze 33 dni zwolnień w roku kalendarzowym płaci pracodawca jako wynagrodzenie chorobowe. Od roku następującego po tym, w którym kończysz 50 lat, jest to 14 dni. Potem dostajesz zasiłek chorobowy, również w wysokości 80% (${ext(KP, "art. 92 Kodeksu pracy")}, art. 11 ustawy zasiłkowej). Za część płaconą przez pracodawcę jego wewnętrzne przepisy mogą przewidywać więcej.</p>
        <p>Zasiłek przysługuje najdłużej przez 182 dni (art. 8), a pobyt w ośrodku trwa zwykle kilka tygodni. W Insieme są to 4 tygodnie, więc limit nie stanowi tu problemu.</p>
        <p>Wyjątkiem jest kod C. Jeśli lekarz go wpisze, za pierwsze 5 dni zwolnienia nie dostaniesz ani wynagrodzenia chorobowego, ani zasiłku (art. 16 ustawy zasiłkowej, art. 92 § 3 Kodeksu pracy). Za kolejne dni pieniądze przysługują normalnie.</p>

        <h2>Co pracodawca widzi na zwolnieniu?</h2>
        <p>Lekarz wysyła e-ZLA do ZUS, a ZUS udostępnia je pracodawcy najpóźniej następnego dnia (art. 58 ust. 1). Pracodawca dostaje wszystkie dane z zaświadczenia oprócz jednej rzeczy, numeru statystycznego choroby, czyli kodu rozpoznania. ZUS potwierdza to wprost: „E-ZLA dla płatnika składek nie zawiera numeru statystycznego choroby” (${ext(ZUS_FAQ, "ZUS, pytania o e-ZLA")}).</p>
        <p>Pracodawca widzi więc (art. 55 ust. 3 w zw. z art. 58 ust. 1 ustawy zasiłkowej):</p>
        <ul>
          <li>okres zwolnienia, a jeśli leczysz się w szpitalu – także okres pobytu w szpitalu;</li>
          <li>kod literowy, jeśli lekarz go wpisał (A, B, C, D albo E);</li>
          <li>wskazanie „chory powinien leżeć” albo „chory może chodzić”;</li>
          <li>imię i nazwisko lekarza, numer jego prawa wykonywania zawodu i adres miejsca, w którym przyjmuje;</li>
          <li>adres, pod którym przebywasz w czasie zwolnienia.</li>
        </ul>
        <p><strong>Rozpoznanie jest ukryte, ale adresy nie.</strong> Jeśli zwolnienie wystawia lekarz ośrodka, a ty w nim mieszkasz, pracodawca zobaczy adres ośrodka. Sam adres nie mówi, czym zajmuje się placówka, ale łatwo go wyszukać. Nie podawaj jednak innego adresu niż ten, pod którym naprawdę jesteś. Masz obowiązek podać lekarzowi adres pobytu, a jeśli zmienisz go w trakcie zwolnienia, musisz w ciągu 3 dni zawiadomić pracodawcę i ZUS (art. 59 ust. 5d i 5e). ZUS i pracodawca mogą też sprawdzić, czy korzystasz ze zwolnienia zgodnie z jego celem (art. 68).</p>

        <h2>Kod C na L4: co oznacza i kiedy się pojawia</h2>
        <p>Kod C „oznacza niezdolność do pracy spowodowaną nadużyciem alkoholu” (${ext(ZASILKOWA, "art. 57 ust. 1 ustawy zasiłkowej")}). Wpisuje go lekarz, a pracodawca go widzi, bo od niego zależy, czy zapłaci za pierwsze 5 dni. Dlatego kod C to najprostsza droga, którą pracodawca może się dowiedzieć, że chodziło o alkohol.</p>
        <p><strong>Nie możesz poprosić, żeby lekarz go pominął.</strong> Na pisemny wniosek pacjenta lekarz nie wpisuje tylko kodów B (ciąża) i D (gruźlica) (art. 57 ust. 2). ZUS określa wypełnienie pola z kodem C jako obowiązkowe.</p>
        <p><strong>Czy kod C trafi na zwolnienie na czas terapii w ośrodku?</strong> Przepisy nie rozstrzygają tego wprost. Pobyt w stacjonarnym zakładzie lecznictwa odwykowego ustawa wymienia osobno, jako sytuację traktowaną na równi z chorobą, a kod C opisuje niezdolność do pracy „spowodowaną nadużyciem alkoholu”. Ocenę w konkretnym przypadku przepisy zostawiają lekarzowi. Jeśli to dla ciebie ważne, zapytaj go przed wystawieniem zwolnienia, jaki kod wpisze.</p>
        <p>Dane ZUS pokazują, że kod C nie pojawia się na każdym zwolnieniu związanym z alkoholem. W 2025 r. wystawiono 10 tys. zaświadczeń z kodem C, czyli 0,04% wszystkich, łącznie na 99,6 tys. dni. W tym samym roku pobyty w szpitalu z powodu zaburzeń spowodowanych alkoholem trwały łącznie ponad 370 tys. dni, a u mężczyzn dały więcej dni zwolnień szpitalnych niż jakakolwiek inna przyczyna (${ext(ZUS_RAPORT, "ZUS, Absencja chorobowa w 2025 r.")}). Nie jesteś więc jedyną osobą w takiej sytuacji.</p>
        <p><strong>Narkotyki, leki i hazard nie mają swojego kodu.</strong> Kod C dotyczy wyłącznie alkoholu, a pozostałe kody oznaczają ciążę, gruźlicę, chorobę zakaźną o okresie wylęgania dłuższym niż 14 dni lub inną chorobę, której objawy ujawniają się po ponad 14 dniach, oraz ponowną niezdolność do pracy z powodu tej samej choroby po przerwie nie dłuższej niż 60 dni. Zwolnienie na czas leczenia innego uzależnienia wygląda więc dla pracodawcy jak każde inne, poza adresami, o których mowa wyżej.</p>

        <h2>Czy muszę powiedzieć pracodawcy, dlaczego mnie nie ma?</h2>
        <p>Musisz zgłosić nieobecność i jej przewidywany czas niezwłocznie, najpóźniej drugiego dnia (${ext(USPRAWIEDLIWIANIE, "§ 2 ust. 2 rozporządzenia w sprawie usprawiedliwiania nieobecności")}). Wystarczy, że powiesz, że jesteś na zwolnieniu lekarskim i do kiedy. Jeśli z góry wiesz o terminie przyjęcia do ośrodka, masz obowiązek uprzedzić o nieobecności wcześniej (§ 2 ust. 1 rozporządzenia).</p>
        <p>Nie musisz mówić, na co chorujesz. Kodeks pracy nie pozwala pracodawcy żądać danych o zdrowiu (art. 22¹ § 1 i § 3), a na podstawie twojej zgody może je przetwarzać tylko wtedy, gdy przekażesz je z własnej inicjatywy (art. 22¹b § 1). Lekarz i inne osoby wykonujące zawód medyczny muszą zachować w tajemnicy informacje o twoim zdrowiu (${ext(PRAWA_PACJENTA, "art. 13–14 ustawy o prawach pacjenta")}, ${ext(ZAWOD_LEKARZA, "art. 40 ustawy o zawodach lekarza")}). Co do zasady bez twojej zgody nie potwierdzą pracodawcy, że się u nich leczysz.</p>

        <h2>Czy mogą mnie zwolnić z pracy, bo idę na odwyk?</h2>
        <p>W czasie zwolnienia lekarskiego pracodawca nie może wypowiedzieć ci umowy o pracę (art. 41 Kodeksu pracy). Rozwiązać ją bez wypowiedzenia z powodu długiej choroby może dopiero po długim czasie. Jeśli pracujesz u niego krócej niż 6 miesięcy, musi to być ponad 3 miesiące nieobecności. Przy dłuższym stażu musi minąć cały okres wynagrodzenia i zasiłku oraz pierwsze 3 miesiące świadczenia rehabilitacyjnego (art. 53 § 1). Kilkutygodniowy pobyt w ośrodku jest daleko od tych granic.</p>
        <p>Ta ochrona dotyczy wypowiedzenia. Nie chroni przed rozwiązaniem umowy bez wypowiedzenia z winy pracownika, np. za ciężkie naruszenie podstawowych obowiązków (art. 52 § 1 pkt 1), nie przedłuża umowy na czas określony, która kończy się w ustalonym terminie (art. 30 § 1 pkt 4), i nie obowiązuje w razie upadłości lub likwidacji pracodawcy (art. 41¹ § 1).</p>

        <h2>Po powrocie: badania kontrolne</h2>
        <p>Jeśli zwolnienie trwało dłużej niż 30 dni, przed powrotem do pracy czekają cię kontrolne badania lekarskie u lekarza medycyny pracy (art. 229 § 2 Kodeksu pracy). Pracodawca dostaje z nich orzeczenie, czy możesz wykonywać pracę na swoim stanowisku. Lekarza medycyny pracy obowiązuje tajemnica lekarska tak samo jak każdego innego lekarza.</p>

        <h2>Zwolnienie, urlop czy urlop bezpłatny?</h2>
        <p>Na czas leczenia masz trzy możliwości. Każda inaczej wpływa na pieniądze i na to, co wie pracodawca.</p>
      `,
    },
    {
      kind: "cards",
      heading: "",
      cards: [
        {
          title: "Zwolnienie lekarskie",
          description:
            "Co do zasady 80% wynagrodzenia, przy kodzie C bez pieniędzy za pierwsze 5 dni. Co do zasady chroni przed wypowiedzeniem. Pracodawca widzi okres, kod literowy, dane lekarza i twój adres pobytu, ale nie rozpoznanie.",
        },
        {
          title: "Urlop wypoczynkowy",
          description:
            "Pełne wynagrodzenie, ochrona przed wypowiedzeniem i żadnych danych o zdrowiu po stronie pracodawcy, o ile ośrodek nie wystawi ci w tym czasie zwolnienia – wtedy pracodawca je otrzyma, a niewykorzystaną część urlopu dostaniesz później. Wykorzystujesz jednak dni urlopu, a kilkutygodniowy pobyt może pochłonąć większość rocznej puli.",
        },
        {
          title: "Urlop bezpłatny",
          description:
            "Pracodawca może go udzielić na twój wniosek, ale nie musi (art. 174 Kodeksu pracy). Nie dostajesz wynagrodzenia ani zasiłku, a czas urlopu nie wlicza się do stażu, od którego zależą uprawnienia pracownicze.",
        },
      ],
    },
    {
      kind: "text",
      html: `
        <p>Leczenie nie musi czekać na dobry moment w pracy. Zwolnienie lekarskie jest przewidziane właśnie na czas leczenia, a o jego wystawieniu decyduje lekarz. Jeśli zastanawiasz się, ile kosztuje sama terapia, przeczytaj, <a href="/porady/ile-kosztuje-odwyk">ile kosztuje odwyk prywatnie</a>.</p>

        <h2>Kiedy natychmiast szukać pomocy</h2>
        <p>Nagłe odstawienie alkoholu po długim, codziennym piciu, np. w ostatnich dniach przed przyjęciem do ośrodka, wymaga pilnej pomocy lekarza. Mogą wtedy wystąpić drgawki albo majaczenie alkoholowe. Przy drgawkach albo utracie przytomności dzwoń pod <a href="tel:112">112</a>. Więcej o tym, <a href="/detoks-i-kwalifikacja">kiedy potrzebny jest detoks</a>.</p>
      `,
    },
    {
      kind: "steps",
      heading: "Co możesz zrobić teraz",
      steps: [
        {
          title: "Zapytaj ośrodek o zwolnienie przed przyjęciem",
          description:
            "Dowiedz się, kto wystawi zwolnienie, od którego dnia i jaki adres się na nim znajdzie. Jeśli kod C ma dla ciebie znaczenie, zapytaj o niego lekarza, zanim wystawi zwolnienie.",
        },
        {
          title: "Zgłoś nieobecność w pracy",
          description:
            "Niezwłocznie, najpóźniej drugiego dnia nieobecności, poinformuj pracodawcę, że jesteś na zwolnieniu lekarskim i do kiedy, a jeśli znasz termin przyjęcia do ośrodka – uprzedź go wcześniej. Nie musisz podawać rozpoznania.",
        },
        {
          title: "Podaj prawdziwy adres pobytu",
          description:
            "Lekarz wpisuje go na zwolnieniu. Jeśli w trakcie zwolnienia przeniesiesz się gdzie indziej, w ciągu 3 dni zawiadom pracodawcę i ZUS.",
        },
        {
          title: "Nie wiesz jeszcze, czy to uzależnienie?",
          description:
            "Krótki, anonimowy test przesiewowy pomoże uporządkować to, co się dzieje. Możesz też zadzwonić na bezpłatny Telefon Zaufania Uzależnienia KCPU: 800 199 990, codziennie od 16:00 do 21:00.",
        },
      ],
    },
    {
      kind: "text",
      html: `
        <p>Przydatne: <a href="/testy/czy-to-juz-problem">test „Czy to już problem?”</a>, <a href="/porady/odwyk-na-nfz">jak zacząć leczenie na NFZ</a>, ${ext(KCPU, "Krajowe Centrum Przeciwdziałania Uzależnieniom")} i <a href="/program">jak wygląda leczenie w Insieme</a>.</p>

        <h2>Pytania i odpowiedzi</h2>
        <h3>Czy lekarz może nie wpisać kodu C, jeśli go poproszę?</h3>
        <p>Nie. Pacjent może poprosić o pominięcie tylko kodów B i D. Kod C lekarz wpisuje wtedy, gdy uzna, że niezdolność do pracy spowodowało nadużycie alkoholu. Lekarzowi, który powtarzalnie wpisuje kody niezgodnie z przepisami, ZUS może cofnąć upoważnienie do wystawiania zwolnień (art. 60 ust. 2 ustawy zasiłkowej).</p>
        <h3>Czy w czasie odwyku mogę pracować zdalnie, żeby nikt się nie dowiedział?</h3>
        <p>Nie, jeśli jesteś na zwolnieniu. Praca zarobkowa w czasie L4 oznacza utratę pieniędzy za cały okres zwolnienia. Wyjątkiem są tylko pojedyncze czynności wymuszone istotnymi okolicznościami, a polecenie pracodawcy taką okolicznością nie jest (${ext(ZASILKOWA, "art. 17 ustawy zasiłkowej")} w brzmieniu od 13 kwietnia 2026 r., ${ext(ZUS_ZMIANY, "wyjaśnienie ZUS")}). W ośrodku stacjonarnym terapia i tak wypełnia większość dnia.</p>
        <h3>Czy ośrodek może potwierdzić pracodawcy, że się w nim leczę?</h3>
        <p>Co do zasady nie bez twojej zgody. Informacje o pacjencie i jego zdrowiu są objęte tajemnicą, a wyjątki dotyczą m.in. zgody pacjenta, niebezpieczeństwa dla życia lub zdrowia pacjenta lub innych osób albo przepisów szczególnych (art. 14 ust. 2 ustawy o prawach pacjenta).</p>
        <h3>Czy pracodawca dowie się o leczeniu nakazanym przez sąd?</h3>
        <p>Może. Jeśli sąd zobowiązał kogoś do leczenia odwykowego i ustanowił nadzór kuratora, kurator w razie potrzeby współdziała z pracodawcą (${ext(TRZEZWOSC, "art. 31 ust. 6 ustawy o wychowaniu w trzeźwości")}). Przy leczeniu podjętym z własnej woli żaden przepis nie przewiduje zawiadamiania pracodawcy. Jak wygląda procedura sądowa, opisujemy w tekście o <a href="/porady/przymusowe-leczenie-alkoholika">przymusowym leczeniu</a>.</p>
        <h3>Prowadzę firmę albo pracuję na zleceniu. Czy dostanę zasiłek?</h3>
        <p>Tak, jeśli opłacasz dobrowolne ubezpieczenie chorobowe i trwa ono bez przerwy co najmniej 90 dni (art. 4 ust. 1 pkt 2 ustawy zasiłkowej). Jeśli prowadzisz firmę i w dniu powstania prawa do zasiłku masz zaległości składkowe przekraczające 1% minimalnego wynagrodzenia, zasiłek dostaniesz dopiero po spłacie całego zadłużenia, a jeśli nie spłacisz go w ciągu 6 miesięcy, prawo do zasiłku się przedawni (art. 2a ust. 1 i 2 ustawy zasiłkowej). Kod C działa tak samo: za pierwsze 5 dni zasiłku nie ma.</p>
      `,
    },
    {
      kind: "cta",
      heading: "Chcesz zacząć leczenie i boisz się o pracę?",
      text: "Zadzwoń. Powiemy, jak wygląda przyjęcie do Insieme i zwolnienie na czas pobytu. Rozmowa nie zobowiązuje do przyjazdu i nie musisz podawać nazwiska.",
      buttonLabel: "Zadzwoń: 669 916 005",
      buttonHref: "tel:+48669916005",
    },
  ],
};
