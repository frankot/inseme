/**
 * „Co po wyjściu z ośrodka? Dlaczego kontynuacja terapii może decydować
 * o trwałości zmiany” — seed source for `npm run seed:article:po-osrodku`
 * (template: „Standard artykułu” in plans/INSIEME_PLAN_TRESCI.md). Once
 * seeded, the database row is what the site renders; editing here changes
 * nothing live unless the seed is re-run with --reset.
 *
 * Every outside claim below was read in the source itself on Nov 30, 2026
 * (full text or abstract, not a summary of it):
 *  - NIDA, „Treatment and Recovery” (Drugs, Brains, and Behavior, July 2020):
 *    relapse doesn't mean treatment failed; resume, modify or try another
 *    treatment. The 40–60% vs 50–70% (hypertension, asthma) figures are in
 *    the page's chart, credited to JAMA 2000;284:1689–1695.
 *  - McLellan et al., JAMA 2000 (abstract via Europe PMC): relapse rates
 *    similar across the illnesses; dependence treated as acute; long-term
 *    care (medication management, continued monitoring) produces lasting
 *    benefits.
 *  - McKay 2021, Alcohol Res 41(1):01 (full text via Europe PMC): goals of
 *    continuing care; small-to-moderate pooled effects; longer duration with
 *    active engagement „may produce more consistently positive results”;
 *    positive studies in the earlier review had planned durations of at least
 *    12 months; higher-risk patients may benefit more; dropout and changing
 *    needs are the two main challenges; quality indicators (self-help info,
 *    relapse prevention, family, behavioural + medications, ≥3 months of
 *    follow-up, patient involved in the plan).
 *  - Blodgett et al. 2014, J Subst Abuse Treat 46(2):87–97 (abstract via
 *    Europe PMC): 33 trials found, 19 with a no/minimal control; small but
 *    significant effect at the end (g=0.187) and at follow-up (g=0.271); no
 *    significant moderators; „at least modest benefit”.
 *  - Kelly, Humphreys, Ferri 2020, Cochrane CD012880 (cochrane.org page):
 *    27 studies, 10 565 participants; manualized AA/TSF vs other established
 *    treatments (e.g. CBT): continuous abstinence at 12 months RR 1.21
 *    (1.03–1.42), high certainty; effect „largely by fostering increased AA
 *    participation beyond the end of the TSF intervention”.
 *  - Hendershot et al. 2011, Subst Abuse Treat Prev Policy 6:17 (PMC full
 *    text): high-risk situations and their examples; a lapse „is seen not as
 *    a dead end”; abstinence violation effect; lapse management plans.
 *  - WHO, „Opioid overdose” fact sheet (29 Aug 2025): resumption after an
 *    extended period of abstinence (e.g. after detoxification, cessation of
 *    treatment) and combining opioids with alcohol or benzodiazepines are risk
 *    factors; naloxone can prevent death if given in time. The page does NOT
 *    mention tolerance, so the text does not either.
 *  - pacjent.gov.pl „Leczenie ambulatoryjne dorosłych” (NFZ, mod. 15.04.2025):
 *    no referral to a poradnia leczenia uzależnień; it treats współuzależnieni
 *    too (definition quoted); free medical advice and therapy by the listed
 *    professions.
 *  - KCPU, „Leczenie osób uzależnionych…”: drug treatment free regardless of
 *    insurance (art. 26 ust. 5 ustawy o przeciwdziałaniu narkomanii);
 *    post-rehabilitation programmes are part of the system. KCPU homepage:
 *    800 199 990, free, daily 16.00–21.00.
 *  - gov.pl/web/zdrowie (CZP): 800 70 2222 listed; CZP give free help round
 *    the clock without referral or appointment. centrumwsparcia.pl: 800 70
 *    2222 free, 24/7.
 *  - aa.org.pl/o-nas: „Uczestnictwo w AA nic nie kosztuje”, „Jedynym
 *    warunkiem jest chęć zaprzestania picia”. anonimowinarkomani.org: „W NA
 *    nie ma składek ani opłat”. al-anon.org.pl: for families and friends.
 *
 * Read but deliberately NOT used: Hendershot's „80–95% relapse in 12 months”
 * (it is about alcohol or tobacco cessation attempts in general, not treated
 * patients — misleading here); Moos & Moos 2006 (the help effect on relapse
 * lost significance next to other predictors). Not verifiable, so left out:
 * NIDA's Principles (archive host unreachable), the EUDA evidence summary
 * (403), Strang et al. 2003 on overdose after detox (no text reachable),
 * 116 123 (not on an official page), whether Al-Anon is free, AA group
 * counts (only AA's own dated surveys).
 *
 * Internal advice with no outside source: the „codzienne picie po nawrocie”
 * line only sends the reader to a doctor and to /detoks-i-kwalifikacja.
 *
 * Insieme facts are the client's own, already on the site: 28 days of stay;
 * „pisemne podsumowanie terapii z zaleceniami” included in the price
 * (cennik); programme ambulatoryjny = weekly group therapy, at least two
 * individual sessions a month, work on risk situations and relapse
 * prevention (CMS /program), priced separately (cennik); the whole process
 * „standardowo około 12–13 miesięcy” (FAQ); family support incl. preparing
 * for the return (program); patients after a relapse are admitted (FAQ);
 * a private therapy session costs „zwykle 250–300 zł” (cennik, cost article).
 *
 * Before publishing:
 *  1. The centre confirms the length. The live /program page says the
 *     programme ambulatoryjny alone takes „ok. 12–13 miesięcy”, while /cennik
 *     and the cost article say „zwykle 10–12 miesięcy”. This text uses the
 *     FAQ wording (whole process, stay included, ~12–13 months).
 *  2. Ask the centre whether the outpatient team calls a patient who misses
 *     sessions. The research rewards that; if yes, say so in „Z praktyki”.
 *  3. „Z praktyki ośrodka” is written from a 10-minute talk with a
 *     therapist, and a reviewer is set in /admin/articles.
 */
import type { ArticleSeed } from "./article-seed";

const NIDA =
  "https://nida.nih.gov/publications/drugs-brains-behavior-science-addiction/treatment-recovery";
const MCLELLAN = "https://doi.org/10.1001/jama.284.13.1689";
const MCKAY = "https://pmc.ncbi.nlm.nih.gov/articles/PMC7813220/";
const BLODGETT = "https://pmc.ncbi.nlm.nih.gov/articles/PMC3840113/";
const COCHRANE =
  "https://www.cochrane.org/CD012880/ADDICTN_alcoholics-anonymous-aa-and-other-12-step-programs-alcohol-use-disorder";
const HENDERSHOT = "https://pmc.ncbi.nlm.nih.gov/articles/PMC3163190/";
const WHO_OPIOIDY = "https://www.who.int/news-room/fact-sheets/detail/opioid-overdose";
const PORADNIA = "https://pacjent.gov.pl/leczenie-ambulatoryjne-doroslych";
const KCPU_LECZENIE =
  "https://kcpu.gov.pl/szkody-zdrowotne-i-uzaleznienia/leczenie-osob-uzaleznionych-od-substancji-psychoaktywnych-oraz-ich-bliskich/";
const KCPU = "https://kcpu.gov.pl/";
const CZP = "https://www.gov.pl/web/zdrowie/centra-zdrowia-psychicznego";
const CENTRUM_WSPARCIA = "https://centrumwsparcia.pl/";
const AA = "https://aa.org.pl/o-nas/";
const NA = "https://anonimowinarkomani.org/dla-nowoprzybylego/";
const ALANON = "https://al-anon.org.pl/dla-nowo-przybylych/";

/** An external link that opens in a new tab, like the other articles'. */
const ext = (href: string, label: string) => `<a href="${href}" target="_blank">${label}</a>`;

export const coPoWyjsciuArticleSeed: ArticleSeed = {
  slug: "co-po-wyjsciu-z-osrodka",
  categories: ["po-leczeniu"],
  title: "Co po wyjściu z ośrodka? Dlaczego kontynuacja terapii może decydować o trwałości zmiany",
  excerpt:
    "Pobyt w ośrodku to intensywny początek leczenia, nie jego koniec. Wyjaśniamy, co mówią badania o terapii po wyjściu, gdzie ją kontynuować i co robić, gdy wraca picie albo branie.",
  metaTitle: "Co po wyjściu z ośrodka? Kontynuacja terapii uzależnienia",
  metaDescription:
    "Pobyt w ośrodku to początek leczenia. Co mówią badania o terapii po wyjściu, gdzie ją kontynuować bez skierowania i co robić, gdy zdarzy się nawrót.",
  sources: [
    { title: "NIDA: Treatment and Recovery. Drugs, Brains, and Behavior: The Science of Addiction, lipiec 2020", url: NIDA },
    {
      title: "McLellan AT, Lewis DC, O'Brien CP, Kleber HD. Drug dependence, a chronic medical illness. JAMA 2000;284(13):1689–1695",
      url: MCLELLAN,
    },
    {
      title: "McKay JR. Impact of Continuing Care on Recovery From Substance Use Disorder. Alcohol Research: Current Reviews 2021;41(1):01",
      url: MCKAY,
    },
    {
      title: "Blodgett JC i in. How effective is continuing care for substance use disorders? A meta-analytic review. Journal of Substance Abuse Treatment 2014;46(2):87–97",
      url: BLODGETT,
    },
    {
      title: "Kelly JF, Humphreys K, Ferri M. Alcoholics Anonymous and other 12-step programs for alcohol use disorder. Cochrane Database of Systematic Reviews 2020, CD012880",
      url: COCHRANE,
    },
    {
      title: "Hendershot CS, Witkiewitz K, George WH, Marlatt GA. Relapse prevention for addictive behaviors. Substance Abuse Treatment, Prevention, and Policy 2011;6:17",
      url: HENDERSHOT,
    },
    { title: "WHO: Opioid overdose, 29 sierpnia 2025 r.", url: WHO_OPIOIDY },
    { title: "pacjent.gov.pl (NFZ): Leczenie ambulatoryjne dorosłych, aktualizacja 15.04.2025", url: PORADNIA },
    { title: "KCPU: Leczenie osób uzależnionych od substancji psychoaktywnych oraz ich bliskich", url: KCPU_LECZENIE },
    { title: "Ministerstwo Zdrowia: Centra Zdrowia Psychicznego", url: CZP },
    { title: "Centrum Wsparcia dla osób dorosłych w kryzysie psychicznym", url: CENTRUM_WSPARCIA },
    { title: "Anonimowi Alkoholicy w Polsce: O nas", url: AA },
    { title: "Anonimowi Narkomani w Polsce: Dla nowoprzybyłego", url: NA },
    { title: "Al-Anon w Polsce: Dla nowo przybyłych", url: ALANON },
  ],
  sections: [
    {
      kind: "text",
      html: `
        <p><strong>Po wyjściu z ośrodka leczenie powinno trwać dalej: w programie ambulatoryjnym ośrodka, w poradni leczenia uzależnień albo u terapeuty w gabinecie, najlepiej razem z grupą wsparcia.</strong> Uzależnienie może mieć przewlekły przebieg, a nawroty zdarzają się mniej więcej tak często jak przy innych chorobach przewlekłych. Badania pokazują, że dalsza terapia po intensywnym etapie leczenia daje korzyść umiarkowaną, ale realną. Według przeglądów badań częściej przynosi dobre wyniki wtedy, gdy trwa dłużej, a terapeuci aktywnie dbają o to, żeby pacjent z niej nie wypadł.</p>
        <p><strong>W skrócie:</strong></p>
        <ul>
          <li>Pobyt w ośrodku to intensywny pierwszy etap. Zmianę, którą tam zaczynasz, utrwalasz już w domu, w pracy i w relacjach.</li>
          <li>Nawrót nie oznacza, że leczenie nie zadziałało. To sygnał, żeby do niego wrócić, zmienić je albo spróbować innej formy.</li>
          <li>W badaniach dobre wyniki częściej dawała kontynuacja planowana na co najmniej 12 miesięcy, w której terapeuci aktywnie utrzymywali kontakt z pacjentem.</li>
          <li>Do poradni leczenia uzależnień nie potrzebujesz skierowania, a udział w mityngach AA i NA nic nie kosztuje.</li>
        </ul>

        <h2>Czy sam pobyt w ośrodku wystarczy?</h2>
        <p>Zwykle nie i nie wynika to ze słabości programu. Amerykański Narodowy Instytut ds. Nadużywania Narkotyków (NIDA) porównuje je z innymi chorobami przewlekłymi. Według zestawienia NIDA nawroty po leczeniu zdarzają się u 40–60% osób leczonych z uzależnienia i u 50–70% osób leczonych z powodu nadciśnienia albo astmy (${ext(NIDA, "NIDA")}).</p>
        <p>Zestawienie pochodzi z przeglądu opublikowanego w JAMA. Jego autorzy zwrócili uwagę, że uzależnienie zwykle leczono jak chorobę ostrą. Wyniki ich przeglądu sugerują, że trwałe korzyści daje długoterminowa opieka, czyli prowadzenie leczenia farmakologicznego i stała kontrola stanu pacjenta (${ext(MCLELLAN, "McLellan i in., 2000")}).</p>
        <p>Dlatego w Insieme 28 dni pobytu to pierwszy etap. Po nim zaczyna się program ambulatoryjny, a cały proces, razem z pobytem, trwa standardowo około 12–13 miesięcy. Jak wygląda całe leczenie, opisujemy na stronach o <a href="/leczenie-alkoholizmu">leczeniu alkoholizmu</a> i <a href="/leczenie-narkomanii">leczeniu narkomanii</a>.</p>

        <h2>Dlaczego po powrocie do domu bywa trudniej?</h2>
        <p>W ośrodku dzień ma stały rytm, a zespół terapeutyczny jest na miejscu przez całą dobę. Po wyjściu wracają relacje, praca, obowiązki, stres i sytuacje, które wcześniej prowadziły do picia albo brania.</p>
        <p>Badacze nazywają je sytuacjami wysokiego ryzyka, czyli każdą okolicznością, w której łatwiej wrócić do dawnego zachowania. Mogą to być trudne emocje i spadek wiary we własne siły, miejsca i bodźce kojarzone z piciem lub braniem, a także stan organizmu, na przykład objawy odstawienia (${ext(HENDERSHOT, "Hendershot i in., 2011")}). Twoja sytuacja zmienia się też z czasem. Dlatego dobra opieka po leczeniu regularnie sprawdza, jak sobie radzisz, i zmienia plan, gdy trzeba (${ext(MCKAY, "McKay, 2021")}).</p>

        <h2>Co daje terapia po wyjściu z ośrodka? Co mówią badania</h2>
        <p>Dalszą opiekę po intensywnym etapie leczenia badacze nazywają kontynuacją leczenia (ang. <em>continuing care</em>). Ma utrwalić to, co udało się osiągnąć w pierwszym etapie, i nie dopuścić do tego, żeby ewentualny nawrót rozwinął się tak bardzo, że znów potrzebne będzie intensywne leczenie (${ext(MCKAY, "McKay, 2021")}).</p>
        <p>Metaanaliza 19 badań z grupą porównawczą wykazała, że osoby objęte kontynuacją miały lepsze wyniki niż osoby bez niej albo z minimalnym wsparciem. Różnica była mała, ale statystycznie istotna, zarówno na koniec kontynuacji, jak i w późniejszych badaniach kontrolnych. Autorzy podsumowali, że kontynuacja daje co najmniej umiarkowaną korzyść (${ext(BLODGETT, "Blodgett i in., 2014")}).</p>
        <p>Ważniejsze od średniej jest to, które programy działały lepiej. Według przeglądu badań dobre wyniki może częściej dawać kontynuacja dłuższa, w której terapeuci aktywnie starają się utrzymać pacjenta w leczeniu, na przykład dzwonią do niego. W badaniach z pozytywnym wynikiem planowany czas kontynuacji wynosił zwykle co najmniej 12 miesięcy. Więcej mogą zyskać osoby z wyższym ryzykiem nawrotu, na przykład te, które piły lub brały jeszcze w pierwszym etapie leczenia albo mają słabe wsparcie bliskich (${ext(MCKAY, "McKay, 2021")}).</p>
        <p>Ten sam przegląd jako jedno z dwóch głównych wyzwań wskazuje to, że pacjenci rezygnują z kontynuacji. Dlatego warto umówić dalszą terapię, zanim jeszcze wyjdziesz z ośrodka.</p>

        <h2>Grupy wsparcia: AA, NA i Al-Anon</h2>
        <p>Najlepiej przebadaną formą wsparcia w uzależnieniu od alkoholu są wspólnoty dwunastu kroków. Przegląd Cochrane z 2020 r. objął 27 badań i ponad 10,5 tys. uczestników. Z wysoką pewnością dowodów wykazał, że programy prowadzone przez specjalistów według podręcznika i zachęcające do udziału w AA częściej niż inne uznane metody, na przykład terapia poznawczo-behawioralna, prowadziły do ciągłej abstynencji przez 12 miesięcy. Autorzy tłumaczą to głównie tym, że uczestnicy chodzili na mityngi także po zakończeniu programu (${ext(COCHRANE, "Kelly i in., 2020")}).</p>
        <p>Udział w AA nic nie kosztuje, a jedynym warunkiem jest chęć zaprzestania picia (${ext(AA, "AA w Polsce")}). Wspólnota Anonimowych Narkomanów działa podobnie: nie ma w niej składek ani opłat, a warunkiem jest pragnienie zaprzestania brania (${ext(NA, "NA w Polsce")}). Na stronach obu wspólnot znajdziesz wyszukiwarkę mityngów. Rodziny i przyjaciele osób pijących mogą korzystać z grup ${ext(ALANON, "Al-Anon")}.</p>

        <h2>Gdzie kontynuować leczenie po ośrodku?</h2>
        <p>Możliwości jest kilka i można je łączyć, na przykład terapię w poradni z mityngami.</p>
      `,
    },
    {
      kind: "cards",
      heading: "",
      cards: [
        {
          title: "Program ambulatoryjny ośrodka",
          description:
            "W Insieme to terapia grupowa raz w tygodniu i co najmniej dwie sesje indywidualne w miesiącu, w tym praca nad sytuacjami ryzyka i zapobieganiem nawrotom. Program jest płatny osobno.",
        },
        {
          title: "Poradnia leczenia uzależnień",
          description:
            "Nie potrzebujesz skierowania. W poradni z umową z NFZ masz prawo do bezpłatnych porad lekarskich oraz terapii prowadzonej przez specjalistę psychoterapii uzależnień, psychologa, psychoterapeutę lub instruktora terapii uzależnień.",
        },
        {
          title: "Terapeuta w gabinecie prywatnym",
          description:
            "Sesja z psychoterapeutą uzależnień kosztuje zwykle 250–300 zł. Zapytaj przed pierwszym spotkaniem o kwalifikacje terapeuty w terapii uzależnień.",
        },
        {
          title: "Grupy wsparcia",
          description:
            "AA dla osób uzależnionych od alkoholu, NA dla osób uzależnionych od narkotyków, Al-Anon dla rodzin i przyjaciół. Udział w AA i NA nic nie kosztuje.",
        },
      ],
    },
    {
      kind: "text",
      html: `
        <p>Jeśli leczysz się z uzależnienia od narkotyków, w publicznym systemie leczenie, rehabilitacja i reintegracja są bezpłatne, także bez ubezpieczenia zdrowotnego (art. 26 ust. 5 ustawy o przeciwdziałaniu narkomanii). Częścią systemu są też programy postrehabilitacyjne (${ext(KCPU_LECZENIE, "KCPU")}). Kolejki i zasady leczenia na NFZ opisujemy w tekście o <a href="/porady/odwyk-na-nfz">odwyku na NFZ</a>.</p>

        <h2>Co zrobić, gdy po terapii zdarzy się zapicie albo wzięcie?</h2>
        <p>Nie musi to oznaczać powrotu do dawnego picia ani tego, że leczenie poszło na marne. NIDA pisze wprost, że nawrót nie oznacza porażki leczenia. Jest sygnałem, żeby porozmawiać z lekarzem albo terapeutą i wrócić do leczenia, zmienić je albo spróbować innego (${ext(NIDA, "NIDA")}).</p>
        <p>W modelu zapobiegania nawrotom pojedyncze zapicie po okresie abstynencji (ang. <em>lapse</em>) nie jest ślepym zaułkiem. Może skończyć się powrotem do dawnego wzorca, ale może też zostać szybko zatrzymane. Dużo zależy od tego, jak je odczytasz. Jeśli uznasz je za dowód osobistej porażki, łatwiej o poczucie winy i porzucenie celu. Badacze nazywają to efektem naruszenia abstynencji. Pomaga plan na wypadek wpadki przygotowany zawczasu: co zrobisz, do kogo zadzwonisz i kiedy wrócisz na terapię (${ext(HENDERSHOT, "Hendershot i in., 2011")}).</p>
        <p>Jeśli potrzebujesz znowu leczenia stacjonarnego, nawrót nie zamyka drogi. W Insieme przyjmujemy także osoby, które już się leczyły. W kwalifikacji rozmawiamy o tym, co wtedy pomogło, a co nie, i od tego zaczynamy.</p>

        <h2>Jak bliscy mogą pomóc po powrocie?</h2>
        <p>Powrót do domu zmienia życie całej rodziny i bliscy też mogą dostać pomoc. W poradni leczenia uzależnień leczy się nie tylko osoby uzależnione, ale też współuzależnione, czyli osoby, które mieszkają i gospodarują razem z osobą uzależnioną albo pozostają z nią w związku emocjonalnym. Skierowanie nie jest potrzebne (${ext(PORADNIA, "pacjent.gov.pl")}). Zaangażowanie rodziny to jeden ze wskaźników jakości opieki po leczeniu, wymienionych w przeglądzie wytycznych (${ext(MCKAY, "McKay, 2021")}).</p>
        <p>W Insieme wsparcie dla rodziny obejmuje przygotowanie do powrotu bliskiej osoby. Rozmawiamy o tym, czego się spodziewać po zakończeniu pobytu, jak wspierać zmiany i gdzie przebiega granica między pomocą a odpowiedzialnością osoby zdrowiejącej za własną trzeźwość. Jak pomagać, żeby nie szkodzić, piszemy w tekście <a href="/porady/jak-pomoc-osobie-uzaleznionej">Jak pomóc osobie uzależnionej</a>.</p>

        <h2>Kiedy natychmiast szukać pomocy</h2>
        <ul>
          <li><strong>Powrót do opioidów po przerwie.</strong> Światowa Organizacja Zdrowia wymienia powrót do opioidów, np. heroiny, po dłuższej abstynencji, na przykład po detoksie albo zakończeniu leczenia, wśród czynników ryzyka przedawkowania. Ryzyko rośnie przy łączeniu opioidów z alkoholem albo z lekami, które hamują oddychanie, np. benzodiazepinami. Nalokson podany na czas może zapobiec śmierci (${ext(WHO_OPIOIDY, "WHO")}). Przy podejrzeniu przedawkowania dzwoń pod <a href="tel:112">112</a>.</li>
          <li><strong>Myśli samobójcze albo ostry kryzys psychiczny.</strong> Dzwoń pod <a href="tel:112">112</a> albo pod bezpłatny, całodobowy numer ${ext(CENTRUM_WSPARCIA, "Centrum Wsparcia dla osób dorosłych w kryzysie psychicznym")}: <a href="tel:800702222">800 70 2222</a>. Bez skierowania i bez umawiania wizyty pomoc dostaniesz też w ${ext(CZP, "Centrum Zdrowia Psychicznego")}.</li>
          <li><strong>Codzienne picie po nawrocie.</strong> Zanim przestaniesz, porozmawiaj z lekarzem, jak zrobić to bezpiecznie. Przeczytaj, <a href="/detoks-i-kwalifikacja">kiedy potrzebny jest detoks</a>.</li>
        </ul>

        <h2>Z praktyki ośrodka</h2>
        <p>[DO UZUPEŁNIENIA PRZEZ TERAPEUTĘ PRZED PUBLIKACJĄ: 3–5 zdań własnymi słowami. Co pacjenci najczęściej mówią o pierwszych tygodniach w domu, kto zostaje w programie ambulatoryjnym, a kto z niego wypada, i czy zespół dzwoni do pacjenta, który opuści spotkania.]</p>
      `,
    },
    {
      kind: "steps",
      heading: "Co możesz zrobić teraz",
      steps: [
        {
          title: "Umów dalszą terapię przed wyjściem",
          description:
            "Ustal termin pierwszego spotkania w programie ambulatoryjnym, w poradni albo w gabinecie, zanim skończy się pobyt. Jednym z głównych problemów kontynuacji jest to, że pacjenci z niej rezygnują.",
        },
        {
          title: "Spisz swoje sytuacje ryzyka i plan na wpadkę",
          description:
            "Razem z terapeutą nazwij sytuacje, w których najłatwiej ci wrócić do picia albo brania. Zapisz, co wtedy zrobisz i do kogo zadzwonisz.",
        },
        {
          title: "Znajdź grupę wsparcia blisko domu",
          description:
            "AA i NA mają na swoich stronach wyszukiwarki mityngów. Bliscy mogą poszukać grupy Al-Anon.",
        },
        {
          title: "Włącz bliskich",
          description:
            "Osoby, z którymi mieszkasz, mogą bez skierowania skorzystać z pomocy w poradni leczenia uzależnień albo ze wsparcia dla rodziny w ośrodku.",
        },
        {
          title: "Zapytaj lekarza o leki",
          description:
            "U części osób leczenie farmakologiczne wspiera terapię. O tym, czy jest dla ciebie, decyduje lekarz. Więcej piszemy w tekście o wszywce i lekach, które ją zastępują.",
        },
      ],
    },
    {
      kind: "text",
      html: `
        <p>Przydatne: <a href="/porady/wszywka-alkoholowa-esperal">wszywka i leki, które pomagają utrzymać abstynencję</a>, <a href="/porady/odwyk-na-nfz">leczenie na NFZ</a>, <a href="/program">jak wygląda leczenie w Insieme</a> i bezpłatny Ogólnopolski Telefon Zaufania Uzależnienia ${ext(KCPU, "KCPU")}: <a href="tel:800199990">800 199 990</a>, codziennie od 16:00 do 21:00.</p>

        <h2>Pytania i odpowiedzi</h2>
        <h3>Czy po prywatnym ośrodku mogę kontynuować terapię na NFZ?</h3>
        <p>Tak. Do poradni leczenia uzależnień nie potrzebujesz skierowania (${ext(PORADNIA, "pacjent.gov.pl")}). Weź ze sobą dokumenty z ośrodka. W Insieme pisemne podsumowanie terapii z zaleceniami jest w cenie pobytu.</p>
        <h3>Ile trwa terapia po ośrodku?</h3>
        <p>Nie ma jednej normy. W badaniach dobre wyniki częściej dawała kontynuacja planowana na co najmniej 12 miesięcy (${ext(MCKAY, "McKay, 2021")}). W Insieme cały proces, razem z pobytem, trwa standardowo około 12–13 miesięcy.</p>
        <h3>Czy mityngi AA mogą zastąpić terapię?</h3>
        <p>Badania z przeglądu Cochrane dotyczyły programów prowadzonych przez specjalistów, które zachęcały do udziału w AA, a nie samych mityngów (${ext(COCHRANE, "Kelly i in., 2020")}). Terapia i mityngi nie wykluczają się. Co będzie dla ciebie najlepsze, ustal z terapeutą.</p>
        <h3>Po terapii wróciło picie. Czy to znaczy, że leczenie nie zadziałało?</h3>
        <p>Nie. Nawrót to sygnał, żeby wrócić do leczenia, zmienić je albo spróbować innej formy (${ext(NIDA, "NIDA")}). Zadzwoń do swojego terapeuty albo do poradni. Jeśli potrzebujesz ponownie leczenia stacjonarnego, przyjmujemy także osoby po nawrocie.</p>
        <h3>Ile kosztuje program ambulatoryjny w Insieme?</h3>
        <p>Wyceniamy go osobno, a kwotę podajemy w rozmowie. Ceny pobytu i konsultacji znajdziesz w <a href="/cennik">cenniku</a>.</p>
      `,
    },
    {
      kind: "cta",
      heading: "Kończysz pobyt w ośrodku albo dopiero go planujesz?",
      text: "Zadzwoń. Opowiemy, jak w Insieme wygląda program ambulatoryjny po pobycie i wsparcie dla rodziny. Rozmowa jest bezpłatna i nie zobowiązuje do przyjazdu.",
      buttonLabel: "Zadzwoń: 669 916 005",
      buttonHref: "tel:+48669916005",
    },
  ],
};
