# Plan nauki: Transport i logistyka, II stopień, stacjonarne, PG (start luty 2027)

Plik jest specyfikacją danych dla aplikacji do nauki. Tematy pochodzą z kart przedmiotów w katalogu ECTS Politechniki Gdańskiej: kierunek Transport i logistyka (WIMiO), II stopień, studia stacjonarne, rok rozpoczęcia 2026/2027, start w lutym 2027 ([opis kierunku](https://ects.pg.edu.pl/pl/courses/19065), [lista przedmiotów](https://ects.pg.edu.pl/pl/courses/19065/subjects)). Pola `poziom`, `priorytet`, `etap_nauki` i `zalezy_od` to ocena autora planu, nie zapis z kart.

## Założenia

- Studia trwają 3 semestry: semestr 1 letni 2027 (luty–czerwiec), semestr 2 zimowy 2027/28, semestr 3 letni 2028 (seminarium i praca dyplomowa).
- Terminy w aplikacji: **L1** = sesja po semestrze 1 (czerwiec 2027), **Z2** = sesja po semestrze 2 (luty 2028). Semestr 3 nie ma przedmiotów z treścią do nauki (praca dyplomowa, seminarium, obieralne), więc nie ma go w planie.
- Etapy nauki: **E1** przed startem (grudzień 2026 – luty 2027), **E2** w trakcie semestru 1, **E3** wakacje 2027 (przygotowanie do semestru 2), **E4** w trakcie semestru 2.
- Specjalności są dwie: **ISTS** (inteligentne systemy transportowe) i **TW** (transport wodny). Plan zawiera przedmioty obu. W aplikacji wybiera się specjalność, a przedmioty drugiej się ukrywają. Przedmioty wspólne mają `specjalnosc: wspolne`.
- Najwięcej obliczeń mają: Modelowanie i optymalizacja w transporcie, Safety and risk in transportation systems, Automatyczne systemy naprowadzania (ISTS), Napędy hybrydowe i Projektowanie dróg wodnych (TW), Mechatronika. Te przedmioty dostaną zadania ABCDE z generatorami. Przedmioty opisowe (infrastruktura, logistyka, prawo, GIS, CAD) dostaną głównie fiszki.
- Karty wymagają wcześniejszej wiedzy, której nie uczą: podstawy Pythona, teoria grafów i metody optymalizacji (karta 405579), prawdopodobieństwo do sieci Bayesa (karta 405570). Te tematy są w planie jako pierwsze tematy danego przedmiotu, na etapie E1 lub E3.
- `LLD-10` (obliczenia zapasów) jest dodatkiem spoza karty, oznaczonym w nazwie tematu.
- Brak kart w katalogu (nie rozpisane): Terminale logistyczne (Z2, 3 ECTS), Telematyka w transporcie (Z2, ISTS, 3 ECTS), Professional Communication in English (Z2), Język obcy techniczny (L1, moduł bez karty), Zespołowy projekt badawczy I i II (karty zależą od wybranego tematu), przedmioty obieralne i humanistyczne. Tematy trzeba dopisać, kiedy karty się pojawią.
- Karty 405570 (Safety and risk) i 405574 (Infrastruktura transportu) mają bardzo krótki opis treści, więc tematy są rozbite na podstawie nazw punktów i literatury z karty.

## Model danych

| Pole | Opis |
|---|---|
| `id` | identyfikator tematu, `<skrót przedmiotu>-<nr>` |
| `przedmiot`, `karta` | nazwa przedmiotu i numer karty (`https://ects.pg.edu.pl/pl/subjects/<karta>/card.pdf`) |
| `termin` | `L1` albo `Z2` |
| `specjalnosc` | `wspolne`, `ISTS` albo `TW` |
| `etap_nauki` | `E1`–`E4` jak wyżej |
| `temat` | zagadnienie z karty |
| `poziom` | `liceum`, `liceum rozszerzone`, `studia` |
| `priorytet` | `wysoki`, `sredni`, `niski` |
| `umiec` | co trzeba umieć po temacie (podstawa zadań i fiszek) |
| `zalezy_od` | tematy, które trzeba znać wcześniej |
| `status` | `todo`, `w_trakcie`, `zrobione` |

## Przedmioty

```yaml
przedmioty:
  - skrot: MOT
    nazwa: Modelowanie i optymalizacja w transporcie
    karta: 405579
    termin: L1
    ects: 3
    godziny: W 15, P 15
    zaliczenie: egzamin
    specjalnosc: wspolne
  - skrot: MEC
    nazwa: Mechatronika w transporcie
    karta: 405575
    termin: L1
    ects: 3
    godziny: W 30, L 15
    zaliczenie: zaliczenie
    specjalnosc: wspolne
  - skrot: INF
    nazwa: Infrastruktura transportu
    karta: 405574
    termin: L1
    ects: 5
    godziny: W 30, P 30
    zaliczenie: egzamin
    specjalnosc: wspolne
  - skrot: CAD
    nazwa: Systemy CAD/CAM
    karta: 405576
    termin: L1
    ects: 4
    godziny: W 30, P 30
    zaliczenie: zaliczenie
    specjalnosc: wspolne
  - skrot: LLD
    nazwa: Logistyka łańcuchów dostaw
    karta: 405578
    termin: L1
    ects: 3
    godziny: W 15, P 30
    zaliczenie: zaliczenie
    specjalnosc: wspolne
  - skrot: PUT
    nazwa: Prawo i ubezpieczenia transportowe
    karta: 405577
    termin: L1
    ects: 3
    godziny: W 30, C 15
    zaliczenie: zaliczenie
    specjalnosc: wspolne
  - skrot: PAP
    nazwa: Pozatechniczne aspekty pracy inżyniera
    karta: 405542
    termin: L1
    ects: 2
    godziny: S 15
    zaliczenie: zaliczenie
    specjalnosc: wspolne
  - skrot: SRT
    nazwa: Safety and risk in transportation systems
    karta: 405570
    termin: Z2
    ects: 4
    godziny: W 15, C 30
    zaliczenie: egzamin
    specjalnosc: wspolne
  - skrot: GIS
    nazwa: Systemy informacji przestrzennej (GIS)
    karta: 405572
    termin: Z2
    ects: 3
    godziny: W 15, P 30
    zaliczenie: egzamin
    specjalnosc: wspolne
  - skrot: ASN
    nazwa: Automatyczne systemy naprowadzania i sterowania środkami transportu
    karta: 405583
    termin: Z2
    ects: 4
    godziny: W 15, P 30
    zaliczenie: egzamin
    specjalnosc: ISTS
  - skrot: NST
    nazwa: Nowoczesne systemy transportowe
    karta: 405582
    termin: Z2
    ects: 3
    godziny: W 15, P 30
    zaliczenie: zaliczenie
    specjalnosc: ISTS
  - skrot: PAE
    nazwa: Projektowanie architektury elementów systemów transportowych
    karta: 405581
    termin: Z2
    ects: 3
    godziny: W 15, P 30
    zaliczenie: zaliczenie
    specjalnosc: ISTS
  - skrot: NHT
    nazwa: Napędy hybrydowe w transporcie wodnym
    karta: 405587
    termin: Z2
    ects: 4
    godziny: W 15, P 30
    zaliczenie: egzamin
    specjalnosc: TW
  - skrot: PDW
    nazwa: Projektowanie i modernizacja dróg wodnych
    karta: 405589
    termin: Z2
    ects: 3
    godziny: W 15, P 30
    zaliczenie: zaliczenie
    specjalnosc: TW
  - skrot: STW
    nazwa: Środki transportu wodnego
    karta: 405588
    termin: Z2
    ects: 3
    godziny: W 15, P 30
    zaliczenie: zaliczenie
    specjalnosc: TW
  - skrot: PAS
    nazwa: Projektowanie architektury środków transportu
    karta: 405586
    termin: Z2
    ects: 3
    godziny: W 15, P 30
    zaliczenie: zaliczenie
    specjalnosc: TW
```

## Tematy

```yaml
tematy:
  # --- Modelowanie i optymalizacja w transporcie (L1, wspolne) ---
  - id: MOT-01
    przedmiot: Modelowanie i optymalizacja w transporcie
    karta: 405579
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E1
    temat: Podstawy Pythona: typy danych, operatory, pętle, funkcje, listy i słowniki (środowisko Anaconda)
    poziom: liceum rozszerzone
    priorytet: wysoki
    umiec: Napisać funkcję, która z listy odcinków trasy liczy długość i czas rejsu; czytać cudzy kod z pętlami i warunkami
    zalezy_od: []
    status: todo
  - id: MOT-02
    przedmiot: Modelowanie i optymalizacja w transporcie
    karta: 405579
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E1
    temat: Biblioteki NumPy, Pandas, Matplotlib w analizie danych transportowych
    poziom: studia
    priorytet: sredni
    umiec: Wczytać plik CSV, przefiltrować i pogrupować dane, policzyć średnie, narysować wykres
    zalezy_od: [MOT-01]
    status: todo
  - id: MOT-03
    przedmiot: Modelowanie i optymalizacja w transporcie
    karta: 405579
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E1
    temat: Grafy jako model sieci transportowej: węzły, krawędzie, wagi, macierz i lista sąsiedztwa
    poziom: liceum rozszerzone
    priorytet: wysoki
    umiec: Zapisać sieć połączeń jako graf ważony, odczytać stopnie wierzchołków, zamienić macierz sąsiedztwa na listę
    zalezy_od: []
    status: todo
  - id: MOT-04
    przedmiot: Modelowanie i optymalizacja w transporcie
    karta: 405579
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Najkrótsza ścieżka: algorytm Dijkstry
    poziom: studia
    priorytet: wysoki
    umiec: Ręcznie wykonać Dijkstrę z tabelą odległości i poprzedników, odtworzyć trasę, wskazać złożoność
    zalezy_od: [MOT-03]
    status: todo
  - id: MOT-05
    przedmiot: Modelowanie i optymalizacja w transporcie
    karta: 405579
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Algorytmy Bellmana-Forda i A* (heurystyka dopuszczalna)
    poziom: studia
    priorytet: sredni
    umiec: Wiedzieć, kiedy Dijkstra zawodzi (ujemne wagi), policzyć f = g + h w A*, ocenić, czy heurystyka jest dopuszczalna
    zalezy_od: [MOT-04]
    status: todo
  - id: MOT-06
    przedmiot: Modelowanie i optymalizacja w transporcie
    karta: 405579
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Problemy przepływu w sieciach transportowych: przepływ maksymalny, przekrój minimalny
    poziom: studia
    priorytet: sredni
    umiec: Znaleźć przepływ maksymalny metodą ścieżek powiększających i wskazać przekrój minimalny
    zalezy_od: [MOT-03]
    status: todo
  - id: MOT-07
    przedmiot: Modelowanie i optymalizacja w transporcie
    karta: 405579
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E1
    temat: Pojęcia nawigacyjne: szerokość i długość geograficzna, mila morska, węzeł, odległość po ortodromie
    poziom: liceum rozszerzone
    priorytet: wysoki
    umiec: Przeliczać mile morskie, kilometry i węzły; liczyć czas rejsu; liczyć odległość ze wzoru haversine
    zalezy_od: []
    status: todo
  - id: MOT-08
    przedmiot: Modelowanie i optymalizacja w transporcie
    karta: 405579
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Siatka i dyskretyzacja środowiska morskiego, warunki hydro-meteo na siatce punktów
    poziom: studia
    priorytet: sredni
    umiec: Zamienić obszar morski na siatkę komórek i graf, wykluczyć komórki z falą wyższą niż próg (np. 6 m)
    zalezy_od: [MOT-07, MOT-04]
    status: todo
  - id: MOT-09
    przedmiot: Modelowanie i optymalizacja w transporcie
    karta: 405579
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Ruch statku i predykcja trajektorii (zliczanie drogi, wpływ prądu i wiatru)
    poziom: studia
    priorytet: sredni
    umiec: Wyznaczyć pozycję po czasie t z kursu i prędkości, dodać wektor prądu, policzyć kurs i prędkość nad dnem
    zalezy_od: [MOT-07]
    status: todo
  - id: MOT-10
    przedmiot: Modelowanie i optymalizacja w transporcie
    karta: 405579
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Optymalizacja tras żeglugowych z uwzględnieniem zmiennych środowiskowych (weather routing)
    poziom: studia
    priorytet: wysoki
    umiec: Zbudować funkcję kosztu (czas, paliwo, ryzyko) dla krawędzi grafu i porównać trasy
    zalezy_od: [MOT-08, MOT-05]
    status: todo
  - id: MOT-11
    przedmiot: Modelowanie i optymalizacja w transporcie
    karta: 405579
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Analiza historycznych danych AIS i danych hydrometeorologicznych
    poziom: studia
    priorytet: sredni
    umiec: Znać pola komunikatu AIS (MMSI, SOG, COG, pozycja), oczyścić dane, policzyć statystyki ruchu
    zalezy_od: [MOT-02, MOT-07]
    status: todo
  - id: MOT-12
    przedmiot: Modelowanie i optymalizacja w transporcie
    karta: 405579
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E1
    temat: Podstawy optymalizacji: programowanie liniowe, zagadnienie transportowe
    poziom: liceum rozszerzone / studia
    priorytet: wysoki
    umiec: Zapisać model (zmienne, funkcja celu, ograniczenia), rozwiązać graficznie zadanie z 2 zmiennymi, policzyć koszt planu przewozów
    zalezy_od: []
    status: todo
  # --- Mechatronika w transporcie (L1, wspolne) ---
  - id: MEC-01
    przedmiot: Mechatronika w transporcie
    karta: 405575
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: System mechatroniczny: definicja, kiedy mechatronizacja ma sens, klasyfikacja systemów
    poziom: studia
    priorytet: sredni
    umiec: Wskazać w urządzeniu część mechaniczną, elektroniczną, sterowanie i czujniki; sklasyfikować system wg kryteriów
    zalezy_od: []
    status: todo
  - id: MEC-02
    przedmiot: Mechatronika w transporcie
    karta: 405575
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Systemy MEMS i NEMS: charakterystyka, technologia wytwarzania, zastosowania
    poziom: studia
    priorytet: sredni
    umiec: Opisać różnicę skali MEMS/NEMS, podstawowe procesy (fotolitografia, trawienie), podać przykłady w pojazdach
    zalezy_od: [MEC-01]
    status: todo
  - id: MEC-03
    przedmiot: Mechatronika w transporcie
    karta: 405575
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E1
    temat: Zjawiska fizyczne w czujnikach i nastawnikach: piezoelektryczne, tensometryczne, pojemnościowe, indukcyjne, Halla, termoelektryczne, fotoelektryczne
    poziom: liceum rozszerzone
    priorytet: wysoki
    umiec: Policzyć zmianę oporu tensometru, pojemność kondensatora płaskiego, napięcie termopary; dobrać zjawisko do mierzonej wielkości
    zalezy_od: []
    status: todo
  - id: MEC-04
    przedmiot: Mechatronika w transporcie
    karta: 405575
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Czujniki mechatroniczne: układy klasyfikacyjne i parametry (czułość, zakres, rozdzielczość, histereza, liniowość)
    poziom: studia
    priorytet: wysoki
    umiec: Policzyć czułość i błąd z charakterystyki, sklasyfikować czujnik (aktywny/pasywny, analogowy/cyfrowy)
    zalezy_od: [MEC-03]
    status: todo
  - id: MEC-05
    przedmiot: Mechatronika w transporcie
    karta: 405575
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Czujniki wielkości mechanicznych, cieplnych i biochemicznych; czujniki światłowodowe FBG
    poziom: studia
    priorytet: sredni
    umiec: Wyjaśnić zasadę działania termistora, Pt100, akcelerometru, czujnika FBG (przesunięcie długości fali Bragga)
    zalezy_od: [MEC-04]
    status: todo
  - id: MEC-06
    przedmiot: Mechatronika w transporcie
    karta: 405575
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Nastawniki (aktuatory) mechatroniczne: elektromagnetyczne, piezoelektryczne, ze stopów z pamięcią kształtu, hydrauliczne
    poziom: studia
    priorytet: sredni
    umiec: Porównać nastawniki pod kątem siły, skoku i czasu reakcji, dobrać nastawnik do zadania
    zalezy_od: [MEC-03]
    status: todo
  - id: MEC-07
    przedmiot: Mechatronika w transporcie
    karta: 405575
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Wybrane systemy mechatroniki w transporcie
    poziom: studia
    priorytet: sredni
    umiec: Opisać budowę i działanie np. ABS/ESP, systemu monitorowania naprężeń kadłuba, sterowania płetwą stabilizatora
    zalezy_od: [MEC-05, MEC-06]
    status: todo
  - id: MEC-08
    przedmiot: Mechatronika w transporcie
    karta: 405575
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Projektowanie mechatroniczne inspirowane przyrodą
    poziom: studia
    priorytet: niski
    umiec: Podać przykłady rozwiązań biomimetycznych i uzasadnić ich zalety
    zalezy_od: [MEC-01]
    status: todo
  # --- Infrastruktura transportu (L1, wspolne) ---
  - id: INF-01
    przedmiot: Infrastruktura transportu
    karta: 405574
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Infrastruktura transportu: definicja, podział (liniowa i punktowa), funkcje
    poziom: liceum
    priorytet: wysoki
    umiec: Zdefiniować infrastrukturę i suprastrukturę, sklasyfikować elementy
    zalezy_od: []
    status: todo
  - id: INF-02
    przedmiot: Infrastruktura transportu
    karta: 405574
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Infrastruktura transportu samochodowego
    poziom: liceum
    priorytet: sredni
    umiec: Znać klasy dróg publicznych, elementy drogi i obiekty towarzyszące, parametry (przepustowość, nośność)
    zalezy_od: [INF-01]
    status: todo
  - id: INF-03
    przedmiot: Infrastruktura transportu
    karta: 405574
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Infrastruktura transportu kolejowego
    poziom: liceum
    priorytet: sredni
    umiec: Znać elementy drogi kolejowej, prześwit toru, linie magistralne, stacje i terminale
    zalezy_od: [INF-01]
    status: todo
  - id: INF-04
    przedmiot: Infrastruktura transportu
    karta: 405574
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Infrastruktura transportu wodnego (porty morskie, drogi wodne śródlądowe)
    poziom: liceum
    priorytet: sredni
    umiec: Opisać elementy portu i drogi wodnej, klasy dróg śródlądowych, rolę portów bazowych
    zalezy_od: [INF-01]
    status: todo
  - id: INF-05
    przedmiot: Infrastruktura transportu
    karta: 405574
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Infrastruktura transportu lotniczego
    poziom: liceum
    priorytet: sredni
    umiec: Opisać elementy lotniska (drogi startowe, kołowania, płyty, terminale) i ich funkcje
    zalezy_od: [INF-01]
    status: todo
  - id: INF-06
    przedmiot: Infrastruktura transportu
    karta: 405574
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Transeuropejska sieć transportowa TEN-T (sieć bazowa i kompleksowa)
    poziom: studia
    priorytet: wysoki
    umiec: Opisać warstwy sieci, terminy realizacji i wymagania techniczne, wskazać elementy w Polsce
    zalezy_od: [INF-01]
    status: todo
  - id: INF-07
    przedmiot: Infrastruktura transportu
    karta: 405574
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Korytarze transportowe
    poziom: studia
    priorytet: wysoki
    umiec: Wymienić europejskie korytarze transportowe przechodzące przez Polskę i ich główne węzły
    zalezy_od: [INF-06]
    status: todo
  - id: INF-08
    przedmiot: Infrastruktura transportu
    karta: 405574
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Infrastruktura celna
    poziom: studia
    priorytet: sredni
    umiec: Opisać przejścia graniczne, terminale odpraw, wolne obszary celne i składy celne
    zalezy_od: [INF-01]
    status: todo
  - id: INF-09
    przedmiot: Infrastruktura transportu
    karta: 405574
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Analiza SWOT infrastruktury transportu (projekt)
    poziom: liceum
    priorytet: sredni
    umiec: Przygotować analizę SWOT dla kraju lub miasta oraz ankietę oceny infrastruktury
    zalezy_od: [INF-01]
    status: todo
  # --- Systemy CAD/CAM (L1, wspolne) ---
  - id: CAD-01
    przedmiot: Systemy CAD/CAM
    karta: 405576
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E1
    temat: Dokumentacja płaska w programie CAD (rysunek techniczny 2D)
    poziom: liceum
    priorytet: sredni
    umiec: Narysować detal w 2D z warstwami, typami linii i wymiarami
    zalezy_od: []
    status: todo
  - id: CAD-02
    przedmiot: Systemy CAD/CAM
    karta: 405576
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Model 3D w CAD: interfejs, drzewo projektu, zmiana parametrów operacji
    poziom: studia
    priorytet: sredni
    umiec: Poruszać się po drzewie operacji i edytować parametry istniejących operacji
    zalezy_od: [CAD-01]
    status: todo
  - id: CAD-03
    przedmiot: Systemy CAD/CAM
    karta: 405576
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Obiekty 3D: szkice, krzywe, powierzchnie, bryły
    poziom: studia
    priorytet: sredni
    umiec: Rozróżnić model szkieletowy, powierzchniowy i bryłowy; w pełni zwymiarować i związać szkic
    zalezy_od: [CAD-02]
    status: todo
  - id: CAD-04
    przedmiot: Systemy CAD/CAM
    karta: 405576
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Tworzenie części: wyciągnięcie, wyciągnięcie przez przekroje, obrót, otwory, rzutowanie, przecięcia
    poziom: studia
    priorytet: wysoki
    umiec: Dobrać operację do kształtu i zbudować model części (np. śruby nastawnej)
    zalezy_od: [CAD-03]
    status: todo
  - id: CAD-05
    przedmiot: Systemy CAD/CAM
    karta: 405576
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Parametryzacja: relacje, wymiary sterujące i sterowane, rodzina części
    poziom: studia
    priorytet: wysoki
    umiec: Zdefiniować zmienne i relacje, zbudować tabelę rodziny części
    zalezy_od: [CAD-04]
    status: todo
  - id: CAD-06
    przedmiot: Systemy CAD/CAM
    karta: 405576
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Złożenia: wczytywanie części, wiązania, kontrola wymiarów, modyfikacja części z poziomu złożenia
    poziom: studia
    priorytet: wysoki
    umiec: Złożyć mechanizm z wiązaniami tak, aby zostały tylko zamierzone stopnie swobody
    zalezy_od: [CAD-04]
    status: todo
  - id: CAD-07
    przedmiot: Systemy CAD/CAM
    karta: 405576
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Symulacja ruchu i przygotowanie modelu do obliczeń numerycznych
    poziom: studia
    priorytet: sredni
    umiec: Uruchomić symulację ruchu złożenia, uprościć model do MES
    zalezy_od: [CAD-06]
    status: todo
  - id: CAD-08
    przedmiot: Systemy CAD/CAM
    karta: 405576
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Rysunki i dokumentacja projektu: widoki, rzuty, przekroje, wymiarowanie
    poziom: studia
    priorytet: wysoki
    umiec: Wygenerować rysunek wykonawczy i złożeniowy z modelu 3D z poprawnymi rzutami i przekrojami
    zalezy_od: [CAD-01, CAD-04]
    status: todo
  # --- Logistyka łańcuchów dostaw (L1, wspolne) ---
  - id: LLD-01
    przedmiot: Logistyka łańcuchów dostaw
    karta: 405578
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Pojęcie logistyki: etapy rozwoju, czynniki rozwoju, funkcje, integracja produktowa i geograficzna, system logistyczny przedsiębiorstwa
    poziom: liceum
    priorytet: wysoki
    umiec: Zdefiniować logistykę (zasada 7W), opisać fazy rozwoju i podsystemy logistyczne firmy
    zalezy_od: []
    status: todo
  - id: LLD-02
    przedmiot: Logistyka łańcuchów dostaw
    karta: 405578
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Punkty transportowo-logistyczne: porty, terminale intermodalne, centra dystrybucji, centra logistyczne
    poziom: liceum
    priorytet: sredni
    umiec: Rozróżnić rodzaje punktów i opisać rolę centrum logistycznego w sieci i w przewozach intermodalnych
    zalezy_od: [LLD-01]
    status: todo
  - id: LLD-03
    przedmiot: Logistyka łańcuchów dostaw
    karta: 405578
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Logistyka a łańcuch dostaw: geneza, istota i składowe łańcucha dostaw
    poziom: studia
    priorytet: wysoki
    umiec: Opisać ogniwa łańcucha (dostawca, producent, dystrybutor, sprzedawca, klient) i odróżnić łańcuch dostaw od logistycznego
    zalezy_od: [LLD-01]
    status: todo
  - id: LLD-04
    przedmiot: Logistyka łańcuchów dostaw
    karta: 405578
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Procesy i zarządzanie łańcuchem dostaw, łańcuch wartości, eurologistyka
    poziom: studia
    priorytet: sredni
    umiec: Wymienić procesy (np. model SCOR), opisać łańcuch wartości Portera i koordynację w łańcuchu
    zalezy_od: [LLD-03]
    status: todo
  - id: LLD-05
    przedmiot: Logistyka łańcuchów dostaw
    karta: 405578
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Odpowiedzialne społecznie łańcuchy dostaw, gospodarka obiegu zamkniętego, innowacje i smart logistics
    poziom: studia
    priorytet: sredni
    umiec: Podać przykłady logistyki zwrotnej, GOZ i rozwiązań cyfrowych (RFID, IoT, cyfrowy bliźniak)
    zalezy_od: [LLD-03]
    status: todo
  - id: LLD-06
    przedmiot: Logistyka łańcuchów dostaw
    karta: 405578
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Elastyczność, szczupłość (lean), zwinność (agile), prężność (resilience) i hybrydowość łańcucha dostaw
    poziom: studia
    priorytet: wysoki
    umiec: Porównać strategie i dobrać je do rodzaju popytu; wyjaśnić punkt rozdzielający (decoupling point)
    zalezy_od: [LLD-03]
    status: todo
  - id: LLD-07
    przedmiot: Logistyka łańcuchów dostaw
    karta: 405578
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Ryzyko w łańcuchach dostaw
    poziom: studia
    priorytet: sredni
    umiec: Sklasyfikować ryzyka, opisać efekt byczego bicza i sposoby ograniczania ryzyka
    zalezy_od: [LLD-03]
    status: todo
  - id: LLD-08
    przedmiot: Logistyka łańcuchów dostaw
    karta: 405578
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Spedycja w łańcuchach dostaw
    poziom: studia
    priorytet: sredni
    umiec: Opisać rolę spedytora i jego dokumenty, znać reguły Incoterms 2020 i podział kosztów i ryzyka
    zalezy_od: [LLD-03]
    status: todo
  - id: LLD-09
    przedmiot: Logistyka łańcuchów dostaw
    karta: 405578
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Transformacja łańcuchów dostaw w światowych obszarach gospodarczych (Factory Asia, Europe, North America)
    poziom: studia
    priorytet: niski
    umiec: Opisać czynniki transformacji (nearshoring, friendshoring) i ich wpływ na transport
    zalezy_od: [LLD-03]
    status: todo
  - id: LLD-10
    przedmiot: Logistyka łańcuchów dostaw
    karta: 405578
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Podstawowe obliczenia logistyczne: ekonomiczna wielkość zamówienia, zapas bezpieczeństwa, punkt ponownego zamówienia (poza kartą)
    poziom: liceum rozszerzone
    priorytet: niski
    umiec: Policzyć EOQ, punkt ponownego zamówienia i zapas bezpieczeństwa dla danego poziomu obsługi
    zalezy_od: [LLD-01]
    status: todo
  # --- Prawo i ubezpieczenia transportowe (L1, wspolne) ---
  - id: PUT-01
    przedmiot: Prawo i ubezpieczenia transportowe
    karta: 405577
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Prawo: klasyfikacja, prawoznawstwo, system prawny RP i źródła prawa
    poziom: liceum
    priorytet: sredni
    umiec: Wymienić źródła prawa powszechnie obowiązującego (Konstytucja, umowy ratyfikowane, ustawy, rozporządzenia) i gałęzie prawa
    zalezy_od: []
    status: todo
  - id: PUT-02
    przedmiot: Prawo i ubezpieczenia transportowe
    karta: 405577
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Sytuacja prawna mórz i oceanów (UNCLOS)
    poziom: studia
    priorytet: wysoki
    umiec: Opisać morskie wody wewnętrzne, morze terytorialne, strefę przyległą, wyłączną strefę ekonomiczną i morze otwarte z ich szerokościami
    zalezy_od: [PUT-01]
    status: todo
  - id: PUT-03
    przedmiot: Prawo i ubezpieczenia transportowe
    karta: 405577
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Rys historyczny i formy prawne działalności ubezpieczeniowej; instytucje (KNF, UFG, PBUK, Rzecznik Finansowy, PIU)
    poziom: studia
    priorytet: sredni
    umiec: Opisać formy prowadzenia działalności ubezpieczeniowej i zadania instytucji
    zalezy_od: [PUT-01]
    status: todo
  - id: PUT-04
    przedmiot: Prawo i ubezpieczenia transportowe
    karta: 405577
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Ryzyko, niepewność, reasekuracja, ubezpieczalność ryzyka, zakład a hazard
    poziom: studia
    priorytet: wysoki
    umiec: Odróżnić ryzyko od niepewności, wymienić cechy ryzyka ubezpieczalnego, wyjaśnić cel reasekuracji
    zalezy_od: [PUT-03]
    status: todo
  - id: PUT-05
    przedmiot: Prawo i ubezpieczenia transportowe
    karta: 405577
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Dokumenty ubezpieczeniowe
    poziom: studia
    priorytet: sredni
    umiec: Rozróżnić wniosek, polisę, OWU, certyfikat ubezpieczenia cargo
    zalezy_od: [PUT-04]
    status: todo
  - id: PUT-06
    przedmiot: Prawo i ubezpieczenia transportowe
    karta: 405577
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Słownik terminów i klasyfikacja ubezpieczeń
    poziom: studia
    priorytet: sredni
    umiec: Znać pojęcia suma ubezpieczenia, składka, franszyza, udział własny, regres; podział na dział I i II
    zalezy_od: [PUT-04]
    status: todo
  - id: PUT-07
    przedmiot: Prawo i ubezpieczenia transportowe
    karta: 405577
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Ubezpieczenia morskie: casco, cargo, P&I, awaria wspólna
    poziom: studia
    priorytet: wysoki
    umiec: Rozróżnić rodzaje ubezpieczeń morskich, wyjaśnić awarię wspólną i szczególną
    zalezy_od: [PUT-06]
    status: todo
  - id: PUT-08
    przedmiot: Prawo i ubezpieczenia transportowe
    karta: 405577
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Odpowiedzialność przewoźnika według prawa angielskiego i konwencji morskich
    poziom: studia
    priorytet: sredni
    umiec: Opisać zasady odpowiedzialności przewoźnika (Reguły Haga-Visby), wyłączenia i limity
    zalezy_od: [PUT-07]
    status: todo
  # --- Pozatechniczne aspekty pracy inżyniera (L1, wspolne) ---
  - id: PAP-01
    przedmiot: Pozatechniczne aspekty pracy inżyniera
    karta: 405542
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Odpowiedzialność społeczna i etyka zawodowa inżyniera
    poziom: liceum
    priorytet: niski
    umiec: Omówić dylemat etyczny na przykładzie, znać kodeks etyki inżyniera
    zalezy_od: []
    status: todo
  - id: PAP-02
    przedmiot: Pozatechniczne aspekty pracy inżyniera
    karta: 405542
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Aspekty prawne pracy inżyniera: własność intelektualna, patenty, umowy, oznakowanie CE
    poziom: studia
    priorytet: niski
    umiec: Rozróżnić patent, wzór użytkowy i prawo autorskie; opisać wymogi wprowadzenia urządzenia na rynek
    zalezy_od: []
    status: todo
  - id: PAP-03
    przedmiot: Pozatechniczne aspekty pracy inżyniera
    karta: 405542
    termin: L1
    specjalnosc: wspolne
    etap_nauki: E2
    temat: Rynek pracy, kariera, praca w zespole wielokulturowym, wpływ sztucznej inteligencji na zawód
    poziom: liceum
    priorytet: niski
    umiec: Przygotować wypowiedź na seminarium na jeden z tematów
    zalezy_od: []
    status: todo
  # --- Safety and risk in transportation systems (Z2, wspolne) ---
  - id: SRT-01
    przedmiot: Safety and risk in transportation systems
    karta: 405570
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E3
    temat: Prawdopodobieństwo warunkowe, wzór na prawdopodobieństwo całkowite, twierdzenie Bayesa
    poziom: liceum rozszerzone
    priorytet: wysoki
    umiec: Liczyć P(A|B), prawdopodobieństwo całkowite i a posteriori z drzewa lub tabeli
    zalezy_od: []
    status: todo
  - id: SRT-02
    przedmiot: Safety and risk in transportation systems
    karta: 405570
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E3
    temat: Pojęcie i definicje ryzyka, podejścia naukowe, analiza ryzyka jako wsparcie decyzji
    poziom: studia
    priorytet: wysoki
    umiec: Podać definicje ryzyka (prawdopodobieństwo × skutki, ISO 31000), odróżnić ryzyko od zagrożenia
    zalezy_od: []
    status: todo
  - id: SRT-03
    przedmiot: Safety and risk in transportation systems
    karta: 405570
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E4
    temat: Ilościowa ocena ryzyka: drzewa zdarzeń i błędów, macierz ryzyka, ALARP, krzywe F-N
    poziom: studia
    priorytet: wysoki
    umiec: Policzyć częstość zdarzenia szczytowego z drzewa błędów (bramki AND/OR), ryzyko oczekiwane, umieścić ryzyko w macierzy
    zalezy_od: [SRT-01, SRT-02]
    status: todo
  - id: SRT-04
    przedmiot: Safety and risk in transportation systems
    karta: 405570
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E4
    temat: Formal Safety Assessment (IMO)
    poziom: studia
    priorytet: wysoki
    umiec: Wymienić 5 kroków FSA i policzyć wskaźniki kosztowej efektywności (GCAF, NCAF)
    zalezy_od: [SRT-03]
    status: todo
  - id: SRT-05
    przedmiot: Safety and risk in transportation systems
    karta: 405570
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E4
    temat: Safety II: STAMP (STPA) i FRAM
    poziom: studia
    priorytet: sredni
    umiec: Opisać pętlę sterowania w STAMP, 6 aspektów funkcji w FRAM, różnicę między Safety I i Safety II
    zalezy_od: [SRT-02]
    status: todo
  - id: SRT-06
    przedmiot: Safety and risk in transportation systems
    karta: 405570
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E4
    temat: Ocena niezawodności człowieka metodą NARA
    poziom: studia
    priorytet: sredni
    umiec: Policzyć prawdopodobieństwo błędu człowieka: nominalne HEP × iloczyn czynników EPC skorygowanych o wpływ (APOA)
    zalezy_od: [SRT-01]
    status: todo
  - id: SRT-07
    przedmiot: Safety and risk in transportation systems
    karta: 405570
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E4
    temat: Sieci Bayesa: modelowanie przyczynowo-skutkowe w warunkach niepewności
    poziom: studia
    priorytet: wysoki
    umiec: Zbudować sieć (DAG, tablice CPT), policzyć prawdopodobieństwo brzegowe i a posteriori dla małej sieci
    zalezy_od: [SRT-01]
    status: todo
  # --- Systemy informacji przestrzennej (GIS) (Z2, wspolne) ---
  - id: GIS-01
    przedmiot: Systemy informacji przestrzennej (GIS)
    karta: 405572
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E3
    temat: Definicja i zastosowania GIS; dane przestrzenne i atrybuty
    poziom: liceum
    priorytet: sredni
    umiec: Podać przykłady zastosowań GIS w transporcie, odróżnić geometrię od atrybutów
    zalezy_od: []
    status: todo
  - id: GIS-02
    przedmiot: Systemy informacji przestrzennej (GIS)
    karta: 405572
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E4
    temat: Przechowywanie i przetwarzanie danych, źródła danych
    poziom: studia
    priorytet: sredni
    umiec: Znać formaty (Shapefile, GeoPackage, GeoTIFF) i źródła danych (OpenStreetMap, Geoportal)
    zalezy_od: [GIS-01]
    status: todo
  - id: GIS-03
    przedmiot: Systemy informacji przestrzennej (GIS)
    karta: 405572
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E4
    temat: Obiekty wektorowe i rastrowe
    poziom: studia
    priorytet: wysoki
    umiec: Porównać modele danych, dobrać model do zjawiska, policzyć rozdzielczość i rozmiar rastra
    zalezy_od: [GIS-01]
    status: todo
  - id: GIS-04
    przedmiot: Systemy informacji przestrzennej (GIS)
    karta: 405572
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E3
    temat: Układy współrzędnych i odwzorowania (WGS 84, PUWG 1992, PUWG 2000, UTM)
    poziom: studia
    priorytet: wysoki
    umiec: Rozróżnić współrzędne geograficzne i prostokątne, znać kody EPSG, wiedzieć, kiedy trzeba przeliczyć układ
    zalezy_od: [MOT-07]
    status: todo
  - id: GIS-05
    przedmiot: Systemy informacji przestrzennej (GIS)
    karta: 405572
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E4
    temat: Wizualizacja danych: mapy, warstwy, symbole, etykiety
    poziom: liceum
    priorytet: niski
    umiec: Przygotować czytelną mapę z legendą i skalą w QGIS
    zalezy_od: [GIS-01]
    status: todo
  - id: GIS-06
    przedmiot: Systemy informacji przestrzennej (GIS)
    karta: 405572
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E4
    temat: Klasyfikacja danych (przedziały równe, kwantyle, naturalne granice)
    poziom: studia
    priorytet: sredni
    umiec: Podzielić dane na klasy różnymi metodami i ocenić wpływ na mapę
    zalezy_od: [GIS-01]
    status: todo
  - id: GIS-07
    przedmiot: Systemy informacji przestrzennej (GIS)
    karta: 405572
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E4
    temat: Analiza i synteza danych z różnych źródeł, makra i języki programowania (PyQGIS)
    poziom: studia
    priorytet: sredni
    umiec: Złączyć warstwy po atrybucie i przestrzennie, zautomatyzować prostą analizę skryptem
    zalezy_od: [GIS-02, MOT-01]
    status: todo
  - id: GIS-08
    przedmiot: Systemy informacji przestrzennej (GIS)
    karta: 405572
    termin: Z2
    specjalnosc: wspolne
    etap_nauki: E4
    temat: Grafy i algorytmy w analizie przestrzennej: bufory, lokalizacja obiektu, najkrótsza droga, zasięg
    poziom: studia
    priorytet: wysoki
    umiec: Wykonać bufor, analizę sieciową (najkrótsza droga, obszar dostępności) i dobór lokalizacji
    zalezy_od: [GIS-03, MOT-04]
    status: todo
  # --- Automatyczne systemy naprowadzania i sterowania środkami transportu (Z2, ISTS) ---
  - id: ASN-01
    przedmiot: Automatyczne systemy naprowadzania i sterowania środkami transportu
    karta: 405583
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Automatyzacja w transporcie i poziomy jazdy autonomicznej (SAE J3016, 0–5)
    poziom: studia
    priorytet: wysoki
    umiec: Przypisać opis systemu do poziomu automatyzacji, odróżnić automatyzację od autonomizacji
    zalezy_od: []
    status: todo
  - id: ASN-02
    przedmiot: Automatyczne systemy naprowadzania i sterowania środkami transportu
    karta: 405583
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Zautomatyzowany system transportowy, inteligencja jednostek, potrzeba ITS
    poziom: studia
    priorytet: sredni
    umiec: Uzasadnić potrzebę ITS i podać korzyści i ograniczenia dla transportu drogowego i morskiego
    zalezy_od: [ASN-01]
    status: todo
  - id: ASN-03
    przedmiot: Automatyczne systemy naprowadzania i sterowania środkami transportu
    karta: 405583
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Naprowadzanie, nawigacja i sterowanie: system GNC
    poziom: studia
    priorytet: wysoki
    umiec: Opisać funkcje bloków G, N i C oraz przepływ informacji między nimi
    zalezy_od: [ASN-01]
    status: todo
  - id: ASN-04
    przedmiot: Automatyczne systemy naprowadzania i sterowania środkami transportu
    karta: 405583
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E3
    temat: Odwzorowania kartograficzne powierzchni Ziemi
    poziom: studia
    priorytet: sredni
    umiec: Porównać odwzorowanie Merkatora (wierność kątów) z innymi, wyjaśnić użycie w nawigacji
    zalezy_od: [MOT-07]
    status: todo
  - id: ASN-05
    przedmiot: Automatyczne systemy naprowadzania i sterowania środkami transportu
    karta: 405583
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E3
    temat: Pomiar odległości do punktów odniesienia i trilateracja
    poziom: liceum rozszerzone
    priorytet: wysoki
    umiec: Wyznaczyć pozycję z trzech odległości na płaszczyźnie (układ równań okręgów)
    zalezy_od: []
    status: todo
  - id: ASN-06
    przedmiot: Automatyczne systemy naprowadzania i sterowania środkami transportu
    karta: 405583
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Systemy GNSS (GPS, Galileo, GLONASS, BeiDou), DGNSS, RTK, GBAS
    poziom: studia
    priorytet: wysoki
    umiec: Opisać zasadę pomiaru pseudoodległości, źródła błędów, rolę poprawek różnicowych i RTK
    zalezy_od: [ASN-05]
    status: todo
  - id: ASN-07
    przedmiot: Automatyczne systemy naprowadzania i sterowania środkami transportu
    karta: 405583
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Echolokacja: RADAR, LIDAR, SONAR
    poziom: liceum rozszerzone
    priorytet: wysoki
    umiec: Policzyć odległość z czasu powrotu impulsu (d = v·t/2) dla fali radiowej, światła i dźwięku w wodzie
    zalezy_od: [ASN-05]
    status: todo
  - id: ASN-08
    przedmiot: Automatyczne systemy naprowadzania i sterowania środkami transportu
    karta: 405583
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Nawigacja inercyjna INS: akcelerometr, żyroskop, bloki systemu, wyznaczanie kierunku
    poziom: studia
    priorytet: wysoki
    umiec: Policzyć prędkość i drogę z przyspieszenia, wyjaśnić narastanie błędu (dryf) i potrzebę integracji z GNSS
    zalezy_od: [ASN-03]
    status: todo
  - id: ASN-09
    przedmiot: Automatyczne systemy naprowadzania i sterowania środkami transportu
    karta: 405583
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Obrazowanie wizyjne i fuzja danych z kamer, lidaru i radaru w pojazdach autonomicznych
    poziom: studia
    priorytet: sredni
    umiec: Porównać czujniki (zasięg, pogoda, rozdzielczość) i uzasadnić fuzję danych
    zalezy_od: [ASN-07]
    status: todo
  - id: ASN-10
    przedmiot: Automatyczne systemy naprowadzania i sterowania środkami transportu
    karta: 405583
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Czujniki laserowe i ultradźwiękowe, systemy dokowania i cumowania, naprowadzanie samolotu przy lądowaniu
    poziom: studia
    priorytet: sredni
    umiec: Opisać architekturę systemu monitorowania dokowania i zasadę działania ILS/GBAS
    zalezy_od: [ASN-07, ASN-06]
    status: todo
  # --- Nowoczesne systemy transportowe (Z2, ISTS) ---
  - id: NST-01
    przedmiot: Nowoczesne systemy transportowe
    karta: 405582
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Nowoczesny transport drogowy, kolejowy (ERTMS/ETCS) i lotniczy: technologie i zarządzanie
    poziom: studia
    priorytet: sredni
    umiec: Opisać przykłady cyfryzacji i automatyzacji w każdej gałęzi
    zalezy_od: []
    status: todo
  - id: NST-02
    przedmiot: Nowoczesne systemy transportowe
    karta: 405582
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Transport morski: systemy zarządzania, automatyzacja, statki autonomiczne (MASS)
    poziom: studia
    priorytet: wysoki
    umiec: Znać poziomy autonomii statków wg IMO i przykłady wdrożeń
    zalezy_od: [NST-01]
    status: todo
  - id: NST-03
    przedmiot: Nowoczesne systemy transportowe
    karta: 405582
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Porty jako węzły multimodalne; intermodalność i multimodalność
    poziom: studia
    priorytet: wysoki
    umiec: Odróżnić transport multimodalny, intermodalny i kombinowany, opisać rolę portu
    zalezy_od: [NST-01]
    status: todo
  - id: NST-04
    przedmiot: Nowoczesne systemy transportowe
    karta: 405582
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Zrównoważony rozwój w transporcie
    poziom: studia
    priorytet: sredni
    umiec: Opisać cele redukcji emisji i narzędzia (paliwa alternatywne, przesunięcie gałęziowe)
    zalezy_od: [NST-01]
    status: todo
  - id: NST-05
    przedmiot: Nowoczesne systemy transportowe
    karta: 405582
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Big Data, AI, IoT i cyberbezpieczeństwo w systemach transportowych
    poziom: studia
    priorytet: sredni
    umiec: Podać zastosowania i zagrożenia (np. spoofing GNSS, ataki na systemy OT)
    zalezy_od: [NST-01]
    status: todo
  - id: NST-06
    przedmiot: Nowoczesne systemy transportowe
    karta: 405582
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Modelowanie i symulacja systemów transportowych; przykłady wdrożeń
    poziom: studia
    priorytet: sredni
    umiec: Opisać rodzaje modeli (makro, mikro, agentowe) i przygotować raport z projektu
    zalezy_od: [NST-01]
    status: todo
  # --- Projektowanie architektury elementów systemów transportowych (Z2, ISTS) ---
  - id: PAE-01
    przedmiot: Projektowanie architektury elementów systemów transportowych
    karta: 405581
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Składowe systemu transportowego: podsystemy techniczne, organizacyjne, finansowe i regulacyjne
    poziom: studia
    priorytet: sredni
    umiec: Rozłożyć istniejący system transportowy na podsystemy
    zalezy_od: []
    status: todo
  - id: PAE-02
    przedmiot: Projektowanie architektury elementów systemów transportowych
    karta: 405581
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Infrastruktura jako czynnik dostępności transportowej; studia przypadków transportu publicznego na styku lądu i wody
    poziom: studia
    priorytet: sredni
    umiec: Ocenić dostępność obszaru i porównać istniejące systemy (np. tramwaje wodne)
    zalezy_od: [PAE-01]
    status: todo
  - id: PAE-03
    przedmiot: Projektowanie architektury elementów systemów transportowych
    karta: 405581
    termin: Z2
    specjalnosc: ISTS
    etap_nauki: E4
    temat: Opracowanie koncepcyjne innowacyjnego obiektu: research through design, rysunek koncepcyjny, model wirtualny
    poziom: studia
    priorytet: sredni
    umiec: Przygotować koncepcję, prosty rysunek techniczny i raport z pracy zespołowej
    zalezy_od: [PAE-02]
    status: todo
  # --- Napędy hybrydowe w transporcie wodnym (Z2, TW) ---
  - id: NHT-01
    przedmiot: Napędy hybrydowe w transporcie wodnym
    karta: 405587
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Historia hybrydowych układów napędowych; normy i przepisy krajowe i międzynarodowe
    poziom: studia
    priorytet: niski
    umiec: Wymienić kluczowe przepisy (IMO, MARPOL Załącznik VI, towarzystwa klasyfikacyjne)
    zalezy_od: []
    status: todo
  - id: NHT-02
    przedmiot: Napędy hybrydowe w transporcie wodnym
    karta: 405587
    termin: Z2
    specjalnosc: TW
    etap_nauki: E3
    temat: Podstawowe typy układów napędowych i silników okrętowych
    poziom: studia
    priorytet: sredni
    umiec: Porównać silniki wolno- i średnioobrotowe, napęd mechaniczny, elektryczny i hybrydowy
    zalezy_od: []
    status: todo
  - id: NHT-03
    przedmiot: Napędy hybrydowe w transporcie wodnym
    karta: 405587
    termin: Z2
    specjalnosc: TW
    etap_nauki: E3
    temat: System przemian energetycznych i sprawność układu napędowego
    poziom: liceum rozszerzone
    priorytet: wysoki
    umiec: Policzyć sprawność łańcucha przemian jako iloczyn sprawności, moc na wale i zużycie paliwa
    zalezy_od: [NHT-02]
    status: todo
  - id: NHT-04
    przedmiot: Napędy hybrydowe w transporcie wodnym
    karta: 405587
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Napędy hybrydowe (szeregowe, równoległe) i ich systemy sterowania
    poziom: studia
    priorytet: wysoki
    umiec: Narysować schemat układu szeregowego i równoległego, opisać tryby pracy i zarządzanie energią
    zalezy_od: [NHT-03]
    status: todo
  - id: NHT-05
    przedmiot: Napędy hybrydowe w transporcie wodnym
    karta: 405587
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Statki elektryczne; rodzaje zasilania napędów (baterie, ogniwa paliwowe, zasilanie z lądu)
    poziom: studia
    priorytet: sredni
    umiec: Policzyć pojemność baterii potrzebną na rejs i porównać źródła energii
    zalezy_od: [NHT-04]
    status: todo
  - id: NHT-06
    przedmiot: Napędy hybrydowe w transporcie wodnym
    karta: 405587
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Optymalizacja zużycia energii jednostki z napędem hybrydowym
    poziom: studia
    priorytet: wysoki
    umiec: Policzyć zapotrzebowanie energetyczne rejsu (moc ~ v³), dobrać prędkość ekonomiczną
    zalezy_od: [NHT-03]
    status: todo
  # --- Projektowanie i modernizacja dróg wodnych (Z2, TW) ---
  - id: PDW-01
    przedmiot: Projektowanie i modernizacja dróg wodnych
    karta: 405589
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Klasyfikacja śródlądowych dróg wodnych; infrastruktura liniowa i punktowa
    poziom: studia
    priorytet: wysoki
    umiec: Znać klasy dróg wodnych (Ia–Vb, VIa–VII), parametry statku miarodajnego, przypisać klasę do parametrów
    zalezy_od: []
    status: todo
  - id: PDW-02
    przedmiot: Projektowanie i modernizacja dróg wodnych
    karta: 405589
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Budowle hydrotechniczne tworzące drogę wodną (śluzy, jazy, stopnie wodne, kanały)
    poziom: studia
    priorytet: sredni
    umiec: Opisać funkcje budowli, policzyć objętość wody na śluzowanie
    zalezy_od: [PDW-01]
    status: todo
  - id: PDW-03
    przedmiot: Projektowanie i modernizacja dróg wodnych
    karta: 405589
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Projektowanie dróg wodnych w ujęciu klasycznym i opartym o ryzyko
    poziom: studia
    priorytet: sredni
    umiec: Porównać podejście deterministyczne i probabilistyczne
    zalezy_od: [PDW-01, SRT-02]
    status: todo
  - id: PDW-04
    przedmiot: Projektowanie i modernizacja dróg wodnych
    karta: 405589
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Bezpieczna szerokość, głębokość i przepustowość drogi wodnej
    poziom: studia
    priorytet: wysoki
    umiec: Policzyć szerokość toru (pas manewrowy, zapasy) i głębokość (zanurzenie + osiadanie + zapas pod stępką), przepustowość śluzy
    zalezy_od: [PDW-01, PDW-06]
    status: todo
  - id: PDW-05
    przedmiot: Projektowanie i modernizacja dróg wodnych
    karta: 405589
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Metody oceny bezpieczeństwa nawigacyjnego na drogach wodnych
    poziom: studia
    priorytet: sredni
    umiec: Opisać metody (modele kolizji, liczba kandydatów na kolizję × współczynnik przyczynowości)
    zalezy_od: [PDW-03, SRT-03]
    status: todo
  - id: PDW-06
    przedmiot: Projektowanie i modernizacja dróg wodnych
    karta: 405589
    termin: Z2
    specjalnosc: TW
    etap_nauki: E3
    temat: Fizyczne podstawy pływalności, stateczności i oporu statków
    poziom: liceum rozszerzone
    priorytet: wysoki
    umiec: Policzyć wyporność z prawa Archimedesa, wysokość metacentryczną GM, opór i moc holowania
    zalezy_od: []
    status: todo
  - id: PDW-07
    przedmiot: Projektowanie i modernizacja dróg wodnych
    karta: 405589
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Infrastruktura nawigacyjna i teleinformatyczna dróg wodnych (oznakowanie, RIS, AIS)
    poziom: studia
    priorytet: sredni
    umiec: Opisać usługi RIS i elementy oznakowania nawigacyjnego
    zalezy_od: [PDW-01]
    status: todo
  - id: PDW-08
    przedmiot: Projektowanie i modernizacja dróg wodnych
    karta: 405589
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Tendencje rozwojowe dróg śródlądowych i morskich w polityce TEN-T
    poziom: studia
    priorytet: niski
    umiec: Wskazać śródlądowe drogi wodne TEN-T w Polsce i wymagania dla nich
    zalezy_od: [PDW-01, INF-06]
    status: todo
  # --- Środki transportu wodnego (Z2, TW) ---
  - id: STW-01
    przedmiot: Środki transportu wodnego
    karta: 405588
    termin: Z2
    specjalnosc: TW
    etap_nauki: E3
    temat: Podstawowe wielkości statku: wyporność, nośność (DWT), pojemność (GT), TEU, zanurzenie
    poziom: liceum
    priorytet: wysoki
    umiec: Rozróżnić wielkości i policzyć ładowność z różnicy wyporności
    zalezy_od: []
    status: todo
  - id: STW-02
    przedmiot: Środki transportu wodnego
    karta: 405588
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Masowce: cechy i operacyjny zakres wykorzystania
    poziom: studia
    priorytet: sredni
    umiec: Opisać klasy wielkości (Handysize … Capesize) i ładunki
    zalezy_od: [STW-01]
    status: todo
  - id: STW-03
    przedmiot: Środki transportu wodnego
    karta: 405588
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Kontenerowce: cechy i operacyjny zakres wykorzystania
    poziom: studia
    priorytet: sredni
    umiec: Opisać pokolenia kontenerowców, kontenery 20 i 40 stóp, sztauowanie
    zalezy_od: [STW-01]
    status: todo
  - id: STW-04
    przedmiot: Środki transportu wodnego
    karta: 405588
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Zbiornikowce: cechy i operacyjny zakres wykorzystania
    poziom: studia
    priorytet: sredni
    umiec: Rozróżnić tankowce, chemikaliowce, gazowce LNG/LPG
    zalezy_od: [STW-01]
    status: todo
  - id: STW-05
    przedmiot: Środki transportu wodnego
    karta: 405588
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Statki ro-ro i promy: cechy i operacyjny zakres wykorzystania
    poziom: studia
    priorytet: sredni
    umiec: Opisać ładowanie poziome, rampy, metry ładunkowe (lane metres)
    zalezy_od: [STW-01]
    status: todo
  # --- Projektowanie architektury środków transportu (Z2, TW) ---
  - id: PAS-01
    przedmiot: Projektowanie architektury środków transportu
    karta: 405586
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Statek jako składowa multimodalnego systemu transportowego
    poziom: studia
    priorytet: sredni
    umiec: Opisać statek w szerszym kontekście systemu i potrzeb lokalnych
    zalezy_od: [STW-01]
    status: todo
  - id: PAS-02
    przedmiot: Projektowanie architektury środków transportu
    karta: 405586
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Design thinking i koncepcja obiektu pływającego
    poziom: studia
    priorytet: sredni
    umiec: Przejść etapy design thinking i przygotować raport informacyjny i raport postępu
    zalezy_od: [PAS-01]
    status: todo
  - id: PAS-03
    przedmiot: Projektowanie architektury środków transportu
    karta: 405586
    termin: Z2
    specjalnosc: TW
    etap_nauki: E4
    temat: Koncepcyjny rysunek projektowy, model wirtualny, prosty rysunek techniczny
    poziom: studia
    priorytet: sredni
    umiec: Przygotować dokumentację koncepcji
    zalezy_od: [PAS-02, CAD-08]
    status: todo
```
