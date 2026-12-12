# Plan nauki: Współczesne prawo spadkowe (UJ, studia podyplomowe)

Specyfikacja danych dla aplikacji `web/index.html` (etap 0 z `PODEJSCIE.md`). Tabele z tego pliku czyta skrypt `narzedzia/buduj.py` i wstawia je do aplikacji, więc poprawki wpisuj tutaj, a potem uruchom skrypt.

## Źródło

- Program studiów: załącznik nr 6 do uchwały nr 31/IV/2024 Senatu UJ z 24 kwietnia 2024 r., „Program studiów podyplomowych: Współczesne prawo spadkowe”, Wydział Prawa i Administracji UJ, kod ISCED 421: <https://bip.uj.edu.pl/documents/1384597/155915226/uchw_nr_31_2024_zal_6.pdf/4877f2a5-2440-490a-8e94-83a06ce291ee>
- Dokument zawiera ogólny opis studiów i efekty uczenia się (W1–W6, U1–U6, K1–K5, poziom 7 PRK). **Nie ma w nim planu studiów**: listy zajęć, godzin, ECTS ani podziału na semestry.
- Strona studiów w ofercie `podyplomowe.uj.edu.pl` zwracała 11 grudnia 2026 błąd 502 lub nie odpowiadała. Katalog `sylabus.uj.edu.pl` nie obejmuje studiów podyplomowych. Kart przedmiotów nie udało się więc znaleźć.
- Treść tematów sprawdzono w tekstach jednolitych ustaw pobranych z API Sejmu (`api.sejm.gov.pl`), lista w `zrodla-ps.md`.

## Założenia

1. **Podział na przedmioty to rekonstrukcja z opisu studiów i efektów uczenia się, nie plan studiów.** Każdy przedmiot ma w kolumnie `efekty` numery efektów, z których wynika. Po otrzymaniu harmonogramu zjazdów trzeba przypisać tematy do prawdziwych zajęć.
2. **Terminy.** Z1 = semestr 1 (zima 2026/27), L1 = semestr 2 (lato 2027). Studia podyplomowe UJ trwają zwykle dwa semestry; to założenie. Daty zaliczeń w harmonogramie (7.02.2027 i 20.06.2027) są orientacyjne i można je zmienić w aplikacji.
3. **Kolejność.** W semestrze 1 jest cywilnoprawny rdzeń (część ogólna, dziedziczenie ustawowe i testamentowe, przyjęcie spadku, zachowek, stwierdzenie nabycia, dział). W semestrze 2 sukcesja przedsiębiorców, fundacja rodzinna, prawo kolizyjne, prawo publiczne i podatkowe, prawo porównawcze i warsztaty. Tak układa się opis studiów i tak wynikają zależności między tematami.
4. **Etapy nauki.** E1 = do końca semestru 1, E2 = do końca semestru 2.
5. **Poziom** to ocena autora planu: `podstawy` (prawo cywilne na poziomie wstępu, potrzebne do reszty), `studia` (wykład prawa spadkowego), `praktyka` (orzecznictwo, dokumenty, kazusy).
6. **Priorytet** to też ocena autora: `wysoki` dla tematów, z których wynikają obliczenia i najczęstsze sprawy (udziały, zachowek, długi, terminy, podatek), `sredni` dla reszty materiału ustawowego, `niski` dla tematów pobocznych.
7. **Stan prawny:** k.c. według t.j. Dz.U. 2026 poz. 795, ustawa o podatku od spadków i darowizn według t.j. Dz.U. 2026 poz. 478, zarząd sukcesyjny według t.j. Dz.U. 2021 poz. 170 (późniejszych zmian tej ustawy nie sprawdzano), fundacja rodzinna według tekstu pierwotnego Dz.U. 2023 poz. 326 (nowelizacji nie sprawdzano). Rozporządzenia UE nr 650/2012 nie dało się pobrać (EUR-Lex jest poza dozwolonymi hostami); tematy z prawa kolizyjnego opisano z wiedzy ogólnej i trzeba je porównać z wykładem.
8. **Godziny w harmonogramie:** `praktyka` 6 h, `studia` 4 h, `podstawy` 3 h na temat, razy priorytet (wysoki 1,3, średni 1, niski 0,7).

## Efekty uczenia się (z programu)

| Kod | Efekt (skrót) | Przedmioty w planie |
|---|---|---|
| W1 | cywilnoprawna problematyka prawa spadkowego: skutki śmierci, spadek, dziedziczenie ustawowe i testamentowe, rozrządzenia, ochrona dziedziczenia, długi, dział, stwierdzenie praw, umowy, zarząd majątkiem spadkowym | PSO, DU, TES, NSP, ZAC, SWS, DZS, UMS |
| W2 | prawo spadkowe przedsiębiorców: gospodarstwa rolne, spółki osobowe i kapitałowe, fundacja rodzinna | SPP, FR |
| W3 | kolizyjne prawo spadkowe, regulacje konwencyjne i unijne, procedura w sprawach międzynarodowych, zagraniczne prawo spadkowe | KOL |
| W4 | prawo publiczne: rejestracja zgonu, konstytucyjna ochrona dziedziczenia, pochówek, podatek od spadków i darowizn, opodatkowanie fundacji rodzinnej | PUB, POD, FR |
| W5 | tendencje prawa spadkowego w systemach europejskich i angloamerykańskich, wpływ przemian gospodarczych | PPO |
| W6 | relacje między nabyciem spadku a regulacją rzeczową, obligacyjną, administracyjną i podatkową | PSO, POD |
| U1–U4 | identyfikacja stanów faktycznych, wyszukiwanie i wykładnia przepisów, skutki śmierci, ryzyka prawne | wszystkie przedmioty (zadania ABCDE) |
| U5 | analiza aktów stanu cywilnego, aktów stwierdzających prawa do spadku, zaświadczeń zarządców, rejestru fundacji rodzinnych | WAR, SWS, PUB |
| U6 | wyszukiwanie i analiza orzecznictwa | WAR |
| K1–K5 | eliminowanie błędnych praktyk, aktualizacja wiedzy, granice kompetencji, decyzje rodzinne, planowanie sukcesji | WAR, UMS, SPP (nie są osobnymi tematami) |

## Przedmioty

| skrot | przedmiot | termin | efekty | podstawa |
|---|---|---|---|---|
| PSO | Podstawy prawa spadkowego: skutki śmierci i spadek | Z1 | W1, W4, W6 | k.c. art. 922–930; Konstytucja art. 21, 64 |
| DU | Dziedziczenie ustawowe | Z1 | W1 | k.c. art. 931–940 |
| TES | Testament, zapisy i polecenia | Z1 | W1 | k.c. art. 941–990¹ |
| NSP | Przyjęcie i odrzucenie spadku, odpowiedzialność za długi | Z1 | W1 | k.c. art. 1012–1034³, 1051–1057 |
| ZAC | Zachowek i wydziedziczenie | Z1 | W1 | k.c. art. 991–1011 |
| SWS | Stwierdzenie nabycia spadku, poświadczenie dziedziczenia, zarząd spadkiem | Z1 | W1, U5 | k.c. art. 1025–1029¹; k.p.c. art. 627–679; Prawo o notariacie art. 95a–95p |
| DZS | Wspólność majątku spadkowego i dział spadku | Z1 | W1 | k.c. art. 1035–1046 |
| UMS | Umowy dotyczące spadku i planowanie sukcesji | Z1 | W1, K5 | k.c. art. 1047–1050; Prawo bankowe art. 56 |
| SPP | Prawo spadkowe przedsiębiorców i gospodarstw rolnych | L1 | W2 | ustawa o zarządzie sukcesyjnym; k.s.h.; k.c. art. 1058–1088 |
| FR | Fundacja rodzinna | L1 | W2, W4 | ustawa o fundacji rodzinnej; k.c. art. 993 § 2–3, 1000 § 4 |
| KOL | Międzynarodowe prawo spadkowe | L1 | W3 | rozporządzenie UE nr 650/2012; Prawo prywatne międzynarodowe |
| PUB | Śmierć człowieka w prawie publicznym | L1 | W4 | k.c. art. 29–32; Prawo o aktach stanu cywilnego; ustawa o cmentarzach |
| POD | Podatek od spadków i darowizn | L1 | W4, W6 | ustawa o podatku od spadków i darowizn |
| PPO | Prawo spadkowe porównawcze i tendencje | L1 | W5 | prawo niemieckie, francuskie, angielskie |
| WAR | Warsztaty: dokumenty, kazusy, orzecznictwo | L1 | U1–U6, K1 | całość |

## Tematy

### PSO · Podstawy prawa spadkowego

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| PSO-01 | E1 | Z1 | Źródła prawa spadkowego i konstytucyjna ochrona dziedziczenia | podstawy | sredni | Wskazać księgę IV k.c., przepisy k.p.c. o postępowaniu spadkowym, Prawo o notariacie (akt poświadczenia dziedziczenia); wyjaśnić art. 21 ust. 1 i art. 64 ust. 1–2 Konstytucji (ochrona własności i prawa dziedziczenia) i co z nich wynika dla ustawodawcy. | |
| PSO-02 | E1 | Z1 | Spadek: co do niego wchodzi, a co nie (art. 922) | podstawy | wysoki | Odróżnić prawa i obowiązki majątkowe (wchodzą) od ściśle osobistych i od praw przechodzących na oznaczone osoby niezależnie od dziedziczenia (np. dyspozycja wkładem na wypadek śmierci, uposażony z ubezpieczenia na życie, wstąpienie w najem); wymienić długi spadkowe z art. 922 § 3 (koszty pogrzebu, postępowania spadkowego, zachowek, zapisy zwykłe, polecenia). | PSO-01 |
| PSO-03 | E1 | Z1 | Otwarcie spadku i zdolność do dziedziczenia (art. 924–927) | podstawy | wysoki | Wiedzieć, że spadek otwiera się z chwilą śmierci i wtedy się go nabywa; kto może być spadkobiercą (osoba żyjąca, nasciturus, jeśli urodzi się żywy; fundacja lub fundacja rodzinna ustanowiona w testamencie, jeśli zostanie wpisana do rejestru w ciągu 2 lat od ogłoszenia testamentu); domniemanie jednoczesnej śmierci (art. 32). | PSO-02 |
| PSO-04 | E1 | Z1 | Tytuły powołania do spadku (art. 926) | podstawy | sredni | Rozróżnić dziedziczenie ustawowe i testamentowe; kiedy ustawa wchodzi co do całości, a kiedy co do części spadku; pierwszeństwo testamentu. | PSO-03 |
| PSO-05 | E1 | Z1 | Niegodność dziedziczenia (art. 928–930) | studia | sredni | Wymienić 5 przyczyn niegodności (w tym od 15.11.2023 uporczywe uchylanie się od alimentów określonych orzeczeniem lub umową i od obowiązku pieczy); kto i w jakim terminie żąda uznania (rok od dowiedzenia się, najpóźniej 3 lata od otwarcia spadku); skutek (jakby nie dożył otwarcia spadku); przebaczenie. | PSO-04 |
| PSO-06 | E1 | Z1 | Uprawnienia osób bliskich po śmierci (art. 923, 938, 939) | studia | niski | Prawo osób bliskich do korzystania z mieszkania przez 3 miesiące; roszczenie dziadków w niedostatku (albo ¼ udziału spadkobiercy); przedmioty urządzenia domowego dla małżonka. | PSO-04 |

### DU · Dziedziczenie ustawowe

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| DU-01 | E1 | Z1 | Pierwsza grupa: dzieci, dalsi zstępni i małżonek (art. 931) | studia | wysoki | Obliczyć udziały dzieci i małżonka (części równe, małżonek nie mniej niż ¼); podzielić udział zmarłego, odrzucającego albo niegodnego dziecka między jego dzieci; odróżnić skutek zrzeczenia się dziedziczenia (obejmuje też zstępnych, chyba że umówiono się inaczej). | PSO-05 |
| DU-02 | E1 | Z1 | Druga grupa: małżonek, rodzice, rodzeństwo i jego zstępni (art. 932–933) | studia | wysoki | Obliczyć udziały: małżonek ½ obok rodziców lub rodzeństwa, każdy rodzic ¼ obok małżonka; bez małżonka rodzice po równo; udział zmarłego rodzica przechodzi na rodzeństwo, a gdy rodzeństwa i jego zstępnych brak, rodzic obok małżonka ma ½; małżonek bez zstępnych, rodziców i rodzeństwa dziedziczy całość. | DU-01 |
| DU-03 | E1 | Z1 | Dalsze kręgi: dziadkowie, ich dzieci i wnuki, pasierbowie, gmina i Skarb Państwa (art. 934–935) | studia | sredni | Podzielić spadek między dziadków (po równo); udział zmarłego dziadka dla jego dzieci, a po nich dla wnuków; brak dzieci i wnuków dziadka → pozostali dziadkowie; pasierbowie, gdy żadne z ich rodziców nie żyje; gmina ostatniego miejsca zamieszkania albo Skarb Państwa. | DU-02 |
| DU-04 | E1 | Z1 | Małżonek: separacja i wyłączenie od dziedziczenia (art. 935¹, 940) | studia | wysoki | Wiedzieć, że małżonek w separacji nie dziedziczy z ustawy; przesłanki wyłączenia (uzasadnione żądanie rozwodu lub separacji z winy małżonka zgłoszone przez spadkodawcę), kto może żądać i w jakim terminie (6 miesięcy od dowiedzenia się o otwarciu spadku, najpóźniej rok od otwarcia); przeliczyć udziały po wyłączeniu. | DU-02 |
| DU-05 | E1 | Z1 | Przysposobienie a dziedziczenie (art. 936–937) | studia | niski | Porównać skutki przysposobienia pełnego (jak dziecko, brak dziedziczenia po rodzinie naturalnej) i niepełnego (stosunek tylko z przysposabiającym, rodzice naturalni nie dziedziczą po przysposobionym). | DU-01 |

### TES · Testament, zapisy i polecenia

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| TES-01 | E1 | Z1 | Testament jako czynność prawna (art. 941–948) | studia | wysoki | Cechy testamentu: tylko jeden spadkodawca, osobiście, odwołalny w każdej chwili, wymaga pełnej zdolności do czynności prawnych; przyczyny nieważności z art. 945 i terminy powołania się (3 lata od dowiedzenia się, 10 lat od otwarcia spadku); sposoby odwołania; zasady wykładni (art. 948). | PSO-04 |
| TES-02 | E1 | Z1 | Testamenty zwykłe: własnoręczny, notarialny, allograficzny (art. 949–951) | studia | wysoki | Wymogi każdej formy (własnoręczny: w całości pismem ręcznym, podpis, data i kiedy brak daty nie szkodzi; allograficzny: ustnie wobec wójta, starosty, marszałka, sekretarza lub kierownika USC przy 2 świadkach, protokół); kto nie może być świadkiem (art. 956–957) i jaki jest skutek udziału takiego świadka. | TES-01 |
| TES-03 | E1 | Z1 | Testamenty szczególne (art. 952–955) | studia | sredni | Testament ustny (obawa rychłej śmierci lub szczególne okoliczności, 3 świadków, spisanie w ciągu roku albo zeznania świadków przed sądem w ciągu 6 miesięcy od otwarcia spadku), podróżny, wojskowy; utrata mocy po 6 miesiącach od ustania okoliczności. | TES-02 |
| TES-04 | E1 | Z1 | Powołanie spadkobiercy, podstawienie i przyrost (art. 959–967) | studia | wysoki | Udziały przy braku określenia (po równo); art. 961 (przedmioty wyczerpujące prawie cały spadek); warunek i termin przy powołaniu; podstawienie; przyrost między spadkobiercami testamentowymi; zakaz podstawienia powierniczego. | TES-01 |
| TES-05 | E1 | Z1 | Zapis zwykły i polecenie (art. 968–985) | studia | sredni | Odróżnić zapis zwykły (roszczenie do obciążonego) od polecenia (nikt nie jest wierzycielem); kogo obciąża zapis przy kilku spadkobiercach; przedawnienie roszczenia z zapisu (5 lat od wymagalności); kto może żądać wykonania polecenia. | TES-04 |
| TES-06 | E1 | Z1 | Zapis windykacyjny (art. 981¹–981⁶) | studia | wysoki | Tylko w testamencie notarialnym; przedmioty (rzecz oznaczona co do tożsamości, zbywalne prawo, przedsiębiorstwo, gospodarstwo rolne, użytkowanie lub służebność, ogół praw wspólnika spółki osobowej); nabycie z chwilą otwarcia spadku; bezskuteczność, gdy przedmiot nie należy do spadkodawcy; skutek warunku lub terminu. | TES-05 |
| TES-07 | E1 | Z1 | Wykonawca testamentu i ogłoszenie testamentu (art. 986–990¹; k.p.c.) | studia | sredni | Kto może być wykonawcą, jego zadania (zarząd, długi, zapisy, wydanie majątku), zarząd częścią spadku, wynagrodzenie jako dług spadkowy, zwolnienie przez sąd; obowiązek złożenia testamentu i jego otwarcie i ogłoszenie przez sąd albo notariusza. | TES-06 |

### NSP · Przyjęcie i odrzucenie spadku, odpowiedzialność za długi

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| NSP-01 | E1 | Z1 | Oświadczenia o przyjęciu i odrzuceniu spadku (art. 1012–1024) | studia | wysoki | Trzy sposoby (przyjęcie proste, z dobrodziejstwem inwentarza, odrzucenie); termin 6 miesięcy od dowiedzenia się o tytule powołania i jak go liczyć; skutek milczenia (przyjęcie z dobrodziejstwem inwentarza); forma (przed sądem lub notariuszem, pełnomocnictwo z podpisem urzędowo poświadczonym); nieodwołalność; skutek odrzucenia (jakby nie dożył); uchylenie się od skutków przed sądem; skarga pauliańska wierzycieli (6 miesięcy, najpóźniej 3 lata). | PSO-05 |
| NSP-02 | E1 | Z1 | Małoletni i osoby ubezwłasnowolnione a spadek | praktyka | wysoki | Zezwolenie sądu opiekuńczego na odrzucenie spadku w imieniu dziecka; zawieszenie biegu terminu na czas postępowania o zezwolenie (art. 1015 § 1²); łańcuch odrzuceń w rodzinie (dzieci odrzucających wchodzą na ich miejsce). | NSP-01 |
| NSP-03 | E1 | Z1 | Wykaz i spis inwentarza (art. 1031¹–1031⁴; k.p.c.) | studia | wysoki | Kto składa wykaz inwentarza i gdzie (sąd albo notariusz), co w nim jest (przedmioty, zapisy windykacyjne i długi według stanu i cen z chwili otwarcia spadku), obowiązek uzupełnienia; spis inwentarza przez komornika; skutek podstępnego pominięcia (utrata ograniczenia odpowiedzialności). | NSP-01 |
| NSP-04 | E1 | Z1 | Odpowiedzialność za długi spadkowe (art. 1030–1034³) | studia | wysoki | Obliczyć, ile spadkobierca zapłaci: przyjęcie proste bez ograniczenia, z dobrodziejstwem inwentarza do wartości stanu czynnego; do działu solidarnie, po dziale w stosunku do udziałów; odpowiedzialność zapisobiercy windykacyjnego do wartości przedmiotu zapisu. | NSP-03 |
| NSP-05 | E1 | Z1 | Zbycie spadku (art. 1051–1057) | studia | niski | Kto może zbyć spadek (tylko ten, kto go przyjął), forma aktu notarialnego, nabywca wstępuje w prawa i obowiązki, solidarna odpowiedzialność zbywcy i nabywcy za długi, przejście korzyści i ciężarów. | NSP-04 |

### ZAC · Zachowek i wydziedziczenie

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| ZAC-01 | E1 | Z1 | Uprawnieni do zachowku i jego wysokość (art. 991–992) | studia | wysoki | Wskazać uprawnionych (zstępni, małżonek, rodzice, którzy byliby powołani z ustawy); ułamek ⅔ (trwała niezdolność do pracy albo małoletni zstępny) albo ½; udział podstawą do obliczenia (liczy się niegodnych i odrzucających, nie liczy zrzekających się i wydziedziczonych). | DU-02 |
| ZAC-02 | E1 | Z1 | Substrat zachowku i doliczanie darowizn (art. 993–995) | studia | wysoki | Obliczyć substrat: czysta wartość spadku bez zapisów zwykłych i poleceń, plus darowizny i zapisy windykacyjne; czego się nie dolicza (drobne darowizny, darowizny sprzed ponad 10 lat dla osób niebędących spadkobiercami ani uprawnionymi, darowizny sprzed urodzenia zstępnego lub sprzed ślubu); wartość według stanu z chwili darowizny i cen z chwili ustalania zachowku. | ZAC-01, NSP-04 |
| ZAC-03 | E1 | Z1 | Zaliczanie na zachowek i kto płaci (art. 996–1005) | studia | wysoki | Zaliczyć na zachowek darowizny i zapisy windykacyjne dla uprawnionego (dla wnuka także te dla jego rodzica); kolejność odpowiedzialności: spadkobierca, zapisobierca windykacyjny, obdarowany (najpierw później obdarowany), fundacja rodzinna; ograniczenie do nadwyżki ponad własny zachowek; odroczenie, raty (łącznie do 5 lat, wyjątkowo do 10) i obniżenie zachowku (art. 997¹). | ZAC-02 |
| ZAC-04 | E1 | Z1 | Przedawnienie roszczeń o zachowek (art. 1007) | studia | wysoki | 5 lat od ogłoszenia testamentu (wobec spadkobiercy) albo od otwarcia spadku (wobec zapisobiercy windykacyjnego, obdarowanego, fundacji rodzinnej); dziedziczenie roszczenia (art. 1002). | ZAC-03 |
| ZAC-05 | E1 | Z1 | Wydziedziczenie (art. 1008–1011) | studia | sredni | Trzy przyczyny wydziedziczenia, wymóg wskazania przyczyny w testamencie, przebaczenie; zstępni wydziedziczonego mają prawo do zachowku; różnica między wydziedziczeniem a pominięciem w testamencie. | ZAC-01 |

### SWS · Stwierdzenie nabycia spadku, poświadczenie dziedziczenia, zarząd spadkiem

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| SWS-01 | E1 | Z1 | Sądowe stwierdzenie nabycia spadku (art. 1025–1029; k.p.c.) | studia | wysoki | Kto składa wniosek i do którego sądu (ostatnie miejsce zwykłego pobytu spadkodawcy), uczestnicy, nie przed upływem 6 miesięcy od otwarcia spadku (chyba że wszyscy złożyli oświadczenia), domniemanie bycia spadkobiercą, ochrona osób trzecich (art. 1028), roszczenie o wydanie spadku. | NSP-01 |
| SWS-02 | E1 | Z1 | Notarialny akt poświadczenia dziedziczenia (Prawo o notariacie art. 95a–95p) | studia | wysoki | Protokół dziedziczenia z udziałem wszystkich osób zainteresowanych, kiedy notariusz odmawia (wątpliwości co do spadkobierców, udziałów, jurysdykcji, prawa obcego; testament szczególny), rejestracja w Rejestrze Spadkowym i skutek jak prawomocne postanowienie; pierwszeństwo postanowienia sądu (art. 1025 § 3). | SWS-01 |
| SWS-03 | E1 | Z1 | Zabezpieczenie spadku, zarząd i kurator spadku | studia | sredni | Kiedy sąd zabezpiecza spadek (np. opieczętowanie, oddanie w dozór, zarządca tymczasowy), kurator spadku nieobjętego, zarząd majątkiem spadkowym przed działem (przepisy o współwłasności). | SWS-01 |
| SWS-04 | E1 | Z1 | Stwierdzenie nabycia przedmiotu zapisu windykacyjnego | studia | sredni | Stosowanie przepisów o stwierdzeniu nabycia spadku do zapisu windykacyjnego (art. 1029¹), postanowienie częściowe, wydanie przedmiotu zapisu przez wykonawcę testamentu. | SWS-01, TES-06 |

### DZS · Wspólność majątku spadkowego i dział spadku

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| DZS-01 | E1 | Z1 | Wspólność majątku spadkowego (art. 1035–1036) | studia | sredni | Stosowanie przepisów o współwłasności w częściach ułamkowych; zarząd i czynności przekraczające zwykły zarząd; rozporządzenie udziałem w przedmiocie spadku tylko za zgodą pozostałych (inaczej bezskuteczne w zakresie naruszenia ich praw przy dziale). | SWS-01 |
| DZS-02 | E1 | Z1 | Dział spadku umowny i sądowy (art. 1037–1038¹) | studia | wysoki | Formy umowy działu (akt notarialny przy nieruchomości; przy przedsiębiorstwie podpisy notarialnie poświadczone, a akt notarialny, gdy jest w nim nieruchomość lub zarząd sukcesyjny); dział częściowy; sposoby: podział fizyczny, przyznanie z obowiązkiem spłat, sprzedaż; obliczyć spłaty. | DZS-01 |
| DZS-03 | E1 | Z1 | Zaliczanie darowizn na schedę spadkową (art. 1039–1043) | studia | wysoki | Kto zalicza (zstępni i małżonek przy dziedziczeniu ustawowym, chyba że zwolniono); obliczyć schedę (doliczyć darowizny do spadku, policzyć udziały, odjąć darowiznę); skutek darowizny większej niż scheda (art. 1040); wartość według stanu z chwili darowizny i cen z chwili działu. | DZS-02, ZAC-02 |
| DZS-04 | E1 | Z1 | Rozliczenia przy dziale i dział z podziałem majątku wspólnego | praktyka | sredni | Rozliczenie pożytków, nakładów i spłaconych długów; termin spłat (do 10 lat, przepisy o zniesieniu współwłasności); dział spadku połączony ze zniesieniem współwłasności z innego tytułu, np. po ustaniu wspólności majątkowej małżonków (art. 689 k.p.c.); rękojmia po dziale (art. 1046). | DZS-03 |

### UMS · Umowy dotyczące spadku i planowanie sukcesji

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| UMS-01 | E1 | Z1 | Zakaz umów o spadek i zrzeczenie się dziedziczenia (art. 1047–1050) | studia | wysoki | Umowa o spadek po osobie żyjącej jest nieważna; zrzeczenie się dziedziczenia lub tylko zachowku (w całości lub części) w formie aktu notarialnego; obejmuje zstępnych, chyba że umówiono się inaczej; uchylenie zrzeczenia. | ZAC-01 |
| UMS-02 | E1 | Z1 | Narzędzia sukcesji poza testamentem | praktyka | sredni | Porównać darowiznę za życia, dyspozycję wkładem na wypadek śmierci (do 20-krotności przeciętnego wynagrodzenia, tylko dla małżonka, wstępnych, zstępnych i rodzeństwa), uposażenie w ubezpieczeniu i środki w PPK lub OFE wskazanym osobom; ich wpływ na zachowek i podatek. | UMS-01, PSO-02 |

### SPP · Prawo spadkowe przedsiębiorców i gospodarstw rolnych

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| SPP-01 | E2 | L1 | Zarząd sukcesyjny przedsiębiorstwem osoby fizycznej | studia | wysoki | Ustanowienie za życia (wpis w CEIDG) albo po śmierci przez małżonka z udziałem, spadkobiercę lub zapisobiercę windykacyjnego, który przyjął spadek, w ciągu 2 miesięcy od śmierci i za zgodą osób mających ponad 85/100 udziałów; przedsiębiorstwo w spadku; wygaśnięcie zarządu (m.in. 2 lata od śmierci, sąd może przedłużyć do 5 lat). | UMS-02 |
| SPP-02 | E2 | L1 | Dziedziczenie udziałów w spółkach osobowych i w spółce cywilnej | studia | sredni | Kiedy spadkobierca wstępuje do spółki jawnej (postanowienie umowy, art. 60 k.s.h.), a kiedy dostaje rozliczenie (art. 65 k.s.h.); spółka cywilna (art. 872 k.c.); zapis windykacyjny ogółu praw wspólnika. | SPP-01 |
| SPP-03 | E2 | L1 | Dziedziczenie udziałów i akcji w spółkach kapitałowych | studia | sredni | Udziały w sp. z o.o. są dziedziczne, umowa może ograniczyć lub wyłączyć wstąpienie spadkobierców (art. 183 k.s.h.) i wtedy musi określić spłatę; wspólny przedstawiciel współuprawnionych (art. 184, 333 k.s.h.); dziedziczenie akcji. | SPP-02 |
| SPP-04 | E2 | L1 | Gospodarstwo rolne w spadku | studia | niski | Od 14.02.2001 (wyrok TK P 4/99) gospodarstwa dziedziczy się na zasadach ogólnych, a art. 1058–1088 stosuje się do spadków otwartych wcześniej; ograniczenia z ustawy o kształtowaniu ustroju rolnego przy zbyciu spadku (art. 1070¹). | SPP-01 |

### FR · Fundacja rodzinna

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| FR-01 | E2 | L1 | Istota i ustanowienie fundacji rodzinnej | studia | wysoki | Cel (gromadzenie mienia i świadczenia dla beneficjentów), fundator, akt założycielski albo testament w formie aktu notarialnego, statut, fundusz założycielski co najmniej 100 000 zł, rejestr fundacji rodzinnych w Sądzie Okręgowym w Piotrkowie Trybunalskim; fundacja ustanowiona w testamencie dziedziczy, jeśli zostanie wpisana w ciągu 2 lat od ogłoszenia testamentu. | PSO-03, SPP-01 |
| FR-02 | E2 | L1 | Beneficjenci, organy i rozwiązanie fundacji rodzinnej | studia | sredni | Kto może być beneficjentem, prawa beneficjenta, zarząd, rada nadzorcza, zgromadzenie beneficjentów; mienie przy rozwiązaniu. | FR-01 |
| FR-03 | E2 | L1 | Fundacja rodzinna a zachowek | studia | wysoki | Doliczenie funduszu założycielskiego (gdy fundacja nie jest ustanowiona w testamencie) i mienia z rozwiązania do substratu; granica 10 lat; zaliczenie świadczeń od fundacji na zachowek; odpowiedzialność fundacji w granicach wzbogacenia; przedawnienie 5 lat od otwarcia spadku. | FR-01, ZAC-04 |
| FR-04 | E2 | L1 | Opodatkowanie fundacji rodzinnej | studia | sredni | Ogólne zasady: zwolnienie fundacji z CIT w zakresie dozwolonej działalności, podatek od świadczeń dla beneficjentów i mienia przy rozwiązaniu, zwolnienia dla najbliższej rodziny; stan prawny sprawdzić w aktualnych ustawach CIT i PIT. | FR-02 |

### KOL · Międzynarodowe prawo spadkowe

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| KOL-01 | E2 | L1 | Prawo właściwe według rozporządzenia nr 650/2012 | studia | wysoki | Stosowanie do spadków po osobach zmarłych od 17.08.2015; łącznik ostatniego miejsca zwykłego pobytu; wybór prawa państwa obywatelstwa; jedność statutu spadkowego; zakres prawa właściwego. | SWS-01 |
| KOL-02 | E2 | L1 | Jurysdykcja i europejskie poświadczenie spadkowe | studia | sredni | Jurysdykcja sądów państwa zwykłego pobytu, jurysdykcja pomocnicza, umowa o wybór sądu; europejskie poświadczenie spadkowe (kto wydaje w Polsce: sąd i notariusz; skutki; ważność uwierzytelnionego odpisu). | KOL-01 |
| KOL-03 | E2 | L1 | Forma testamentu i spadki z elementem zagranicznym w praktyce | praktyka | niski | Forma testamentu według konwencji haskiej z 1961 r. i Prawa prywatnego międzynarodowego; nieruchomość za granicą; prawo obce przed polskim sądem i notariuszem. | KOL-02 |

### PUB · Śmierć człowieka w prawie publicznym

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| PUB-01 | E2 | L1 | Stwierdzenie zgonu i akt zgonu | studia | wysoki | Karta zgonu, zgłoszenie zgonu kierownikowi USC w ciągu 3 dni od sporządzenia karty (choroba zakaźna: 24 godziny od zgonu), kto zgłasza (uprawniony do pochówku), akt zgonu i odpis jako dowód śmierci; sądowe stwierdzenie zgonu. | PSO-03 |
| PUB-02 | E2 | L1 | Uznanie za zmarłego (art. 29–32 k.c.) | studia | sredni | Obliczyć najwcześniejszą datę uznania: 10 lat od końca roku, w którym zaginiony jeszcze żył (5 lat, gdyby w chwili uznania miał 70 lat), nie przed końcem roku, w którym miałby 23 lata; katastrofa statku lub samolotu (6 miesięcy), inne niebezpieczeństwo (rok); domniemanie chwili śmierci. | PUB-01 |
| PUB-03 | E2 | L1 | Pochówek i prawo do grobu | studia | sredni | Kolejność osób uprawnionych do pochowania zwłok (małżonek, zstępni, wstępni, krewni boczni do 4 stopnia, powinowaci w linii prostej 1 stopnia), koszty pogrzebu jako dług spadkowy, grób i prawo do grobu (dobro osobiste, nie część spadku). | PUB-01, PSO-02 |
| PUB-04 | E2 | L1 | Konstytucyjne granice ingerencji w dziedziczenie | praktyka | niski | Orzecznictwo TK o dziedziczeniu (gospodarstwa rolne P 4/99) i ocena proporcjonalności ograniczeń (zachowek, podatek). | PSO-01 |

### POD · Podatek od spadków i darowizn

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| POD-01 | E2 | L1 | Przedmiot i obowiązek podatkowy | studia | wysoki | Co podlega podatkowi (nabycie w drodze dziedziczenia, zapisu, polecenia, darowizny, zachowku, zasiedzenia); kiedy powstaje obowiązek przy dziedziczeniu (uprawomocnienie postanowienia, rejestracja aktu poświadczenia dziedziczenia, wydanie ERS) i przy zachowku (zaspokojenie roszczenia); podstawa: czysta wartość. | NSP-04 |
| POD-02 | E2 | L1 | Zwolnienie najbliższej rodziny (art. 4a) | studia | wysoki | Kto należy do „grupy zerowej” (małżonek, zstępni, wstępni, pasierb, rodzeństwo, ojczym, macocha); termin zgłoszenia (6 miesięcy od uprawomocnienia postanowienia albo od rejestracji aktu poświadczenia dziedziczenia lub wydania ERS); później dowiedział się → 6 miesięcy od dowiedzenia się; skutek spóźnienia (podatek jak dla I grupy); kiedy nie trzeba zgłaszać. | POD-01 |
| POD-03 | E2 | L1 | Grupy podatkowe, kwoty wolne i skala (art. 9, 14, 15) | studia | wysoki | Zaliczyć nabywcę do grupy I, II albo III; kwoty wolne (36 120, 27 090, 5733 zł) i doliczanie nabyć od tej samej osoby z 5 lat; obliczyć podatek według skali. | POD-02 |
| POD-04 | E2 | L1 | Ulgi i zwolnienia: mieszkanie, przedsiębiorstwo | studia | sredni | Ulga mieszkaniowa do 110 m² (warunki: brak innego mieszkania, zamieszkiwanie, art. 16); zwolnienie nabycia przedsiębiorstwa w spadku (art. 4b) i jego warunki; zasiedzenie (7%). | POD-03 |
| POD-05 | E2 | L1 | Podatek a zbycie odziedziczonej nieruchomości | praktyka | sredni | Kiedy sprzedaż odziedziczonej nieruchomości rodzi PIT (5 lat liczone od końca roku, w którym nabył ją spadkodawca), koszty nabycia, zachowek i spłaty przy dziale a podatek. | POD-03, DZS-02 |

### PPO · Prawo spadkowe porównawcze i tendencje

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| PPO-01 | E2 | L1 | Systemy kontynentalne: Niemcy, Francja, Austria | studia | sredni | Porównać ochronę najbliższych: roszczenie pieniężne (Pflichtteil) a udział rzeczowy (réserve héréditaire i quotité disponible); umowy dziedziczenia i testamenty wspólne małżonków; jak nabywa się spadek. | ZAC-01, KOL-01 |
| PPO-02 | E2 | L1 | Common law: probate, trust, swoboda testowania | studia | sredni | Przejście majątku przez personal representative (executor, administrator), probate, trust jako narzędzie sukcesji, swoboda testowania korygowana roszczeniami utrzymaniowymi (family provision). | PPO-01 |
| PPO-03 | E2 | L1 | Tendencje: cyfrowe dziedzictwo, sukcesja przedsiębiorstw, rodziny nieformalne | studia | niski | Konta, dane i kryptoaktywa w spadku; pozycja partnera nieformalnego; kierunki zmian w Polsce (zarząd sukcesyjny, fundacja rodzinna, zachowek w ratach). | PPO-02 |

### WAR · Warsztaty: dokumenty, kazusy, orzecznictwo

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| WAR-01 | E2 | L1 | Redagowanie testamentu | praktyka | wysoki | Napisać testament własnoręczny z powołaniem spadkobierców, podstawieniem, zapisem zwykłym, poleceniem i wydziedziczeniem z podaniem przyczyny; wiedzieć, co wymaga aktu notarialnego (zapis windykacyjny, ustanowienie fundacji rodzinnej). | TES-07, ZAC-05 |
| WAR-02 | E2 | L1 | Wnioski w sprawach spadkowych | praktyka | wysoki | Przygotować wniosek o stwierdzenie nabycia spadku, o przyjęcie oświadczenia o odrzuceniu spadku i o dział spadku: sąd spadku (ostatnie miejsce zwykłego pobytu spadkodawcy), uczestnicy, załączniki, opłaty sądowe (100 zł od wniosku o stwierdzenie nabycia spadku i o odebranie oświadczenia, 500 zł od wniosku o dział, 300 zł przy zgodnym projekcie). | SWS-02, DZS-04 |
| WAR-03 | E2 | L1 | Analiza dokumentów spadkowych | praktyka | sredni | Odczytać odpis aktu zgonu, postanowienie o stwierdzeniu nabycia spadku, akt poświadczenia dziedziczenia, ERS, zaświadczenie wykonawcy testamentu, kuratora spadku i zarządcy sukcesyjnego, odpis z rejestru fundacji rodzinnych; co z nich wynika, a czego nie dowodzą. | WAR-02, FR-02 |
| WAR-04 | E2 | L1 | Orzecznictwo SN w sprawach spadkowych | praktyka | sredni | Wyszukać orzeczenia w bazie SN i Portalu Orzeczeń; sporządzić notatkę: stan faktyczny, problem, rozstrzygnięcie, znaczenie dla praktyki. | WAR-02 |
| WAR-05 | E2 | L1 | Ryzyka i typowe błędy w sukcesji | praktyka | wysoki | Rozpoznać błędy: zapis windykacyjny w testamencie własnoręcznym, odrzucenie spadku bez odrzucenia za małoletnie dzieci, przegapienie 6 miesięcy na zgłoszenie do urzędu skarbowego, wydziedziczenie bez przyczyny, testament bez daty przy kilku testamentach, dział bez rozliczenia darowizn. | WAR-01, POD-02 |
