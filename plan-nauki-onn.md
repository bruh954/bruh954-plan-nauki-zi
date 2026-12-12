# Plan nauki: Opodatkowanie nieruchomości i obrotu nieruchomościami (studia podyplomowe UJ)

Plik jest specyfikacją danych dla aplikacji do nauki (etap 0 z `PODEJSCIE.md`).

## Źródło

- Program studiów: załącznik nr 2 do uchwały nr 16/III/2026 Senatu UJ z 25 marca 2026 r.
  https://bip.uj.edu.pl/documents/1384597/160635845/zal2_uchw16.pdf/dde4ff5d-921d-42cc-a5b0-1d9db8699887
- Jednostka: Wydział Prawa i Administracji UJ. Kod ISCED 0421 (prawo). Kwalifikacja cząstkowa na poziomie 7 PRK.
- Program wymienia te obszary: instytucje ogólnego prawa podatkowego, podatek od nieruchomości, podatek od towarów i usług, podatki dochodowe, podatek od czynności cywilnoprawnych, inne podatki związane z posiadaniem i obrotem nieruchomościami, prawa do nieruchomości, umowy w obrocie nieruchomościami, wycena nieruchomości, ekonomiczna analiza inwestycji w nieruchomości.

## Czego brakuje w źródle

- **Program uchwalony przez Senat nie zawiera planu studiów.** Nie ma listy przedmiotów, godzin, ECTS, form zaliczenia ani podziału na semestry. Moduły niżej odpowiadają obszarom z opisu programu, a nie przedmiotom z planu.
- Katalog `sylabus.uj.edu.pl` obejmuje tylko studia I i II stopnia oraz jednolite magisterskie, studiów podyplomowych w nim nie ma. Strona `podyplomowe.uj.edu.pl` nie odpowiadała z tej sesji (przekroczony czas połączenia).
- Gdy będzie plan studiów albo harmonogram zjazdów od organizatora, trzeba zastąpić moduły przedmiotami i uzupełnić pola `karta`, `godziny`, `ects` i `termin`.

## Efekty uczenia się (z programu)

| Kod | Treść (skrót) | PRK | Gdzie w planie |
|---|---|---|---|
| W1 | źródła i pojęcia prawa podatkowego i prawa nieruchomości | P7S_WK | OPP-01, PRN-01…06 |
| W2 | zasady interpretacji i stosowania norm prawa podatkowego i prawa nieruchomości | P7S_WK | OPP-02, OPP-06 |
| W3 | zasady prowadzenia ewidencji podatkowej w zakresie opodatkowania nieruchomości i obrotu | P7S_WK | INN-05, PON-06, PDN-04 |
| W4 | relacje i powiązania prawa podatkowego z prawem nieruchomości | P7S_WG | PON-01, VAT-03, UMN-02 |
| U1 | rozwiązywanie złożonych i nietypowych problemów podatkowych | P7S_UW | kazusy we wszystkich modułach |
| U2 | skutki i ryzyko podatkowe obrotu, ekonomiczna analiza inwestycji | P7S_UW | VAT-07, EKA-01…04 |
| U3 | analiza orzecznictwa sądów administracyjnych | P7S_UW | OPP-08, PON-05 |
| U4 | wystąpienia ustne i pisemne przed organami i sądami | P6S_UK | OPP-06…08 |
| K1–K3 | aktualizowanie wiedzy, granice kompetencji, upowszechnianie prawa | P7S_KR/KK/KO | poza aplikacją |

## Założenia

- Studia podyplomowe trwają zwykle 2 semestry. Przyjmuję podział **S1** (zimowy 2026/27) i **S2** (letni 2026/27) oraz egzamin lub pracę końcową na koniec S2. To założenie, nie zapis z programu.
- Kolejność modułów wynika z zależności merytorycznych: najpierw ogólne prawo podatkowe i prawa do nieruchomości, potem umowy i podatki majątkowe, potem VAT i podatki dochodowe, na końcu wycena i ekonomia, które korzystają z wszystkich wcześniejszych.
- Pola `poziom` i `priorytet` to moja ocena, nie zapis z programu. Pole `poziom` ma tu inne wartości niż w planie ZI, bo kierunek nie opiera się na wiedzy z liceum:
  - `podstawy` – pojęcia i reguły, które trzeba znać dosłownie (szacunek 2,5 h nauki własnej na temat),
  - `zaawansowany` – stosowanie przepisów do stanu faktycznego (4 h),
  - `specjalistyczny` – sporne zagadnienia, orzecznictwo, transakcje złożone (5,5 h).
  - Razem z mnożnikami priorytetu wychodzi około 250 h nauki własnej poza zajęciami.
- Pole `podstawa` wskazuje akt prawny, z którego trzeba się uczyć. Liczby w aplikacji sprawdzono z tekstami jednolitymi ustaw (lista w `zrodla-onn.md`).
- Charakter nauki: przedmiot jest prawniczy, więc głównym narzędziem będą **fiszki** (definicje, terminy, warunki zwolnień) i **kazusy ABCDE** (stan faktyczny → skutek podatkowy). Generatory z obliczeniami mają sens tam, gdzie są liczby: PON-03/04, PON-07, PCC-02, VAT-04, VAT-06, PDN-01…05, INN-01, INN-03, OPP-04/05, WYC-02…04, EKA-01…04.

## Model danych

| Pole | Opis |
|---|---|
| `id` | unikalny identyfikator tematu (prefiks modułu + numer) |
| `przedmiot` | moduł (obszar z programu studiów) |
| `karta` | `brak` – program nie zawiera kart przedmiotów |
| `termin` | semestr: `S1` albo `S2` (założenie) |
| `etap_nauki` | `E1` fundamenty, `E2` umowy i podatki majątkowe, `E3` VAT, podatki dochodowe i inne, `E4` wycena, ekonomia, kazusy łączone |
| `temat` | zagadnienie |
| `poziom` | `podstawy`, `zaawansowany`, `specjalistyczny` |
| `priorytet` | `wysoki`, `sredni`, `niski` |
| `umiec` | co trzeba umieć po temacie (podstawa zadań) |
| `zalezy_od` | lista `id` tematów, które trzeba znać wcześniej |
| `podstawa` | akt prawny lub źródło |
| `status` | `todo`, `w_trakcie`, `zrobione` |

## Moduły

```yaml
przedmioty:
  - {skrot: OPP, nazwa: Ogólne prawo podatkowe, termin: S1, tematy: 8}
  - {skrot: PRN, nazwa: Prawa do nieruchomości, termin: S1, tematy: 6}
  - {skrot: UMN, nazwa: Umowy w obrocie nieruchomościami, termin: S1, tematy: 5}
  - {skrot: PON, nazwa: Podatek od nieruchomości (z podatkiem rolnym i leśnym), termin: S1, tematy: 7}
  - {skrot: PCC, nazwa: Podatek od czynności cywilnoprawnych, termin: S1, tematy: 4}
  - {skrot: VAT, nazwa: Podatek od towarów i usług w obrocie nieruchomościami, termin: S2, tematy: 7}
  - {skrot: PDN, nazwa: Podatki dochodowe a nieruchomości, termin: S2, tematy: 6}
  - {skrot: INN, nazwa: Inne podatki i daniny związane z nieruchomościami, termin: S2, tematy: 5}
  - {skrot: WYC, nazwa: Wycena nieruchomości, termin: S2, tematy: 5}
  - {skrot: EKA, nazwa: Ekonomiczna analiza inwestycji w nieruchomości, termin: S2, tematy: 4}
# karta, ects, godziny: brak danych (program bez planu studiów)
```

## Tematy

```yaml
tematy:
  - id: OPP-01
    przedmiot: Ogólne prawo podatkowe
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: Źródła prawa podatkowego, pojęcia ustawowe (podatek, obowiązek a zobowiązanie podatkowe, podatnik, płatnik, inkasent)
    poziom: podstawy
    priorytet: wysoki
    umiec: Odróżnić obowiązek od zobowiązania, wskazać źródło prawa i rodzaj podmiotu w stanie faktycznym
    zalezy_od: []
    podstawa: Konstytucja RP art. 217; Ordynacja podatkowa (OP) art. 3–9
    status: todo
  - id: OPP-02
    przedmiot: Ogólne prawo podatkowe
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: Wykładnia prawa podatkowego, zasada in dubio pro tributario, klauzula przeciwko unikaniu opodatkowania
    poziom: zaawansowany
    priorytet: wysoki
    umiec: Zastosować kolejność wykładni, rozpoznać, kiedy działa art. 2a OP i kiedy klauzula z art. 119a OP
    zalezy_od: [OPP-01]
    podstawa: OP art. 2a, 119a–119zf
    status: todo
  - id: OPP-03
    przedmiot: Ogólne prawo podatkowe
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: Powstanie zobowiązania (z mocy prawa i z decyzji ustalającej), termin płatności, sposoby wygaśnięcia
    poziom: podstawy
    priorytet: wysoki
    umiec: Wskazać, czy podatek wymaga decyzji ustalającej (np. podatek od nieruchomości osób fizycznych), obliczyć termin płatności
    zalezy_od: [OPP-01]
    podstawa: OP art. 21, 47, 59
    status: todo
  - id: OPP-04
    przedmiot: Ogólne prawo podatkowe
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: Przedawnienie zobowiązań podatkowych, przerwanie i zawieszenie biegu
    poziom: zaawansowany
    priorytet: wysoki
    umiec: Obliczyć datę przedawnienia (5 lat od końca roku płatności, 3 lata dla decyzji ustalających z art. 68) i ocenić wpływ zdarzeń
    zalezy_od: [OPP-03]
    podstawa: OP art. 68, 70–70c
    status: todo
  - id: OPP-05
    przedmiot: Ogólne prawo podatkowe
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: Odsetki za zwłokę, nadpłata, odpowiedzialność osób trzecich i następstwo prawne
    poziom: zaawansowany
    priorytet: sredni
    umiec: Obliczyć odsetki za zwłokę, ustalić nadpłatę i podmiot odpowiedzialny (małżonek, nabywca, członek zarządu)
    zalezy_od: [OPP-03]
    podstawa: OP art. 53–56, 72–80, 93–117
    status: todo
  - id: OPP-06
    przedmiot: Ogólne prawo podatkowe
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: Interpretacje indywidualne i ogólne, ochrona z interpretacji, WIS
    poziom: zaawansowany
    priorytet: wysoki
    umiec: Sformułować wniosek o interpretację (stan faktyczny, pytanie, stanowisko), wskazać zakres ochrony
    zalezy_od: [OPP-02]
    podstawa: OP art. 14a–14s
    status: todo
  - id: OPP-07
    przedmiot: Ogólne prawo podatkowe
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: Postępowanie podatkowe i czynności sprawdzające, kontrola podatkowa, odwołanie
    poziom: zaawansowany
    priorytet: sredni
    umiec: Wskazać organ, terminy i środki zaskarżenia, przygotować zarys odwołania
    zalezy_od: [OPP-03]
    podstawa: OP dział IV–VI
    status: todo
  - id: OPP-08
    przedmiot: Ogólne prawo podatkowe
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: Skarga do WSA i skarga kasacyjna w sprawach podatkowych, praca z orzecznictwem (CBOSA)
    poziom: specjalistyczny
    priorytet: sredni
    umiec: Wyszukać i przeanalizować wyrok, wskazać tezę i podstawę prawną, przygotować zarys skargi
    zalezy_od: [OPP-07]
    podstawa: Prawo o postępowaniu przed sądami administracyjnymi (PPSA)
    status: todo
  - id: PRN-01
    przedmiot: Prawa do nieruchomości
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: Pojęcie nieruchomości (gruntowej, budynkowej, lokalowej), części składowe, zasada superficies solo cedit
    poziom: podstawy
    priorytet: wysoki
    umiec: Zakwalifikować przedmiot jako nieruchomość danego rodzaju i wskazać skutki podatkowe kwalifikacji
    zalezy_od: []
    podstawa: Kodeks cywilny (KC) art. 46–48, 191
    status: todo
  - id: PRN-02
    przedmiot: Prawa do nieruchomości
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: Własność, współwłasność, wspólność ustawowa małżeńska
    poziom: podstawy
    priorytet: wysoki
    umiec: Określić podmiot opodatkowania przy współwłasności i majątku wspólnym (solidarność)
    zalezy_od: [PRN-01]
    podstawa: KC art. 140, 195–221; KRO art. 31
    status: todo
  - id: PRN-03
    przedmiot: Prawa do nieruchomości
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: Użytkowanie wieczyste i jego przekształcenie we własność, opłaty roczne
    poziom: zaawansowany
    priorytet: wysoki
    umiec: Rozpoznać użytkowanie wieczyste jako przedmiot opodatkowania i obrotu, obliczyć opłatę roczną i przekształceniową
    zalezy_od: [PRN-01]
    podstawa: KC art. 232–243; UGN art. 71–81; ustawa z 20.07.2018 o przekształceniu
    status: todo
  - id: PRN-04
    przedmiot: Prawa do nieruchomości
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: Ograniczone prawa rzeczowe (użytkowanie, służebności, hipoteka, spółdzielcze własnościowe prawo do lokalu)
    poziom: zaawansowany
    priorytet: sredni
    umiec: Wskazać, które prawa podlegają opodatkowaniu (podatek od nieruchomości, PCC, VAT) i kto jest podatnikiem
    zalezy_od: [PRN-02]
    podstawa: KC art. 244–305; ustawa o spółdzielniach mieszkaniowych; ustawa o KW i hipotece
    status: todo
  - id: PRN-05
    przedmiot: Prawa do nieruchomości
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: Księgi wieczyste, ewidencja gruntów i budynków, rękojmia wiary publicznej
    poziom: podstawy
    priorytet: sredni
    umiec: Odczytać dział I–IV księgi wieczystej i wypis z EGiB, wskazać dane istotne podatkowo (klasoużytki, powierzchnia)
    zalezy_od: [PRN-01]
    podstawa: Ustawa o KW i hipotece; Prawo geodezyjne i kartograficzne
    status: todo
  - id: PRN-06
    przedmiot: Prawa do nieruchomości
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: Planowanie przestrzenne (plan ogólny, MPZP, decyzja o warunkach zabudowy) a status gruntu
    poziom: zaawansowany
    priorytet: sredni
    umiec: Ustalić, czy grunt jest terenem budowlanym (ważne dla VAT i podatku od nieruchomości)
    zalezy_od: [PRN-01]
    podstawa: Ustawa o planowaniu i zagospodarowaniu przestrzennym
    status: todo
  - id: UMN-01
    przedmiot: Umowy w obrocie nieruchomościami
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Umowa sprzedaży nieruchomości, forma aktu notarialnego, umowa przedwstępna i zadatek
    poziom: podstawy
    priorytet: wysoki
    umiec: Wskazać moment przeniesienia własności i skutki podatkowe umowy przedwstępnej i zadatku
    zalezy_od: [PRN-02]
    podstawa: KC art. 155–158, 389–394, 535
    status: todo
  - id: UMN-02
    przedmiot: Umowy w obrocie nieruchomościami
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Darowizna, zamiana, dożywocie, umowa deweloperska, zniesienie współwłasności, dział spadku
    poziom: zaawansowany
    priorytet: wysoki
    umiec: Dopasować do umowy właściwy podatek (SD, PCC, PIT, VAT) i podstawę opodatkowania
    zalezy_od: [UMN-01]
    podstawa: KC; ustawa deweloperska z 20.05.2021
    status: todo
  - id: UMN-03
    przedmiot: Umowy w obrocie nieruchomościami
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Najem, dzierżawa, leasing nieruchomości
    poziom: podstawy
    priorytet: wysoki
    umiec: Wskazać skutki najmu w podatku od nieruchomości (posiadacz zależny tylko przy zasobie publicznym), VAT i PIT
    zalezy_od: [UMN-01]
    podstawa: KC art. 659–709; art. 709^1
    status: todo
  - id: UMN-04
    przedmiot: Umowy w obrocie nieruchomościami
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Aport nieruchomości do spółki, przekształcenia i podziały spółek, sprzedaż przedsiębiorstwa lub ZCP z nieruchomością
    poziom: specjalistyczny
    priorytet: sredni
    umiec: Rozróżnić zbycie nieruchomości od zbycia przedsiębiorstwa/ZCP i wskazać skutki w VAT, PCC i podatkach dochodowych
    zalezy_od: [UMN-02]
    podstawa: KC art. 55^1–55^2; KSH
    status: todo
  - id: UMN-05
    przedmiot: Umowy w obrocie nieruchomościami
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Prawo pierwokupu (gmina, KOWR, ustawa o kształtowaniu ustroju rolnego) i ograniczenia obrotu
    poziom: zaawansowany
    priorytet: niski
    umiec: Rozpoznać, kiedy umowa wymaga warunku pierwokupu albo zgody KOWR
    zalezy_od: [UMN-01]
    podstawa: UGN art. 109; ustawa o kształtowaniu ustroju rolnego
    status: todo
  - id: PON-01
    przedmiot: Podatek od nieruchomości
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Przedmiot opodatkowania: grunty, budynki, budowle (definicje po zmianach od 1.01.2025)
    poziom: zaawansowany
    priorytet: wysoki
    umiec: Zakwalifikować obiekt jako budynek, budowlę albo ich część, posługując się definicjami ustawowymi i Prawem budowlanym
    zalezy_od: [PRN-01, PRN-06]
    podstawa: Ustawa o podatkach i opłatach lokalnych (UPOL) art. 1a, 2; Prawo budowlane
    status: todo
  - id: PON-02
    przedmiot: Podatek od nieruchomości
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Podatnicy: właściciel, posiadacz samoistny, użytkownik wieczysty, posiadacz zależny zasobu publicznego; współwłasność
    poziom: podstawy
    priorytet: wysoki
    umiec: Ustalić podatnika i solidarną odpowiedzialność w stanie faktycznym
    zalezy_od: [PON-01, PRN-02]
    podstawa: UPOL art. 3
    status: todo
  - id: PON-03
    przedmiot: Podatek od nieruchomości
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Podstawa opodatkowania: powierzchnia gruntu, powierzchnia użytkowa (kondygnacje 1,40–2,20 m), wartość budowli
    poziom: zaawansowany
    priorytet: wysoki
    umiec: Obliczyć powierzchnię użytkową z zasadą 50% i 0% oraz podstawę dla budowli (wartość z amortyzacji)
    zalezy_od: [PON-01]
    podstawa: UPOL art. 1a ust. 1 pkt 5, art. 4
    status: todo
  - id: PON-04
    przedmiot: Podatek od nieruchomości
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Stawki: mieszkalne, związane z działalnością gospodarczą, pozostałe; uchwały rad gmin i stawki maksymalne
    poziom: podstawy
    priorytet: wysoki
    umiec: Wybrać właściwą stawkę i obliczyć podatek; sprawdzić uchwałę gminy
    zalezy_od: [PON-03]
    podstawa: UPOL art. 5; obwieszczenie MF o górnych granicach stawek na dany rok
    status: todo
  - id: PON-05
    przedmiot: Podatek od nieruchomości
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Związek z działalnością gospodarczą: kiedy grunt, budynek lub budowla „związane z działalnością”, wyjątki
    poziom: specjalistyczny
    priorytet: wysoki
    umiec: Ocenić związek z działalnością na tle orzecznictwa (w tym wyroku TK SK 39/19) i art. 1a ust. 2a
    zalezy_od: [PON-04]
    podstawa: UPOL art. 1a ust. 1 pkt 3, ust. 2a
    status: todo
  - id: PON-06
    przedmiot: Podatek od nieruchomości
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Zwolnienia ustawowe i uchwałodawcze, obowiązek i deklaracje (IN-1, DN-1), terminy płatności
    poziom: podstawy
    priorytet: sredni
    umiec: Wskazać zwolnienie i obowiązki informacyjne, ustalić raty i terminy
    zalezy_od: [PON-04]
    podstawa: UPOL art. 6, 7
    status: todo
  - id: PON-07
    przedmiot: Podatek od nieruchomości
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Podatek rolny i leśny: przedmiot, hektar przeliczeniowy, stawki z ceny żyta i drewna
    poziom: zaawansowany
    priorytet: sredni
    umiec: Ustalić, który podatek obejmuje grunt (rolny, leśny, od nieruchomości) i obliczyć podatek rolny w ha przeliczeniowych
    zalezy_od: [PON-01]
    podstawa: Ustawa o podatku rolnym; ustawa o podatku leśnym
    status: todo
  - id: PCC-01
    przedmiot: Podatek od czynności cywilnoprawnych
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Zakres PCC: czynności opodatkowane, umowy sprzedaży i zamiany, wyłączenia przy VAT
    poziom: podstawy
    priorytet: wysoki
    umiec: Ustalić, czy sprzedaż nieruchomości podlega PCC czy VAT (art. 2 pkt 4 PCC)
    zalezy_od: [UMN-01]
    podstawa: Ustawa o PCC art. 1, 2
    status: todo
  - id: PCC-02
    przedmiot: Podatek od czynności cywilnoprawnych
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Podstawa i stawki: sprzedaż 2%, zamiana, hipoteka, ustanowienie odpłatnego użytkowania; zmiany stawek dla lokali mieszkalnych
    poziom: podstawy
    priorytet: wysoki
    umiec: Obliczyć PCC przy sprzedaży, zamianie i ustanowieniu hipoteki
    zalezy_od: [PCC-01]
    podstawa: Ustawa o PCC art. 6, 7
    status: todo
  - id: PCC-03
    przedmiot: Podatek od czynności cywilnoprawnych
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Podatnicy, obowiązek podatkowy, płatnik (notariusz), zwolnienia (m.in. pierwsze mieszkanie)
    poziom: zaawansowany
    priorytet: sredni
    umiec: Wskazać podatnika i zwolnienie (art. 9), wskazać rolę notariusza jako płatnika
    zalezy_od: [PCC-02]
    podstawa: Ustawa o PCC art. 3–4, 9–10
    status: todo
  - id: PCC-04
    przedmiot: Podatek od czynności cywilnoprawnych
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: Umowy spółki i ich zmiany, aport nieruchomości w PCC
    poziom: specjalistyczny
    priorytet: niski
    umiec: Obliczyć PCC od podwyższenia kapitału aportem nieruchomości
    zalezy_od: [PCC-02, UMN-04]
    podstawa: Ustawa o PCC art. 1 ust. 3 pkt 2, art. 6 ust. 1 pkt 8
    status: todo
  - id: VAT-01
    przedmiot: Podatek od towarów i usług w obrocie nieruchomościami
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Nieruchomość jako towar, podatnik VAT przy sprzedaży nieruchomości (majątek prywatny a działalność)
    poziom: zaawansowany
    priorytet: wysoki
    umiec: Ocenić, czy osoba fizyczna sprzedająca działki działa jako podatnik VAT (kryteria z wyroku TSUE C-180/10 i C-181/10)
    zalezy_od: [PCC-01]
    podstawa: Ustawa o VAT art. 2 pkt 6, art. 15
    status: todo
  - id: VAT-02
    przedmiot: Podatek od towarów i usług w obrocie nieruchomościami
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Dostawa budynków i budowli: pierwsze zasiedlenie, zwolnienie z art. 43 ust. 1 pkt 10 i 10a, opcja opodatkowania
    poziom: specjalistyczny
    priorytet: wysoki
    umiec: Przejść test zwolnienia (pierwsze zasiedlenie, 2 lata, ulepszenia 30%) i wskazać warunki rezygnacji ze zwolnienia
    zalezy_od: [VAT-01]
    podstawa: Ustawa o VAT art. 2 pkt 14, art. 43 ust. 1 pkt 10, 10a, ust. 10–11
    status: todo
  - id: VAT-03
    przedmiot: Podatek od towarów i usług w obrocie nieruchomościami
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Dostawa gruntów: tereny budowlane, grunty niezabudowane, grunt pod budynkiem (art. 29a ust. 8)
    poziom: specjalistyczny
    priorytet: wysoki
    umiec: Ustalić stawkę lub zwolnienie dla dostawy gruntu i rozdzielić podstawę między grunt i budynek
    zalezy_od: [VAT-02, PRN-06]
    podstawa: Ustawa o VAT art. 2 pkt 33, art. 29a ust. 8, art. 43 ust. 1 pkt 9
    status: todo
  - id: VAT-04
    przedmiot: Podatek od towarów i usług w obrocie nieruchomościami
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Stawki 8% i 23% w budownictwie objętym społecznym programem mieszkaniowym, limity 150 i 300 m²
    poziom: zaawansowany
    priorytet: wysoki
    umiec: Obliczyć VAT z podziałem powierzchni ponad limit
    zalezy_od: [VAT-02]
    podstawa: Ustawa o VAT art. 41 ust. 12–12c
    status: todo
  - id: VAT-05
    przedmiot: Podatek od towarów i usług w obrocie nieruchomościami
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Najem i dzierżawa w VAT: zwolnienie na cele mieszkaniowe, najem krótkoterminowy, opłaty dodatkowe (media)
    poziom: zaawansowany
    priorytet: sredni
    umiec: Rozstrzygnąć zwolnienie z art. 43 ust. 1 pkt 36 i świadczenie złożone
    zalezy_od: [VAT-01, UMN-03]
    podstawa: Ustawa o VAT art. 43 ust. 1 pkt 36
    status: todo
  - id: VAT-06
    przedmiot: Podatek od towarów i usług w obrocie nieruchomościami
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Odliczenie VAT naliczonego i korekta wieloletnia (10 lat dla nieruchomości)
    poziom: specjalistyczny
    priorytet: wysoki
    umiec: Obliczyć roczną korektę podatku naliczonego przy zmianie przeznaczenia nieruchomości
    zalezy_od: [VAT-02]
    podstawa: Ustawa o VAT art. 86, 90–91
    status: todo
  - id: VAT-07
    przedmiot: Podatek od towarów i usług w obrocie nieruchomościami
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Transakcje złożone: sprzedaż ZCP, aport, deweloper, mechanizm podzielonej płatności i biała lista
    poziom: specjalistyczny
    priorytet: sredni
    umiec: Ocenić ryzyka VAT w transakcji (wyłączenie art. 6 pkt 1, solidarność, należyta staranność)
    zalezy_od: [VAT-06, UMN-04]
    podstawa: Ustawa o VAT art. 6 pkt 1, 108a
    status: todo
  - id: PDN-01
    przedmiot: Podatki dochodowe a nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: PIT: odpłatne zbycie nieruchomości poza działalnością (5 lat), podstawa, koszty, stawka 19%
    poziom: podstawy
    priorytet: wysoki
    umiec: Ustalić, czy sprzedaż jest opodatkowana, i obliczyć dochód oraz podatek
    zalezy_od: [UMN-01]
    podstawa: Ustawa o PIT art. 10 ust. 1 pkt 8, art. 19, 22 ust. 6c–6e, art. 30e
    status: todo
  - id: PDN-02
    przedmiot: Podatki dochodowe a nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Ulga mieszkaniowa (własne cele mieszkaniowe, 3 lata) i dochód zwolniony proporcjonalnie
    poziom: zaawansowany
    priorytet: wysoki
    umiec: Obliczyć dochód zwolniony według proporcji wydatków na cele mieszkaniowe do przychodu
    zalezy_od: [PDN-01]
    podstawa: Ustawa o PIT art. 21 ust. 1 pkt 131, ust. 25–30
    status: todo
  - id: PDN-03
    przedmiot: Podatki dochodowe a nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Najem prywatny: ryczałt 8,5% i 12,5% od nadwyżki ponad próg, najem w działalności
    poziom: podstawy
    priorytet: wysoki
    umiec: Obliczyć ryczałt od najmu prywatnego i porównać z najmem w działalności
    zalezy_od: [UMN-03]
    podstawa: Ustawa o zryczałtowanym podatku dochodowym art. 2 ust. 1a, art. 12 ust. 1 pkt 3
    status: todo
  - id: PDN-04
    przedmiot: Podatki dochodowe a nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Nieruchomość w działalności gospodarczej: środki trwałe, amortyzacja (1,5% i 2,5%), wyłączenie budynków mieszkalnych
    poziom: zaawansowany
    priorytet: sredni
    umiec: Obliczyć roczny odpis amortyzacyjny i wskazać ograniczenia dla lokali mieszkalnych
    zalezy_od: [PDN-01]
    podstawa: Ustawa o PIT art. 22a–22o; ustawa o CIT art. 16a–16m; wykaz stawek
    status: todo
  - id: PDN-05
    przedmiot: Podatki dochodowe a nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: CIT: zbycie i najem nieruchomości przez spółkę, podatek minimalny od przychodów z budynków (0,035% miesięcznie)
    poziom: specjalistyczny
    priorytet: sredni
    umiec: Obliczyć podatek od przychodów z budynków ponad 10 mln zł i jego rozliczenie z CIT
    zalezy_od: [PDN-04]
    podstawa: Ustawa o CIT art. 24b; ustawa o PIT art. 30g
    status: todo
  - id: PDN-06
    przedmiot: Podatki dochodowe a nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Spółki nieruchomościowe: definicja, obowiązki informacyjne, opodatkowanie u źródła zbycia udziałów
    poziom: specjalistyczny
    priorytet: niski
    umiec: Rozpoznać spółkę nieruchomościową i wskazać obowiązki (np. podatnik, płatnik)
    zalezy_od: [PDN-05]
    podstawa: Ustawa o CIT art. 4a pkt 35, art. 27 ust. 3–3c
    status: todo
  - id: INN-01
    przedmiot: Inne podatki i daniny związane z nieruchomościami
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Podatek od spadków i darowizn: grupy podatkowe, kwoty wolne, skala, zwolnienie dla najbliższej rodziny (art. 4a)
    poziom: podstawy
    priorytet: wysoki
    umiec: Ustalić grupę podatkową, zastosować zwolnienie z art. 4a lub obliczyć podatek ze skali
    zalezy_od: [UMN-02]
    podstawa: Ustawa o podatku od spadków i darowizn art. 4a, 9, 14, 15
    status: todo
  - id: INN-02
    przedmiot: Inne podatki i daniny związane z nieruchomościami
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Ulga mieszkaniowa w podatku od spadków (art. 16) i nabycie w drodze zasiedzenia
    poziom: zaawansowany
    priorytet: sredni
    umiec: Ocenić warunki zwolnienia mieszkaniowego (110 m², 5 lat zamieszkiwania)
    zalezy_od: [INN-01]
    podstawa: Ustawa o podatku od spadków i darowizn art. 1 ust. 1 pkt 3, art. 16
    status: todo
  - id: INN-03
    przedmiot: Inne podatki i daniny związane z nieruchomościami
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Opłata planistyczna, opłaty adiacenckie, opłata za przekształcenie użytkowania wieczystego
    poziom: zaawansowany
    priorytet: sredni
    umiec: Obliczyć opłatę planistyczną (do 30% wzrostu wartości) i adiacencką, wskazać terminy
    zalezy_od: [PRN-06, PRN-03]
    podstawa: Ustawa o planowaniu art. 36–37; UGN art. 98a, 144–148
    status: todo
  - id: INN-04
    przedmiot: Inne podatki i daniny związane z nieruchomościami
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Opłata od nieruchomości w gminach uzdrowiskowych i miejscowa, opłata za wyłączenie gruntów z produkcji rolnej
    poziom: zaawansowany
    priorytet: niski
    umiec: Wskazać, kiedy powstaje obowiązek opłaty i kto ją płaci
    zalezy_od: [PON-07]
    podstawa: UPOL rozdz. 4; ustawa o ochronie gruntów rolnych i leśnych
    status: todo
  - id: INN-05
    przedmiot: Inne podatki i daniny związane z nieruchomościami
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: Ewidencja i dokumentacja podatkowa nieruchomości (wykazy środków trwałych, ewidencja najmu, deklaracje)
    poziom: zaawansowany
    priorytet: sredni
    umiec: Wskazać, które dokumenty i ewidencje trzeba prowadzić przy posiadaniu i obrocie nieruchomością
    zalezy_od: [PDN-04, PON-06]
    podstawa: OP; ustawy podatkowe — efekt uczenia się W3
    status: todo
  - id: WYC-01
    przedmiot: Wycena nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: Podstawy wyceny: wartość rynkowa, odtworzeniowa, katastralna; rzeczoznawca majątkowy, operat szacunkowy
    poziom: podstawy
    priorytet: wysoki
    umiec: Wskazać rodzaj wartości i wymagania operatu (np. ważność 12 miesięcy)
    zalezy_od: [PRN-01]
    podstawa: UGN dział IV; rozporządzenie w sprawie wyceny nieruchomości
    status: todo
  - id: WYC-02
    przedmiot: Wycena nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: Podejście porównawcze: metoda porównywania parami i korygowania ceny średniej
    poziom: zaawansowany
    priorytet: wysoki
    umiec: Obliczyć wartość metodą korygowania ceny średniej z wagami cech
    zalezy_od: [WYC-01]
    podstawa: Rozporządzenie w sprawie wyceny nieruchomości §4
    status: todo
  - id: WYC-03
    przedmiot: Wycena nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: Podejście dochodowe: kapitalizacja prosta i dyskontowanie strumieni dochodów, stopa kapitalizacji
    poziom: zaawansowany
    priorytet: wysoki
    umiec: Obliczyć wartość z dochodu operacyjnego netto i stopy kapitalizacji oraz metodą DCF
    zalezy_od: [WYC-01]
    podstawa: Rozporządzenie w sprawie wyceny nieruchomości §6–8
    status: todo
  - id: WYC-04
    przedmiot: Wycena nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: Podejście kosztowe i mieszane, zużycie techniczne
    poziom: zaawansowany
    priorytet: sredni
    umiec: Obliczyć wartość odtworzeniową pomniejszoną o zużycie
    zalezy_od: [WYC-01]
    podstawa: Rozporządzenie w sprawie wyceny nieruchomości §3, §21–23
    status: todo
  - id: WYC-05
    przedmiot: Wycena nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: Wartość rynkowa w prawie podatkowym: określanie przez organ, biegły, art. 6 ust. 2 PCC i art. 19 ust. 3 PIT
    poziom: specjalistyczny
    priorytet: wysoki
    umiec: Ocenić, czy organ może zakwestionować cenę i jaka różnica (np. 33%) uruchamia biegłego
    zalezy_od: [WYC-02, PCC-02, PDN-01]
    podstawa: Ustawa o PCC art. 6 ust. 2, art. 6 ust. 3; ustawa o PIT art. 19 ust. 3–4; ustawa o SD art. 8
    status: todo
  - id: EKA-01
    przedmiot: Ekonomiczna analiza inwestycji w nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: Wartość pieniądza w czasie: procent składany, dyskontowanie, renta
    poziom: podstawy
    priorytet: wysoki
    umiec: Obliczyć wartość przyszłą i obecną oraz ratę kredytu annuitetowego
    zalezy_od: []
    podstawa: materiał ekonomiczny (bez karty przedmiotu)
    status: todo
  - id: EKA-02
    przedmiot: Ekonomiczna analiza inwestycji w nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: Ocena inwestycji: NPV, IRR, okres zwrotu, stopa zwrotu z najmu (yield)
    poziom: zaawansowany
    priorytet: wysoki
    umiec: Obliczyć NPV i IRR projektu, porównać yield brutto i netto
    zalezy_od: [EKA-01]
    podstawa: materiał ekonomiczny (bez karty przedmiotu)
    status: todo
  - id: EKA-03
    przedmiot: Ekonomiczna analiza inwestycji w nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: Finansowanie i ryzyko: LTV, DSCR, dźwignia finansowa, wpływ podatków na przepływy
    poziom: zaawansowany
    priorytet: sredni
    umiec: Obliczyć LTV i DSCR oraz przepływy po podatku dla inwestycji na wynajem
    zalezy_od: [EKA-02, PDN-03]
    podstawa: materiał ekonomiczny (bez karty przedmiotu)
    status: todo
  - id: EKA-04
    przedmiot: Ekonomiczna analiza inwestycji w nieruchomości
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: Porównanie form inwestowania: osoba fizyczna, działalność, spółka — całkowity koszt podatkowy transakcji
    poziom: specjalistyczny
    priorytet: wysoki
    umiec: Policzyć łączne obciążenie (PCC/VAT, PIT/CIT, podatek od nieruchomości) dla kilku wariantów i wskazać ryzyka
    zalezy_od: [EKA-03, VAT-07, PDN-05]
    podstawa: efekt uczenia się U2
    status: todo
```

## Kolejność nauki (zależności)

1. **E1:** OPP-01 → OPP-02/03 → OPP-04…08 równolegle z PRN-01 → PRN-02…06.
2. **E2:** UMN-01 → UMN-02…05; PON-01 → PON-02/03 → PON-04 → PON-05/06, PON-07; PCC-01 → PCC-02 → PCC-03/04.
3. **E3:** VAT-01 → VAT-02 → VAT-03…07; PDN-01 → PDN-02…06; INN-01 → INN-02, INN-03…05.
4. **E4:** WYC-01 → WYC-02…05; EKA-01 → EKA-02 → EKA-03 → EKA-04 (temat zbiorczy, łączy VAT, podatki dochodowe i PCC).

## Priorytety (skrót)

- **Wysoki (34):** pojęcia i terminy z Ordynacji, kwalifikacja obiektów w podatku od nieruchomości, granica PCC/VAT, zwolnienia VAT dla budynków i gruntów, sprzedaż nieruchomości w PIT, spadki i darowizny w rodzinie, wartość rynkowa w prawie podatkowym, NPV/IRR.
- **Średni (19):** postępowanie, odpowiedzialność osób trzecich, najem w VAT, amortyzacja, CIT od budynków, opłaty planistyczne i adiacenckie.
- **Niski (4):** pierwokup i KOWR, aport w PCC, spółki nieruchomościowe, opłaty uzdrowiskowe i za wyłączenie gruntów z produkcji rolnej.

## Weryfikacja (etap 3)

Sprawdzone w tekstach jednolitych pobranych z API ELI Sejmu (`api.sejm.gov.pl`), stan na grudzień 2026 r.:

- Górne granice stawek podatku od nieruchomości na 2027 r. (M.P. 2026 poz. 741): grunty związane z działalnością 1,49 zł/m², grunty pozostałe 0,80 zł/m², budynki mieszkalne 1,29 zł/m², budynki związane z działalnością 36,49 zł/m², budynki pozostałe 12,33 zł/m². Na 2026 r.: 1,45 / 0,77 / 1,25 / 35,53 / 12,00 zł.
- Definicje budynku i budowli w UPOL od 1.01.2025 r. (art. 1a ust. 1 pkt 1–2) oraz wyłączenie budynków mieszkalnych z kategorii „związanych z działalnością” (art. 1a ust. 2a).
- Podatek rolny: 2,5 q żyta od ha przeliczeniowego, 5 q od ha poza gospodarstwem; cena żyta na 2027 r. 62,00 zł/dt. Podatek leśny: 0,220 m³ drewna, cena 312,02 zł/m³.
- PCC: sprzedaż nieruchomości 2%, hipoteka 0,1%, umowa spółki 0,5%. **Obowiązuje stawka 6% (art. 7a)** przy szóstym i kolejnym lokalu mieszkalnym kupowanym od podatnika VAT – to wyjątek od wyłączenia z art. 2 pkt 4 lit. a. Zwolnienie przy pierwszym mieszkaniu (art. 9 pkt 17) nie ma limitu kwotowego.
- Podatek od spadków i darowizn: kwoty wolne 36 120 / 27 090 / 5 733 zł, skala z art. 15, zwolnienie z art. 4a bez zgłoszenia przy akcie notarialnym (art. 4a ust. 4), ulga 110 m² (art. 16).
- PIT: 5 lat od końca roku nabycia (art. 10 ust. 1 pkt 8), 19% (art. 30e), ulga mieszkaniowa 3 lata (art. 21 ust. 1 pkt 131), brak amortyzacji lokali mieszkalnych (art. 22c pkt 2). Ryczałt od najmu 8,5% / 12,5% ponad 100 000 zł.
- CIT: podatek od przychodów z budynków 0,035% miesięcznie od nadwyżki ponad 10 mln zł (art. 24b); spółka nieruchomościowa (art. 4a pkt 35).
- VAT: pierwsze zasiedlenie (art. 2 pkt 14), zwolnienia z art. 43 ust. 1 pkt 9, 10, 10a, limity 150 i 300 m² (art. 41 ust. 12b).
- Ordynacja podatkowa: przedawnienie 5 lat (art. 70), 3 lata na decyzję ustalającą (art. 68 § 1), odsetki 200% stopy lombardowej + 2%, min. 8% (art. 56), zaokrąglenia (art. 63).
- UGN: opłaty z tytułu użytkowania wieczystego (art. 72), opłata adiacencka 30% przy podziale i 50% przy infrastrukturze, operat ważny 12 miesięcy (art. 156).

### Poprawki po weryfikacji

- Zniesienie współwłasności ze spłatą: PCC 2% od wartości nabytej ponad udział **jest należny** mimo ekwiwalentnej spłaty (pierwsza wersja zadania mówiła, że nie).
- Usunięto zadanie o terminie z art. 68 przy niezłożonej informacji IN-1 (sporna kwestia stosowania art. 68 § 2); zostało zadanie przy złożonej informacji.
- Szacunek godzin zmniejszono z 7/11/14 h do 2,5/4/5,5 h na temat: to studia podyplomowe, a liczy się nauka własna poza zajęciami.

### Testy

- `narzedzia/test-zadan.js`: 95 typów zadań, 38 000 losowań, 0 błędów (NaN, puste rozwiązania, powtórzone odpowiedzi).
- `narzedzia/sprawdz-odpowiedzi.js`: niezależne przeliczenie odpowiedzi z liczb w treści dla 13 generatorów, 3 900 losowań, 0 rozbieżności.

## Otwarte sprawy

- Plan studiów z listą przedmiotów jest na stronie studiów (`podyplomowe.uj.edu.pl`), ale z sesji w chmurze ta strona nie odpowiada. Gdy plan zostanie wklejony, moduły trzeba zamienić na przedmioty.
- Daty egzaminów pominięte na prośbę użytkownika; harmonogram liczy do daty końca ustawianej w aplikacji (domyślnie 30.06.2027).
