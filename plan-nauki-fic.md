# Plan nauki: Finanse i controlling, UJ, II stopień, stacjonarne (cykl 2026/27)

Specyfikacja danych dla aplikacji `web/index.html`. Tabele z tego pliku czyta skrypt `narzedzia/buduj.py` i wstawia je do aplikacji, więc poprawki wpisuj tutaj, a potem uruchom skrypt.

## Źródło

- Program studiów: Sylabus UJ, kierunek **Finanse i controlling**, Wydział Zarządzania i Komunikacji Społecznej, drugiego stopnia, stacjonarne, profil ogólnoakademicki, 4 semestry, tytuł magistra, cykl 2026/27: <https://sylabus.uj.edu.pl/pl/9/1/3/9/175>
- Treść tematów pochodzi z „Treści programowych” w kartach opisu przedmiotów (sylabusach) w tym serwisie. Każdy przedmiot ma podany kod przedmiotu i link do karty: `https://sylabus.uj.edu.pl/pl/document/<karta>.html`.
- Karty pobrano 11.12.2026. Wszystkie 40 przedmiotów z programu ma kartę.

## Założenia

1. **Terminy.** Z1 = semestr zimowy 2026/27 (teraz), L1 = letni 2026/27, Z2 = zimowy 2027/28, L2 = letni 2027/28. Daty sesji w harmonogramie są orientacyjne (początek sesji): 31.01.2027, 13.06.2027, 30.01.2028, 11.06.2028. Można je zmienić w aplikacji, gdy uczelnia poda kalendarz.
2. **Etapy nauki.** E1 = do sesji zimowej 2027 (Z1), E2 = do sesji letniej 2027 (L1), E3 = do sesji zimowej 2028 (Z2), E4 = do sesji letniej 2028 (L2).
3. **Przedmiot PDS (powtórka z I stopnia) nie pochodzi z programu.** To moja propozycja tematów, które karty zakładają milcząco (procent składany, bilans, statystyka opisowa, prawdopodobieństwo, pochodna, popyt i elastyczność).
4. **Poziom** to moja ocena, nie zapis z kart: `podstawy` (materiał szkolny lub pierwszy rok), `studia I st.` (typowy licencjat ekonomiczny), `studia II st.` (nowe, trudniejsze treści).
5. **Priorytet** to też moja ocena: `wysoki` dla przedmiotów kończących się egzaminem z obliczeniami oraz dla rdzenia kierunku (rachunkowość zarządcza, controlling, analiza finansowa, statystyka), `sredni` dla egzaminów teoretycznych, `niski` dla zaliczeń projektowych i tematów pobocznych.
6. **Zależności** (`zalezy_od`) wynikają z logiki materiału, nie z kart. Karty prawie nigdy nie podają wymagań wstępnych (wyjątek: Controlling strategiczny wymaga „teorii zarządzania, podstaw zarządzania, podstaw matematyki”).
7. **Fakultety.** W semestrach 2–4 jest grupa zajęć fakultatywnych. Z sumy ECTS przedmiotów obowiązkowych wynika, że trzeba z niej wybrać około 4 ECTS w semestrze 2, 7 ECTS w semestrze 3 i 4 ECTS w semestrze 4 (do 30 ECTS w semestrze). To wyliczenie, nie zapis z programu; sprawdź w USOS. Aplikacja pozwala zaznaczyć wybrane fakultety; na start zaznaczone są te najbliższe finansom i controllingowi.
8. **Lektorat.** Student wybiera Business English B2+ albo C1+ (te same treści, inny poziom). W planie to jeden przedmiot ANG; zaliczenie po semestrze 1, egzamin po semestrze 2.
9. **BHK** (4 h, 0 ECTS) pominięte.
10. Godziny nauki na temat w harmonogramie: `studia II st.` 14 h, `studia I st.` 11 h, `podstawy` 7 h, razy priorytet (wysoki 1,3, średni 1, niski 0,7).

## Przedmioty

| skrot | przedmiot | termin | rodzaj | ects | godziny | zaliczenie | forma_sprawdzianu | kod | karta |
|---|---|---|---|---|---|---|---|---|---|
| PDS | Powtórka z I stopnia (propozycja, spoza programu) | Z1 | wlasne | 0 | 0 | — | samodzielnie | — | — |
| SM | Statystyka matematyczna | Z1 | obowiazkowy | 4 | 30 (W 15, Ć 15) | egzamin | egzamin: test 10 pytań jednokrotnego wyboru, za błędną −½ pkt, zaliczenie od 4 pkt; ćwiczenia: test 10 pytań, po 2 poprawne z 4, od 5 pkt | UJ.WZFICS.21.03864.26 | 7be16493-a1b2-48df-87c4-4a7f3930bdda |
| RZ | Rachunkowość zarządcza | Z1 | obowiazkowy | 4 | 30 (W 15, Ć 15) | egzamin | egzamin: test jedno- lub wielokrotnego wyboru, od 51%; wcześniej zaliczenie ćwiczeń (test z zadań, od 51%) | UJ.WZFICS.21.03894.26 | 2eddff0f-610c-41d5-b11e-0bf5f3e581b1 |
| CS | Controlling strategiczny | Z1 | obowiazkowy | 3 | 20 (K 20) | zaliczenie na ocenę | projekt, kazus, prezentacja: studia przypadków i pytania teoretyczne | UJ.WZFICS.21.03917.26 | d7821a3a-41fa-4f96-95e4-6c1d7cec22b3 |
| KZM | Koncepcje zarządzania | Z1 | obowiazkowy | 4 | 30 (W 30) | egzamin | test jednokrotnego wyboru, od 50% + 1 pkt | UJ.WZFICS.21.03915.26 | 37c70f42-1511-4f65-b69f-470f4ea26bbd |
| MM | Marketing międzynarodowy | Z1 | obowiazkowy | 4 | 30 (K 30) | egzamin | projekt z prezentacją; egzamin: 3 pytania otwarte, od 50% + 1 pkt | UJ.WZFICS.21.00656.26 | 4860f9ed-6d77-4254-8bb5-bd89636d7e87 |
| MBN | Metodyka badań naukowych II | Z1 | obowiazkowy | 3 | 30 (K 30) | egzamin | grupowy projekt badawczy w formie artykułu; jeśli niezaliczony: test 48 pytań, od 60% | UJ.WZFICS.21.18747.26 | 0f1d0d35-8da9-4ffc-a09d-a44d4a93fed8 |
| UBZ | Ubezpieczenia | Z1 | obowiazkowy | 4 | 30 (K 30) | egzamin | projekt (panel dyskusyjny); bez projektu egzamin | UJ.WZFICS.21.03895.26 | f0ce54f4-cc9a-4417-a6d9-fff00fb10063 |
| ZS2 | Zarządzanie strategiczne II | Z1 | obowiazkowy | 4 | 30 (W 15, Ć 15) | egzamin | egzamin pisemny, od 52%; ćwiczenia: zadania i projekty | UJ.WZFICS.21.03916.26 | d49c3789-5d84-4b02-ada9-d71c5d7eb44f |
| ANG | Business English B2+ / C1+ (lektorat) | Z1 | obowiazkowy | 4 | 60 (Lek 30 + 30) | egzamin | semestr 1: zaliczenie na ocenę (od 60% punktów); semestr 2: egzamin pisemny i ustny | UJ.WZFICS.23.13221.26 | bb494730-b0f3-40b3-a671-504ba1e72a1c |
| BO | Badania operacyjne | L1 | obowiazkowy | 4 | 30 (W 15, Ć 15) | egzamin | ćwiczenia: projekt grupowy lub kolokwium; potem egzamin pisemny | UJ.WZFICS.22.03921.26 | 2ac720f1-36d4-480f-a0c7-f9af22e25b7e |
| ETH | Ethics in Management | L1 | obowiazkowy | 5 | 30 (W 30) | egzamin | nieobowiązkowe testy na wykładach albo egzamin; pytania otwarte, wyboru, dopasowania; od 50% | UJ.WZFICS.22.02350.26 | ddb4b5e3-bfae-494c-832f-bc847f6698fc |
| LOG | Logistyka | L1 | obowiazkowy | 4 | 30 (K 30) | egzamin | test 20 pytań jednokrotnego wyboru, od 11 pkt | UJ.WZFICS.22.03922.26 | 82fed7ad-36e2-4dc5-bb64-c337a2b08a3b |
| MAK | Makroekonomia II | L1 | obowiazkowy | 4 | 30 (W 15, Ć 15) | egzamin | dopuszczenie: zaliczone ćwiczenia, opracowanie 5 bloków (min. 7000 wyrazów), 3 aktywności; potem egzamin pisemny | UJ.WZFICS.22.03918.26 | ec84e28a-5b7e-4c68-ab99-599fadc589e2 |
| SEM | Seminarium magisterskie | L1 | obowiazkowy | 20 | 90 (S 30 × 3) | zaliczenie | sem. 2: konspekt pracy i założenia rozdziału; sem. 3: kolejne rozdziały; sem. 4: złożenie pracy | UJ.WZFICS.2E.14330.26 | 3cd0d28e-7db1-42b2-8e02-1082f16c7417 |
| ZPR | Zarządzanie procesami | L1 | obowiazkowy | 4 | 30 (W 30) | egzamin | test: 3,0 od 51%; 4,0 dodatkowo esej; 5,0 dodatkowo projekt analizy procesów | UJ.WZFICS.22.03920.26 | 59ab98c1-7287-4c5d-ae30-496db963ef1b |
| INR | Instytucje rynkowe | L1 | fakultatywny | 3 | 30 (W 30) | egzamin | projekt grupowy z prezentacją, od 60% | UJ.WZFICS.22.03924.26 | 68bac0d6-952c-4239-8cbf-33a80802901f |
| IE | Integracja europejska | L1 | fakultatywny | 2 | 20 (W 20) | zaliczenie na ocenę | 5 pytań otwartych, od 60% | UJ.WZFICS.22.03923.26 | 43333846-c33e-4a97-b68f-0dbdd2348279 |
| RKP | Rynki kapitałowe i pieniężne | L1 | fakultatywny | 3 | 30 (W 30) | egzamin | egzamin pisemny: 5 pytań otwartych | UJ.WZFICS.22.12655.26 | 1e20ff5a-00b7-44dc-9791-bae35aee6c25 |
| SF | Sprawozdawczość finansowa | L1 | fakultatywny | 3 | 30 (K 30) | egzamin | raport z analizy sprawozdań wybranej firmy, od 51% | UJ.WZFICS.22.03925.26 | bdcaa1eb-b08c-453d-ab46-ce4383327478 |
| CO | Controlling operacyjny | Z2 | obowiazkowy | 3 | 30 (W 30) | zaliczenie na ocenę | projekt, kazus, prezentacja: studia przypadków | UJ.WZFICS.24.03930.26 | 4c0a49b4-1f2c-47bd-ab56-48bbf2838f3d |
| DEP | Diagnoza ekonomiczna przedsiębiorstwa | Z2 | obowiazkowy | 3 | 30 (W 30) | egzamin | projekt diagnozy wybranej firmy z obroną albo egzamin: 2 wylosowane pytania, oba na ocenę pozytywną | UJ.WZFICS.24.03929.26 | d809bd6f-a6e6-48ae-843d-167f991b7dd0 |
| DO | Doradztwo organizacyjne | Z2 | obowiazkowy | 4 | 30 (W 30) | egzamin | pytania otwarte, od 50% | UJ.WZFICS.24.03928.26 | 8d7a52d6-1d92-47a8-9f6e-ab8531a2d141 |
| PRZ | Przedsiębiorczość II | Z2 | obowiazkowy | 4 | 30 (W 30) | egzamin | egzamin końcowy i/lub projekt z prezentacją | UJ.WZFICS.24.03926.26 | ffc3a6d7-ce2a-4c54-b746-79864e9f9d31 |
| PSY | Psychologia w zarządzaniu | Z2 | obowiazkowy | 4 | 30 (W 30) | egzamin | obecność, aktywność, zadania i egzamin pisemny | UJ.WZFICS.24.03927.26 | 2ca95ecf-5013-4e88-80d3-f7bf7e0bf868 |
| ANR | Analiza rynku | Z2 | fakultatywny | 3 | 30 (K 30) | egzamin | projekt: analiza wybranego rynku z rekomendacjami | UJ.WZFICS.24.03933.26 | 7f88bd1e-4da2-4cd1-aec8-dff6db2daee7 |
| EKF | Ekonometria finansowa | Z2 | fakultatywny | 3 | 30 (W 20, Ć 10) | egzamin | egzamin: zadania i pytania otwarte, od 50%; ćwiczenia: projekt ekonometryczny | UJ.WZFICS.24.12656.26 | b4d9bf2e-058e-4745-b3ff-7a97a9e9d353 |
| POD | Elementy optymalizacji podatkowej | Z2 | fakultatywny | 3 | 30 (K 30) | egzamin | test zamknięty z przypadkami praktycznymi, od 50% | UJ.WZFICS.24.12657.26 | ae6eb431-bfd6-4e3e-9c7e-b4627018d10d |
| ISZ | Informatyczne systemy zarządzania | Z2 | fakultatywny | 2 | 15 (Ć 15) | zaliczenie na ocenę | kolokwium zaliczeniowe | UJ.WZFICS.24.03932.26 | 8530736d-39e6-4559-8cbf-8c968a8a290d |
| INN | Innowacje i polityka innowacji | Z2 | fakultatywny | 3 | 30 (K 30) | egzamin | test jednokrotnego wyboru od 60% i projekt grupowy z prezentacją | UJ.WZFICS.24.03934.26 | 0281d228-88c9-455a-b867-d4e70d917ff3 |
| CF | Controlling finansowy | L2 | obowiazkowy | 3 | 30 (K 30) | zaliczenie na ocenę | zaliczenie pisemne: analiza przypadku, od 51% | UJ.WZFICS.28.03937.26 | feb4f3ce-ff53-445d-bb73-627c92d0b5e5 |
| CP | Controlling personalny w przedsiębiorstwie | L2 | obowiazkowy | 3 | 30 (K 30) | zaliczenie na ocenę | projekty z narzędziami controllingu personalnego, prezentacja lub esej, analiza wskaźnikowa case study | UJ.WZFICS.28.12659.26 | 61b5c03f-ad41-4d88-833e-d355a2392bb7 |
| DZ | Doradztwo zawodowe i pośrednictwo pracy | L2 | obowiazkowy | 3 | 30 (K 30) | egzamin | projekt z prezentacją, od 60% | UJ.WZFICS.28.03936.26 | 02ab9dc0-f182-4ad9-bf2f-59dedb51f598 |
| KTZ | Kontrola zarządcza | L2 | obowiazkowy | 3 | 30 (K 30) | zaliczenie na ocenę | projekt z prezentacją, od 60% | UJ.WZFICS.28.03938.26 | 491773cc-13cd-4790-86ed-5d209a333e1e |
| PC | Prawo cywilne | L2 | obowiazkowy | 4 | 30 (W 30) | egzamin | test 30 pytań jedno- i wielokrotnego wyboru, od 50% + 1 pkt | UJ.WZFICS.28.00653.26 | 79ca5984-4c9f-4133-8342-53ab1bd76c15 |
| AUD | Audyt finansowy przedsiębiorstwa | L2 | fakultatywny | 3 | 30 (K 30) | egzamin | test zamknięty z przypadkami praktycznymi, od 50% | UJ.WZFICS.28.12658.26 | 04e78269-796e-4dd2-8a92-2f37e73c841f |
| KS | Komunikacja społeczna | L2 | fakultatywny | 2 | 20 (W 20) | egzamin | test 25 pytań wielokrotnego wyboru, od 51% | UJ.WZFICS.28.03941.26 | cac78f38-bfcf-4be6-86d3-e15683be2b6d |
| OKK | Ochrona konkurencji i konsumentów | L2 | fakultatywny | 2 | 15 (W 15) | zaliczenie na ocenę | test wyboru (4 odpowiedzi, jedna poprawna) | UJ.WZFICS.28.03940.26 | 07311fa5-8b6e-4240-aaec-b9e241ec2022 |
| ZO2 | Zachowania organizacyjne II | L2 | fakultatywny | 3 | 30 (W 30) | egzamin | test jednokrotnego wyboru, od 51% | UJ.WZFICS.28.18749.26 | dd6d014d-bd84-4f08-85eb-7f91343b86e2 |
| ZM | Zarządzanie międzynarodowe | L2 | fakultatywny | 3 | 30 (W 30) | egzamin | projekt zespołowy z prezentacją i test, od 50%; ocena = średnia | UJ.WZFICS.28.03870.26 | 96a7d65c-8af1-4e04-acfc-5e812d9d87b8 |

Fakultety zaznaczone na start: RKP, SF (sem. 2); EKF, POD, ISZ (sem. 3); AUD, OKK (sem. 4).

## Tematy

Kolumny: `id`, `etap`, `termin` (zwykle termin przedmiotu; inny tylko dla seminarium i lektoratu), `temat` (z treści programowych karty), `poziom`, `priorytet`, `umiec` (co konkretnie trzeba umieć; z tego powstają zadania i fiszki), `zalezy_od`.

### PDS · Powtórka z I stopnia (propozycja)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| PDS-01 | E1 | Z1 | Wartość pieniądza w czasie: procent prosty i składany, dyskontowanie, renta | studia I st. | wysoki | Liczyć FV i PV, wartość renty, stopę efektywną z nominalnej przy kapitalizacji m razy w roku | |
| PDS-02 | E1 | Z1 | Bilans i rachunek zysków i strat: budowa, warianty RZiS | studia I st. | wysoki | Rozróżniać aktywa trwałe i obrotowe, kapitał własny i zobowiązania; czytać RZiS w wariancie porównawczym i kalkulacyjnym; wskazać zysk brutto i netto | |
| PDS-03 | E1 | Z1 | Statystyka opisowa: średnia, mediana, wariancja, odchylenie standardowe, współczynnik zmienności | podstawy | wysoki | Liczyć miary położenia i zmienności z danych; interpretować współczynnik zmienności | |
| PDS-04 | E1 | Z1 | Rachunek prawdopodobieństwa: zdarzenia, prawdopodobieństwo warunkowe, niezależność | studia I st. | wysoki | Liczyć prawdopodobieństwo sumy, iloczynu, warunkowe; stosować wzór Bayesa w prostych przypadkach | |
| PDS-05 | E1 | Z1 | Funkcje i pochodna w ekonomii: funkcja liniowa, potęgowa, optimum | podstawy | sredni | Rozwiązywać układ dwóch równań liniowych; liczyć pochodną funkcji potęgowej; znaleźć maksimum funkcji jednej zmiennej | |
| PDS-06 | E1 | Z1 | Mikroekonomia: popyt, podaż, elastyczność, koszt krańcowy | studia I st. | sredni | Wyznaczać równowagę rynkową; liczyć i interpretować elastyczność cenową popytu; odróżniać koszt stały, zmienny i krańcowy | PDS-05 |

### SM · Statystyka matematyczna

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| SM-01 | E1 | Z1 | Zmienna losowa i jej rozkład, dystrybuanta, wartość oczekiwana i wariancja | studia I st. | wysoki | Liczyć E(X), D²(X) i odchylenie z tabeli rozkładu; odczytywać prawdopodobieństwa z dystrybuanty; stosować własności E i D² dla aX + b | PDS-04 |
| SM-02 | E1 | Z1 | Rozkłady dyskretne: dwumianowy i Poissona | studia I st. | wysoki | Liczyć P(X = k), E(X) i D²(X) w rozkładzie dwumianowym i Poissona; rozpoznawać, który rozkład pasuje do sytuacji | SM-01 |
| SM-03 | E1 | Z1 | Rozkłady ciągłe: normalny i standaryzacja, t-Studenta, chi-kwadrat, F; skośność i kurtoza | studia I st. | wysoki | Standaryzować zmienną normalną i odczytywać Φ(z); wiedzieć, kiedy używa się t, χ² i F; interpretować znak skośności i kurtozę nadwyżkową | SM-01 |
| SM-04 | E1 | Z1 | Estymacja punktowa: estymator, nieobciążoność, zgodność, efektywność, błąd standardowy | studia II st. | sredni | Wskazać estymator średniej, wariancji (z n − 1) i frakcji; liczyć błąd standardowy średniej; znać własności estymatorów | SM-03 |
| SM-05 | E1 | Z1 | Przedział ufności dla wartości oczekiwanej (σ znane i nieznane) | studia II st. | wysoki | Budować przedział z rozkładem normalnym i t-Studenta; interpretować poziom ufności; liczyć minimalną liczebność próby | SM-04 |
| SM-06 | E1 | Z1 | Przedział ufności dla wariancji i wskaźnika struktury | studia II st. | wysoki | Budować przedział dla frakcji (duża próba) i dla wariancji (rozkład χ²) | SM-05 |
| SM-07 | E1 | Z1 | Weryfikacja hipotez: H0 i H1, poziom istotności, błędy I i II rodzaju, obszar krytyczny, p-value | studia II st. | wysoki | Formułować hipotezy jedno- i dwustronne; podejmować decyzję przez obszar krytyczny i przez p-value; odróżniać błąd I i II rodzaju i moc testu | SM-05 |
| SM-08 | E1 | Z1 | Testy parametryczne dla jednej próby: wartość oczekiwana, wariancja, wskaźnik struktury | studia II st. | wysoki | Liczyć statystykę z lub t dla średniej, χ² dla wariancji i u dla frakcji; porównywać z wartością krytyczną | SM-07 |
| SM-09 | E1 | Z1 | Testy dla dwóch prób: dwie średnie, dwie wariancje (F), dwa wskaźniki struktury | studia II st. | wysoki | Liczyć statystykę dla różnicy średnich (duże próby), test F i test dla dwóch frakcji; dobierać test do danych | SM-08 |
| SM-10 | E1 | Z1 | Test serii (losowość próby) | studia II st. | sredni | Liczyć liczbę serii w ciągu, porównywać z wartościami krytycznymi; wiedzieć, co oznacza za mało i za dużo serii | SM-07 |
| SM-11 | E1 | Z1 | Testy zgodności: chi-kwadrat, Jarque-Bera, Shapiro-Wilka | studia II st. | wysoki | Liczyć statystykę χ² zgodności i JB ze skośności i kurtozy; dobierać liczbę stopni swobody; wiedzieć, że H0 to zgodność z rozkładem | SM-07 |
| SM-12 | E1 | Z1 | Testy nieparametryczne dla dwóch median (Manna-Whitneya, test mediany) | studia II st. | sredni | Wiedzieć, kiedy zamiast testu t używa się testu dla median; liczyć statystykę U z rang w małym przykładzie | SM-07 |
| SM-13 | E1 | Z1 | Regresja liniowa: MNK, ocena parametrów, R², test istotności parametru | studia II st. | wysoki | Liczyć b₁ i b₀ z sum; liczyć prognozę ŷ; interpretować R² i współczynnik kierunkowy; liczyć statystykę t = b / S(b) | SM-08, PDS-03 |

### RZ · Rachunkowość zarządcza

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| RZ-01 | E1 | Z1 | Rachunkowość zarządcza a finansowa; miejsce w systemie informacyjnym; typy problemów decyzyjnych | studia I st. | sredni | Wymienić różnice (odbiorca, regulacje, horyzont, szczegółowość); wskazać decyzje krótko- i długoterminowe | PDS-02 |
| RZ-02 | E1 | Z1 | Decyzyjne klasyfikacje kosztów: stałe, zmienne, bezpośrednie, pośrednie, istotne, obojętne, zapadłe, niezapadłe | studia I st. | wysoki | Przypisać koszt do kategorii; wskazać, które koszty są istotne dla danej decyzji, a które zapadłe | RZ-01 |
| RZ-03 | E1 | Z1 | Koszty w rachunkowości finansowej: koszt produktu i okresu, techniczny koszt wytworzenia, koszt własny sprzedaży | studia I st. | wysoki | Liczyć techniczny koszt wytworzenia i koszt własny sprzedaży; odróżniać koszty produktu od kosztów okresu | RZ-02 |
| RZ-04 | E1 | Z1 | Rachunek kosztów pełnych: kalkulacja kosztu jednostkowego, rozliczanie kosztów pośrednich | studia II st. | wysoki | Liczyć narzut kosztów pośrednich (klucz rozliczeniowy) i koszt jednostkowy; liczyć wynik przy wycenie zapasów kosztem pełnym | RZ-03 |
| RZ-05 | E1 | Z1 | Rachunek kosztów zmiennych i porównanie z rachunkiem kosztów pełnych | studia II st. | wysoki | Liczyć wynik w rachunku zmiennym; wyjaśnić różnicę wyników zmianą zapasu razy jednostkowy koszt stały | RZ-04 |
| RZ-06 | E1 | Z1 | Analiza kontrybucji (rachunek marż pokrycia) i decyzje krótkoterminowe | studia II st. | wysoki | Liczyć jednostkową marżę pokrycia i wskaźnik marży; ocenić zamówienie dodatkowe; ustalić kolejność produkcji przy wąskim gardle (marża na jednostkę ograniczenia) | RZ-05 |
| RZ-07 | E1 | Z1 | Rachunek kosztów działań (Activity Based Costing) | studia II st. | wysoki | Liczyć stawkę nośnika kosztów działania i koszt działań przypisany do produktu; wyjaśnić przewagę ABC nad kluczem jednolitym | RZ-04 |
| RZ-08 | E1 | Z1 | Rachunek kosztów docelowych (target costing) i zarządzanie kosztami | studia II st. | sredni | Liczyć koszt docelowy = cena docelowa − oczekiwany zysk i lukę kosztową; znać kaizen costing i rachunek cyklu życia | RZ-06 |
| RZ-09 | E1 | Z1 | Próg rentowności, analiza wrażliwości, margines bezpieczeństwa | studia II st. | wysoki | Liczyć próg ilościowy i wartościowy, wielkość sprzedaży dla zysku docelowego, margines bezpieczeństwa; sprawdzać wpływ zmiany ceny i kosztów | RZ-06 |
| RZ-10 | E1 | Z1 | Dźwignia operacyjna | studia II st. | wysoki | Liczyć stopień dźwigni operacyjnej (marża pokrycia / zysk operacyjny) i procentową zmianę zysku przy zmianie sprzedaży | RZ-09 |

### CS · Controlling strategiczny

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| CS-01 | E1 | Z1 | Controlling jako metoda zarządzania; controlling strategiczny a operacyjny; proces controllingu | studia II st. | sredni | Porównać controlling strategiczny i operacyjny (horyzont, cele, wielkości sterujące); opisać etapy procesu | |
| CS-02 | E1 | Z1 | Strategiczna karta wyników (BSC): cztery perspektywy, KPI, związki przyczynowo-skutkowe, mapa strategii | studia II st. | wysoki | Przypisać miernik do perspektywy; zbudować łańcuch przyczynowo-skutkowy od uczenia się do finansów; dobrać KPI do celu | CS-01 |
| CS-03 | E1 | Z1 | Kapitał intelektualny i ESG w karcie wyników | studia II st. | niski | Wymienić składniki kapitału intelektualnego (ludzki, strukturalny, relacyjny); wskazać, jak dodać cele ESG do BSC | CS-02 |
| CS-04 | E1 | Z1 | Zarządzanie wartością (VBM): wartość przedsiębiorstwa, EVA | studia II st. | sredni | Liczyć EVA = NOPAT − WACC · zainwestowany kapitał; wskazać czynniki kreujące wartość | CS-01, PDS-01 |
| CS-05 | E1 | Z1 | Analiza otoczenia: PEST, metoda scenariuszy, pięć sił Portera, mapa grup strategicznych | studia I st. | sredni | Przypisać czynnik do kategorii PEST; wymienić pięć sił Portera; zastosować scenariusze do prognozy | CS-01 |
| CS-06 | E1 | Z1 | Potencjał strategiczny i analiza portfelowa: macierz BCG, macierz GE | studia I st. | sredni | Zaklasyfikować biznes w macierzy BCG z udziału względnego i tempa wzrostu; opisać osie macierzy GE | CS-05 |
| CS-07 | E1 | Z1 | Wdrażanie controllingu strategicznego; funkcje i kompetencje controllera | studia II st. | niski | Wymienić typowe bariery wdrożenia i sposoby ich pokonania; opisać rolę controllera w kulturze strategicznej | CS-02 |
| CS-08 | E1 | Z1 | Ryzyko strategiczne (ERM), kontrola wewnętrzna, audyt strategiczny | studia II st. | niski | Opisać proces zarządzania ryzykiem; liczyć ocenę ryzyka jako prawdopodobieństwo × skutek | CS-01 |

### KZM · Koncepcje zarządzania

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| KZM-01 | E1 | Z1 | Szkoły zarządzania: prekursorzy, szkoła klasyczna, behawioralna, ilościowa, Drucker | studia I st. | sredni | Przypisać autora do szkoły i idei (Taylor, Fayol, Weber, Mayo, Maslow, McGregor, Drucker); wymienić zasady zarządzania przez cele | |
| KZM-02 | E1 | Z1 | Lean management | studia II st. | sredni | Wymienić 5 zasad lean i 7 rodzajów marnotrawstwa (muda); znać kaizen, 5S, just in time | KZM-01 |
| KZM-03 | E1 | Z1 | Outsourcing i benchmarking | studia II st. | sredni | Odróżniać rodzaje outsourcingu i benchmarkingu (wewnętrzny, konkurencyjny, funkcjonalny, ogólny); wymienić korzyści i ryzyka | KZM-01 |
| KZM-04 | E1 | Z1 | Zarządzanie przez innowacje i Time Based Management | studia II st. | sredni | Opisać konkurowanie czasem (skracanie cyklu, time to market) i zarządzanie innowacjami | KZM-01 |
| KZM-05 | E1 | Z1 | Customer management i społeczna odpowiedzialność (CSR) | studia II st. | sredni | Opisać CRM i wartość klienta w czasie; wymienić poziomy CSR (piramida Carrolla) i interesariuszy | KZM-01 |
| KZM-06 | E1 | Z1 | Zarządzanie różnorodnością i talentami | studia II st. | sredni | Wymienić wymiary różnorodności; opisać proces zarządzania talentami (pozyskanie, rozwój, zatrzymanie) | KZM-01 |
| KZM-07 | E1 | Z1 | Struktury organizacyjne; organizacja sieciowa, wirtualna, ucząca się | studia II st. | sredni | Rozpoznać strukturę liniową, funkcjonalną, dywizjonalną, macierzową; znać 5 dyscyplin Senge'a | KZM-01 |
| KZM-08 | E1 | Z1 | AI w procesach zarządzania i Agile management | studia II st. | sredni | Wymienić wartości Manifestu Agile i role w Scrumie; podać przykłady zastosowań AI w zarządzaniu | KZM-01 |

### MM · Marketing międzynarodowy

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| MM-01 | E1 | Z1 | Internacjonalizacja przedsiębiorstwa; marketing międzynarodowy a globalny | studia II st. | sredni | Opisać etapy internacjonalizacji (model Uppsala); odróżnić marketing eksportowy, międzynarodowy i globalny | |
| MM-02 | E1 | Z1 | Standaryzacja i adaptacja na rynku międzynarodowym | studia II st. | sredni | Wskazać argumenty za standaryzacją i adaptacją; zastosować je do elementów marketingu-mix | MM-01 |
| MM-03 | E1 | Z1 | Otoczenie międzynarodowe: ekonomiczno-rynkowe, demograficzne, kulturowe, polityczne, prawne, naturalne | studia II st. | sredni | Przypisać czynnik do elementu otoczenia; opisać wymiary kultury Hofstede | MM-01 |
| MM-04 | E1 | Z1 | Strategie wejścia na rynki międzynarodowe | studia II st. | wysoki | Uporządkować formy wejścia według zaangażowania i ryzyka (eksport, licencja, franczyza, joint venture, inwestycja bezpośrednia) | MM-01 |
| MM-05 | E1 | Z1 | Marketing-mix na rynkach międzynarodowych i efekt kraju pochodzenia | studia II st. | sredni | Opisać decyzje o produkcie, cenie (eskalacja cen, dumping), dystrybucji i promocji; wyjaśnić efekt country of origin | MM-02 |
| MM-06 | E1 | Z1 | Strategie konkurowania i organizacja marketingu międzynarodowego | studia II st. | niski | Opisać struktury organizacyjne marketingu (dział eksportu, dywizja międzynarodowa, struktura globalna) | MM-04 |

### MBN · Metodyka badań naukowych II

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| MBN-01 | E1 | Z1 | Proces badawczy, rodzaje badań, model IMRaD, etyka badań | studia II st. | sredni | Ułożyć etapy procesu badawczego; opisać części artykułu IMRaD; wymienić zasady etyczne (zgoda, anonimowość, poufność) | |
| MBN-02 | E1 | Z1 | Krytyczna analiza i systematyczny przegląd literatury, luka badawcza | studia II st. | wysoki | Opisać kroki przeglądu systematycznego (pytanie, bazy, kryteria, selekcja, synteza); sformułować lukę badawczą | MBN-01 |
| MBN-03 | E1 | Z1 | Problem badawczy, hipotezy, model badawczy, zmienne, operacjonalizacja, skale pomiarowe | studia II st. | wysoki | Rozpoznać skalę nominalną, porządkową, przedziałową i ilorazową; odróżnić zmienną niezależną, zależną, moderującą i pośredniczącą; sformułować sprawdzalną hipotezę | MBN-01 |
| MBN-04 | E1 | Z1 | Strategie badawcze: metody ilościowe i jakościowe, eksperyment, studium przypadku | studia II st. | sredni | Dobrać metodę do problemu; opisać warunki eksperymentu i studium przypadku | MBN-03 |
| MBN-05 | E1 | Z1 | Narzędzia pomiarowe: kwestionariusz, trafność, rzetelność, stronniczość respondentów | studia II st. | sredni | Odróżnić trafność od rzetelności; znać alfę Cronbacha; wymienić sposoby ograniczania common method bias | MBN-03 |
| MBN-06 | E1 | Z1 | Dobór próby i reprezentatywność | studia II st. | wysoki | Odróżnić dobór losowy prosty, warstwowy, systematyczny, kwotowy, celowy, kuli śnieżnej; liczyć minimalną liczebność próby dla frakcji | MBN-04, SM-05 |
| MBN-07 | E1 | Z1 | Przygotowanie danych, kodowanie, interpretacja wyników, ograniczenia badania | studia II st. | sredni | Przygotować instrukcję kodową; sformułować wnioski, ograniczenia i kierunki dalszych badań | MBN-05 |

### UBZ · Ubezpieczenia

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| UBZ-01 | E1 | Z1 | Geneza, terminologia i klasyfikacja ubezpieczeń | studia I st. | wysoki | Znać pojęcia: ubezpieczający, ubezpieczony, uposażony, suma ubezpieczenia, składka, ryzyko; dzielić ubezpieczenia na działy I (na życie) i II (pozostałe osobowe i majątkowe), obowiązkowe i dobrowolne | |
| UBZ-02 | E1 | Z1 | Regulacje prawne działalności ubezpieczeniowej | studia II st. | sredni | Wskazać ustawę o działalności ubezpieczeniowej i reasekuracyjnej (2015), rolę KNF, UFG i Rzecznika Finansowego; znać ideę Wypłacalność II | UBZ-01 |
| UBZ-03 | E1 | Z1 | Rynek ubezpieczeń i pośrednictwo ubezpieczeniowe | studia II st. | sredni | Odróżnić agenta (działa w imieniu zakładu) od brokera (działa w imieniu klienta); opisać strukturę rynku | UBZ-01 |
| UBZ-04 | E1 | Z1 | Ubezpieczenia sektora publicznego: społeczne i zdrowotne | studia I st. | sredni | Wymienić ubezpieczenia społeczne (emerytalne, rentowe, chorobowe, wypadkowe) i instytucje (ZUS, KRUS, NFZ); odróżnić je od ubezpieczeń komercyjnych | UBZ-01 |
| UBZ-05 | E1 | Z1 | Ubezpieczenia sektora prywatnego: na życie, majątkowe, OC, komunikacyjne, finansowe, turystyczne | studia II st. | sredni | Odróżnić OC komunikacyjne (obowiązkowe) od AC; opisać ubezpieczenia na życie (na wypadek śmierci, dożycia, mieszane) | UBZ-01 |
| UBZ-06 | E1 | Z1 | Ubezpieczeniowe fundusze kapitałowe | studia II st. | niski | Opisać ubezpieczenie z UFK, ryzyko inwestycyjne po stronie klienta, opłaty | UBZ-05 |
| UBZ-07 | E1 | Z1 | Reasekuracja | studia II st. | sredni | Odróżnić reasekurację proporcjonalną (kwotową, nadwyżkową) od nieproporcjonalnej (nadwyżki szkody); liczyć udział reasekuratora w szkodzie | UBZ-08 |
| UBZ-08 | E1 | Z1 | Umowa ubezpieczenia: suma ubezpieczenia, składka, franszyza, zasada proporcji | studia II st. | wysoki | Liczyć odszkodowanie przy niedoubezpieczeniu (zasada proporcji), franszyzie integralnej i redukcyjnej; liczyć składkę netto jako wartość oczekiwaną szkody | UBZ-01, SM-01 |

### ZS2 · Zarządzanie strategiczne II

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| ZS2-01 | E1 | Z1 | Strateg, szkoły strategii, przewaga konkurencyjna | studia II st. | sredni | Przypisać ujęcie do szkoły strategii (Mintzberg); odróżnić podejście pozycyjne i zasobowe (VRIO) | |
| ZS2-02 | E1 | Z1 | Analiza otoczenia i kompetencje dynamiczne | studia II st. | sredni | Opisać kompetencje dynamiczne (dostrzeganie, wykorzystanie, rekonfiguracja); powiązać analizę otoczenia z wyborem strategii | ZS2-01, CS-05 |
| ZS2-03 | E1 | Z1 | Dynamika konkurencji: strategie bazowe, repertuar działań konkurencyjnych, hiperkonkurencja | studia II st. | wysoki | Rozpoznać strategie bazowe Portera (przywództwo kosztowe, zróżnicowanie, koncentracja); opisać ataki i odpowiedzi konkurencyjne oraz hiperkonkurencję (D'Aveni) | ZS2-01 |
| ZS2-04 | E1 | Z1 | Strategie współpracy: alianse, koopetycja | studia II st. | sredni | Odróżnić alians, joint venture i koopetycję; wymienić motywy i ryzyka współpracy | ZS2-03 |
| ZS2-05 | E1 | Z1 | Strategie korporacji: dywersyfikacja, fuzje i przejęcia | studia II st. | sredni | Odróżnić dywersyfikację pokrewną i niepokrewną, integrację pionową i poziomą; wymienić motywy i przyczyny porażek fuzji | ZS2-01 |
| ZS2-06 | E1 | Z1 | Przywództwo strategiczne: style, top management team, sukcesja | studia II st. | niski | Opisać rolę naczelnego kierownictwa i sukcesji w realizacji strategii | ZS2-01 |
| ZS2-07 | E1 | Z1 | Wdrażanie strategii: zrównoważona karta wyników, kontrola strategiczna | studia II st. | sredni | Opisać rodzaje kontroli strategicznej (założeń, wdrożenia, nadzoru strategicznego) i rolę BSC | ZS2-03, CS-02 |

### ANG · Business English (lektorat)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| ANG-01 | E1 | Z1 | Finance & accounting vocabulary | studia II st. | wysoki | Znać angielskie terminy z bilansu, RZiS, controllingu i rynków finansowych (assets, liabilities, equity, revenue, overheads, budget variance, bond, share) | |
| ANG-02 | E1 | Z1 | Management, HR, marketing & sales vocabulary | studia I st. | sredni | Znać słownictwo z zarządzania, kadr i sprzedaży (recruitment, turnover, appraisal, market share, leadership) | |
| ANG-03 | E1 | Z1 | Business writing: e-mail, report, proposal | studia II st. | sredni | Napisać formalny e-mail, raport i propozycję z typowymi zwrotami | ANG-01 |
| ANG-04 | E2 | L1 | Describing graphs and trends | studia II st. | wysoki | Opisywać wykres (rise, fall, peak, level off, fluctuate) z przysłówkami i przyimkami (by, to, from) | ANG-01 |
| ANG-05 | E2 | L1 | Presentations, meetings, job interview | studia II st. | sredni | Stosować zwroty do prezentacji, zebrań i rozmowy kwalifikacyjnej | ANG-03 |
| ANG-06 | E2 | L1 | Economics, business ethics, intercultural issues | studia II st. | sredni | Znać słownictwo makroekonomiczne i etyczne (inflation, GDP, bribery, whistleblowing) | ANG-02 |

### BO · Badania operacyjne

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| BO-01 | E2 | L1 | Geneza i pojęcia badań operacyjnych; model decyzyjny | studia I st. | sredni | Opisać elementy modelu: zmienne decyzyjne, funkcja celu, ograniczenia, rozwiązanie dopuszczalne i optymalne | |
| BO-02 | E2 | L1 | Programowanie liniowe: model i metoda graficzna | studia I st. | wysoki | Zbudować model PL z opisu (struktura produkcji, mieszanka); znaleźć optimum w wierzchołku obszaru dopuszczalnego | BO-01, PDS-05 |
| BO-03 | E2 | L1 | Metoda simpleks, dualność, ceny dualne i analiza wrażliwości | studia II st. | sredni | Zapisać zadanie dualne; interpretować cenę dualną jako przyrost funkcji celu na jednostkę zasobu | BO-02 |
| BO-04 | E2 | L1 | Zagadnienie transportowe | studia II st. | wysoki | Zbilansować zadanie; znaleźć rozwiązanie początkowe metodą kąta północno-zachodniego i minimalnego elementu; liczyć koszt transportu | BO-02 |
| BO-05 | E2 | L1 | Programowanie sieciowe: metoda ścieżki krytycznej (CPM) | studia II st. | wysoki | Liczyć najwcześniejsze i najpóźniejsze terminy, zapasy czasu i ścieżkę krytyczną | BO-01 |
| BO-06 | E2 | L1 | Programowanie nieliniowe i dynamiczne (podstawy) | studia II st. | niski | Wskazać różnicę między optymalizacją liniową a nieliniową; zasada optymalności Bellmana | BO-02 |
| BO-07 | E2 | L1 | Teoria gier: gry o sumie zerowej, punkt siodłowy, strategie mieszane | studia II st. | wysoki | Znaleźć maksymin i minimaks, punkt siodłowy; liczyć strategie mieszane i wartość gry 2 × 2 | BO-01 |
| BO-08 | E2 | L1 | Decyzje w warunkach niepewności i ryzyka: kryteria Walda, Hurwicza, Laplace'a, Savage'a, wartość oczekiwana | studia II st. | wysoki | Wybrać decyzję każdym kryterium z macierzy wypłat; liczyć macierz żalu i EMV | BO-01, SM-01 |
| BO-09 | E2 | L1 | Metody wielokryterialne | studia II st. | sredni | Liczyć ocenę metodą ważonej sumy z normalizacją; opisać ideę AHP | BO-01 |
| BO-10 | E2 | L1 | Modele zapasów i ryzyko w działalności biznesowej | studia II st. | sredni | Liczyć ekonomiczną wielkość zamówienia (EOQ) i łączny koszt zapasu | BO-01 |

### ETH · Ethics in Management

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| ETH-01 | E2 | L1 | Pojęcia: moralność, etyka, wartość, dobro, norma, ocena moralna, sankcje | studia II st. | sredni | Odróżnić etykę opisową, normatywną i metaetykę; zdefiniować normę i sankcję moralną | |
| ETH-02 | E2 | L1 | Teorie wartości moralnych: konsekwencjalizm, deontologia, etyka cnót, sprawiedliwość | studia II st. | wysoki | Przypisać argument do teorii (utylitaryzm Benthama i Milla, imperatyw kategoryczny Kanta, cnoty Arystotelesa, sprawiedliwość Rawlsa) | ETH-01 |
| ETH-03 | E2 | L1 | Etyka komunikacji i motywowania | studia II st. | sredni | Wskazać nieetyczne formy komunikacji (manipulacja, dezinformacja) i motywowania | ETH-02 |
| ETH-04 | E2 | L1 | Etyka gospodarcza: patologie i dobre praktyki | studia II st. | sredni | Rozpoznać korupcję, konflikt interesów, mobbing, greenwashing; znać rolę sygnalistów (whistleblowing) | ETH-02 |
| ETH-05 | E2 | L1 | Etyka kultury organizacyjnej | studia II st. | sredni | Opisać kodeks etyczny, programy zgodności (compliance) i wpływ kultury na zachowania | ETH-04 |
| ETH-06 | E2 | L1 | Etyczne tło doktryn gospodarczych; normatywne założenia planowania i kontroli | studia II st. | niski | Porównać teorię udziałowców (Friedman) i interesariuszy (Freeman) | ETH-02 |

### LOG · Logistyka

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| LOG-01 | E2 | L1 | Pojęcie i rozwój logistyki | studia I st. | sredni | Podać definicję logistyki i zasadę 7W (7R); opisać etapy rozwoju | |
| LOG-02 | E2 | L1 | Procesy logistyczne i ich infrastruktura | studia I st. | sredni | Wymienić procesy (zaopatrzenie, magazynowanie, transport, obsługa zamówień) i elementy infrastruktury | LOG-01 |
| LOG-03 | E2 | L1 | Zarządzanie łańcuchem dostaw (SCM) | studia II st. | sredni | Opisać przepływy w łańcuchu dostaw, efekt byczego bicza i sposoby jego ograniczania | LOG-02 |
| LOG-04 | E2 | L1 | Logistyka zaopatrzenia: zapasy, EOQ, punkt ponownego zamówienia, zapas bezpieczeństwa | studia II st. | wysoki | Liczyć EOQ, liczbę zamówień, punkt ponownego zamówienia i zapas bezpieczeństwa; stosować analizę ABC/XYZ | LOG-02 |
| LOG-05 | E2 | L1 | Logistyka produkcji i dystrybucji | studia II st. | sredni | Odróżnić systemy push i pull (MRP, JIT, kanban); opisać kanały dystrybucji i centra dystrybucyjne | LOG-04 |
| LOG-06 | E2 | L1 | Strategie i koszty logistyki | studia II st. | sredni | Wymienić strategie logistyczne; klasyfikować koszty logistyki; liczyć wskaźnik kosztów logistyki do sprzedaży | LOG-02 |
| LOG-07 | E2 | L1 | Logistyka międzynarodowa i informatyczne wspomaganie logistyki | studia II st. | niski | Znać grupy reguł Incoterms 2020 (E, F, C, D); wymienić systemy WMS, EDI, RFID | LOG-05 |

### MAK · Makroekonomia II

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| MAK-01 | E2 | L1 | Rachunek dochodu narodowego: PKB i jego pomiar, PKB nominalny i realny, deflator | studia I st. | wysoki | Liczyć PKB metodą wydatków (C + I + G + NX); liczyć deflator i realne tempo wzrostu; odróżniać PKB i PNB | PDS-06 |
| MAK-02 | E2 | L1 | Model mnożnika Keynesa | studia II st. | wysoki | Liczyć mnożnik w gospodarce zamkniętej, z podatkami i otwartej; liczyć zmianę dochodu przy zmianie wydatków | MAK-01 |
| MAK-03 | E2 | L1 | Model IS–LM i polityka gospodarcza | studia II st. | wysoki | Wyprowadzić IS i LM z równań; liczyć równowagę (Y, r); opisać skutki polityki fiskalnej i monetarnej, efekt wypierania | MAK-02 |
| MAK-04 | E2 | L1 | Makroekonomiczne modele rynku pracy | studia II st. | sredni | Liczyć stopę bezrobocia i aktywności zawodowej; opisać bezrobocie naturalne, krzywą Phillipsa i sztywność płac | MAK-01 |
| MAK-05 | E2 | L1 | Makroekonomiczna funkcja produkcji i rachunek wzrostu | studia II st. | wysoki | Liczyć produkt z funkcji Cobba-Douglasa; liczyć wkład kapitału, pracy i TFP do wzrostu | MAK-01, PDS-05 |
| MAK-06 | E2 | L1 | Model wzrostu Solowa | studia II st. | wysoki | Liczyć kapitał i produkt na pracownika w stanie ustalonym; liczyć złotą regułę akumulacji; opisać wpływ s, n, δ | MAK-05 |
| MAK-07 | E2 | L1 | Uogólnienia modelu Solowa: Mankiw-Romer-Weil, Nonneman-Vanhoudt, złote reguły | studia II st. | sredni | Opisać rolę kapitału ludzkiego w modelu MRW i konwergencję warunkową | MAK-06 |
| MAK-08 | E2 | L1 | Nowa (endogeniczna) teoria wzrostu | studia II st. | sredni | Opisać model AK i model Romera; wyjaśnić, czym różni się od wzrostu egzogenicznego | MAK-06 |

### SEM · Seminarium magisterskie

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| SEM-01 | E2 | L1 | Problematyka i cel pracy na podstawie wstępnego przeglądu literatury i luki badawczej | studia II st. | wysoki | Sformułować temat, cel i lukę badawczą pracy | MBN-02 |
| SEM-02 | E2 | L1 | Przegląd literatury i definicje podstawowych pojęć | studia II st. | wysoki | Przeprowadzić przegląd (systematyczny lub scoping review) w bazach Scopus, Web of Science, EBSCO | SEM-01 |
| SEM-03 | E2 | L1 | Konceptualizacja: problem badawczy, hipotezy, operacjonalizacja zmiennych | studia II st. | wysoki | Zapisać pytania badawcze, hipotezy i zmienne z miarami | SEM-02, MBN-03 |
| SEM-04 | E2 | L1 | Konspekt pracy magisterskiej i założenia jednego rozdziału (warunek zaliczenia sem. 2) | studia II st. | wysoki | Oddać konspekt zgodny z wymogami promotora | SEM-03 |
| SEM-05 | E3 | Z2 | Projektowanie i realizacja badania: procedura, zbieranie i analiza danych | studia II st. | wysoki | Przygotować narzędzie, zebrać dane, przetestować hipotezy | SEM-04 |
| SEM-06 | E3 | Z2 | Kolejne rozdziały pracy (warunek zaliczenia sem. 3) | studia II st. | wysoki | Napisać rozdziały teoretyczny i metodyczny z uzasadnieniem wyborów | SEM-05 |
| SEM-07 | E4 | L2 | Korekty merytoryczne, językowe i formalne, styl bibliograficzny | studia II st. | wysoki | Poprawić pracę według uwag promotora | SEM-06 |
| SEM-08 | E4 | L2 | Złożenie pracy magisterskiej po akceptacji promotora | studia II st. | wysoki | Złożyć ostateczną wersję w terminie | SEM-07 |

### ZPR · Zarządzanie procesami

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| ZPR-01 | E2 | L1 | Geneza koncepcji zarządzania procesami i znaczenie procesów biznesowych | studia II st. | sredni | Zdefiniować proces (wejście, działania, wyjście, klient, właściciel); odróżnić procesy główne, pomocnicze i zarządcze; znać reengineering (Hammer, Champy) | |
| ZPR-02 | E2 | L1 | Metody organizatorskie i struktura organizacyjna ukierunkowana na procesy | studia II st. | sredni | Porównać strukturę funkcjonalną i procesową; opisać rolę właściciela procesu | ZPR-01 |
| ZPR-03 | E2 | L1 | Wartość dodana jako podstawa definiowania procesu; organizacja jako system procesów | studia II st. | sredni | Odróżnić czynności dodające wartość, niezbędne bez wartości i marnotrawstwo; opisać łańcuch wartości Portera | ZPR-01 |
| ZPR-04 | E2 | L1 | Mierniki procesów | studia II st. | wysoki | Liczyć czas cyklu, przepustowość, wskaźnik wartości dodanej (czas VA / czas przejścia), OEE, wskaźnik jakości | ZPR-03 |
| ZPR-05 | E2 | L1 | Metody kompleksowego opisu procesów | studia II st. | sredni | Znać mapę procesów, SIPOC, BPMN (zdarzenie, czynność, bramka, tor) | ZPR-01 |
| ZPR-06 | E2 | L1 | Ludzie, przestrzeń, czas i zasilenia w optymalizacji procesów | studia II st. | sredni | Opisać wpływ układu przestrzennego i czasu na proces; wskazać wąskie gardło | ZPR-04 |
| ZPR-07 | E2 | L1 | Jakość i standaryzacja; praktyka w organizacji komercyjnej i w sektorze publicznym | studia II st. | sredni | Opisać cykl PDCA, ISO 9001 jako podejście procesowe, standaryzację pracy | ZPR-04 |

### INR · Instytucje rynkowe (fakultet)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| INR-01 | E2 | L1 | Proces instytucjonalizacji i formalizacji; klasyfikacja instytucji rynkowych | studia II st. | niski | Zdefiniować instytucję rynkową; opisać koszty transakcyjne (Coase, Williamson) | |
| INR-02 | E2 | L1 | Instytucje pośrednictwa handlowego: handel hurtowy i detaliczny | studia I st. | niski | Odróżnić funkcje hurtu i detalu; wymienić formy handlu | INR-01 |
| INR-03 | E2 | L1 | Leasing i franchising | studia II st. | niski | Odróżnić leasing operacyjny od finansowego; opisać strony franczyzy i opłaty | INR-01 |
| INR-04 | E2 | L1 | Targi, wystawy, giełdy i aukcje | studia I st. | niski | Opisać funkcje targów i giełd towarowych; odróżnić rodzaje aukcji (angielska, holenderska) | INR-01 |
| INR-05 | E2 | L1 | Banki i zakłady ubezpieczeń jako instytucje rynkowe | studia I st. | niski | Opisać funkcje banku i ubezpieczyciela w gospodarce | INR-01 |

### IE · Integracja europejska (fakultet)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| IE-01 | E2 | L1 | Globalizacja i regionalna integracja gospodarcza; ugrupowania regionalne | studia I st. | niski | Uporządkować etapy integracji wg Balassy (strefa wolnego handlu, unia celna, wspólny rynek, unia gospodarcza i walutowa) | |
| IE-02 | E2 | L1 | Etapy integracji europejskiej: pogłębianie i poszerzanie | studia I st. | niski | Przypisać daty do traktatów (Paryż 1951, Rzym 1957, Maastricht 1992, Lizbona 2007) i rozszerzeń (Polska 2004) | IE-01 |
| IE-03 | E2 | L1 | System instytucjonalny UE i kompetencje instytucji | studia I st. | niski | Odróżnić Radę Europejską, Radę UE, Komisję, Parlament, TSUE, EBC | IE-02 |
| IE-04 | E2 | L1 | Swobodny przepływ towarów, usług, kapitału i osób | studia I st. | niski | Wymienić cztery swobody jednolitego rynku i ich wyjątki | IE-02 |
| IE-05 | E2 | L1 | Polityka regionalna i pieniężna UE; teoria optymalnego obszaru walutowego | studia II st. | niski | Wymienić kryteria konwergencji z Maastricht i kryteria OOW (Mundell) | IE-04 |

### RKP · Rynki kapitałowe i pieniężne (fakultet)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| RKP-01 | E2 | L1 | System finansowy i rynek finansowy: pojęcie, systematyka, funkcje | studia I st. | sredni | Podzielić rynek finansowy na pieniężny, kapitałowy, walutowy i instrumentów pochodnych; rynek pierwotny i wtórny | |
| RKP-02 | E2 | L1 | Rynek giełdowy w Polsce i regulacje UE (MiFID II) | studia II st. | sredni | Opisać rolę GPW, KDPW, KNF; rynek regulowany a alternatywny system obrotu (NewConnect) | RKP-01 |
| RKP-03 | E2 | L1 | Papiery wartościowe: akcje, prawa poboru, prawa do akcji, warranty subskrypcyjne | studia II st. | sredni | Odróżnić PP, PDA i warranty; liczyć teoretyczną wartość prawa poboru | RKP-02 |
| RKP-04 | E2 | L1 | Wybrane aspekty wyceny akcji | studia II st. | wysoki | Liczyć wartość akcji modelem Gordona; liczyć EPS i wskaźnik C/Z (P/E) | RKP-03, PDS-01 |
| RKP-05 | E2 | L1 | Obligacje: skarbowe, korporacyjne, komunalne, listy zastawne; wycena i rentowność | studia II st. | wysoki | Liczyć cenę obligacji z kuponów i stopy rynkowej; liczyć bieżącą stopę dochodu; wiedzieć, że cena spada, gdy rosną stopy | PDS-01 |
| RKP-06 | E2 | L1 | Derywaty: opcje i kontrakty futures | studia II st. | wysoki | Liczyć wypłatę i zysk z opcji kupna i sprzedaży; liczyć wynik na kontrakcie futures z mnożnikiem; znać depozyt zabezpieczający | RKP-01 |
| RKP-07 | E2 | L1 | Dopuszczenie do obrotu giełdowego i systemy notowań | studia II st. | niski | Odróżnić notowania ciągłe i jednolite; opisać ofertę publiczną i prospekt | RKP-02 |
| RKP-08 | E2 | L1 | Instytucje zbiorowego inwestowania | studia II st. | niski | Odróżnić fundusz otwarty i zamknięty, TFI, ETF; liczyć wartość jednostki uczestnictwa | RKP-01 |
| RKP-09 | E2 | L1 | Rynek pieniężny i walutowy: funkcje, instrumenty | studia II st. | sredni | Liczyć cenę bonu skarbowego z rentowności; opisać stawki referencyjne (WIBOR, WIRON) i kursy walutowe | RKP-01 |

### SF · Sprawozdawczość finansowa (fakultet)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| SF-01 | E2 | L1 | Podstawy prawne sprawozdań finansowych w Polsce; podmioty zobowiązane | studia II st. | sredni | Wymienić elementy sprawozdania (bilans, RZiS, przepływy, zestawienie zmian w kapitale, informacja dodatkowa); znać ustawę o rachunkowości i MSSF | PDS-02 |
| SF-02 | E2 | L1 | Istota i cel sprawozdania finansowego; jego użytkownicy | studia I st. | sredni | Wymienić użytkowników i ich potrzeby; znać zasady rachunkowości (memoriału, ostrożności, kontynuacji) | SF-01 |
| SF-03 | E2 | L1 | Roczne sprawozdanie finansowe i jego rola informacyjna; analiza bilansu i RZiS | studia II st. | wysoki | Przeprowadzić analizę pionową i poziomą bilansu i RZiS | SF-02 |
| SF-04 | E2 | L1 | Rachunek przepływów pieniężnych | studia II st. | wysoki | Liczyć przepływy operacyjne metodą pośrednią; interpretować znaki przepływów operacyjnych, inwestycyjnych i finansowych | SF-03 |
| SF-05 | E2 | L1 | Wybrane wskaźniki analizy finansowej i ich interpretacja | studia II st. | wysoki | Liczyć i interpretować płynność, rentowność, zadłużenie i rotację | SF-03 |
| SF-06 | E2 | L1 | Metody oceny zagrożenia kontynuacji działania | studia II st. | sredni | Liczyć Z-score Altmana i interpretować strefy | SF-05 |

### CO · Controlling operacyjny

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| CO-01 | E3 | Z2 | Zadania controllingu operacyjnego, kontrola, raportowanie zarządcze, decentralizacja | studia II st. | sredni | Opisać zadania (planowanie, kontrola, informowanie, koordynacja) i zasady raportowania | CS-01 |
| CO-02 | E3 | Z2 | Ośrodki odpowiedzialności: kosztów, przychodów, zysku, inwestycji | studia II st. | wysoki | Przypisać jednostkę do rodzaju ośrodka i dobrać miernik oceny | CO-01 |
| CO-03 | E3 | Z2 | Budżetowanie jako narzędzie zarządzania; system budżetowy | studia II st. | wysoki | Ułożyć kolejność budżetów (sprzedaży, produkcji, materiałów, płac, kosztów, kasowy); liczyć wielkość produkcji z budżetu sprzedaży i zapasów | CO-02 |
| CO-04 | E3 | Z2 | Budżetowanie i analiza odchyleń w centrum kosztów; budżet elastyczny | studia II st. | wysoki | Liczyć budżet elastyczny; rozkładać odchylenie kosztów materiałów na cenowe i ilościowe (zużycia) | CO-03, RZ-05 |
| CO-05 | E3 | Z2 | Budżetowanie i analiza odchyleń marży pokrycia w centrum przychodów | studia II st. | wysoki | Rozkładać odchylenie marży na odchylenie ceny sprzedaży i wolumenu | CO-04, RZ-06 |
| CO-06 | E3 | Z2 | Pomiar osiągnięć w centrach zysku i inwestycji | studia II st. | wysoki | Liczyć ROI, zysk rezydualny (RI) i EVA; wskazać wady ROI jako miernika | CO-02, CS-04 |
| CO-07 | E3 | Z2 | Procedura budżetowania w przedsiębiorstwie produkcyjnym | studia II st. | sredni | Opisać etapy i harmonogram budżetowania (top-down, bottom-up) | CO-03 |

### DEP · Diagnoza ekonomiczna przedsiębiorstwa

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| DEP-01 | E3 | Z2 | Wartość jako kategoria ekonomiczna; czynniki kreacji wartości; percepcja wartości przez interesariuszy | studia II st. | sredni | Opisać generatory wartości (Rappaport) i różne miary wartości | CS-04 |
| DEP-02 | E3 | Z2 | Kreowanie wartości a model biznesowy: Business Model Canvas, Value Proposition Map | studia II st. | sredni | Wymienić 9 bloków Business Model Canvas; opisać mapę propozycji wartości | DEP-01 |
| DEP-03 | E3 | Z2 | Analiza finansowa: cele, zakres, analiza wskaźnikowa; wstępna ocena sprawozdań | studia II st. | wysoki | Przeprowadzić analizę pionową i poziomą; dobrać wskaźniki do celu analizy | PDS-02 |
| DEP-04 | E3 | Z2 | Analiza rentowności | studia II st. | wysoki | Liczyć ROS, ROA, ROE; rozkładać ROE modelem DuPont | DEP-03 |
| DEP-05 | E3 | Z2 | Analiza płynności finansowej | studia II st. | wysoki | Liczyć płynność bieżącą, szybką i gotówkową, kapitał obrotowy netto | DEP-03 |
| DEP-06 | E3 | Z2 | Analiza zadłużenia | studia II st. | wysoki | Liczyć wskaźnik ogólnego zadłużenia, zadłużenia kapitału własnego, pokrycia odsetek | DEP-03 |
| DEP-07 | E3 | Z2 | Analiza efektywności i cyklu operacyjnego | studia II st. | wysoki | Liczyć cykl zapasów, należności i zobowiązań w dniach, cykl operacyjny i cykl konwersji gotówki | DEP-03 |

### DO · Doradztwo organizacyjne

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| DO-01 | E3 | Z2 | Doradztwo organizacyjne: wprowadzenie, geneza i ewolucja | studia II st. | sredni | Zdefiniować doradztwo organizacyjne; opisać rozwój branży konsultingowej | |
| DO-02 | E3 | Z2 | Klasyfikacja doradztwa i doradców | studia II st. | sredni | Odróżnić model ekspercki, model lekarz-pacjent i doradztwo procesowe (Schein); doradcę wewnętrznego i zewnętrznego | DO-01 |
| DO-03 | E3 | Z2 | Relacja klient – konsultant i przebieg projektu doradczego | studia II st. | sredni | Opisać etapy projektu (wejście, diagnoza, rozwiązanie, wdrożenie, zakończenie); zasada MECE i drzewo problemów | DO-02 |
| DO-04 | E3 | Z2 | Konsultant skuteczny i etyka w doradztwie | studia II st. | sredni | Wymienić kompetencje konsultanta i dylematy etyczne (poufność, konflikt interesów) | DO-03 |
| DO-05 | E3 | Z2 | Wdrażanie zmian zaproponowanych przez doradcę | studia II st. | sredni | Opisać opór wobec zmian i sposoby jego ograniczania | DO-03 |

### PRZ · Przedsiębiorczość II

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| PRZ-01 | E3 | Z2 | Proces przedsiębiorczości: od pomysłu do uruchomienia biznesu | studia II st. | sredni | Opisać etapy (szansa, zasoby, zespół – model Timmonsa); odróżnić przedsiębiorczość z konieczności i z szansy | |
| PRZ-02 | E3 | Z2 | Ryzyko nowych przedsięwzięć | studia II st. | sredni | Wymienić rodzaje ryzyka i sposoby ograniczania (MVP, pivot) | PRZ-01 |
| PRZ-03 | E3 | Z2 | Sieci współpracy przy zakładaniu przedsięwzięć | studia II st. | niski | Opisać inkubatory, akceleratory, parki technologiczne, klastry | PRZ-01 |
| PRZ-04 | E3 | Z2 | Modele biznesowe i ich zastosowanie (business model mix) | studia II st. | sredni | Rozpoznać typowe modele (freemium, subskrypcja, platforma, długi ogon) | PRZ-01, DEP-02 |
| PRZ-05 | E3 | Z2 | Finansowanie nowych przedsięwzięć i ocena opłacalności | studia II st. | wysoki | Odróżnić bootstrapping, aniołów biznesu, venture capital, crowdfunding; liczyć NPV, prosty okres zwrotu | PRZ-02, PDS-01 |
| PRZ-06 | E3 | Z2 | Społeczny wymiar przedsiębiorczości | studia II st. | niski | Opisać przedsiębiorstwo społeczne i ekonomię społeczną | PRZ-01 |

### PSY · Psychologia w zarządzaniu

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| PSY-01 | E3 | Z2 | Organizacja a zachowanie człowieka: ewolucja poglądów | studia II st. | sredni | Opisać przejście od człowieka ekonomicznego do społecznego i samorealizującego się (Hawthorne, Maslow, McGregor X i Y) | KZM-01 |
| PSY-02 | E3 | Z2 | Postawy i role członków organizacji | studia II st. | sredni | Opisać składniki postawy; wymienić role zespołowe Belbina | PSY-01 |
| PSY-03 | E3 | Z2 | Zarządzanie, kierowanie i przywództwo; teorie cech, zachowań i sytuacyjne | studia II st. | sredni | Odróżnić kierowanie od przywództwa; przypisać teorię do podejścia (siatka Blake'a i Mouton, model Fiedlera) | PSY-01 |
| PSY-04 | E3 | Z2 | Podstawy władzy wg Frencha i Ravena | studia II st. | wysoki | Rozpoznać władzę nagradzania, przymusu, legitymizowaną, eksperta, odniesienia i informacji | PSY-03 |
| PSY-05 | E3 | Z2 | Przywództwo sytuacyjne Blancharda: style i poziomy rozwoju | studia II st. | wysoki | Dobrać styl (S1 instruowanie, S2 trenowanie, S3 wspieranie, S4 delegowanie) do poziomu rozwoju (D1–D4) | PSY-03 |
| PSY-06 | E3 | Z2 | Etapy rozwoju zespołu; zespoły wirtualne i projektowe | studia II st. | sredni | Uporządkować etapy Tuckmana (forming, storming, norming, performing, adjourning) | PSY-02 |
| PSY-07 | E3 | Z2 | Kierowanie zmianą organizacyjną: organizacja, zespół, pracownik | studia II st. | sredni | Opisać model Lewina (rozmrożenie, zmiana, zamrożenie) i 8 kroków Kottera; przyczyny oporu | PSY-06 |

### ANR · Analiza rynku (fakultet)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| ANR-01 | E3 | Z2 | Istota analizy rynku: źródła danych, etapy, analiza a badania marketingowe | studia II st. | niski | Odróżnić dane pierwotne i wtórne; opisać etapy analizy rynku | |
| ANR-02 | E3 | Z2 | Rynek jako przedmiot analizy; mechanizm rynkowy | studia I st. | niski | Opisać elementy rynku i relacje między nimi | ANR-01, PDS-06 |
| ANR-03 | E3 | Z2 | Cenowa i dochodowa analiza pojemności rynku; elastyczności | studia II st. | sredni | Liczyć elastyczność cenową, dochodową i mieszaną; rozpoznawać dobra normalne, luksusowe, niższego rzędu, substytuty i komplementy | ANR-02 |
| ANR-04 | E3 | Z2 | Pojemność a chłonność rynku; model substytucji | studia II st. | niski | Odróżnić pojemność od chłonności; liczyć chłonność z liczby nabywców i wskaźnika nasycenia | ANR-03 |
| ANR-05 | E3 | Z2 | Analiza trendów i wahań sezonowych | studia II st. | sredni | Liczyć trend liniowy i wskaźniki sezonowości; prognozować z trendu i sezonowości | ANR-03, SM-13 |

### EKF · Ekonometria finansowa (fakultet)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| EKF-01 | E3 | Z2 | Dane w finansach: szeregi czasowe jako realizacja procesu stochastycznego; stopy zwrotu | studia II st. | wysoki | Liczyć prostą i logarytmiczną stopę zwrotu; opisać stacjonarność i biały szum | SM-03 |
| EKF-02 | E3 | Z2 | Ekonometryczne modele szeregów czasowych; klasyczny model regresji liniowej: estymacja i weryfikacja | studia II st. | wysoki | Liczyć R² ze stosunku sum kwadratów; liczyć test t; liczyć statystykę Durbina-Watsona; znać założenia KMRL | SM-13 |
| EKF-03 | E3 | Z2 | Prognozowanie na podstawie liniowego i nieliniowego modelu trendu; błędy prognoz | studia II st. | wysoki | Liczyć prognozę z trendu liniowego i wykładniczego; liczyć błędy ex post (ME, MAE, RMSE, MAPE) | EKF-02 |
| EKF-04 | E3 | Z2 | Prognozowanie modelami wygładzania wykładniczego | studia II st. | wysoki | Liczyć prognozę modelem Browna (prostym) i rozumieć wpływ α; opisać model Holta | EKF-03 |
| EKF-05 | E3 | Z2 | Prognozowanie modelami ARIMA | studia II st. | wysoki | Liczyć prognozę z AR(1) i średnią procesu; odczytywać rząd p, d, q; znać rolę ACF i PACF | EKF-01 |

### POD · Elementy optymalizacji podatkowej (fakultet)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| POD-01 | E3 | Z2 | Ogólne zasady systemu podatkowego w Polsce | studia I st. | sredni | Odróżnić podatki bezpośrednie i pośrednie; znać elementy konstrukcji podatku (podmiot, przedmiot, podstawa, stawka) | |
| POD-02 | E3 | Z2 | Opodatkowanie działalności gospodarczej podatkiem dochodowym (PIT, CIT) | studia II st. | wysoki | Liczyć podatek przy stawce liniowej i skali; porównać formy opodatkowania przy podanych stawkach | POD-01 |
| POD-03 | E3 | Z2 | Mechanizm podatku od towarów i usług (VAT) | studia II st. | wysoki | Liczyć VAT należny, naliczony i do zapłaty; liczyć kwotę brutto i netto | POD-01 |
| POD-04 | E3 | Z2 | Obciążenia publicznoprawne od wynagrodzeń | studia II st. | sredni | Wymienić składki po stronie pracownika i pracodawcy; odróżnić koszt pracodawcy od wynagrodzenia brutto i netto | POD-02 |
| POD-05 | E3 | Z2 | Optymalizacja podatkowa a unikanie opodatkowania | studia II st. | sredni | Odróżnić legalną optymalizację od unikania (klauzula przeciwko unikaniu opodatkowania, MDR); liczyć tarczę podatkową | POD-02 |
| POD-06 | E3 | Z2 | Wynik bilansowy a podatkowy | studia II st. | wysoki | Liczyć dochód podatkowy z zysku brutto, kosztów niestanowiących KUP i przychodów niepodatkowych | POD-02, PDS-02 |
| POD-07 | E3 | Z2 | Ceny transferowe i ich dokumentowanie | studia II st. | sredni | Opisać zasadę ceny rynkowej (arm's length) i metody (CUP, ceny odprzedaży, koszt plus, TNMM, podziału zysku) | POD-05 |
| POD-08 | E3 | Z2 | Rezydencja podatkowa, optymalizacja dochodów osób fizycznych, raje podatkowe | studia II st. | sredni | Wskazać kryteria rezydencji (183 dni, ośrodek interesów życiowych); opisać rolę umów o unikaniu podwójnego opodatkowania | POD-05 |
| POD-09 | E3 | Z2 | Nadużycia w VAT, nadużycia finansowe i odpowiedzialność za nie | studia II st. | sredni | Opisać karuzelę VAT, mechanizm podzielonej płatności; odróżnić przestępstwo i wykroczenie skarbowe | POD-03 |

### ISZ · Informatyczne systemy zarządzania (fakultet)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| ISZ-01 | E3 | Z2 | Rola systemów informatycznych w zarządzaniu; generacje i modułowość | studia I st. | niski | Uporządkować generacje MRP, MRP II, ERP, ERP II | |
| ISZ-02 | E3 | Z2 | Integracja systemów; wdrażanie, użytkowanie i utrzymanie | studia II st. | niski | Wymienić etapy wdrożenia ERP i korzyści oraz ograniczenia integracji | ISZ-01 |
| ISZ-03 | E3 | Z2 | Przegląd systemów: ERP, CRM, ECM, DMS | studia I st. | niski | Przypisać funkcję do klasy systemu | ISZ-01 |
| ISZ-04 | E3 | Z2 | Narzędzia analizy danych: Excel, Statistica, SPSS | studia I st. | sredni | Używać tabel przestawnych, funkcji WYSZUKAJ, SUMA.JEŻELI i wykresów do analizy | ISZ-01 |

### INN · Innowacje i polityka innowacji (fakultet)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| INN-01 | E3 | Z2 | Teoria innowacji i zmiany techniczno-technologiczne | studia II st. | niski | Opisać teorię Schumpetera (twórcza destrukcja); rodzaje innowacji wg Podręcznika Oslo | |
| INN-02 | E3 | Z2 | Procesy innowacji: modele i ocena | studia II st. | niski | Odróżnić model liniowy (podażowy, popytowy), sprzężeń zwrotnych i innowacje otwarte (Chesbrough) | INN-01 |
| INN-03 | E3 | Z2 | Narodowe systemy innowacji; struktury wspierające innowacje | studia II st. | niski | Opisać elementy systemu innowacji i model potrójnej helisy | INN-01 |
| INN-04 | E3 | Z2 | Finansowanie i zarządzanie innowacjami | studia II st. | niski | Wymienić źródła finansowania (granty, VC, ulga B+R) | INN-02 |
| INN-05 | E3 | Z2 | Ocena i mierzenie innowacyjności | studia II st. | niski | Znać miary (nakłady na B+R/PKB, patenty, Europejski Ranking Innowacyjności) | INN-01 |
| INN-06 | E3 | Z2 | Polityka innowacyjna państwa i foresight | studia II st. | niski | Opisać cel i metody foresightu (Delphi, scenariusze) | INN-03 |
| INN-07 | E3 | Z2 | Przedsiębiorczość akademicka i własność intelektualna | studia II st. | niski | Odróżnić patent, wzór użytkowy, znak towarowy, prawo autorskie; opisać spin-off | INN-01 |

### CF · Controlling finansowy

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| CF-01 | E4 | L2 | Istota controllingu finansowego i jego miejsce w systemie controllingu | studia II st. | sredni | Opisać obszary: rentowność, płynność, struktura kapitału, wartość | CO-01 |
| CF-02 | E4 | L2 | Cele i zadania controllingu finansowego | studia II st. | sredni | Wskazać cele (utrzymanie płynności, wzrost wartości) i zadania controllera finansowego | CF-01 |
| CF-03 | E4 | L2 | Instrumenty strategicznego controllingu finansowego | studia II st. | wysoki | Liczyć WACC, EVA; ocenić dźwignię finansową | CF-02, CO-06 |
| CF-04 | E4 | L2 | Instrumenty operacyjnego controllingu finansowego | studia II st. | wysoki | Liczyć zapotrzebowanie na kapitał obrotowy i cykl konwersji gotówki; liczyć koszt kredytu kupieckiego | CF-02, DEP-07 |
| CF-05 | E4 | L2 | Wielostopniowy rachunek marż pokrycia | studia II st. | wysoki | Liczyć marże pokrycia I, II i III stopnia i wynik; ocenić, który produkt lub segment zachować | RZ-06 |
| CF-06 | E4 | L2 | Budżetowanie i analiza odchyleń | studia II st. | wysoki | Liczyć odchylenia kosztów i przychodów od budżetu; oceniać je jako korzystne lub niekorzystne | CO-05 |
| CF-07 | E4 | L2 | Preliminarz wpływów i wydatków | studia II st. | wysoki | Liczyć wpływy z należności przy podanej strukturze spłat i saldo środków na koniec miesiąca | CF-04 |

### CP · Controlling personalny w przedsiębiorstwie

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| CP-01 | E4 | L2 | Pojęcie, rodzaje i funkcje controllingu personalnego | studia II st. | sredni | Odróżnić controlling personalny strategiczny i operacyjny; wymienić funkcje | CO-01 |
| CP-02 | E4 | L2 | Rola controllingu personalnego i controllera w różnych strukturach organizacyjnych | studia II st. | niski | Opisać miejsce controllera personalnego w strukturze | CP-01 |
| CP-03 | E4 | L2 | Wskaźniki ilościowe i jakościowe controllingu personalnego | studia II st. | wysoki | Liczyć wskaźnik fluktuacji, absencji, przychód i koszt osobowy na pracownika | CP-01 |
| CP-04 | E4 | L2 | Koszty w obszarze personalnym | studia II st. | sredni | Klasyfikować koszty personalne; liczyć koszt rotacji pracownika | CP-03 |
| CP-05 | E4 | L2 | Bariery i proces wdrażania; narzędzia informatyczne | studia II st. | niski | Wymienić bariery i etapy wdrożenia; przykłady systemów HR (HRIS) | CP-01 |
| CP-06 | E4 | L2 | Relacja ZZL i controllingu personalnego; kompetencje controllera | studia II st. | niski | Powiązać funkcje ZZL (dobór, ocena, rozwój, wynagradzanie) z miernikami | CP-03 |

### DZ · Doradztwo zawodowe i pośrednictwo pracy

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| DZ-01 | E4 | L2 | Istota doradztwa zawodowego i pośrednictwa pracy; rozwój, wyzwania | studia II st. | niski | Odróżnić doradztwo zawodowe od pośrednictwa pracy; wymienić instytucje rynku pracy (urzędy pracy, agencje zatrudnienia) | |
| DZ-02 | E4 | L2 | Rola zawodowa i organizacyjna doradcy zawodowego | studia II st. | niski | Opisać zadania doradcy i jego kompetencje | DZ-01 |
| DZ-03 | E4 | L2 | Metody i techniki w doradztwie zawodowym | studia II st. | niski | Odróżnić metody dyrektywne i liberalne; znać typologię Hollanda (RIASEC) i bilans kompetencji | DZ-02 |

### KTZ · Kontrola zarządcza

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| KTZ-01 | E4 | L2 | Historia, istota i cele systemu kontroli zarządczej | studia II st. | sredni | Podać definicję z ustawy o finansach publicznych (art. 68) i cele kontroli zarządczej | |
| KTZ-02 | E4 | L2 | Koncepcja ramowa kontroli wewnętrznej COSO | studia II st. | sredni | Wymienić 5 komponentów COSO | KTZ-01 |
| KTZ-03 | E4 | L2 | Elementy systemu kontroli zarządczej: środowisko, ryzyko, mechanizmy, informacja i komunikacja, monitorowanie | studia II st. | sredni | Przypisać standard do grupy (A–E) wg standardów Ministra Finansów | KTZ-02 |
| KTZ-04 | E4 | L2 | Wdrażanie kontroli zarządczej; zadania kierownika jednostki i głównego księgowego; obieg dokumentów | studia II st. | niski | Wskazać, kto odpowiada za kontrolę zarządczą (kierownik jednostki) i zadania głównego księgowego (wstępna kontrola) | KTZ-03 |
| KTZ-05 | E4 | L2 | Samoocena, plan działalności, sprawozdanie i oświadczenie o stanie kontroli zarządczej | studia II st. | niski | Opisać kwestionariusz samooceny i części oświadczenia | KTZ-04 |

### PC · Prawo cywilne

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| PC-01 | E4 | L2 | Część ogólna prawa cywilnego: źródła, stosunek cywilnoprawny, podmioty, zdolność prawna i do czynności prawnych | studia I st. | wysoki | Odróżnić zdolność prawną od zdolności do czynności prawnych; podać granice wieku (13, 18) i skutki ubezwłasnowolnienia | |
| PC-02 | E4 | L2 | Przedmioty stosunków cywilnoprawnych: rzeczy, części składowe, przynależności, pożytki | studia I st. | sredni | Odróżnić nieruchomości i ruchomości, część składową i przynależność, pożytki naturalne i cywilne | PC-01 |
| PC-03 | E4 | L2 | Czynności prawne: oświadczenie woli, forma, wady oświadczeń woli, nieważność | studia I st. | wysoki | Wymienić formy czynności prawnej; przypisać skutek do wady (pozorność, błąd, podstęp, groźba) | PC-01 |
| PC-04 | E4 | L2 | Przedstawicielstwo: pełnomocnictwo i prokura; przedawnienie roszczeń | studia I st. | wysoki | Odróżnić pełnomocnictwo ogólne, rodzajowe i szczególne od prokury; podać ogólne terminy przedawnienia (6 lat, 3 lata) | PC-03 |
| PC-05 | E4 | L2 | Prawo rzeczowe: własność, współwłasność, użytkowanie wieczyste, ograniczone prawa rzeczowe, posiadanie | studia I st. | sredni | Wymienić ograniczone prawa rzeczowe (użytkowanie, służebności, zastaw, hipoteka, spółdzielcze prawo do lokalu); odróżnić posiadanie od własności | PC-02 |
| PC-06 | E4 | L2 | Zobowiązania: źródła, umowy, wykonanie, odpowiedzialność kontraktowa i deliktowa | studia I st. | wysoki | Wymienić źródła zobowiązań; odróżnić odpowiedzialność ex contractu i ex delicto; zadatek a zaliczka | PC-03 |
| PC-07 | E4 | L2 | Podstawy prawa spadkowego | studia I st. | sredni | Odróżnić dziedziczenie ustawowe i testamentowe; wymienić formy testamentu; znać zachowek | PC-01 |

### AUD · Audyt finansowy przedsiębiorstwa (fakultet)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| AUD-01 | E4 | L2 | Istota, cel i podstawy prawne audytu finansowego | studia II st. | sredni | Podać cel badania sprawozdania (opinia o rzetelności i prawidłowości); wskazać ustawę o biegłych rewidentach (2017) | SF-01 |
| AUD-02 | E4 | L2 | Zawód biegłego rewidenta w Polsce | studia II st. | niski | Opisać rolę PIBR i PANA (nadzór publiczny); zasadę niezależności i rotacji | AUD-01 |
| AUD-03 | E4 | L2 | Etapy rewizji finansowej i metodyka | studia II st. | sredni | Uporządkować etapy (przyjęcie zlecenia, planowanie, badanie, sprawozdanie); liczyć istotność jako % wskaźnika bazowego; znać model ryzyka badania | AUD-01 |
| AUD-04 | E4 | L2 | Sprawozdanie z badania i dokumentacja rewizyjna | studia II st. | sredni | Odróżnić opinię bez zastrzeżeń, z zastrzeżeniem, negatywną i odmowę wyrażenia opinii | AUD-03 |
| AUD-05 | E4 | L2 | Analiza finansowa przy ocenie zagrożenia kontynuacji działania | studia II st. | sredni | Wskazać sygnały zagrożenia (ujemny kapitał, straty, brak płynności); użyć modelu dyskryminacyjnego | AUD-03, SF-06 |
| AUD-06 | E4 | L2 | Badanie aktywów, pasywów, przychodów i kosztów | studia II st. | sredni | Dobrać procedurę do stwierdzenia (istnienie, kompletność, wycena, prezentacja); znać potwierdzenie sald i inwentaryzację | AUD-03 |
| AUD-07 | E4 | L2 | Oszustwa księgowe i nadużycia finansowe; rola biegłego rewidenta | studia II st. | sredni | Opisać trójkąt oszustwa (Cressey) i typowe nadużycia | AUD-03 |
| AUD-08 | E4 | L2 | Standaryzacja audytu w Europie i na świecie | studia II st. | niski | Znać Krajowe Standardy Badania (oparte na MSB/ISA), rolę IFAC i IAASB | AUD-01 |

### KS · Komunikacja społeczna (fakultet)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| KS-01 | E4 | L2 | Teorie i modele komunikacji w zarządzaniu | studia II st. | niski | Opisać model Shannona-Weavera i model Lasswella | |
| KS-02 | E4 | L2 | Komunikacja menedżerska w procesach finansowych i controllingowych | studia II st. | niski | Opisać zasady raportowania wyników i prowadzenia prezentacji | KS-01 |
| KS-03 | E4 | L2 | Komunikacja w warunkach niepewności i ryzyka; błędy poznawcze | studia II st. | niski | Rozpoznać błędy poznawcze (zakotwiczenie, potwierdzenie, nadmierna pewność, efekt ramowania) | KS-01 |
| KS-04 | E4 | L2 | Zespół a komunikacja; bariery komunikacyjne | studia II st. | niski | Wymienić bariery i techniki aktywnego słuchania | KS-01 |
| KS-05 | E4 | L2 | Komunikacja z interesariuszami i strategiczny wymiar komunikacji | studia II st. | niski | Opisać komunikację kryzysową i budowanie reputacji | KS-02 |
| KS-06 | E4 | L2 | Różnice kulturowe w komunikacji | studia II st. | niski | Odróżnić kultury nisko- i wysokokontekstowe (Hall) | KS-01 |

### OKK · Ochrona konkurencji i konsumentów (fakultet)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| OKK-01 | E4 | L2 | Konstrukcja ustaw i źródła prawa konkurencji | studia II st. | niski | Wskazać ustawę o ochronie konkurencji i konsumentów (2007) oraz art. 101 i 102 TFUE | |
| OKK-02 | E4 | L2 | Podstawowe pojęcia: przedsiębiorca, konsument, rynek właściwy, dobre obyczaje, przeciętny konsument | studia II st. | niski | Zdefiniować rynek właściwy (produktowy i geograficzny) i przeciętnego konsumenta | OKK-01 |
| OKK-03 | E4 | L2 | Praktyki ograniczające konkurencję: porozumienia i nadużywanie pozycji dominującej | studia II st. | sredni | Rozpoznać zmowę cenową, podział rynku, zmowę przetargową; znać domniemanie pozycji dominującej (udział powyżej 40%) | OKK-02 |
| OKK-04 | E4 | L2 | Kontrola koncentracji | studia II st. | niski | Opisać, kiedy zamiar koncentracji trzeba zgłosić Prezesowi UOKiK | OKK-02 |
| OKK-05 | E4 | L2 | Praktyki naruszające zbiorowe interesy konsumentów i klauzule niedozwolone | studia II st. | sredni | Odróżnić praktykę naruszającą zbiorowe interesy od klauzuli abuzywnej (art. 385¹ k.c.) | OKK-02 |
| OKK-06 | E4 | L2 | Postępowanie przed Prezesem UOKiK; sankcje administracyjne i karne | studia II st. | niski | Znać maksymalną karę (do 10% obrotu), program łagodzenia kar (leniency) | OKK-03 |

### ZO2 · Zachowania organizacyjne II (fakultet)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| ZO2-01 | E4 | L2 | Zachowania organizacyjne: definicje, typologie | studia II st. | niski | Odróżnić poziomy analizy (jednostka, grupa, organizacja) | |
| ZO2-02 | E4 | L2 | Wartości a zachowania: zaangażowanie, zaufanie, sprawiedliwość | studia II st. | niski | Wymienić składniki zaangażowania (afektywne, normatywne, trwania – Meyer i Allen) i sprawiedliwości organizacyjnej | ZO2-01 |
| ZO2-03 | E4 | L2 | Zachowania nieetyczne i kryminalne | studia II st. | niski | Opisać zachowania kontrproduktywne i nieetyczne zachowania prospołeczne wobec organizacji (UPB) | ZO2-01 |
| ZO2-04 | E4 | L2 | Zachowania obywatelskie (OCB) | studia II st. | niski | Wymienić wymiary OCB (altruizm, sumienność, sportowa postawa, uprzejmość, cnota obywatelska) | ZO2-01 |
| ZO2-05 | E4 | L2 | Zespoły pracownicze i bariery kształtowania zachowań | studia II st. | niski | Opisać zalety i wady zespołów (myślenie grupowe, próżniactwo społeczne) | ZO2-01 |

### ZM · Zarządzanie międzynarodowe (fakultet)

| id | etap | termin | temat | poziom | priorytet | umiec | zalezy_od |
|---|---|---|---|---|---|---|---|
| ZM-01 | E4 | L2 | Biznes międzynarodowy dziś; Przemysł 4.0 | studia II st. | niski | Opisać technologie Przemysłu 4.0 i ich wpływ na internacjonalizację | |
| ZM-02 | E4 | L2 | Środowisko biznesu międzynarodowego; globalizacja | studia II st. | niski | Wymienić czynniki i kontrowersje globalizacji | ZM-01 |
| ZM-03 | E4 | L2 | Koncentracja kapitału i korporacje transnarodowe | studia II st. | niski | Opisać korporację transnarodową i jej wpływ na gospodarki | ZM-02 |
| ZM-04 | E4 | L2 | Ekspansja zagraniczna: teorie wejścia na rynki | studia II st. | niski | Opisać paradygmat OLI (Dunning) i model Uppsala | ZM-02, MM-04 |
| ZM-05 | E4 | L2 | Łańcuch wartości, offshoring, atrakcyjność lokalizacji | studia II st. | niski | Odróżnić offshoring i outsourcing; wymienić kryteria lokalizacji | ZM-04 |
| ZM-06 | E4 | L2 | Strategie ponadnarodowe: adaptacja, standaryzacja | studia II st. | niski | Odróżnić strategie międzynarodową, wielonarodową, globalną i transnarodową (Bartlett i Ghoshal) | ZM-04 |
| ZM-07 | E4 | L2 | Globalny marketing i kulturowe aspekty biznesu międzynarodowego | studia II st. | niski | Opisać wymiary kultury Hofstede w kontekście zarządzania | ZM-06 |

## Poprawki po weryfikacji

- Godziny na temat w harmonogramie liczone są z ECTS (25 h za punkt minus godziny zajęć, z tego 60% na naukę tematów, podział w przedmiocie według priorytetu: wysoki 1,3, średni 1, niski 0,7). Pierwotny szacunek z poziomu tematu (7/11/14 h) dawał około 3350 h, czyli więcej niż cała praca własna z programu. PDS: 5 h × priorytet na temat, SEM: 8 h na etap pracy.
- Tematy bez własnych fiszek (27) dostają pytania ABCDE z fiszek całego przedmiotu.
- Pełny opis testów i niezależnego przeliczenia zadań: `zrodla-fic.md`, sekcja „Poprawki po weryfikacji”.
