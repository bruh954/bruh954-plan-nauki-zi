# Plan nauki: Mechanika i budowa maszyn, II stopień (PG WIMiO, stacjonarne, start luty 2027)

Plik jest specyfikacją danych dla aplikacji do nauki. Treść tematów pochodzi z kart przedmiotów w katalogu ECTS Politechniki Gdańskiej (kierunek Mechanika i budowa maszyn, II stopień, stacjonarne, rok rozpoczęcia 2026/2027, program `https://ects.pg.edu.pl/pl/courses/19098`). Pola `poziom`, `priorytet`, `etap_nauki` i `zalezy_od` to ocena autora planu, nie zapis z kart.

## Założenia

- Program trwa 3 semestry. Semestr 1 (letni 2026/27, luty–czerwiec 2027) jest wspólny dla wszystkich specjalności. Semestr 2 (zimowy 2027/28) zależy od specjalności. Semestr 3 (letni 2027/28) to seminarium i praca dyplomowa, więc nie ma w nim tematów do nauki.
- Terminy: **L1** = semestr 1, **Z2** = semestr 2. Przybliżony początek sesji: L1 około 21.06.2027, Z2 około 31.01.2028. Dokładne daty trzeba sprawdzić w kalendarzu roku akademickiego PG.
- Plan obejmuje wszystkie cztery specjalności. Pole `specjalnosci` mówi, kogo temat dotyczy:
  - `wsp`: wszyscy (semestr 1),
  - `MBMP`: modelowanie w budowie maszyn i pojazdów (podkurs 19099),
  - `TMSP`: technologie maszyn i systemy produkcyjne (podkurs 19101),
  - `TCP`: technologie cieplno-przepływowe (podkurs 19100),
  - `IDE`: International Design Engineer, studia po angielsku (podkurs 19102).
- Specjalność IDE ma w semestrze 1 te same przedmioty co reszta (w wersji angielskiej, inne numery kart). W semestrze 2 trzy jej przedmioty pokrywają się z przedmiotami polskich specjalności: *Numerical methods in heat and fluid flow* (406080) z *Modelowaniem numerycznym procesów cieplno-przepływowych* (406050), *Advanced welding processes* (406082) z *Zaawansowanymi metodami spajania* (406065), *Hybrid and additive manufacturing processes* z *Hybrydowymi i addytywnymi metodami wytwarzania*. Tematy wspólne mają oba oznaczenia. *Fluid-flow machinery* (406083) ma inną treść niż *Projektowanie maszyn wirnikowych*, więc ma własne tematy.
- Dodatkowy blok **POW (powtórka z I stopnia)** nie jest przedmiotem z programu. Zebrano w nim to, co karty wymieniają w polu „Wymagania wstępne”: wytrzymałość materiałów, termodynamika, mechanika płynów, statystyka, równania różniczkowe, obróbka skrawaniem, hydraulika. Warto go przerobić przed lutym 2027.
- Poziom: `I stopień` (powtórka materiału ze studiów inżynierskich) albo `II stopień` (nowy materiał z kart).
- Priorytet: przedmioty z egzaminem i z obliczeniami mają `wysoki`, zaliczenia techniczne `sredni`, przedmioty opisowe i społeczne `niski`.

### Czego nie rozpisano

- **Hybrydowe i addytywne metody wytwarzania** (TMSP, egzamin, 4 ECTS) oraz *Hybrid and additive manufacturing processes* (IDE): w katalogu nie ma karty przedmiotu (stan z 11.12.2026). Jest jeden temat ogólny, oznaczony w polu `uwaga`. Tematy trzeba dopisać po publikacji karty.
- Bez kart lub bez stałej treści: Szkolenia obowiązkowe, przedmioty humanistyczno-społeczne, Język obcy techniczny, przedmioty obieralne wydziałowe i interdyscyplinarne, Zespołowy projekt badawczy I i II (kilka wariantów do wyboru), Seminarium dyplomowe, Praca dyplomowa.
- Karty *Zaawansowanych materiałów inżynierskich*, *Tribologii*, *Modelowania i automatyzacji procesów technologicznych*, *Modelowania procesów obróbki cieplnej i plastycznej*, *Projektowania maszyn wirnikowych*, *Pracowni badawczej* mają puste pole wymagań wstępnych. Zależności przy tych przedmiotach to ocena autora.

## Model danych

| Pole | Opis |
|---|---|
| `id` | unikalny identyfikator tematu, np. `TCM-03` |
| `przedmiot` | nazwa przedmiotu z programu |
| `karta` | numer karty w katalogu ECTS (`https://ects.pg.edu.pl/pl/subjects/<karta>/card.pdf`), `null` gdy brak |
| `termin` | `L1` (semestr 1) albo `Z2` (semestr 2) |
| `etap_nauki` | `E0` przed startem (do lutego 2027), `E1` w trakcie semestru 1, `E2` wakacje 2027 (przygotowanie do semestru 2), `E3` w trakcie semestru 2 |
| `specjalnosci` | lista: `wsp`, `MBMP`, `TMSP`, `TCP`, `IDE` |
| `temat` | zagadnienie z karty |
| `poziom` | `I stopień` albo `II stopień` |
| `priorytet` | `wysoki`, `sredni`, `niski` |
| `umiec` | co trzeba umieć po opanowaniu tematu |
| `zalezy_od` | lista `id` tematów, które wcześniej trzeba znać |
| `status` | `todo`, `w_trakcie`, `zrobione` (domyślnie `todo`, w aplikacji) |

## Przedmioty

Skróty godzin: W wykład, C ćwiczenia, L laboratorium, P projekt, S seminarium. Zal.: e egzamin, z zaliczenie.

```yaml
przedmioty:
  - {skrot: POW, nazwa: "Powtórka z I stopnia", karta: null, termin: L1, spec: [wsp], ects: 0, godziny: "-", zal: "-"}
  # Semestr 1 (letni 2026/27), wspólny
  - {skrot: MMA, nazwa: "Mechanika materiałów", karta: 406034, termin: L1, spec: [wsp], ects: 2, godziny: "W15 C15", zal: z}
  - {skrot: TCM, nazwa: "Transport ciepła i masy", karta: 406040, termin: L1, spec: [wsp], ects: 4, godziny: "W30 C15", zal: e}
  - {skrot: MBM, nazwa: "Modelowanie w budowie maszyn", karta: 406038, termin: L1, spec: [wsp], ects: 4, godziny: "W30 P30", zal: e}
  - {skrot: MMN, nazwa: "Modelowanie matematyczne i numeryczne", karta: 406035, termin: L1, spec: [wsp], ects: 2, godziny: "W15 P15", zal: z}
  - {skrot: PEA, nazwa: "Planowanie eksperymentu i analiza błędów", karta: 406041, termin: L1, spec: [wsp], ects: 2, godziny: "W15 C15", zal: z}
  - {skrot: ROB, nazwa: "Robotyka", karta: 406037, termin: L1, spec: [wsp], ects: 2, godziny: "W15 L15", zal: z}
  - {skrot: ZSW, nazwa: "Zintegrowane systemy wytwarzania", karta: 406039, termin: L1, spec: [wsp], ects: 4, godziny: "W30 L15 P15", zal: z}
  - {skrot: ZMI, nazwa: "Zaawansowane materiały inżynierskie", karta: 406036, termin: L1, spec: [wsp], ects: 4, godziny: "W30 L15", zal: z}
  - {skrot: PAI, nazwa: "Pozatechniczne aspekty pracy inżyniera", karta: 405542, termin: L1, spec: [wsp], ects: 2, godziny: "S15", zal: z}
  # Semestr 2 (zimowy 2027/28), modelowanie w budowie maszyn i pojazdów
  - {skrot: MES, nazwa: "Metoda elementów skończonych", karta: 406046, termin: Z2, spec: [MBMP], ects: 4, godziny: "W30 P30", zal: z}
  - {skrot: MRP, nazwa: "Mechanika ruchu pojazdów", karta: 406048, termin: Z2, spec: [MBMP], ects: 4, godziny: "W15 C15 L15", zal: e}
  - {skrot: PPS, nazwa: "Projektowanie pojazdów samochodowych", karta: 406044, termin: Z2, spec: [MBMP], ects: 4, godziny: "W30 C15 P15", zal: z}
  - {skrot: TRI, nazwa: "Tribologia", karta: 406049, termin: Z2, spec: [MBMP], ects: 4, godziny: "W30 L30", zal: e}
  - {skrot: PUH, nazwa: "Projektowanie układów hydraulicznych", karta: 406045, termin: Z2, spec: [MBMP], ects: 3, godziny: "W15 L15 P15", zal: z}
  - {skrot: MEM, nazwa: "Metody eksperymentalne w mechanice", karta: 406047, termin: Z2, spec: [MBMP], ects: 3, godziny: "W15 L15", zal: z}
  # Semestr 2, technologie maszyn i systemy produkcyjne
  - {skrot: OCP, nazwa: "Modelowanie procesów obróbki cieplnej i plastycznej materiałów", karta: 406059, termin: Z2, spec: [TMSP], ects: 4, godziny: "W30 L15 P15", zal: e}
  - {skrot: MSN, nazwa: "Modelowanie i analiza systemów narzędziowych", karta: 406061, termin: Z2, spec: [TMSP], ects: 3, godziny: "W15 L15", zal: z}
  - {skrot: ZSP, nazwa: "Zaawansowane systemy pomiarowe", karta: 406063, termin: Z2, spec: [TMSP], ects: 2, godziny: "W15 L15", zal: z}
  - {skrot: MAP, nazwa: "Modelowanie i automatyzacja procesów technologicznych", karta: 406060, termin: Z2, spec: [TMSP], ects: 3, godziny: "W30 P15", zal: z}
  - {skrot: OSW, nazwa: "Oprzyrządowanie systemów wytwarzania", karta: 406062, termin: Z2, spec: [TMSP], ects: 3, godziny: "W15 P15", zal: z}
  - {skrot: ZMS, nazwa: "Zaawansowane metody spajania materiałów", karta: 406065, termin: Z2, spec: [TMSP, IDE], ects: 3, godziny: "W15 L15 P15", zal: z}
  - {skrot: HAM, nazwa: "Hybrydowe i addytywne metody wytwarzania", karta: null, termin: Z2, spec: [TMSP, IDE], ects: 4, godziny: "W30 L15 P15", zal: e}
  # Semestr 2, technologie cieplno-przepływowe
  - {skrot: MNC, nazwa: "Modelowanie numeryczne procesów cieplno-przepływowych", karta: 406050, termin: Z2, spec: [TCP, IDE], ects: 4, godziny: "W30 P30", zal: e}
  - {skrot: WKL, nazwa: "Projektowanie systemów wentylacyjno-klimatyzacyjnych", karta: 406051, termin: Z2, spec: [TCP], ects: 4, godziny: "W30 L15 P15", zal: e}
  - {skrot: MWR, nazwa: "Projektowanie maszyn wirnikowych", karta: 406052, termin: Z2, spec: [TCP], ects: 5, godziny: "W30 C15 P15", zal: z}
  - {skrot: SSS, nazwa: "Projektowanie siłowni z silnikami spalinowymi", karta: 406055, termin: Z2, spec: [TCP], ects: 3, godziny: "W15 P15", zal: z}
  - {skrot: CHL, nazwa: "Nowoczesne technologie w chłodnictwie", karta: 406053, termin: Z2, spec: [TCP], ects: 3, godziny: "W30 P15", zal: z}
  - {skrot: APS, nazwa: "Aparatura procesowa w ochronie środowiska", karta: 406054, termin: Z2, spec: [TCP], ects: 2, godziny: "W15 P15", zal: z}
  - {skrot: PBA, nazwa: "Pracownia badawcza", karta: 406056, termin: Z2, spec: [TCP], ects: 1, godziny: "P15", zal: z}
  # Semestr 2, International Design Engineer (przedmioty bez odpowiednika)
  - {skrot: CAE, nazwa: "CAE in design calculations", karta: 406079, termin: Z2, spec: [IDE], ects: 3, godziny: "W15 P30", zal: z}
  - {skrot: FFM, nazwa: "Fluid-flow machinery", karta: 406083, termin: Z2, spec: [IDE], ects: 3, godziny: "W30 P15", zal: z}
  - {skrot: AEI, nazwa: "Advanced design of energy installations", karta: 406084, termin: Z2, spec: [IDE], ects: 3, godziny: "W15 P15", zal: z}
  - {skrot: CAP, nazwa: "Computer aided process planning", karta: 406085, termin: Z2, spec: [IDE], ects: 4, godziny: "W15 P30", zal: e}
```

## Tematy

Zapis skrócony: `id: [etap_nauki, poziom, priorytet, temat, umiec, zalezy_od]`, opcjonalnie siódme pole `uwaga`. Przedmiot, kartę, termin i specjalności temat dziedziczy po przedmiocie (prefiks `id`), chyba że podano inaczej.

```yaml
tematy:
  # --- POW: powtórka z I stopnia (E0, przed lutym 2027) ---
  POW-01: [E0, I stopień, wysoki, "Statyka: równowaga układów płaskich, reakcje podpór, siły wewnętrzne w belkach (N, T, M)", "Wyznaczyć reakcje i narysować wykresy sił tnących i momentów gnących dla belki", []]
  POW-02: [E0, I stopień, wysoki, "Wytrzymałość materiałów: rozciąganie, zginanie, skręcanie prętów, charakterystyki przekrojów", "Policzyć naprężenia i ugięcia w prostych przypadkach, momenty bezwładności przekrojów, wskaźniki wytrzymałości", [POW-01]]
  POW-03: [E0, I stopień, wysoki, "Analiza: pochodne, całki, równania różniczkowe zwyczajne 1. i 2. rzędu", "Rozwiązać równanie różniczkowe liniowe o stałych współczynnikach, policzyć całkę oznaczoną", []]
  POW-04: [E0, I stopień, wysoki, "Algebra liniowa: macierze, wyznaczniki, układy równań, wartości własne", "Rozwiązać układ równań liniowych, policzyć wyznacznik i wartości własne macierzy 2×2 i 3×3", []]
  POW-05: [E0, I stopień, wysoki, "Termodynamika techniczna: I i II zasada, entalpia, entropia, gaz doskonały, obiegi (Carnot, Rankine, Brayton)", "Bilansować energię układu otwartego, liczyć przemiany gazu doskonałego i sprawność obiegów", [POW-03]]
  POW-06: [E0, I stopień, wysoki, "Mechanika płynów: równanie ciągłości, Bernoulli, liczba Reynoldsa, straty ciśnienia w rurach", "Policzyć prędkość i spadek ciśnienia w rurociągu (Darcy–Weisbach), rozpoznać przepływ laminarny i burzliwy", [POW-03]]
  POW-07: [E0, I stopień, wysoki, "Podstawy wymiany ciepła: prawo Fouriera, Newtona, Stefana–Boltzmanna", "Policzyć strumień ciepła przez przewodzenie, konwekcję i promieniowanie w prostych układach", [POW-05]]
  POW-08: [E0, I stopień, wysoki, "Rachunek prawdopodobieństwa i statystyka: rozkład normalny, średnia, odchylenie, przedziały ufności, regresja liniowa", "Policzyć średnią, odchylenie standardowe, przedział ufności z rozkładu t-Studenta i prostą regresji", []]
  POW-09: [E0, I stopień, sredni, "Materiałoznawstwo: wykres Fe–Fe3C, stale i ich oznaczenia, obróbka cieplna (hartowanie, odpuszczanie, wyżarzanie)", "Odczytać przemiany z wykresu żelazo–cementyt, rozpoznać gatunek stali po oznaczeniu, dobrać obróbkę cieplną", []]
  POW-10: [E0, I stopień, sredni, "Obróbka skrawaniem i obrabiarki: parametry skrawania, geometria ostrza, toczenie, frezowanie, wiercenie", "Dobrać prędkość skrawania, posuw i głębokość, policzyć obroty wrzeciona i czas maszynowy", []]
  POW-11: [E0, I stopień, sredni, "Podstawy konstrukcji maszyn: połączenia, wały, łożyska, przekładnie, tolerancje i pasowania", "Dobrać łożysko toczne z katalogu (trwałość L10), policzyć wał na zginanie ze skręcaniem, odczytać pasowanie", [POW-02]]
  POW-12: [E0, I stopień, sredni, "Hydraulika i napędy hydrauliczne: pompy, siłowniki, zawory, ciśnienie i natężenie przepływu", "Policzyć siłę i prędkość siłownika, moc pompy z ciśnienia i wydajności, czytać schemat hydrauliczny", [POW-06]]
  POW-13: [E0, I stopień, sredni, "Podstawy automatyki i programowania obliczeń (Python lub MATLAB)", "Napisać prosty skrypt z pętlą i macierzami, zrozumieć transmitancję i układ z ujemnym sprzężeniem zwrotnym", [POW-04]]

  # --- MMA: Mechanika materiałów (L1, zal.) ---
  MMA-01: [E1, II stopień, wysoki, "Siły wewnętrzne w układach prętowych 2D i 3D, klasyfikacja elementów konstrukcji", "Wyznaczyć siły wewnętrzne w ramie płaskiej i przestrzennej", [POW-01]]
  MMA-02: [E1, II stopień, wysoki, "Stan naprężenia: wektor i tensor naprężenia, naprężenia główne, naprężenia cieplne", "Wyznaczyć naprężenia główne i ich kierunki dla płaskiego stanu naprężenia, policzyć naprężenia cieplne pręta utwierdzonego", [MMA-01, POW-04]]
  MMA-03: [E1, II stopień, wysoki, "Stan odkształcenia i uogólnione prawo Hooke'a", "Przejść od odkształceń do naprężeń w stanie 3D, policzyć zmianę objętości", [MMA-02]]
  MMA-04: [E1, II stopień, wysoki, "Zasada prac wirtualnych, metoda sił i metoda przemieszczeń dla belek i ram", "Rozwiązać belkę statycznie niewyznaczalną metodą sił (równanie kanoniczne)", [MMA-01, POW-02]]
  MMA-05: [E1, II stopień, wysoki, "Zginanie proste i ukośne, ścinanie przy zginaniu, środek ścinania", "Policzyć naprężenia przy zginaniu ukośnym i położenie osi obojętnej, wzór Żurawskiego", [MMA-02, POW-02]]
  MMA-06: [E1, II stopień, sredni, "Skręcanie swobodne prętów pryzmatycznych i cienkościennych", "Policzyć naprężenia styczne i kąt skręcenia wału oraz profilu cienkościennego zamkniętego (wzór Bredta)", [MMA-02]]
  MMA-07: [E1, II stopień, wysoki, "Hipotezy wytrzymałościowe (Treski, Hubera–Misesa), naprężenia zastępcze, cienkościenne zbiorniki ciśnieniowe", "Policzyć naprężenie zastępcze i współczynnik bezpieczeństwa, naprężenia obwodowe i wzdłużne w zbiorniku", [MMA-02]]

  # --- TCM: Transport ciepła i masy (L1, egzamin) ---
  TCM-01: [E1, II stopień, wysoki, "Przewodzenie ciepła: równanie Fouriera–Kirchhoffa, ścianki płaskie i cylindryczne, opory cieplne", "Policzyć strumień ciepła i rozkład temperatury przez ściankę wielowarstwową i rurę z izolacją", [POW-07, POW-03]]
  TCM-02: [E1, II stopień, wysoki, "Konwekcja: liczby Nusselta, Reynoldsa, Prandtla, korelacje dla przepływu w rurze i opływu", "Dobrać korelację (np. Dittus–Boelter), policzyć współczynnik przejmowania ciepła", [TCM-01, POW-06]]
  TCM-03: [E1, II stopień, wysoki, "Promieniowanie: ciało czarne i szare, współczynnik konfiguracji, wymiana między powierzchniami", "Policzyć strumień wymieniany przez promieniowanie między dwiema powierzchniami szarymi", [POW-07]]
  TCM-04: [E1, II stopień, wysoki, "Przenikanie ciepła, współczynnik przenikania k, żebra", "Policzyć współczynnik przenikania dla przegrody i rury, sprawność żebra", [TCM-01, TCM-02]]
  TCM-05: [E1, II stopień, wysoki, "Wymiana ciepła ze zmianą fazy: wrzenie i kondensacja", "Rozróżnić reżimy wrzenia, policzyć strumień ciepła przy kondensacji błonkowej (Nusselt)", [TCM-02]]
  TCM-06: [E1, II stopień, wysoki, "Wymienniki ciepła: metoda LMTD i ε-NTU", "Policzyć średnią logarytmiczną różnicę temperatur i powierzchnię wymiennika, skuteczność metodą ε-NTU", [TCM-04]]
  TCM-07: [E1, II stopień, sredni, "Transport masy: dyfuzja (prawo Ficka), konwekcja masy, liczby Schmidta i Sherwooda", "Policzyć strumień masy przez dyfuzję i współczynnik wnikania masy z korelacji", [TCM-02]]
  TCM-08: [E1, II stopień, sredni, "Analogia wymiany ciepła i masy, jednoczesna wymiana ciepła i masy (odparowanie, chłodnie)", "Zastosować analogię Chiltona–Colburna, policzyć strumień odparowania z powierzchni wody", [TCM-07]]

  # --- MBM: Modelowanie w budowie maszyn (L1, egzamin) ---
  MBM-01: [E1, II stopień, wysoki, "Analiza awarii urządzeń mechanicznych: przyczyny, rodzaje złomów, tok postępowania", "Rozpoznać typ zniszczenia (zmęczeniowe, doraźne, zużycie) po obrazie złomu i opisać tok analizy awarii", [POW-11, POW-09]]
  MBM-02: [E1, II stopień, wysoki, "Model podparcia i obciążenia elementu maszyny w warunkach eksploatacyjnych", "Zbudować schemat obliczeniowy wału lub ramy z rzeczywistej konstrukcji i oszacować obciążenia", [POW-01, POW-11]]
  MBM-03: [E1, II stopień, wysoki, "Zmęczenie materiałów: wykres Wöhlera, granica zmęczenia, wykres Smitha i Haigha, karby", "Policzyć współczynnik bezpieczeństwa zmęczeniowego dla cyklu niesymetrycznego z uwzględnieniem karbu", [MMA-07]]
  MBM-04: [E1, II stopień, sredni, "Kumulacja uszkodzeń zmęczeniowych (Palmgren–Miner) i trwałość elementów", "Policzyć stopień uszkodzenia dla widma obciążeń i oszacować trwałość", [MBM-03]]
  MBM-05: [E1, II stopień, sredni, "Analiza obliczeniowa w ANSYS: geometria, siatka, warunki brzegowe, interpretacja wyników", "Przygotować model statyczny elementu maszyny w ANSYS i ocenić zbieżność siatki", [MBM-02, MMN-03]]

  # --- MMN: Modelowanie matematyczne i numeryczne (L1, zal.) ---
  MMN-01: [E1, II stopień, wysoki, "Pojęcia podstawowe: model matematyczny, równania zachowania w mechanice płynów i wymianie ciepła", "Zapisać równania ciągłości, pędu i energii z warunkami brzegowymi dla prostego zadania", [POW-06, POW-07]]
  MMN-02: [E1, II stopień, wysoki, "Wybrane metody numeryczne: różnice skończone, metody iteracyjne, całkowanie numeryczne, metoda Newtona", "Rozwiązać równanie nieliniowe metodą Newtona, przybliżyć pochodną różnicą skończoną, całkę metodą trapezów", [POW-03, POW-13]]
  MMN-03: [E1, II stopień, wysoki, "Siatka obliczeniowa i jej wpływ na wynik, zbieżność, walidacja symulacji", "Przeprowadzić analizę niezależności od siatki i porównać wynik z danymi eksperymentalnymi", [MMN-02]]
  MMN-04: [E1, II stopień, sredni, "Modele turbulencji w CFD (RANS: k-ε, k-ω SST; LES)", "Dobrać model turbulencji do zadania i ocenić y+ przy ściance", [MMN-01]]
  MMN-05: [E1, II stopień, sredni, "MES: idea, element, funkcje kształtu (wprowadzenie)", "Opisać kroki MES i zbudować macierz sztywności elementu prętowego", [POW-04]]
  MMN-06: [E1, II stopień, niski, "Układy płyn–ciało stałe (FSI) i parametryzacja modelu", "Rozróżnić sprzężenie jedno- i dwukierunkowe, zaplanować badanie parametryczne", [MMN-03, MMN-05]]

  # --- PEA: Planowanie eksperymentu i analiza błędów (L1, zal.) ---
  PEA-01: [E1, II stopień, wysoki, "Zmienne eksperymentu (wejściowe, wyjściowe, kontrolne, zależne, niezależne) i podstawy planowania", "Zaplanować eksperyment: wskazać zmienne, poziomy i liczbę pomiarów", []]
  PEA-02: [E1, II stopień, wysoki, "Niepewności i błędy pomiarowe: typ A i B, błąd systematyczny i przypadkowy", "Policzyć niepewność standardową typu A i B oraz niepewność rozszerzoną", [POW-08]]
  PEA-03: [E1, II stopień, wysoki, "Przenoszenie niepewności w obliczeniach (prawo propagacji)", "Policzyć niepewność wielkości złożonej, np. gęstości z masy i wymiarów", [PEA-02, POW-03]]
  PEA-04: [E1, II stopień, wysoki, "Statystyczna analiza danych: przedziały ufności, odrzucanie wyników, regresja liniowa", "Wyznaczyć prostą regresji, współczynnik determinacji i przedział ufności średniej", [POW-08]]
  PEA-05: [E1, II stopień, sredni, "Plany eksperymentów: czynnikowe 2^k, efekty główne i interakcje", "Policzyć efekty główne i interakcję w planie 2² i 2³", [PEA-01, PEA-04]]
  PEA-06: [E1, II stopień, niski, "Metody numeryczne wspierające eksperyment i dobre praktyki badawcze", "Opisać studium przypadku eksperymentu i dokumentację badań", [PEA-01]]

  # --- ROB: Robotyka (L1, zal.) ---
  ROB-01: [E1, II stopień, sredni, "Roboty przemysłowe: budowa, kinematyka, przestrzeń robocza, tendencje rozwoju (coboty, roboty delta)", "Rozróżnić typy robotów i policzyć proste zadanie kinematyki prostej manipulatora 2R", [POW-04]]
  ROB-02: [E1, II stopień, sredni, "Czujniki i kondycjonowanie sygnału, czujniki taktylne i siły", "Dobrać czujnik do zadania i policzyć wzmocnienie oraz rozdzielczość toru pomiarowego", [POW-13]]
  ROB-03: [E1, II stopień, sredni, "Efektory, napędy i przeniesienie napędu w robotach (przekładnie harmoniczne, cykloidalne)", "Dobrać silnik z przekładnią do osi robota z momentu i prędkości", [POW-11]]
  ROB-04: [E1, II stopień, niski, "Lokalizacja robotów mobilnych", "Opisać odometrię i fuzję czujników w lokalizacji", [ROB-02]]
  ROB-05: [E1, II stopień, sredni, "Programowanie i symulacja robotów (ABB RAPID, roboty współpracujące, system wizyjny)", "Napisać program ruchu typu pick and place z punktami i prędkościami", [ROB-01]]

  # --- ZSW: Zintegrowane systemy wytwarzania (L1, zal.) ---
  ZSW-01: [E1, II stopień, sredni, "Dyskretne systemy produkcyjne: struktura, funkcje, integracja funkcjonalna i informacyjna", "Opisać podsystemy DSP (maszyny, przepływ materiałów, sterowanie) i ich powiązania", [POW-10]]
  ZSW-02: [E1, II stopień, sredni, "Obrabiarki CNC, centra obróbkowe i elastyczne systemy produkcyjne (ESP)", "Porównać obrabiarki wielozadaniowe i ESP pod kątem elastyczności i wydajności", [ZSW-01]]
  ZSW-03: [E1, II stopień, wysoki, "Technologia grupowa i produkcja gniazdowa, analiza klasterowa (ROC)", "Pogrupować części i maszyny metodą Rank Order Clustering", [ZSW-01]]
  ZSW-04: [E1, II stopień, wysoki, "Obliczenia produkcyjne: takt, czas cyklu, wydajność, wykorzystanie maszyn", "Policzyć takt linii, liczbę stanowisk i stopień wykorzystania zasobów", [ZSW-01]]
  ZSW-05: [E1, II stopień, sredni, "Transport i magazynowanie w systemie, robotyzacja obsługi maszyn, paletyzacja", "Dobrać środki transportu i magazynowania do systemu gniazdowego", [ZSW-02]]
  ZSW-06: [E1, II stopień, niski, "Planowanie i harmonogramowanie produkcji (APS, Preactor), jakość i kontrola w produkcji zintegrowanej", "Odczytać harmonogram operacyjny i ocenić przezbrojenia", [ZSW-04]]

  # --- ZMI: Zaawansowane materiały inżynierskie (L1, zal.) ---
  ZMI-01: [E1, II stopień, sredni, "Kryteria doboru materiałów metalowych (wskaźniki Ashby'ego)", "Dobrać materiał z wykresu Ashby'ego dla zadanej funkcji, celu i ograniczeń", [POW-09]]
  ZMI-02: [E1, II stopień, sredni, "Stale spawalne o podwyższonej i wysokiej wytrzymałości, stale maraging, stale na karoserie (DP, TRIP)", "Rozpoznać grupy stali, ich mikrostrukturę i zastosowania", [POW-09]]
  ZMI-03: [E1, II stopień, sredni, "Stale odporne na korozję: austenityczne, duplex, superstopy odporne na korozję", "Porównać stale austenityczne i duplex, policzyć wskaźnik PREN", [ZMI-02]]
  ZMI-04: [E1, II stopień, sredni, "Materiały do pracy w wysokich temperaturach: stale żaroodporne, pełzanie, superstopy Ni, Co, Fe", "Opisać mechanizm pełzania i dobrać materiał na łopatkę turbiny", [ZMI-02]]
  ZMI-05: [E1, II stopień, niski, "Metale trudnotopliwe, materiały superplastyczne, MEMS, materiały jądrowe, stopy wysokoentropowe, kompozyty", "Podać przykłady i główne cechy każdej grupy materiałów", [ZMI-01]]

  # --- PAI: Pozatechniczne aspekty pracy inżyniera (L1, zal., seminarium) ---
  PAI-01: [E1, II stopień, niski, "Odpowiedzialność społeczna i etyka zawodowa inżyniera", "Przeanalizować dylemat etyczny z kodeksu etyki inżyniera", []]
  PAI-02: [E1, II stopień, niski, "Prawne aspekty pracy inżyniera: własność intelektualna, patenty, umowy, oznakowanie CE", "Rozróżnić patent, wzór użytkowy i prawo autorskie, opisać drogę wyrobu do znaku CE", []]
  PAI-03: [E1, II stopień, niski, "Rynek pracy, rozwój kariery, praca w zespole wielokulturowym, wpływ AI na zawód", "Przygotować krótką prezentację studium przypadku", []]

  # --- MES: Metoda elementów skończonych (Z2, MBMP) ---
  MES-01: [E2, II stopień, wysoki, "Podstawy MES: dyskretyzacja, element skończony, funkcje kształtu", "Zbudować funkcje kształtu elementu prętowego i belkowego", [MMN-05, POW-04]]
  MES-02: [E2, II stopień, wysoki, "Macierz sztywności elementu (pręt, belka Eulera–Bernoulliego), aproksymacja pól odkształceń i naprężeń", "Wyprowadzić macierz sztywności pręta i belki 1D", [MES-01, MMA-03]]
  MES-03: [E3, II stopień, wysoki, "Agregacja macierzy globalnej, warunki brzegowe, rozwiązanie układu równań", "Złożyć macierz globalną dla układu 2–3 elementów i policzyć przemieszczenia węzłów", [MES-02]]
  MES-04: [E3, II stopień, wysoki, "Elementy 2D i 3D, macierz mas, równania ruchu, analiza modalna", "Policzyć częstość własną pręta z macierzy sztywności i mas (sformułowanie skupione i spójne)", [MES-03]]
  MES-05: [E3, II stopień, sredni, "Dokładność MES, zbieżność, analiza nieliniowa, oprogramowanie komercyjne", "Ocenić błąd dyskretyzacji i wybrać typ elementu do zadania", [MES-03]]
  MES-06: [E3, II stopień, sredni, "Własny program MES dla konstrukcji 1D (statyka i dynamika)", "Napisać program MES dla belki w Pythonie lub MATLAB-ie", [MES-04, POW-13]]

  # --- MRP: Mechanika ruchu pojazdów (Z2, MBMP, egzamin) ---
  MRP-01: [E2, II stopień, wysoki, "Opory ruchu pojazdu: toczenia, powietrza, wzniesienia, bezwładności; promień toczny", "Policzyć siłę oporów ruchu i moc potrzebną przy danej prędkości", [POW-01]]
  MRP-02: [E3, II stopień, wysoki, "Współczynnik przyczepności, hamowanie pojazdu dwuosiowego, rozkład sił hamowania", "Policzyć reakcje osi przy hamowaniu, maksymalne opóźnienie i drogę hamowania", [MRP-01]]
  MRP-03: [E3, II stopień, wysoki, "Hamowanie przednią i tylną osią, na wzniesieniu i spadku", "Porównać opóźnienie przy hamowaniu jedną osią i na pochyłości", [MRP-02]]
  MRP-04: [E3, II stopień, wysoki, "Ruch po łuku bez znoszenia i ze znoszeniem bocznym opon; pod- i nadsterowność", "Policzyć prędkość graniczną poślizgu i przewrócenia na łuku, gradient podsterowności", [MRP-02]]
  MRP-05: [E3, II stopień, sredni, "Pomiary: siły i drogi hamowania, opór toczenia i powietrza (wybieg)", "Wyznaczyć współczynniki oporu z próby wybiegu", [MRP-01, PEA-04]]

  # --- PPS: Projektowanie pojazdów samochodowych (Z2, MBMP) ---
  PPS-01: [E2, II stopień, sredni, "Struktura pojazdu, wymagania; teoria ruchu, mechanika koła ogumionego", "Opisać poślizg i znoszenie opony, policzyć opór toczenia", [MRP-01]]
  PPS-02: [E3, II stopień, wysoki, "Charakterystyka trakcyjna pojazdu i dobór przełożeń skrzyni i przekładni głównej", "Narysować charakterystykę siły napędowej, dobrać przełożenia z warunku ruszania i prędkości maksymalnej", [PPS-01]]
  PPS-03: [E3, II stopień, wysoki, "Sprzęgła cierne: moment przenoszony, nacisk, mechanizm sterowania", "Policzyć moment sprzęgła ciernego i siłę na pedale", [PPS-02, POW-11]]
  PPS-04: [E3, II stopień, sredni, "Skrzynki biegów: rodzaje, synchronizatory, przekładnie automatyczne i bezstopniowe", "Porównać rodzaje skrzyń biegów i opisać działanie synchronizatora", [PPS-02]]
  PPS-05: [E3, II stopień, sredni, "Przekładnie główne i mechanizmy różnicowe (stożkowe, Torsen, rozdział momentu)", "Policzyć prędkości kół przy pracy mechanizmu różnicowego na łuku", [PPS-02]]
  PPS-06: [E3, II stopień, sredni, "Wały napędowe, przeguby, półosie: obliczenia wytrzymałościowe", "Policzyć półoś na skręcanie i zginanie dla przypadku maksymalnej siły napędowej i hamowania", [PPS-02, MMA-07]]

  # --- TRI: Tribologia (Z2, MBMP, egzamin) ---
  TRI-01: [E2, II stopień, wysoki, "Tarcie: prawa Amontonsa–Coulomba, tarcie suche, rzeczywista powierzchnia styku, temperatura w kontakcie", "Policzyć siłę tarcia i moc tarcia, opisać rolę chropowatości", [POW-01]]
  TRI-02: [E3, II stopień, wysoki, "Mechanizmy zużycia: adhezyjne, ścierne, zmęczeniowe, korozyjne; prawo Archarda", "Policzyć objętość zużycia z prawa Archarda", [TRI-01]]
  TRI-03: [E3, II stopień, wysoki, "Smarowanie: krzywa Stribecka, smarowanie hydrodynamiczne, lepkość olejów", "Rozróżnić reżimy smarowania na krzywej Stribecka, policzyć liczbę Sommerfelda", [TRI-01, POW-06]]
  TRI-04: [E3, II stopień, wysoki, "Łożyska ślizgowe poprzeczne i wzdłużne: obliczenia wg norm", "Policzyć minimalną grubość filmu olejowego i nośność łożyska", [TRI-03]]
  TRI-05: [E3, II stopień, sredni, "Łożyska toczne: trwałość, diagnostyka drganiowa", "Policzyć trwałość L10h łożyska i częstotliwości charakterystyczne uszkodzeń", [POW-11]]
  TRI-06: [E3, II stopień, niski, "Ekologiczne aspekty węzłów tarcia: materiały niekonwencjonalne, biodegradowalne smary, emisja cząstek", "Opisać kierunki rozwoju węzłów łożyskowych przyjaznych środowisku", [TRI-02]]

  # --- PUH: Projektowanie układów hydraulicznych (Z2, MBMP) ---
  PUH-01: [E2, II stopień, wysoki, "Sprawność energetyczna układu i obliczenia cieplne, dobór zbiornika i chłodnicy", "Policzyć straty mocy, przyrost temperatury oleju i wymaganą moc chłodnicy", [POW-12]]
  PUH-02: [E3, II stopień, sredni, "Zasilacze i agregaty hydrauliczne, dokumentacja projektu", "Dobrać pompę, silnik i zbiornik do agregatu", [PUH-01]]
  PUH-03: [E3, II stopień, wysoki, "Akumulatory hydrauliczne: dobór, przemiany gazu", "Policzyć objętość akumulatora z przemiany izotermicznej lub adiabatycznej", [PUH-01, POW-05]]
  PUH-04: [E3, II stopień, sredni, "Zawory proporcjonalne i serwozawory, ich dobór", "Policzyć przepływ przez zawór z charakterystyki i spadku ciśnienia", [POW-12]]
  PUH-05: [E3, II stopień, sredni, "Układy Load Sensing i układy z odzyskiem mocy", "Opisać działanie układu LS i porównać straty z układem stałociśnieniowym", [PUH-04]]

  # --- MEM: Metody eksperymentalne w mechanice (Z2, MBMP) ---
  MEM-01: [E2, II stopień, sredni, "Tensometria: mostek Wheatstone'a, pomiar odkształceń, naprężeń i momentu", "Policzyć odkształcenie z napięcia mostka i stałej tensometru", [MMA-03]]
  MEM-02: [E3, II stopień, sredni, "Termografia i cyfrowa korelacja obrazu (DIC)", "Opisać zasadę DIC i termografii oraz ich ograniczenia", [MEM-01]]
  MEM-03: [E3, II stopień, sredni, "Pomiar siły i przemieszczenia, wzorcowanie, niepewność wyników", "Ułożyć budżet niepewności pomiaru siły", [PEA-03]]
  MEM-04: [E3, II stopień, sredni, "Badania tarcia ślizgowego: temperatura, emisja cząstek, drgania", "Opisać stanowisko pin-on-disc i interpretować wyniki", [TRI-01]]
  MEM-05: [E3, II stopień, niski, "Indentacja, naprężenia własne, analiza Williamsona–Halla, dyslokacje", "Wyznaczyć twardość i moduł z krzywej indentacji (Oliver–Pharr), opisać metodę Williamsona–Halla", [POW-09]]

  # --- OCP: Modelowanie procesów obróbki cieplnej i plastycznej (Z2, TMSP, egzamin) ---
  OCP-01: [E2, II stopień, wysoki, "Obróbka cieplno-chemiczna: nawęglanie, azotowanie (konwencjonalne i jonowe), dyfuzja", "Oszacować głębokość warstwy z prawa dyfuzji (x ≈ √(Dt)) i dobrać proces", [POW-09, TCM-07]]
  OCP-02: [E3, II stopień, sredni, "Dyfuzyjne nasycanie metalami, wady obróbki cieplno-chemicznej", "Rozpoznać wady i ich przyczyny", [OCP-01]]
  OCP-03: [E3, II stopień, wysoki, "Podstawy obróbki plastycznej: odkształcenie plastyczne, umocnienie, naprężenie uplastyczniające", "Policzyć odkształcenie logarytmiczne i siłę z krzywej umocnienia", [MMA-03]]
  OCP-04: [E3, II stopień, wysoki, "Walcowanie, kucie swobodne i matrycowe, prasowanie", "Policzyć siłę kucia/spęczania i gniot przy walcowaniu", [OCP-03]]
  OCP-05: [E3, II stopień, sredni, "Ciągnienie i wyciskanie prętów, drutów i rur", "Policzyć współczynnik wydłużenia i siłę ciągnienia", [OCP-03]]
  OCP-06: [E3, II stopień, sredni, "Tłoczenie: cięcie, gięcie, wytłaczanie", "Policzyć siłę cięcia i współczynnik wytłaczania", [OCP-03]]

  # --- MSN: Modelowanie i analiza systemów narzędziowych (Z2, TMSP) ---
  MSN-01: [E2, II stopień, sredni, "Materiały ostrzy narzędzi, geometria ostrza", "Dobrać materiał ostrza (węglik, CBN, PCD, ceramika) do obrabianego materiału", [POW-10]]
  MSN-02: [E3, II stopień, wysoki, "Siły skrawania: właściwy opór skrawania, model Atkinsa, kąt ścinania (Merchant)", "Policzyć siłę i moc skrawania z właściwego oporu, kąt ścinania z modelu Merchanta", [MSN-01]]
  MSN-03: [E3, II stopień, wysoki, "Zużycie ostrza i okres trwałości (równanie Taylora), ekonomiczność skrawania", "Policzyć trwałość z równania Taylora i ekonomiczną prędkość skrawania", [MSN-01]]
  MSN-04: [E3, II stopień, sredni, "Systemy narzędziowe (ISO, HSK, Capto), dobór narzędzi i płytek", "Odczytać oznaczenie płytki ISO i dobrać oprawkę", [MSN-01]]
  MSN-05: [E3, II stopień, sredni, "Drgania w skrawaniu, sztywność narzędzi smukłych, prędkości krytyczne", "Policzyć ugięcie i częstość własną wytaczaka jako belki wspornikowej", [MSN-02, POW-02]]

  # --- ZSP: Zaawansowane systemy pomiarowe (Z2, TMSP) ---
  ZSP-01: [E2, II stopień, sredni, "Współrzędnościowa technika pomiarowa: maszyny CMM, głowice stykowe i bezstykowe, ramiona", "Opisać budowę CMM i sposób określania dokładności (ISO 10360)", []]
  ZSP-02: [E3, II stopień, wysoki, "Tolerancje geometryczne (GPS): kształtu, kierunku, położenia; bazy", "Odczytać i zinterpretować oznaczenie tolerancji geometrycznej z bazami", [POW-11]]
  ZSP-03: [E3, II stopień, sredni, "Struktura geometryczna powierzchni: parametry Ra, Rz, parametry przestrzenne", "Policzyć Ra z profilu i rozróżnić parametry 2D i 3D", []]
  ZSP-04: [E3, II stopień, wysoki, "Ocena systemu pomiarowego: błędy systematyczne i przypadkowe, zdolność systemu (MSA, R&R)", "Policzyć wskaźnik zdolności systemu pomiarowego i niepewność", [PEA-02]]
  ZSP-05: [E3, II stopień, niski, "Pomiary masy: budowa wag i dobra praktyka laboratoryjna", "Opisać źródła błędów ważenia", []]

  # --- MAP: Modelowanie i automatyzacja procesów technologicznych (Z2, TMSP) ---
  MAP-01: [E2, II stopień, sredni, "Model symulacyjny systemu wytwarzania, formy zautomatyzowanej produkcji, elastyczność", "Opisać obiekty modelu symulacyjnego i miary efektywności", [ZSW-01]]
  MAP-02: [E3, II stopień, sredni, "Procesy stochastyczne w symulacji: rozkłady czasów, kolejki", "Policzyć średnią długość kolejki i czas oczekiwania dla systemu M/M/1", [POW-08]]
  MAP-03: [E3, II stopień, sredni, "Automatyzacja obróbki skrawaniem", "Opisać elementy automatyzacji obróbki (wymiana narzędzi, palet, nadzór)", [ZSW-02]]
  MAP-04: [E3, II stopień, sredni, "Optymalizacja, dekompozycja i symulacja modelu struktury wytwarzania", "Porównać warianty struktury systemu na podstawie wyników symulacji", [MAP-01, MAP-02]]

  # --- OSW: Oprzyrządowanie systemów wytwarzania (Z2, TMSP) ---
  OSW-01: [E2, II stopień, sredni, "Ustalenie przedmiotu w uchwycie: reguła 3-2-1, bazy, błędy ustalenia", "Policzyć błąd ustalenia dla wałka w pryzmie", [POW-11]]
  OSW-02: [E3, II stopień, sredni, "Zamocowanie przedmiotu: siły mocowania, elementy mocujące", "Policzyć wymaganą siłę mocowania z sił skrawania i tarcia", [OSW-01, MSN-02]]
  OSW-03: [E3, II stopień, sredni, "Uchwyty tokarskie, wiertarskie, modułowe, narzędziowe; zasady projektowania", "Zaprojektować koncepcję uchwytu obróbkowego dla operacji", [OSW-02]]
  OSW-04: [E3, II stopień, niski, "Oprzyrządowanie montażowe, transportowe i robotów, koszty oprzyrządowania", "Ocenić opłacalność uchwytu specjalnego wobec uniwersalnego", [OSW-03]]

  # --- ZMS: Zaawansowane metody spajania (Z2, TMSP i IDE) ---
  ZMS-01: [E2, II stopień, sredni, "Klasyfikacja procesów spawalniczych, energia liniowa spawania", "Policzyć energię liniową spawania i opisać jej wpływ na strefę wpływu ciepła", [POW-09]]
  ZMS-02: [E3, II stopień, sredni, "Spawanie wiązkami: laserowe, plazmowe, elektronowe, hybrydowe", "Porównać metody pod kątem gęstości mocy, głębokości wtopienia i zastosowań", [ZMS-01]]
  ZMS-03: [E3, II stopień, sredni, "Spajanie w stanie stałym (FSW, zgrzewanie tarciowe, dyfuzyjne), lutowanie próżniowe", "Opisać zasadę FSW i zgrzewania tarciowego", [ZMS-01]]
  ZMS-04: [E3, II stopień, niski, "Odmiany wydajnościowe: spawanie orbitalne, z głębokim przetopieniem, tandem; TIG, FCAW i gazy osłonowe", "Dobrać metodę i gaz osłonowy do materiału i grubości", [ZMS-01]]

  # --- HAM: Hybrydowe i addytywne metody wytwarzania (Z2, TMSP i IDE, brak karty) ---
  HAM-01: [E3, II stopień, sredni, "Przegląd metod addytywnych (ISO/ASTM 52900) i obróbki hybrydowej", "Wymienić 7 kategorii procesów addytywnych i podać przykład każdej", [], "brak karty w katalogu; temat ogólny, do zastąpienia tematami z karty"]

  # --- MNC: Modelowanie numeryczne procesów cieplno-przepływowych (Z2, TCP i IDE, egzamin) ---
  MNC-01: [E2, II stopień, wysoki, "Obiegi termodynamiczne i ich modelowanie numeryczne (również z OZE)", "Policzyć obieg Rankine'a i Braytona i zbudować ich model w programie", [POW-05]]
  MNC-02: [E3, II stopień, wysoki, "Bilanse i równania konstytutywne w zagadnieniach cieplno-przepływowych, warunki brzegowe", "Zapisać równania zachowania z warunkami brzegowymi dla przepływu z wymianą ciepła", [MMN-01, TCM-02]]
  MNC-03: [E3, II stopień, wysoki, "Metoda objętości skończonych (MOS): dyskretyzacja, schematy (upwind, centralny), liczba Pecleta", "Zdyskretyzować równanie adwekcji–dyfuzji 1D i ocenić stabilność schematu", [MNC-02, MMN-02]]
  MNC-04: [E3, II stopień, sredni, "Kody CFD i MES w praktyce, regulacja i sterowanie wymienników ciepła", "Ustawić symulację przepływu w wymienniku i ocenić wyniki", [MNC-03, MMN-04]]

  # --- WKL: Projektowanie systemów wentylacyjno-klimatyzacyjnych (Z2, TCP, egzamin) ---
  WKL-01: [E2, II stopień, wysoki, "Powietrze wilgotne: wykres Molliera (i–x), wilgotność, entalpia", "Odczytać i policzyć przemiany powietrza wilgotnego (grzanie, chłodzenie, mieszanie, nawilżanie)", [POW-05]]
  WKL-02: [E3, II stopień, wysoki, "Strumienie powietrza nawiewanego i wywiewanego, ochrona strefy pracy przed zanieczyszczeniami", "Policzyć strumień wentylacji z bilansu zanieczyszczeń i krotność wymian", [WKL-01]]
  WKL-03: [E3, II stopień, wysoki, "Obciążenie cieplne obiektu: zyski i straty ciepła", "Policzyć zyski ciepła i wymagany strumień powietrza nawiewanego", [WKL-01, TCM-04]]
  WKL-04: [E3, II stopień, sredni, "Projektowanie sieci przewodów i dobór urządzeń (wentylatory)", "Policzyć spadek ciśnienia w sieci i dobrać wentylator", [WKL-02, POW-06]]
  WKL-05: [E3, II stopień, sredni, "Klimatyzacja komfortu i przemysłowa, odzysk ciepła i wilgoci, zapotrzebowanie energii", "Policzyć sprawność odzysku ciepła i oszczędność energii", [WKL-03]]

  # --- MWR: Projektowanie maszyn wirnikowych (Z2, TCP) ---
  MWR-01: [E2, II stopień, wysoki, "Klasyfikacja maszyn wirnikowych, równanie Eulera, trójkąty prędkości", "Policzyć pracę jednostkową stopnia z trójkątów prędkości", [POW-06, POW-05]]
  MWR-02: [E3, II stopień, sredni, "Turbiny parowe i gazowe, pompy, sprężarki, wentylatory, turbiny wiatrowe: budowa i praca", "Porównać charakterystyki i policzyć moc pompy i wentylatora", [MWR-01]]
  MWR-03: [E3, II stopień, wysoki, "Wytrzymałość wirników i łopatek: siły odśrodkowe, mocowania", "Policzyć naprężenia od sił odśrodkowych w łopatce i tarczy", [MMA-07]]
  MWR-04: [E3, II stopień, sredni, "Dynamika wirników: prędkości krytyczne, drgania łopatek", "Policzyć pierwszą prędkość krytyczną wirnika Jeffcotta", [MWR-03, MMN-05]]
  MWR-05: [E3, II stopień, niski, "Łożyska, korpusy, dławnice, metody numeryczne w projektowaniu", "Opisać rolę dławnic labiryntowych i łożysk oporowych", [MWR-02]]

  # --- SSS: Projektowanie siłowni z silnikami spalinowymi (Z2, TCP) ---
  SSS-01: [E2, II stopień, sredni, "Silniki tłokowe średniej i dużej mocy: parametry, wskaźniki, charakterystyki", "Policzyć moc, jednostkowe zużycie paliwa i sprawność ogólną silnika", [POW-05]]
  SSS-02: [E3, II stopień, sredni, "Bilans cieplny siłowni, współpraca silnika z odbiornikiem, układy napędowe", "Ułożyć bilans cieplny (Sankey) i dobrać silnik do odbiornika", [SSS-01]]
  SSS-03: [E3, II stopień, sredni, "Instalacje siłowni: chłodzenie, paliwo, smarowanie, sprężone powietrze, oczyszczanie spalin", "Narysować schemat instalacji i opisać jej elementy", [SSS-02]]
  SSS-04: [E3, II stopień, sredni, "Kogeneracja: dobór modułów, kotłów, zasobnika, ekonomika pracy elektrociepłowni", "Policzyć przychody i koszty godzinowe modułu kogeneracyjnego przy cenach z giełdy", [SSS-02]]
  SSS-05: [E3, II stopień, niski, "Drgania i hałas od maszyn tłokowych", "Opisać źródła drgań i sposoby ich redukcji", [SSS-01]]

  # --- CHL: Nowoczesne technologie w chłodnictwie (Z2, TCP) ---
  CHL-01: [E2, II stopień, wysoki, "Obieg sprężarkowy na wykresie log p–h, COP", "Policzyć wydajność chłodniczą i COP z entalpii punktów obiegu", [POW-05]]
  CHL-02: [E3, II stopień, sredni, "Czynniki chłodnicze: przepisy F-gaz, GWP, CO2 (R744) i obieg transkrytyczny", "Porównać czynniki pod kątem GWP i opisać obieg transkrytyczny CO2", [CHL-01]]
  CHL-03: [E3, II stopień, sredni, "Urządzenia absorpcyjne, adsorpcyjne, termoelektryczne i gazowe", "Opisać zasadę działania i porównać COP", [CHL-01]]
  CHL-04: [E3, II stopień, niski, "Odzysk ciepła, automatyka, nowoczesne sprężarki i wymienniki", "Policzyć ciepło możliwe do odzyskania ze skraplacza", [CHL-01, TCM-06]]

  # --- APS: Aparatura procesowa w ochronie środowiska (Z2, TCP) ---
  APS-01: [E2, II stopień, niski, "Zanieczyszczenia środowiska: klasyfikacja, procesy jednostkowe", "Sklasyfikować zanieczyszczenia i dobrać proces ich usuwania", []]
  APS-02: [E3, II stopień, sredni, "Odpylanie i oczyszczanie gazów: cyklony, filtry, elektrofiltry, absorpcja", "Policzyć skuteczność odpylania i dobrać cyklon", [POW-06]]
  APS-03: [E3, II stopień, niski, "Oczyszczanie ścieków i obróbka osadów: procesy i urządzenia", "Opisać ciąg technologiczny oczyszczalni", [APS-01]]

  # --- PBA: Pracownia badawcza (Z2, TCP) ---
  PBA-01: [E3, II stopień, niski, "Zasady prowadzenia prac badawczych, opracowanie i prezentacja wyników", "Przygotować plan badań i raport z wynikami", [PEA-01]]

  # --- CAE: CAE in design calculations (Z2, IDE) ---
  CAE-01: [E2, II stopień, sredni, "Analiza statyczna MES w CAD i ANSYS, porównanie wyników", "Przenieść model z CAD do ANSYS i porównać wyniki", [MBM-05]]
  CAE-02: [E3, II stopień, sredni, "Geometria i modele powłokowe w Design Modeler, symetria i cykliczność", "Zbudować model powłokowy i wykorzystać symetrię", [CAE-01]]
  CAE-03: [E3, II stopień, wysoki, "Analiza modalna i analiza dynamiczna (transient)", "Interpretować postacie i częstości własne", [CAE-01, MMN-05]]
  CAE-04: [E3, II stopień, sredni, "Problemy kontaktowe, osobliwości naprężeń (stress singularity), typowe błędy analiz", "Rozpoznać osobliwość naprężeń i nie interpretować jej jako wyniku", [CAE-01]]

  # --- FFM: Fluid-flow machinery (Z2, IDE) ---
  FFM-01: [E2, II stopień, wysoki, "Obiegi siłowni parowych i gazowych, główne elementy siłowni turbinowych", "Policzyć sprawność obiegu Rankine'a i Braytona", [POW-05]]
  FFM-02: [E3, II stopień, wysoki, "Teoria stopnia turbinowego: trójkąty prędkości, stopień akcyjny i reakcyjny, stopień reakcyjności", "Policzyć pracę i sprawność obwodową stopnia", [FFM-01, POW-06]]
  FFM-03: [E3, II stopień, sredni, "Część przepływowa turbin: dysze, kanały łopatkowe, przepływ krytyczny", "Policzyć prędkość wypływu z dyszy i ciśnienie krytyczne", [FFM-02]]

  # --- AEI: Advanced design of energy installations (Z2, IDE) ---
  AEI-01: [E2, II stopień, sredni, "Kocioł: schemat, bilans masowy, elementy, typy kotłów", "Narysować schemat kotła i ułożyć bilans masy", [POW-05]]
  AEI-02: [E3, II stopień, wysoki, "Spalanie: zapotrzebowanie powietrza, bilans spalin, komora spalania", "Policzyć teoretyczne zapotrzebowanie powietrza i ilość spalin z składu paliwa", [AEI-01]]
  AEI-03: [E3, II stopień, wysoki, "Sprawność kotła i straty ciepła (metoda bezpośrednia i pośrednia)", "Policzyć sprawność kotła metodą strat", [AEI-02]]
  AEI-04: [E3, II stopień, sredni, "Wymiana ciepła na powierzchniach konwekcyjnych i grodziowych, urządzenia pomocnicze", "Policzyć powierzchnię podgrzewacza wody", [AEI-03, TCM-06]]

  # --- CAP: Computer aided process planning (Z2, IDE, egzamin) ---
  CAP-01: [E2, II stopień, sredni, "CAPP w systemie CIM, metody wariantowe i generacyjne", "Porównać metodę wariantową i generacyjną", [ZSW-01]]
  CAP-02: [E3, II stopień, wysoki, "Klasyfikacja i kodowanie, technologia grupowa, analiza klasterowa (ROC, Jaccard)", "Policzyć współczynnik podobieństwa Jaccarda i pogrupować maszyny", [ZSW-03]]
  CAP-03: [E3, II stopień, sredni, "Features (TOE), planowanie sekwencji ustawień i operacji, norma czasu", "Ułożyć sekwencję operacji i policzyć normę czasu", [CAP-01, POW-10]]
  CAP-04: [E3, II stopień, sredni, "Inżynieria współbieżna i DFMA, wielokryterialny dobór obrabiarek (AHP)", "Policzyć wagi kryteriów metodą AHP dla macierzy 3×3", [CAP-01]]
```

## Kolejność nauki (skrót)

1. **Przed lutym 2027 (E0):** cały blok POW, w kolejności: statyka i wytrzymałość, matematyka, termodynamika, mechanika płynów, wymiana ciepła, statystyka.
2. **Semestr 1 (E1):** najpierw przedmioty z egzaminem i obliczeniami (Transport ciepła i masy, Modelowanie w budowie maszyn), równolegle Mechanika materiałów i Planowanie eksperymentu, potem Modelowanie numeryczne, Robotyka, Zintegrowane systemy wytwarzania, Zaawansowane materiały, na końcu Pozatechniczne aspekty.
3. **Wakacje 2027 (E2):** pierwsze tematy przedmiotów swojej specjalności.
4. **Semestr 2 (E3):** reszta tematów specjalności, egzaminy najpierw.

## Liczby

- Przedmiotów z tematami: 33 (plus blok POW). Tematów: 168.
- Powtórka POW: 13 tematów. Semestr 1 wspólny: 9 przedmiotów, 51 tematów.
- Semestr 2 (przedmioty / tematy): MBMP 6 / 33, TMSP 7 / 29, TCP 7 / 27, IDE 7 / 24 (4 przedmioty własne, 3 wspólne z TMSP lub TCP).
- Jedna osoba uczy się więc około 64 + 24…33 = 88–97 tematów.
