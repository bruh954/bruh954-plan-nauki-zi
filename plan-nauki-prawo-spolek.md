# Plan nauki: studia podyplomowe „Prawo spółek” (UJ, 2026/2027)

Ten plik to specyfikacja danych dla aplikacji do nauki (etap 0 z `PODEJSCIE.md`). Tematy pochodzą z opisu zjazdów na stronie studiów. Pola `poziom`, `priorytet`, `umiec` i `zalezy_od` oraz odesłania do przepisów to moja ocena. Nie pochodzą ze strony studiów i wszystkie przejdą weryfikację w etapie 3.

## Źródła programu

| Co | Skąd |
|---|---|
| Program studiów (opis, efekty uczenia się) | Załącznik nr 3 do uchwały nr 57/VI/2025 Senatu UJ z 24.06.2025, podyplomowe.uj.edu.pl |
| Karta studiów (ECTS, semestry, start) | podyplomowe.uj.edu.pl → Oferta → WPiA → 2026/2027 → Prawo spółek |
| Tematy zjazdów (I–XII) | prawospolek.wpia.uj.edu.pl/materia-zjazdow |
| Terminy zjazdów | prawospolek.wpia.uj.edu.pl/terminarz-zjazdow |
| Warunki ukończenia | prawospolek.wpia.uj.edu.pl/warunki-ukonczenia-studiow |

## Fakty o studiach

- Wydział Prawa i Administracji UJ, Katedra Prawa Gospodarczego Prywatnego. Kierownik: prof. dr hab. Andrzej Szumański.
- 2 semestry, 36 ECTS, 12 zjazdów w soboty, 9:30–18:45 (2 bloki wykładu i 3 bloki ćwiczeń, razem 10 godzin dydaktycznych po 45 min na zjazd).
- Planu studiów z rozbiciem na przedmioty, godziny i ECTS nie ma w opublikowanym dokumencie (pozycja „Plan studiów” na stronie nie jest linkiem). Dlatego jednostką planu jest **zjazd**, a nie przedmiot.
- Egzamin dyplomowy: pytania opisowe i kazusy (ocena stanu faktycznego), za każde pytanie maksymalnie 1 pkt. Skala: 5 pkt bardzo dobry, 4 pkt dobry plus, 3 pkt dobry, 2 pkt dostateczny plus, 1 pkt dostateczny, 0 pkt niedostateczny. Za frekwencję dochodzą punkty: 100% → +3, 90% → +2, 80% → +1. Obecność nie jest warunkiem ukończenia.
- Efekty uczenia się (P6S): wiedza W1–W6 (znaczenie i funkcje prawa spółek, ewolucja, terminologia i instytucje, orzecznictwo SN, stanowisko nauki), umiejętności U1–U5 (supsumpcja, uzasadnienie rozstrzygnięcia, wyszukiwanie informacji, wykładnia przepisów materialnych i proceduralnych, śledzenie zmian prawa), kompetencje K1–K2.

## Założenia

- Dzisiaj jest 11.12.2026. Zjazdy I–III już się odbyły, zjazd IV jest 12.12.2026. Tematy I–III to zaległości do nadrobienia, a każdy kolejny temat trzeba przerobić przed swoim zjazdem albo zaraz po nim.
- Data egzaminu nie jest podana. Zakładam czerwiec 2027, po zjeździe XII (5.06.2027); do zmiany w ustawieniach harmonogramu.
- Egzamin ma pytania opisowe i kazusy, więc zamiast generatorów liczbowych aplikacja będzie miała:
  - pytania ABCDE z przepisów (progi, terminy, formy czynności, organy) z typowymi pomyłkami jako złymi odpowiedziami,
  - krótkie kazusy ABCDE z podpowiedzią i pełnym rozwiązaniem w schemacie: stan faktyczny → przepis → subsumpcja → wynik,
  - fiszki z pojęciami i przepisami z powtórkami 1/3/7/14/30 dni,
  - pytania opisowe z modelową odpowiedzią do samodzielnej oceny.
- Stan prawny: KSH z nowelizacją z 9.02.2022 (prawo holdingowe, BJR, w mocy od 13.10.2022) i z nowelizacją z 16.08.2023 (transgraniczne łączenia, podziały i przekształcenia, w mocy od 15.09.2023). Ustawa o fundacji rodzinnej z 26.01.2023 (w mocy od 22.05.2023). Zmiany prawa po 2026 r. trzeba dopisywać.
- `poziom` dla prawa: `podstawy` (pojęcia i konstrukcje), `kodeks` (szczegóły przepisów: terminy, progi, formy), `praktyka` (transakcje, spory, kazusy). Szacunek godzin w harmonogramie: podstawy 6 h, kodeks 9 h, praktyka 8 h, razy priorytet (wysoki 1,3, średni 1, niski 0,7).
- `priorytet`: wysoki dla materii KSH, która najczęściej wraca w kazusach (sp. z o.o. i S.A.: kapitał, organy, uchwały, odpowiedzialność); średni dla rynku kapitałowego, łączeń i sukcesji; niski dla tematów z pogranicza (podatki, własność przemysłowa), z których egzamin zwykle pyta ogólniej. To moja ocena, nie informacja od organizatorów.

## Zmiany KSH w 2026 r. (sprawdzone w ISAP / API Sejmu)

- Ustawa z 4.09.2026 r. (Dz. U. poz. 1440), w mocy od 3.12.2026 r.: zgoda wspólnika sp. z o.o. na zawiadomienia e-mailem wymaga formy dokumentowej (art. 238 § 1); pełnomocnictwo na zgromadzenie wspólników i w PSA – forma dokumentowa (art. 243 § 2, art. 300⁹⁵ § 2). Wcześniej forma pisemna.
- Ustawa z 23.01.2026 r. (Dz. U. poz. 176), w mocy od 18.02.2027 r.: uchylony art. 334 (koniec podziału na akcje imienne i na okaziciela), zmiany w rejestrze akcjonariuszy (art. 328¹–328¹³, 300³¹–300³⁷), ograniczenia zbywalności akcji (art. 337 § 2), akcje uprzywilejowane (art. 351, 352), przepisy karne (art. 592, 594).
- Pytania w aplikacji opisują stan prawny na dzień egzaminu (czerwiec 2027) i zaznaczają te zmiany w wyjaśnieniach.

## Poprawki po weryfikacji

- Terminy na powództwo o stwierdzenie nieważności uchwały: sp. z o.o. 6 miesięcy od wiadomości, najpóźniej 3 lata (art. 252 § 3); S.A. 6 miesięcy, najpóźniej 2 lata (art. 425 § 2); spółka publiczna 30 dni od ogłoszenia, najpóźniej rok (art. 425 § 3). Sprawdzone z tekstem ustawy przed wpisaniem pytań.
- Uchwała o zmianie umowy sp. z o.o. wymaga protokołu notarialnego (art. 255 § 3), a nie „formy aktu notarialnego” uchwały w ogólnym sensie.

## Model danych

| Pole | Opis |
|---|---|
| `id` | np. `ZJ02-03` (zjazd 2, temat 3) |
| `przedmiot` | temat zjazdu (I–XII) |
| `karta` | źródło: `MZ-<nr>` = opis zjazdu na stronie „Materia zjazdów” |
| `termin` | zjazd i data, np. `Z04 (12.12.2026)` |
| `etap_nauki` | `E1` zaległe (zjazdy I–III), `E2` semestr zimowy (IV–VI), `E3` semestr letni (VII–XII), `E4` powtórka przed egzaminem |
| `temat` | zagadnienie z opisu zjazdu |
| `podstawa` | główne przepisy (do weryfikacji) |
| `poziom` | `podstawy`, `kodeks`, `praktyka` |
| `priorytet` | `wysoki`, `sredni`, `niski` |
| `umiec` | co trzeba umieć po temacie (z tego powstają pytania i kazusy) |
| `zalezy_od` | `id` tematów, które trzeba znać wcześniej |

## Zjazdy (terminy)

| Termin | Data | Temat zjazdu | Etap |
|---|---|---|---|
| Z01 | 24.10.2026 | I. Zagadnienia ogólne prawa spółek, zakładanie spółek | E1 |
| Z02 | 14.11.2026 | II. Majątek spółki kapitałowej, prawa majątkowe wspólników | E1 |
| Z03 | 28.11.2026 | III. Organy spółki kapitałowej | E1 |
| Z04 | 12.12.2026 | IV. Status prawny wspólników (akcjonariuszy) | E2 |
| Z05 | 16.01.2027 | V. Obrót prawami udziałowymi, M&A | E2 |
| Z06 | 30.01.2027 | VI. Odpowiedzialność w spółkach kapitałowych | E2 |
| Z07 | 27.02.2027 | VII. Łączenie, podział, przekształcenie, grupa spółek | E3 |
| Z08 | 20.03.2027 | VIII. Rynek kapitałowy (cz. 1) | E3 |
| Z09 | 10.04.2027 | IX. Rynek kapitałowy (cz. 2) | E3 |
| Z10 | 24.04.2027 | X. Sukcesja, fundacja rodzinna, likwidacja | E3 |
| Z11 | 15.05.2027 | XI. Opodatkowanie spółek | E3 |
| Z12 | 05.06.2027 | XII. Ochrona własności przemysłowej spółek | E3 |
| EGZ | VI 2027 (założenie) | Egzamin dyplomowy | E4 |

Organizatorzy zastrzegają, że terminy mogą się nieznacznie zmienić.

## Tematy

### Z01. Zagadnienia ogólne prawa spółek, zakładanie spółek (MZ-I)

| id | temat | podstawa | poziom | prio | umiec | zalezy_od |
|---|---|---|---|---|---|---|
| ZJ01-01 | Źródła i system prawa spółek, katalog zamknięty typów spółek handlowych | art. 1–4 KSH | podstawy | wysoki | wymienić 7 typów spółek handlowych i podział na osobowe i kapitałowe; znać definicje z art. 4 KSH | – |
| ZJ01-02 | Spółki osobowe: jawna, partnerska, komandytowa, komandytowo-akcyjna | art. 22–150 KSH | podstawy | wysoki | porównać typy spółek osobowych: odpowiedzialność wspólników, reprezentację, formę umowy, firmę | ZJ01-01 |
| ZJ01-03 | Spółki kapitałowe: sp. z o.o., prosta spółka akcyjna, spółka akcyjna | art. 151 i n., 300¹ i n., 301 i n. KSH | podstawy | wysoki | porównać minimalny kapitał, wartość udziału lub akcji, organy i formę umowy lub statutu | ZJ01-01 |
| ZJ01-04 | Podziały spółek: jednoosobowa i wieloosobowa, publiczna i prywatna, polska i europejska (SE) | art. 4, 151 § 2, 301 § 1 KSH; rozp. 2157/2001 | podstawy | sredni | wskazać, kto nie może sam założyć jednoosobowej sp. z o.o.; znać pojęcie spółki publicznej | ZJ01-03 |
| ZJ01-05 | Spółki szczególne: dominująca i zależna, z udziałem Skarbu Państwa, komunalne, instytucje finansowe | art. 4 § 1 pkt 4 KSH; ustawa o gospodarce komunalnej | podstawy | sredni | rozpoznać stosunek dominacji według art. 4 § 1 pkt 4 KSH | ZJ01-03 |
| ZJ01-06 | Zakładanie spółek osobowych: umowa, forma, wpis do KRS | art. 23, 25¹, 92, 106, 131 KSH | kodeks | wysoki | podać formę umowy każdej spółki osobowej i moment powstania spółki | ZJ01-02 |
| ZJ01-07 | Zakładanie spółek kapitałowych: etapy, spółka w organizacji, rejestracja | art. 11–13, 163–171, 306–318 KSH | kodeks | wysoki | wymienić etapy powstania sp. z o.o. i S.A.; określić odpowiedzialność za zobowiązania spółki w organizacji | ZJ01-03 |
| ZJ01-08 | Spółka zakładana przez internet (system S24) | art. 157¹ KSH | praktyka | sredni | wskazać ograniczenia wzorca umowy (wkłady pieniężne, termin pokrycia) | ZJ01-07 |

### Z02. Majątek spółki kapitałowej, prawa majątkowe wspólników (MZ-II)

| id | temat | podstawa | poziom | prio | umiec | zalezy_od |
|---|---|---|---|---|---|---|
| ZJ02-01 | Majątek a kapitał zakładowy; funkcje kapitału zakładowego | art. 154, 308 KSH | podstawy | wysoki | odróżnić majątek od kapitału; wyjaśnić funkcję gwarancyjną kapitału | ZJ01-03 |
| ZJ02-02 | Kapitał zapasowy i rezerwowe | art. 396 KSH | kodeks | sredni | znać obowiązek tworzenia kapitału zapasowego w S.A. (8% zysku do 1/3 kapitału zakładowego) | ZJ02-01 |
| ZJ02-03 | Wkłady: pieniężne i niepieniężne (aporty), wycena, skutki niewniesienia | art. 14, 158, 175, 309, 311–312, 329 KSH | kodeks | wysoki | wskazać, czego nie można wnieść aportem; znać odpowiedzialność za zawyżenie wartości aportu | ZJ02-01 |
| ZJ02-04 | Zasada ochrony kapitału: zakaz zwrotu wkładów i wypłat | art. 189, 344, 345 KSH | kodeks | wysoki | rozpoznać niedozwolony zwrot wkładu i jego skutki (art. 198 KSH) | ZJ02-03 |
| ZJ02-05 | Prawo do dywidendy, zaliczki na dywidendę, dzień dywidendy | art. 191–196, 347–349 KSH | kodeks | wysoki | ustalić, komu i w jakiej proporcji przysługuje dywidenda; warunki zaliczki | ZJ02-04 |
| ZJ02-06 | Prawo do udziału w masie likwidacyjnej | art. 286, 474 KSH | kodeks | niski | określić, kiedy i jak dzieli się majątek po likwidacji | ZJ02-05 |
| ZJ02-07 | Podwyższenie kapitału zakładowego (sp. z o.o.; S.A.: zwykłe, warunkowe, docelowe) | art. 255–262, 430–454 KSH | kodeks | wysoki | wymienić tryby podwyższenia i ich przesłanki; znać prawo poboru | ZJ02-01 |
| ZJ02-08 | Obniżenie kapitału zakładowego, postępowanie konwokacyjne | art. 263–265, 455–458 KSH | kodeks | sredni | opisać ochronę wierzycieli przy obniżeniu kapitału | ZJ02-07 |
| ZJ02-09 | Umorzenie udziałów i akcji: dobrowolne, przymusowe, automatyczne | art. 199, 359 KSH | kodeks | sredni | odróżnić rodzaje umorzenia i podać wymogi umowy lub statutu | ZJ02-07 |

### Z03. Organy spółki kapitałowej (MZ-III)

| id | temat | podstawa | poziom | prio | umiec | zalezy_od |
|---|---|---|---|---|---|---|
| ZJ03-01 | Teoria organów, klasyfikacje organów | art. 38 KC; art. 201, 368 KSH | podstawy | wysoki | odróżnić organ od pełnomocnika; zaliczyć organ do grup: menedżerski lub właścicielski, obligatoryjny lub fakultatywny | ZJ01-03 |
| ZJ03-02 | Zarząd: skład, kadencja, kompetencje, reprezentacja | art. 201–211, 368–380 KSH | kodeks | wysoki | ustalić sposób reprezentacji przy braku postanowień umowy; liczyć kadencję | ZJ03-01 |
| ZJ03-03 | Rada nadzorcza i komisja rewizyjna: kiedy obowiązkowa, kompetencje, doradca RN | art. 213–222, 381–392 KSH | kodeks | wysoki | wskazać, kiedy RN w sp. z o.o. jest obowiązkowa; znać kompetencje RN po 2022 r. | ZJ03-01 |
| ZJ03-04 | Powoływanie i odwoływanie członków organów, wygaśnięcie mandatu | art. 201, 202, 368, 369 KSH | kodeks | wysoki | ustalić, kiedy wygasa mandat członka zarządu | ZJ03-02 |
| ZJ03-05 | Zgromadzenie wspólników i walne zgromadzenie: zwołanie, porządek obrad, kworum | art. 227–247, 393–420 KSH | kodeks | wysoki | ocenić, czy zgromadzenie zostało prawidłowo zwołane; terminy i formy zawiadomień | ZJ03-01 |
| ZJ03-06 | Uchwały: większości, głosowanie, uchwały poza posiedzeniem, protokół | art. 227, 245–248, 414–421 KSH | kodeks | wysoki | dobrać wymaganą większość do rodzaju sprawy (np. zmiana umowy, rozwiązanie spółki) | ZJ03-05 |
| ZJ03-07 | Umowy z członkami organów: stosunek pracy, kontrakt menedżerski, reprezentacja spółki | art. 210, 379 KSH; KP | praktyka | sredni | wskazać, kto reprezentuje spółkę w umowie z członkiem zarządu | ZJ03-02 |

### Z04. Status prawny wspólników i akcjonariuszy (MZ-IV)

| id | temat | podstawa | poziom | prio | umiec | zalezy_od |
|---|---|---|---|---|---|---|
| ZJ04-01 | Udział w sp. z o.o.; akcja w S.A. i PSA; rodzaje akcji i uprzywilejowanie | art. 174, 300¹³, 334, 351–354 KSH | kodeks | wysoki | znać granice uprzywilejowania co do głosu i dywidendy | ZJ02-05 |
| ZJ04-02 | Dematerializacja akcji, rejestr akcjonariuszy | art. 328, 328¹–328¹², 300³¹ KSH | kodeks | sredni | wyjaśnić, kto prowadzi rejestr akcjonariuszy i od kiedy akcje są zdematerializowane | ZJ04-01 |
| ZJ04-03 | Prawa korporacyjne: uczestnictwo w zgromadzeniu, głosowanie, pełnomocnictwo | art. 243, 406–412 KSH | kodeks | wysoki | ustalić prawo uczestnictwa w WZ spółki publicznej (dzień rejestracji) | ZJ03-05 |
| ZJ04-04 | Prawo do informacji, prawo kontroli | art. 212, 428 KSH | kodeks | wysoki | wskazać, kiedy zarząd może odmówić informacji i jaka jest droga sądowa | ZJ04-03 |
| ZJ04-05 | Zaskarżanie uchwał: powództwo o uchylenie i o stwierdzenie nieważności, legitymacja, terminy | art. 249–254, 422–427 KSH | kodeks | wysoki | dobrać rodzaj powództwa do wady uchwały i policzyć termin | ZJ03-06 |
| ZJ04-06 | Prawa mniejszości: zwołanie zgromadzenia, rewident ds. szczególnych, głosowanie grupami | art. 84–86, 223–226, 236–237, 385, 400–401 KSH | kodeks | sredni | podać progi kapitałowe uprawnień mniejszości | ZJ04-03 |
| ZJ04-07 | Squeeze-out i sell-out; wyłączenie wspólnika przez sąd | art. 266–269, 418, 418¹ KSH | kodeks | sredni | wskazać przesłanki przymusowego wykupu i odkupu akcji | ZJ04-06 |
| ZJ04-08 | Spory korporacyjne: wspólnik–wspólnik, wspólnik–spółka; postępowanie | art. 249–254 KSH; KPC | praktyka | sredni | zaplanować strategię procesową w typowym konflikcie wspólników | ZJ04-05 |

### Z05. Obrót prawami udziałowymi, nabywanie spółek, M&A (MZ-V)

| id | temat | podstawa | poziom | prio | umiec | zalezy_od |
|---|---|---|---|---|---|---|
| ZJ05-01 | Zbycie udziałów i akcji: forma, skutek wobec spółki | art. 180, 187, 337, 339 KSH | kodeks | wysoki | podać formę zbycia udziału w sp. z o.o. i skutek braku zawiadomienia spółki | ZJ04-01 |
| ZJ05-02 | Ograniczenia zbywalności: zgoda spółki, prawo pierwszeństwa, akcje imienne | art. 182, 337 § 2–3 KSH | kodeks | wysoki | ocenić skuteczność zbycia bez wymaganej zgody spółki | ZJ05-01 |
| ZJ05-03 | Umowy wspólników: opcje call i put, tag-along, drag-along, lock-up | KC (swoboda umów); art. 338 KSH | praktyka | sredni | dobrać klauzulę do celu inwestora mniejszościowego i większościowego | ZJ05-02 |
| ZJ05-04 | Proces transakcji M&A: list intencyjny, NDA, due diligence, SPA, closing | KC; praktyka | praktyka | sredni | uporządkować etapy transakcji i wskazać rolę każdego dokumentu | ZJ05-01 |
| ZJ05-05 | Wycena spółki w transakcji (metody: dochodowa, porównawcza, majątkowa) | – | praktyka | niski | rozpoznać metodę wyceny i jej podstawowe założenia | ZJ05-04 |
| ZJ05-06 | Kontrola koncentracji: zgoda Prezesa UOKiK | art. 13–23 uokik | kodeks | sredni | ustalić, czy transakcja wymaga zgłoszenia (progi obrotu) | ZJ05-04 |
| ZJ05-07 | Venture capital: rundy finansowania, ochrona przed rozwodnieniem, liquidation preference | KC; KSH | praktyka | niski | wymienić typowe postanowienia umowy inwestycyjnej VC | ZJ05-03 |

### Z06. Odpowiedzialność w spółkach kapitałowych (MZ-VI)

| id | temat | podstawa | poziom | prio | umiec | zalezy_od |
|---|---|---|---|---|---|---|
| ZJ06-01 | Zasada braku odpowiedzialności wspólników za długi spółki; wyjątki | art. 151 § 4, 301 § 5 KSH | podstawy | wysoki | wskazać, kiedy wspólnik sp. z o.o. odpowiada za długi spółki | ZJ01-03 |
| ZJ06-02 | Odpowiedzialność przy tworzeniu spółki i za wkłady (spółka w organizacji, aport zawyżony) | art. 13, 175, 291–292, 479–480 KSH | kodeks | sredni | ustalić odpowiedzialnych i zakres odpowiedzialności | ZJ02-03 |
| ZJ06-03 | Odpowiedzialność członków organów wobec spółki; business judgement rule | art. 293, 483 KSH | kodeks | wysoki | ocenić, czy BJR wyłącza odpowiedzialność w kazusie | ZJ03-02 |
| ZJ06-04 | Actio pro socio | art. 295, 486–487 KSH | kodeks | sredni | wskazać warunki i termin wytoczenia powództwa przez wspólnika | ZJ06-03 |
| ZJ06-05 | Odpowiedzialność członków zarządu sp. z o.o. wobec wierzycieli | art. 299 KSH; Pr. upadł. | kodeks | wysoki | wymienić przesłanki odpowiedzialności i przesłanki egzoneracyjne | ZJ06-01 |
| ZJ06-06 | Odpowiedzialność spółki dominującej w grupie spółek | art. 21⁷ i n. KSH | kodeks | sredni | ocenić odpowiedzialność dominującej za wykonanie wiążącego polecenia | ZJ06-03 |
| ZJ06-07 | Odpowiedzialność karna w KSH | art. 585–595 KSH | kodeks | niski | wymienić podstawowe typy przestępstw z KSH | ZJ06-03 |

### Z07. Łączenie, podział, przekształcenie, grupa spółek (MZ-VII)

| id | temat | podstawa | poziom | prio | umiec | zalezy_od |
|---|---|---|---|---|---|---|
| ZJ07-01 | Łączenie spółek: przez przejęcie i przez zawiązanie nowej; plan połączenia, badanie, uchwały | art. 491–516 KSH | kodeks | sredni | opisać etapy połączenia i dzień połączenia | ZJ03-06 |
| ZJ07-02 | Łączenie spółki osobowej z kapitałową | art. 491 § 1 KSH | kodeks | niski | wskazać ograniczenia (osobowa nie może być przejmującą ani nowo zawiązaną) | ZJ07-01 |
| ZJ07-03 | Podział spółek: sposoby podziału, plan podziału, odpowiedzialność solidarna | art. 528–550 KSH | kodeks | sredni | wymienić 4 sposoby podziału i wskazać, które spółki nie mogą być dzielone | ZJ07-01 |
| ZJ07-04 | Przekształcenie spółek; przekształcenie przedsiębiorcy (JDG) w spółkę kapitałową | art. 551–584¹³ KSH | kodeks | sredni | opisać procedurę i zasadę kontynuacji przy przekształceniu | ZJ07-01 |
| ZJ07-05 | Transgraniczne łączenie, podział i przekształcenie | art. 516¹ i n., 580¹ i n. KSH | kodeks | niski | wskazać, czego dotyczy kontrola zgodności z prawem i ochrona wspólników | ZJ07-04 |
| ZJ07-06 | Grupa spółek (prawo holdingowe): pojęcie, ujawnienie w KRS, interes grupy | art. 4 § 1 pkt 5¹, 21¹–21¹⁶ KSH | kodeks | sredni | ustalić, kiedy powstaje grupa spółek w rozumieniu KSH | ZJ01-05 |
| ZJ07-07 | Wiążące polecenia i ochrona spółki zależnej, mniejszości i wierzycieli | art. 21⁴–21¹⁶ KSH | kodeks | sredni | ocenić, kiedy spółka zależna może odmówić wykonania polecenia | ZJ07-06 |

### Z08 i Z09. Rynek kapitałowy (MZ-VIII i MZ-IX)

| id | temat | podstawa | poziom | prio | umiec | zalezy_od |
|---|---|---|---|---|---|---|
| ZJ08-01 | Instytucje rynku: KNF, GPW, KDPW, firmy inwestycyjne; rynek regulowany a ASO | uobrot | podstawy | sredni | rozpoznać rolę każdej instytucji | – |
| ZJ08-02 | Instrumenty finansowe: akcje, obligacje, instrumenty pochodne | art. 2 uobrot; ustawa o obligacjach | podstawy | sredni | odróżnić papiery wartościowe od instrumentów pochodnych | ZJ08-01 |
| ZJ08-03 | Oferta publiczna i prospekt; zwolnienia z obowiązku prospektowego | rozp. 2017/1129; uofercie | kodeks | sredni | ustalić, kiedy oferta wymaga prospektu | ZJ08-02 |
| ZJ08-04 | IPO: etapy, dopuszczenie i wprowadzenie do obrotu, spółka publiczna | uofercie; regulaminy GPW | praktyka | sredni | uporządkować etapy wejścia na giełdę | ZJ08-03 |
| ZJ09-01 | Obowiązki informacyjne emitenta: informacje poufne i okresowe | art. 17 MAR; art. 56 uofercie | kodeks | sredni | ocenić, czy zdarzenie jest informacją poufną i kiedy można opóźnić publikację | ZJ08-04 |
| ZJ09-02 | Notyfikacje o znacznych pakietach akcji i transakcje osób na stanowiskach kierowniczych | art. 69 uofercie; art. 19 MAR | kodeks | sredni | wymienić progi zawiadomień o zmianie udziału w głosach | ZJ09-01 |
| ZJ09-03 | Wezwania do zapisywania się na sprzedaż akcji | art. 73–91 uofercie | kodeks | sredni | wskazać próg obowiązkowego wezwania po reformie z 2022 r. | ZJ09-02 |
| ZJ09-04 | Nadużycia na rynku: insider trading, manipulacja, odpowiedzialność | art. 7–15 MAR; uobrot | kodeks | sredni | rozpoznać wykorzystanie informacji poufnej w kazusie | ZJ09-01 |
| ZJ09-05 | Obrót wtórny, wycena instrumentów, ryzyko inwestycyjne | uobrot | praktyka | niski | wymienić rodzaje ryzyka inwestycyjnego | ZJ08-02 |

### Z10. Sukcesja w spółkach, fundacja rodzinna, likwidacja (MZ-X)

| id | temat | podstawa | poziom | prio | umiec | zalezy_od |
|---|---|---|---|---|---|---|
| ZJ10-01 | Dziedziczenie praw udziałowych w spółkach osobowych | art. 60, 64, 124, 148 KSH | kodeks | sredni | ocenić skutki śmierci wspólnika jawnego bez klauzuli w umowie | ZJ01-02 |
| ZJ10-02 | Dziedziczenie udziałów i akcji; klauzule umowne i statutowe | art. 183, 184 KSH | kodeks | sredni | ocenić skuteczność ograniczenia wstąpienia spadkobierców | ZJ05-02 |
| ZJ10-03 | Zarząd sukcesyjny przedsiębiorstwem osoby fizycznej | ustawa z 5.07.2018 | kodeks | niski | wskazać, kto i kiedy ustanawia zarządcę sukcesyjnego | ZJ10-01 |
| ZJ10-04 | Fundacja rodzinna: utworzenie, fundusz założycielski, organy, beneficjenci | ustawa z 26.01.2023 | kodeks | sredni | porównać fundację rodzinną z zarządem sukcesyjnym i spółką | ZJ10-03 |
| ZJ10-05 | Rozwiązanie i likwidacja spółek osobowych i kapitałowych | art. 58–85, 270–289, 459–478 KSH | kodeks | sredni | wymienić przyczyny rozwiązania i etapy likwidacji | ZJ02-06 |

### Z11. Opodatkowanie spółek (MZ-XI)

| id | temat | podstawa | poziom | prio | umiec | zalezy_od |
|---|---|---|---|---|---|---|
| ZJ11-01 | Podatnicy CIT i PIT wśród spółek; transparentność spółek osobowych | ustawa o CIT, art. 1 | podstawy | niski | ustalić, które spółki są podatnikami CIT | ZJ01-01 |
| ZJ11-02 | CIT: stawki, mały podatnik, ryczałt od dochodów spółek (estoński CIT) | ustawa o CIT, art. 19, 28c–28t | kodeks | niski | dobrać stawkę CIT do sytuacji spółki | ZJ11-01 |
| ZJ11-03 | Opodatkowanie dywidendy i wypłat ze spółek | ustawa o CIT, art. 22; ustawa o PIT, art. 30a | kodeks | niski | policzyć podatek od dywidendy dla osoby fizycznej | ZJ11-02 |
| ZJ11-04 | VAT i PCC w czynnościach spółek (umowa spółki, zbycie udziałów) | ustawa o PCC | kodeks | niski | wskazać stawkę PCC od umowy spółki i od sprzedaży udziałów | ZJ11-01 |
| ZJ11-05 | Opodatkowanie fundacji rodzinnej | ustawa o CIT, art. 6 ust. 1 pkt 25, art. 24q | kodeks | niski | ustalić, kiedy i jaką stawką opodatkowane są świadczenia fundacji | ZJ10-04 |
| ZJ11-06 | Podatki w transakcjach M&A (share deal a asset deal) | CIT, VAT, PCC | praktyka | niski | porównać skutki podatkowe share deal i asset deal | ZJ05-04 |
| ZJ11-07 | Odpowiedzialność karna skarbowa i odpowiedzialność członków zarządu za zaległości podatkowe | KKS; art. 116 Ordynacji podatkowej | kodeks | niski | wskazać przesłanki odpowiedzialności członka zarządu za zaległości podatkowe | ZJ06-05 |

### Z12. Ochrona własności przemysłowej spółek (MZ-XII)

| id | temat | podstawa | poziom | prio | umiec | zalezy_od |
|---|---|---|---|---|---|---|
| ZJ12-01 | Rodzaje własności intelektualnej w spółce | PWP; PrAut | podstawy | niski | odróżnić prawa autorskie od praw własności przemysłowej | – |
| ZJ12-02 | Znak towarowy: rejestracja w UPRP i EUIPO, czas ochrony, sprzeciw | PWP; rozp. 2017/1001 | kodeks | niski | podać okres ochrony znaku i przeszkody rejestracji | ZJ12-01 |
| ZJ12-03 | Patent, wzór użytkowy, wzór przemysłowy | PWP | kodeks | niski | porównać przesłanki i czas ochrony | ZJ12-01 |
| ZJ12-04 | Licencje i przeniesienie praw; IP w transakcjach M&A | PWP; PrAut | praktyka | niski | ustalić formę umowy licencyjnej i jej rodzaje | ZJ12-02 |
| ZJ12-05 | Nieuczciwa konkurencja i tajemnica przedsiębiorstwa | ustawa o znk, art. 3, 11, 18 | kodeks | niski | ocenić naruszenie tajemnicy przedsiębiorstwa i roszczenia | ZJ12-01 |

## Liczby

12 zjazdów, 79 tematów. Priorytet wysoki: 25, średni: 34, niski: 20.

## Skróty

KSH: Kodeks spółek handlowych. KC: Kodeks cywilny. KP: Kodeks pracy. KPC: Kodeks postępowania cywilnego. KKS: Kodeks karny skarbowy. uobrot: ustawa o obrocie instrumentami finansowymi. uofercie: ustawa o ofercie publicznej… i o spółkach publicznych. MAR: rozporządzenie 596/2014. uokik: ustawa o ochronie konkurencji i konsumentów. PWP: Prawo własności przemysłowej. PrAut: ustawa o prawie autorskim. znk: ustawa o zwalczaniu nieuczciwej konkurencji. PCC: podatek od czynności cywilnoprawnych.
