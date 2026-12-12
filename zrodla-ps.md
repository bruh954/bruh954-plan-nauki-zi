# Źródła: Współczesne prawo spadkowe (UJ, studia podyplomowe)

Źródła, z których powstał plan, fiszki i zadania. Teksty ustaw pobrano 11–12 grudnia 2026 r. z API Sejmu (`https://api.sejm.gov.pl/eli/acts/<adres>/text.pdf`).

## Program studiów

1. Uchwała nr 31/IV/2024 Senatu UJ z 24.04.2024, zał. nr 6: program studiów podyplomowych „Współczesne prawo spadkowe” (WPiA UJ) – efekty uczenia się, opis studiów: <https://bip.uj.edu.pl/documents/1384597/155915226/uchw_nr_31_2024_zal_6.pdf/4877f2a5-2440-490a-8e94-83a06ce291ee>

## Ustawy (teksty jednolite)

2. Kodeks cywilny, t.j. Dz.U. 2026 poz. 795 (DU/2026/795) – księga IV (art. 922–1088), art. 29–32 (uznanie za zmarłego), art. 112 i 115 (terminy). Podstawa wszystkich tematów PSO, DU, TES, NSP, ZAC, SWS, DZS, UMS i generatorów udziałów, zachowku, długów i działu.
3. Ustawa o podatku od spadków i darowizn, t.j. Dz.U. 2026 poz. 478 (DU/2026/478) – art. 4a, 6, 9, 14, 15, 16: grupy, kwoty wolne, skala, zwolnienie najbliższych, terminy zgłoszenia.
4. Kodeks postępowania cywilnego, t.j. Dz.U. 2026 poz. 468 (DU/2026/468) – art. 628 (sąd spadku), 640 (oświadczenia spadkowe), 688–689 (dział spadku).
5. Prawo o notariacie, t.j. Dz.U. 2026 poz. 614 (DU/2026/614) – art. 95a–95p (akt poświadczenia dziedziczenia, Rejestr Spadkowy).
6. Ustawa o kosztach sądowych w sprawach cywilnych, t.j. Dz.U. 2025 poz. 1228 (DU/2025/1228) – art. 49 i 51 (opłaty w sprawach spadkowych).
7. Ustawa o zarządzie sukcesyjnym przedsiębiorstwem osoby fizycznej, t.j. Dz.U. 2021 poz. 170 (DU/2021/170) – art. 12, 59, 60. Późniejszych zmian nie sprawdzano.
8. Ustawa o fundacji rodzinnej, Dz.U. 2023 poz. 326 (DU/2023/326) – art. 2, 22, 23, 26, 43, fundusz założycielski. Tekst pierwotny; nowelizacji nie sprawdzano.
9. Prawo o aktach stanu cywilnego, t.j. Dz.U. 2026 poz. 393 (DU/2026/393) – art. 93 (zgłoszenie zgonu).
10. Ustawa o cmentarzach i chowaniu zmarłych, t.j. Dz.U. 2025 poz. 1590 (DU/2025/1590) – art. 10 (prawo pochowania).
11. Prawo bankowe, t.j. Dz.U. 2026 poz. 38 (DU/2026/38) – art. 56 (dyspozycja wkładem na wypadek śmierci).
12. Prawo prywatne międzynarodowe, t.j. Dz.U. 2023 poz. 503 (DU/2023/503) – pobrane, tematy KOL opisano ogólnie.

## Nie udało się pobrać

- Rozporządzenie UE nr 650/2012 (EUR-Lex nie jest na liście dozwolonych hostów środowiska) – fiszki KOL z wiedzy ogólnej.
- Kodeks spółek handlowych (art. 60, 65, 183, 184, 333) – nie pobierano; fiszki SPP-F06 i SPP-F07 z wiedzy ogólnej.
- Strona studiów na `podyplomowe.uj.edu.pl` (błąd 502) – brak planu zajęć i kart przedmiotów.
- Prawo porównawcze (Niemcy, Francja, Anglia) – bez źródeł; fiszki PPO trzeba porównać z wykładem.

## Poprawki po weryfikacji

Rzeczy, które przy sprawdzaniu w tekstach ustaw okazały się inne niż w pierwszej wersji z pamięci:

- Art. 932 § 3 k.c.: bez małżonka i zstępnych **rodzice dziedziczą cały spadek po równo**; rodzeństwo dziedziczy tylko udział zmarłego rodzica (nie ma reguły „rodzic ¼ obok rodzeństwa”). Art. 932 § 6: zmarły rodzic, brak rodzeństwa → drugi rodzic obok małżonka ma ½.
- Art. 934 § 2¹ k.c.: dziedziczą też wnuki dziadków (dzieci zmarłych ciotek i wujów); dalsi krewni nie.
- Skala podatku, II grupa: kwota stała w trzecim progu to **1644,50 zł** (nie 1644,60 zł).
- Opłata od wniosku o stwierdzenie nabycia spadku i o odebranie oświadczenia to **100 zł** (nie 50 zł).
- Art. 1048 § 2 k.c.: można zrzec się samego zachowku – dopisane do UMS-01.

## Jak sprawdzono zadania

- `node narzedzia/test-generatorow.js 500`: 66 tematów, 16 z kazusami obliczeniowymi, ponad 40 000 losowań, 0 błędów (NaN, powtórzone opcje, puste rozwiązania).
- Niezależne przeliczenie w Pythonie: skala podatku (6570 porównań, ułamki dokładne), dni robocze z biblioteką `holidays` dla Polski 2025–2032 (960 dat, z Wigilią od 2025 r.), udziały z art. 931 – 0 różnic.
- Ręczne sprawdzenie po kilka wylosowanych zadań z każdego generatora (udziały, przyrost, terminy, długi, zachowek, dział, podatek, uznanie za zmarłego, zarząd sukcesyjny).
- Nie sprawdzono: czy art. 115 k.c. stosuje się do terminu na powołanie zarządcy sukcesyjnego (przyjęto, że tak).
