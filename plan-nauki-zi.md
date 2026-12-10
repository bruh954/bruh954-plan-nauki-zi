# Plan nauki do przedmiotów ścisłych i technicznych (ZI niestacjonarne PG, 2026/27)

Plik jest specyfikacją danych dla aplikacji do nauki. Zawartość tematów pochodzi z kart przedmiotów w katalogu ECTS Politechniki Gdańskiej (kierunek Zarządzanie inżynierskie, I stopień, niestacjonarne, specjalność Doskonalenie wyrobów i usług). Pola `poziom` i `priorytet` to ocena autora planu, nie zapis z kart.

## Założenia

- Plan dotyczy scenariusza bardzo optymistycznego (19 przedmiotów zostaje do zaliczenia, 5 terminów, 2,5 roku).
- Terminy: Zimowy 1 (Z1), Letni 1 (L1), Zimowy 2 (Z2), Letni 2 (L2), Zimowy 3 (Z3). Każdy termin ma 8 zjazdów.
- Przedmioty ujęte w planie: Matematyka 1, Matematyka 2, Fizyka techniczna, Grafika inżynierska i modelowanie 3D, Modelowanie symulacyjne procesów, Inżynieria jakości, Inżynieria produkcji.
- Brak kart w katalogu (nie rozpisane): Zarządzanie produkcją, Systemowe zarządzanie jakością, Współczesne koncepcje zarządzania produkcją, Organizacja procesów pracy, Ergonomia techniczna, Systemy informatyczne przedsiębiorstw. Tematy tych przedmiotów trzeba dopisać po opublikowaniu kart.
- Karty Matematyki 1 i 2 oraz Fizyki nie podają wymagań wstępnych (pole puste).

## Model danych

Każdy temat ma pola:

| Pole | Opis |
|---|---|
| `id` | unikalny identyfikator tematu |
| `przedmiot` | nazwa przedmiotu ZI |
| `karta` | numer karty w katalogu ECTS (`https://ects.pg.edu.pl/pl/subjects/<karta>/card.pdf`) |
| `termin` | termin, w którym przedmiot jest w planie (Z1, L1, Z2, L2, Z3) |
| `etap_nauki` | etap przygotowania: `E1` przed startem, `E2` w trakcie Z1, `E3` przed Z2, `E4` przed L2 |
| `temat` | zagadnienie z sylabusu |
| `poziom` | `liceum`, `liceum rozszerzone`, `studia` lub połączenie |
| `priorytet` | `wysoki`, `sredni`, `niski` |
| `umiec` | co trzeba umieć po opanowaniu tematu |
| `zalezy_od` | lista `id` tematów, które wcześniej trzeba znać |
| `status` | `todo`, `w_trakcie`, `zrobione` (domyślnie `todo`) |

## Przedmioty

```yaml
przedmioty:
  - nazwa: Matematyka 1
    karta: 395005
    termin: Z1
    ects: 6
    godziny: 45
    forma: wykład i ćwiczenia (te same tematy)
    efekty: [K6_W02, K6_U04]
  - nazwa: Matematyka 2
    karta: 395007
    termin: L1
    ects: 6
    godziny: 45
    forma: wykład i ćwiczenia (te same tematy)
    efekty: [K6_W02, K6_U04]
  - nazwa: Fizyka techniczna
    karta: 395008
    termin: L1
    ects: 6
    godziny: 36
    forma: wykład 18 h, laboratorium 18 h
    efekty: [K6_W02, K6_U04]
  - nazwa: Grafika inżynierska i modelowanie 3D
    karta: 395761
    termin: L1
    ects: 2
    godziny: 18
    forma: laboratorium 18 h
    efekty: [K6_W02, K6_U05, K6_K03]
  - nazwa: Inżynieria jakości
    karta: 395027
    termin: Z2
    ects: 5
    godziny: 45
    forma: wykład 18 h, laboratorium 27 h
  - nazwa: Modelowanie symulacyjne procesów
    karta: 395026
    termin: Z2
    ects: 6
    godziny: 45
    forma: wykład 18 h, laboratorium 27 h
    efekty: [K6_U01, K6_W05, K6_K03]
  - nazwa: Inżynieria produkcji
    karta: 395019
    termin: L2
    ects: 5
    godziny: 36
    forma: wykład 18 h, ćwiczenia 18 h
    efekty: [K6_U02, K6_K01, K6_W03]
```

## Tematy

```yaml
tematy:
  # --- E1: przed startem, Matematyka 1 (Z1) ---
  - id: MAT1-01
    przedmiot: Matematyka 1
    karta: 395005
    termin: Z1
    etap_nauki: E1
    temat: Funkcje elementarne (wartość bezwzględna, wielomiany, wymierne, potęgowe, wykładnicze, logarytmiczne, trygonometryczne i odwrotne trygonometryczne)
    poziom: liceum
    priorytet: wysoki
    umiec: Rysować wykresy i znać własności funkcji, rozwiązywać równania i nierówności (także z wartością bezwzględną)
    zalezy_od: []
    status: todo
  - id: MAT1-02
    przedmiot: Matematyka 1
    karta: 395005
    termin: Z1
    etap_nauki: E1
    temat: Ciągi liczbowe, granice ciągów i funkcji, ciągłość
    poziom: liceum rozszerzone
    priorytet: wysoki
    umiec: Obliczać granice, rozpoznawać symbole nieoznaczone
    zalezy_od: [MAT1-01]
    status: todo
  - id: MAT1-03
    przedmiot: Matematyka 1
    karta: 395005
    termin: Z1
    etap_nauki: E1
    temat: Pochodne i różniczki, monotoniczność i ekstrema lokalne, wklęsłość, wypukłość i punkty przegięcia, asymptoty
    poziom: liceum rozszerzone
    priorytet: wysoki
    umiec: Liczyć pochodne funkcji złożonych, wykonać pełne badanie przebiegu zmienności funkcji
    zalezy_od: [MAT1-02]
    status: todo
  - id: MAT1-04
    przedmiot: Matematyka 1
    karta: 395005
    termin: Z1
    etap_nauki: E1
    temat: Twierdzenia Rolle'a, Lagrange'a, reguła de l'Hospitala, wzór Taylora i Maclaurina
    poziom: studia
    priorytet: sredni
    umiec: Stosować regułę de l'Hospitala do granic, rozwijać proste funkcje w szereg Taylora
    zalezy_od: [MAT1-03]
    status: todo
  - id: MAT1-05
    przedmiot: Matematyka 1
    karta: 395005
    termin: Z1
    etap_nauki: E1
    temat: Macierze (własności i działania), wyznaczniki, układy równań liniowych
    poziom: studia (układy równań częściowo liceum)
    priorytet: wysoki
    umiec: Wykonywać działania na macierzach, liczyć wyznaczniki, rozwiązywać układy równań (Gauss, Cramer)
    zalezy_od: []
    status: todo

  # --- E2: w trakcie Z1, Matematyka 2 (L1) ---
  - id: MAT2-01
    przedmiot: Matematyka 2
    karta: 395007
    termin: L1
    etap_nauki: E2
    temat: Całka nieoznaczona jednej zmiennej, całkowanie przez części i przez podstawienie, całkowanie funkcji wymiernych, trygonometrycznych i niewymiernych
    poziom: studia
    priorytet: wysoki
    umiec: Stosować standardowe metody całkowania na zadaniach rachunkowych
    zalezy_od: [MAT1-03]
    status: todo
  - id: MAT2-02
    przedmiot: Matematyka 2
    karta: 395007
    termin: L1
    etap_nauki: E2
    temat: Całka oznaczona Riemanna, wzór Newtona-Leibniza, metody obliczeniowe, całki niewłaściwe
    poziom: studia
    priorytet: wysoki
    umiec: Liczyć pole pod krzywą, obliczać całki oznaczone i badać zbieżność całek niewłaściwych
    zalezy_od: [MAT2-01]
    status: todo
  - id: MAT2-03
    przedmiot: Matematyka 2
    karta: 395007
    termin: L1
    etap_nauki: E2
    temat: Algebra macierzy, geometria przestrzeni n-wymiarowej (wektory, długość, kąt), przestrzenie i podprzestrzenie liniowe, niezależność liniowa, baza i wymiar
    poziom: studia
    priorytet: sredni
    umiec: Operować wektorami w n wymiarach, wyznaczać bazę i wymiar przestrzeni
    zalezy_od: [MAT1-05]
    status: todo
  - id: MAT2-04
    przedmiot: Matematyka 2
    karta: 395007
    termin: L1
    etap_nauki: E2
    temat: Wartości i wektory własne, formy kwadratowe
    poziom: studia
    priorytet: sredni
    umiec: Obliczać wartości i wektory własne macierzy, badać określoność formy kwadratowej
    zalezy_od: [MAT1-05, MAT2-03]
    status: todo
  - id: MAT2-05
    przedmiot: Matematyka 2
    karta: 395007
    termin: L1
    etap_nauki: E2
    temat: Szeregi liczbowe i potęgowe
    poziom: studia
    priorytet: sredni
    umiec: Badać zbieżność szeregów (kryteria), wyznaczać promień zbieżności
    zalezy_od: [MAT1-02]
    status: todo
  - id: MAT2-06
    przedmiot: Matematyka 2
    karta: 395007
    termin: L1
    etap_nauki: E2
    temat: Ekstrema funkcji dwóch i więcej zmiennych oraz ekstrema warunkowe
    poziom: studia
    priorytet: sredni
    umiec: Liczyć pochodne cząstkowe, znajdować ekstrema, stosować mnożniki Lagrange'a
    zalezy_od: [MAT1-03, MAT2-04]
    status: todo
  - id: MAT2-07
    przedmiot: Matematyka 2
    karta: 395007
    termin: L1
    etap_nauki: E2
    temat: Liniowe równania różniczkowe
    poziom: studia
    priorytet: niski
    umiec: Rozwiązywać najprostsze typy liniowych równań różniczkowych
    zalezy_od: [MAT2-01]
    status: todo

  # --- E2: w trakcie Z1, Fizyka techniczna (L1) ---
  - id: FIZ-01
    przedmiot: Fizyka techniczna
    karta: 395008
    termin: L1
    etap_nauki: E2
    temat: Wektory i działania na nich, wielkości skalarne i wektorowe; kinematyka i dynamika punktu materialnego, ruch prostoliniowy i krzywoliniowy
    poziom: liceum
    priorytet: wysoki
    umiec: Rozkładać wektory na składowe, stosować zasady dynamiki Newtona, liczyć pracę, energię i pęd
    zalezy_od: []
    status: todo
  - id: FIZ-02
    przedmiot: Fizyka techniczna
    karta: 395008
    termin: L1
    etap_nauki: E2
    temat: Dynamika bryły sztywnej, układy cząstek, układy inercjalne i nieinercjalne
    poziom: liceum rozszerzone lub studia
    priorytet: sredni
    umiec: Liczyć moment siły, moment bezwładności, stosować zasadę zachowania momentu pędu
    zalezy_od: [FIZ-01]
    status: todo
  - id: FIZ-03
    przedmiot: Fizyka techniczna
    karta: 395008
    termin: L1
    etap_nauki: E2
    temat: Elementy mechaniki płynów
    poziom: liceum
    priorytet: sredni
    umiec: Liczyć ciśnienie, stosować prawo Pascala i Archimedesa, równanie ciągłości i Bernoulliego
    zalezy_od: [FIZ-01]
    status: todo
  - id: FIZ-04
    przedmiot: Fizyka techniczna
    karta: 395008
    termin: L1
    etap_nauki: E2
    temat: Termodynamika, przemiany gazu doskonałego, entropia, teoria kinetyczna gazów, elementy fizyki statystycznej
    poziom: liceum oraz studia (entropia, fizyka statystyczna)
    priorytet: wysoki
    umiec: Stosować równanie stanu gazu, I i II zasadę termodynamiki, rozumieć entropię jako pojęcie
    zalezy_od: []
    status: todo
  - id: FIZ-05
    przedmiot: Fizyka techniczna
    karta: 395008
    termin: L1
    etap_nauki: E2
    temat: Ruch drgający i falowy
    poziom: liceum
    priorytet: wysoki
    umiec: Opisywać drgania harmoniczne (okres, częstotliwość), znać podstawy fal i interferencji
    zalezy_od: [FIZ-01]
    status: todo
  - id: FIZ-06
    przedmiot: Fizyka techniczna
    karta: 395008
    termin: L1
    etap_nauki: E2
    temat: Elementy optyki falowej i geometrycznej
    poziom: liceum
    priorytet: sredni
    umiec: Stosować równanie soczewki, prawa odbicia i załamania, znać interferencję i dyfrakcję
    zalezy_od: [FIZ-05]
    status: todo
  - id: FIZ-07
    przedmiot: Fizyka techniczna (laboratorium 18 h)
    karta: 395008
    termin: L1
    etap_nauki: E2
    temat: Opracowanie wyników pomiarów i niepewności; 10 ćwiczeń (gęstość cieczy, wahadło proste, moduł Younga, przenikalność elektryczna, fale dźwiękowe w prętach, ogniskowa soczewek, rozszerzalność cieplna, mostek Wheatstone'a, pierścienie Newtona, widma emisyjne)
    poziom: liceum oraz studia
    priorytet: wysoki
    umiec: Liczyć średnią i niepewność pomiarową, wykonywać wykresy, pisać sprawozdanie z ćwiczenia
    zalezy_od: []
    status: todo

  # --- E2: w trakcie Z1, Grafika inżynierska (L1) ---
  - id: GRA-01
    przedmiot: Grafika inżynierska i modelowanie 3D (laboratorium 18 h)
    karta: 395761
    termin: L1
    etap_nauki: E2
    temat: Rysunek techniczny (rodzaje i grubości linii, formaty arkuszy, zasady rzutowania, wymiarowanie i opisy)
    poziom: studia
    priorytet: sredni
    umiec: Czytać i wykonywać rysunki, wymiarować elementy
    zalezy_od: []
    status: todo
  - id: GRA-02
    przedmiot: Grafika inżynierska i modelowanie 3D (laboratorium 18 h)
    karta: 395761
    termin: L1
    etap_nauki: E2
    temat: AutoCAD (część I) i modelowanie 3D (część II: bryły proste, z szkiców płaskich, swobodne, złożenia, wizualizacja, dokumentacja rysunkowa)
    poziom: studia
    priorytet: sredni
    umiec: Obsługiwać AutoCAD i budować model 3D z dokumentacją. Karta wymienia w literaturze też Fusion 360 i Inventor, więc trzeba sprawdzić, które narzędzie jest używane na zajęciach
    zalezy_od: [GRA-01]
    status: todo

  # --- E3: przed Z2, Inżynieria jakości i Modelowanie symulacyjne ---
  - id: JAK-01
    przedmiot: Inżynieria jakości
    karta: 395027
    termin: Z2
    etap_nauki: E3
    temat: Zmienność, stabilność i zdolność procesu, podstawowe narzędzia analizy danych ilościowych
    poziom: studia (statystyka znana z MSG)
    priorytet: niski
    umiec: Odnowić statystykę opisową i rozkład normalny
    zalezy_od: []
    status: todo
  - id: JAK-02
    przedmiot: Inżynieria jakości
    karta: 395027
    termin: Z2
    etap_nauki: E3
    temat: Six Sigma i DMAIC, analiza systemów pomiarowych (MSA), statystyczna kontrola procesu (SPC), prawdopodobieństwo i ryzyko wyrobów niezgodnych
    poziom: studia
    priorytet: sredni
    umiec: Czytać karty kontrolne, liczyć wskaźniki zdolności procesu, stosować schemat DMAIC
    zalezy_od: [JAK-01]
    status: todo
  - id: JAK-03
    przedmiot: Inżynieria jakości
    karta: 395027
    termin: Z2
    etap_nauki: E3
    temat: Podstawy metrologii, walidacja narzędzi pomiarowych, rysunek techniczny
    poziom: studia
    priorytet: sredni
    umiec: Rozumieć niepewność i błąd pomiaru, odczytywać rysunek
    zalezy_od: [GRA-01]
    status: todo
  - id: SYM-01
    przedmiot: Modelowanie symulacyjne procesów
    karta: 395026
    termin: Z2
    etap_nauki: E3
    temat: Systemy i modele kolejkowe, wybrane zagadnienia teorii kolejek, statyczna i dynamiczna struktura modeli symulacyjnych
    poziom: studia (prawdopodobieństwo z liceum)
    priorytet: sredni
    umiec: Znać rozkłady Poissona i wykładniczy, zbudować prosty model kolejki z opisu
    zalezy_od: []
    status: todo
  - id: SYM-02
    przedmiot: Modelowanie symulacyjne procesów (laboratorium 27 h)
    karta: 395026
    termin: Z2
    etap_nauki: E3
    temat: Mapy procesów, narzędzie iGrafx Process, scenariusze, eksperymenty symulacyjne, analiza wyników, prototyp w platformie no-code
    poziom: studia
    priorytet: niski
    umiec: Obsługiwać iGrafx, na którym wykonuje się laboratoria; karta nie podaje wymagań z matematyki i statystyki
    zalezy_od: [SYM-01]
    status: todo

  # --- E4: przed L2, Inżynieria produkcji ---
  - id: PRO-01
    przedmiot: Inżynieria produkcji
    karta: 395019
    termin: L2
    etap_nauki: E4
    temat: Planowanie i sterowanie produkcją (prognozowanie popytu, planowanie zdolności, S&OP, MPS, MRP, ERP, APS, MES)
    poziom: studia
    priorytet: niski
    umiec: Wykonywać obliczenia prognoz i zdolności produkcyjnej oraz prosty bilans MRP. Karta nie podaje jawnych metod matematycznych
    zalezy_od: []
    status: todo
  - id: PRO-02
    przedmiot: Inżynieria produkcji
    karta: 395019
    termin: L2
    etap_nauki: E4
    temat: Systemy ciągnione i JIT (kanban, heijunka, supermarkety), Teoria Ograniczeń i metoda DBR
    poziom: studia
    priorytet: niski
    umiec: Rozumieć zasady kanban i heijunka oraz schemat DBR
    zalezy_od: [PRO-01]
    status: todo
```

## Kolejność nauki (zależności)

1. `MAT1-01` → `MAT1-02` → `MAT1-03` → `MAT1-04`; `MAT1-05` niezależnie.
2. `MAT2-01` zależy od `MAT1-03`; `MAT2-03` i `MAT2-04` od macierzy (`MAT1-05`); `MAT2-06` od pochodnych (`MAT1-03`) i `MAT2-04`.
3. `FIZ-01` przed `FIZ-02`, `FIZ-03`, `FIZ-05`; `FIZ-05` przed `FIZ-06`. `FIZ-04` i `FIZ-07` można robić niezależnie.
4. `GRA-01` przed `GRA-02`; `GRA-01` przydaje się też do `JAK-03`.
5. `JAK-01` przed `JAK-02`; `SYM-01` przed `SYM-02`; `PRO-01` przed `PRO-02`.

## Priorytety (skrót)

- **Wysoki:** `MAT1-01`, `MAT1-02`, `MAT1-03`, `MAT1-05`, `MAT2-01`, `MAT2-02`, `FIZ-01`, `FIZ-04`, `FIZ-05`, `FIZ-07`.
- **Średni:** `MAT1-04`, `MAT2-03`, `MAT2-04`, `MAT2-05`, `MAT2-06`, `FIZ-02`, `FIZ-03`, `FIZ-06`, `GRA-01`, `GRA-02`, `JAK-02`, `JAK-03`, `SYM-01`.
- **Niski:** `MAT2-07`, `JAK-01`, `SYM-02`, `PRO-01`, `PRO-02`.

## Do zrobienia po publikacji kart

- Dopisać tematy dla: Zarządzanie produkcją, Systemowe zarządzanie jakością, Współczesne koncepcje zarządzania produkcją, Organizacja procesów pracy, Ergonomia techniczna, Systemy informatyczne przedsiębiorstw.
- Potwierdzić, które narzędzie do modelowania 3D jest używane na zajęciach (AutoCAD jest w sylabusie, Fusion 360 i Inventor tylko w literaturze).
- Sprawdzić, czy karty Matematyki i Fizyki po aktualizacji dodają wymagania wstępne.
