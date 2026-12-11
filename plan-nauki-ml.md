# Plan nauki: Marketing i logistyka (UJ, II stopień, niestacjonarne, 2026/27)

Plik jest specyfikacją danych dla aplikacji do nauki (`web/index.html`). Tematy pochodzą z kart przedmiotów (sylabusów) w serwisie Sylabus UJ dla kierunku **Marketing i logistyka**, Wydział Zarządzania i Komunikacji Społecznej, studia drugiego stopnia, niestacjonarne, profil ogólnoakademicki, cykl kształcenia 2026/27, 4 semestry ([strona kierunku](https://sylabus.uj.edu.pl/pl/9/2/3/9/184)). Pola `poziom`, `priorytet`, `umiec` i `zalezy_od` to ocena autora planu, nie zapis z kart.

## Założenia

- Plan obejmuje wszystkie przedmioty z planu studiów (25 przedmiotów, 4 terminy sesji). Pominięte jest tylko szkolenie BHK (4 h, 0 ECTS, osobny dokument PDF).
- Terminy: Z1 = sesja zimowa 2026/27 (semestr 1), L1 = sesja letnia 2027 (semestr 2), Z2 = sesja zimowa 2027/28 (semestr 3), L2 = sesja letnia 2028 (semestr 4). Etap nauki wynika z terminu: E1 przed Z1, E2 przed L1, E3 przed Z2, E4 przed L2.
- Daty końca sesji w harmonogramie są orientacyjne: Z1 2027-02-15, L1 2027-06-30, Z2 2028-02-15, L2 2028-06-30. Trzeba je sprawdzić w organizacji roku akademickiego UJ i w USOSweb.
- Godziny nauki na temat: liczba godzin „przygotowanie do egzaminu” z bilansu ECTS karty, podzielona na tematy przedmiotu wagami priorytet (wysoki 1,3, średni 1, niski 0,7) × poziom (studia II stopnia 1, liceum 0,85, studia I stopnia 0,75, bo to powtórka). Gdy karta nie podaje takich godzin (zaliczenie projektem), przyjęto 8 h na przedmiot.
- Seminarium magisterskie jest w planie jako trzy kamienie milowe pracy (po jednym na semestr 2, 3 i 4), ale harmonogram nie liczy dla niego godzin: praca dyplomowa idzie osobnym torem z promotorem.
- Business English: semestr 1 kończy się zaliczeniem na ocenę, semestr 2 egzaminem, dlatego przedmiot jest przypisany do L1. Słownictwo jest w fiszkach.
- Kolejność w harmonogramie: termin sesji, a w obrębie terminu przedmioty od najbardziej ścisłych: STAT, BO, RZ, MAK, LOG, MBN, MEL, CRM, dalej opisowe.
- Zakres Incoterms w LMI-02, modele 1PL–5PL w RUL-02, SCCT w PR-05 i podobne doprecyzowania to typowe treści podręczników z literatury kart, a nie dosłowny zapis kart. Karty podają tylko ogólny temat.
- Żadna karta nie podaje wymagań wstępnych (Prawo cywilne: „zaliczenie studiów I stopnia”). Zależności `zalezy_od` to ocena autora.

## Model danych

| Pole | Opis |
|---|---|
| `id` | unikalny identyfikator tematu, prefiks = skrót przedmiotu |
| `przedmiot` | nazwa przedmiotu z planu studiów |
| `karta` | identyfikator karty w Sylabus UJ (`https://sylabus.uj.edu.pl/pl/document/<karta>.pdf`) |
| `termin` | termin sesji (Z1, L1, Z2, L2) |
| `etap_nauki` | E1 przed Z1, E2 przed L1, E3 przed Z2, E4 przed L2 |
| `temat` | zagadnienie z treści programowych karty |
| `poziom` | `liceum`, `studia I stopnia` (powtórka), `studia II stopnia` (nowe) |
| `priorytet` | `wysoki`, `sredni`, `niski` |
| `umiec` | co trzeba umieć po temacie (z tego powstają zadania i fiszki) |
| `zalezy_od` | lista `id` tematów, które trzeba znać wcześniej |
| `godziny` | szacowane godziny nauki do egzaminu (patrz założenia) |
| `status` | `todo`, `w_trakcie`, `zrobione` (domyślnie `todo`) |

## Przedmioty

```yaml
przedmioty:
  - skrot: STAT
    nazwa: Statystyka matematyczna
    karta: 5dd01fe9-8e70-4309-b83a-a70f2e42e6fd
    kod: UJ.WZMILN.21.03864.26
    termin: Z1
    ects: 4
    godziny: 20
    forma: wykład 10 h, ćwiczenia 10 h
    dyscyplina: Matematyka
    przygotowanie_do_egzaminu_h: 35
    zaliczenie: "egzamin: test jednokrotnego wyboru, 10 pytań, błędna odpowiedź −½ pkt, zaliczenie od 4 pkt; ćwiczenia: test wielokrotnego wyboru (2 z 4), od 5 pkt"
  - skrot: RZ
    nazwa: Rachunkowość zarządcza
    karta: f6316f48-2187-4761-a2cc-8669f5fbbde8
    kod: UJ.WZMILN.21.03894.26
    termin: Z1
    ects: 4
    godziny: 30
    forma: wykład 15 h, ćwiczenia 15 h
    dyscyplina: Ekonomia i finanse
    przygotowanie_do_egzaminu_h: 30
    zaliczenie: "egzamin: test jedno- lub wielokrotnego wyboru, od 51%; wcześniej zaliczenie ćwiczeń (test z zadań, od 51%)"
  - skrot: LOG
    nazwa: Logistyka
    karta: 942f415f-0120-4bf0-b2f9-14ceb8c5e2f2
    kod: UJ.WZMILN.21.03922.26
    termin: Z1
    ects: 4
    godziny: 20
    forma: konwersatorium 20 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: 25
    zaliczenie: "egzamin: test 20 pytań jednokrotnego wyboru, 11–12 pkt = 3,0 … 19–20 pkt = 5,0"
  - skrot: KZ
    nazwa: Koncepcje zarządzania
    karta: 3e5020db-a4d2-45a8-8a12-1e022ded4166
    kod: UJ.WZMILN.21.03915.26
    termin: Z1
    ects: 4
    godziny: 30
    forma: wykład 30 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: 40
    zaliczenie: "egzamin: test jednokrotnego wyboru, od 50% + 1 pkt"
  - skrot: MK2
    nazwa: Marketing II
    karta: 2db4fc43-d4d8-4640-989b-cda26e1cd774
    kod: UJ.WZMILN.21.04213.26
    termin: Z1
    ects: 4
    godziny: 20
    forma: wykład 20 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: 10
    zaliczenie: "obecność 20%, test jednokrotnego wyboru 20–25 pytań w 30 min (40%), projekt z prezentacją (40%)"
  - skrot: MMI
    nazwa: Marketing międzynarodowy
    karta: c328a418-588f-40a8-8a2f-127c98dae5e3
    kod: UJ.WZMILN.21.00656.26
    termin: Z1
    ects: 4
    godziny: 30
    forma: konwersatorium 30 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: 30
    zaliczenie: "projekt z prezentacją; egzamin pisemny: 3 pytania otwarte, od 50% + 1 pkt"
  - skrot: MBN
    nazwa: Metodyka badań naukowych II
    karta: ceaf3aa4-f972-4b15-ae96-400c7219234d
    kod: UJ.WZMILN.21.18747.26
    termin: Z1
    ects: 3
    godziny: 20
    forma: konwersatorium 20 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: 30
    zaliczenie: "egzamin: test (80%) + zarys rozdziału metodologicznego w grupie (20%), od 60%"
  - skrot: ZS2
    nazwa: Zarządzanie strategiczne II
    karta: d9f69c21-2131-40f1-b4ad-51e8c5924493
    kod: UJ.WZMILN.21.03916.26
    termin: Z1
    ects: 4
    godziny: 20
    forma: wykład 10 h, ćwiczenia 10 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: 20
    zaliczenie: "egzamin pisemny po zaliczeniu ćwiczeń (projekt grupowy lub kolokwium)"
  - skrot: BO
    nazwa: Badania operacyjne
    karta: 0475bbce-58a9-452e-89bc-6b773059cb9d
    kod: UJ.WZMILN.22.03921.26
    termin: L1
    ects: 4
    godziny: 20
    forma: wykład 10 h, ćwiczenia 10 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: 20
    zaliczenie: "egzamin pisemny po zaliczeniu ćwiczeń (projekt, prezentacja lub kolokwium)"
  - skrot: MAK
    nazwa: Makroekonomia II
    karta: d4762e11-e127-4fb1-8004-a1e884f7c429
    kod: UJ.WZMILN.22.03918.26
    termin: L1
    ects: 4
    godziny: 30
    forma: wykład 15 h, ćwiczenia 15 h
    dyscyplina: Ekonomia i finanse
    przygotowanie_do_egzaminu_h: 20
    zaliczenie: "egzamin pisemny; dopuszczenie: zaliczone ćwiczenia + opracowanie 5 bloków tematycznych (min. 7000 słów, PDF)"
  - skrot: BE
    nazwa: Business English
    karta: f1e0711b-14a2-453c-b4ae-dc75cf7111ed
    kod: UJ.WZMILN.23.00650.26
    termin: L1
    ects: 0 + 4
    godziny: 40
    forma: lektorat 20 h w semestrze 1 i 20 h w semestrze 2
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: 10
    zaliczenie: "sem. 1: zaliczenie na ocenę (test od 60% + część ustna); sem. 2: egzamin pisemny od 60%"
  - skrot: ETY
    nazwa: Etyka w zarządzaniu przedsiębiorstwem
    karta: a703908a-15b1-42fd-a430-623493399661
    kod: UJ.WZMILN.22.12663.26
    termin: L1
    ects: 4
    godziny: 20
    forma: wykład 20 h
    dyscyplina: Filozofia
    przygotowanie_do_egzaminu_h: 25
    zaliczenie: "nieobowiązkowe testy na wykładach albo egzamin w sesji (pytania otwarte i zamknięte); można opuścić 20% zajęć"
  - skrot: MEL
    nazwa: Marketing elektroniczny
    karta: 475c7dda-fda3-463e-ab82-9032ee228b64
    kod: UJ.WZMILN.22.04214.26
    termin: L1
    ects: 2
    godziny: 10
    forma: konwersatorium 10 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: brak w karcie (przyjęto 8)
    zaliczenie: "projekt grupowy: kampania e-marketingowa na podstawie briefu + prezentacja rekomendacji"
  - skrot: ZP
    nazwa: Zarządzanie procesami
    karta: 83639d26-90ce-4fb0-8905-07a53cfa4680
    kod: UJ.WZMILN.22.03920.26
    termin: L1
    ects: 4
    godziny: 20
    forma: wykład 20 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: 35
    zaliczenie: "egzamin: test jednokrotnego wyboru, od 51%"
  - skrot: SEM
    nazwa: Seminarium magisterskie
    karta: ddd8c498-20ef-4a93-ab8b-67ad7db238a9
    kod: UJ.WZMILN.2E.14330.26
    termin: L1, Z2, L2
    ects: 5 + 5 + 10
    godziny: 90
    forma: seminarium 30 h w semestrach 2, 3 i 4
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: brak w karcie (przyjęto 8)
    zaliczenie: "zaliczenie: postęp pracy wg promotora (sem. 2 konspekt i założenia rozdziału, sem. 3 kolejne rozdziały, sem. 4 złożenie pracy)"
  - skrot: LMI
    nazwa: Logistyka międzynarodowa
    karta: ed07c2f2-255b-46ee-8aa7-f672188fd20a
    kod: UJ.WZMILN.24.04218.26
    termin: Z2
    ects: 2
    godziny: 10
    forma: wykład 10 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: brak w karcie (przyjęto 8)
    zaliczenie: "projekt: prezentacja 20–30 slajdów z bibliografią, temat na pierwszych zajęciach (PEGAZ)"
  - skrot: MB
    nazwa: Marketing bezpośredni
    karta: 4990cbe6-0507-47ce-8ef8-a00298065daa
    kod: UJ.WZMILN.24.04217.26
    termin: Z2
    ects: 2
    godziny: 10
    forma: konwersatorium 10 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: brak w karcie (przyjęto 8)
    zaliczenie: "projekt: skrypt rozmowy sprzedażowej; gdy niezaliczony, test pisemny"
  - skrot: PRZ
    nazwa: Przedsiębiorczość II
    karta: e92aaaef-7fe3-4b08-8600-0137297ac8ff
    kod: UJ.WZMILN.24.03926.26
    termin: Z2
    ects: 4
    godziny: 20
    forma: wykład 20 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: 30
    zaliczenie: "egzamin końcowy i/lub projekt z prezentacją"
  - skrot: PSY
    nazwa: Psychologia w zarządzaniu
    karta: a5150b89-160e-4fbd-acad-faab33f042fa
    kod: UJ.WZMILN.24.03927.26
    termin: Z2
    ects: 4
    godziny: 20
    forma: wykład 20 h
    dyscyplina: Psychologia
    przygotowanie_do_egzaminu_h: 15
    zaliczenie: "egzamin: 5 pytań otwartych po 0–1 pkt, zaliczenie od 2,5 pkt"
  - skrot: ZK
    nazwa: Zachowania konsumenckie
    karta: 247ea46d-9b77-4c10-9553-8d7fe8277695
    kod: UJ.WZMILN.24.04216.26
    termin: Z2
    ects: 2
    godziny: 10
    forma: wykład 10 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: 15
    zaliczenie: "obecność 20%, test jednokrotnego wyboru 20–25 pytań (40%), projekt z prezentacją (40%)"
  - skrot: CRM
    nazwa: Zarządzanie relacjami z klientem
    karta: b441e095-6a50-4aa6-95d3-6b90c379c99c
    kod: UJ.WZMILN.24.04215.26
    termin: Z2
    ects: 2
    godziny: 10
    forma: wykład 10 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: 10
    zaliczenie: "obecność 20%, test jednokrotnego wyboru 20–25 pytań (40%), projekt z prezentacją (40%)"
  - skrot: KO
    nazwa: Kultura organizacji
    karta: ecadcfa8-d40e-488e-8ca4-c1b83754386d
    kod: UJ.WZMILN.28.04223.26
    termin: L2
    ects: 3
    godziny: 15
    forma: wykład 15 h
    dyscyplina: Nauki socjologiczne
    przygotowanie_do_egzaminu_h: 15
    zaliczenie: "do wyboru: test 0–20 pkt albo projekt zespołowy z prezentacją 0–20 pkt; zaliczenie od 12 pkt"
  - skrot: PC
    nazwa: Prawo cywilne
    karta: fe2dc111-3f82-4072-84c0-17a183b22ad8
    kod: UJ.WZMILN.28.00653.26
    termin: L2
    ects: 4
    godziny: 20
    forma: wykład 20 h
    dyscyplina: Nauki prawne
    przygotowanie_do_egzaminu_h: 30
    zaliczenie: "egzamin: test jedno- i wielokrotnego wyboru, 30 pytań, od 50% + 1 pkt"
  - skrot: PR
    nazwa: Public relations
    karta: b99e7f24-eac0-4530-bca7-b23fcafb5e52
    kod: UJ.WZMILN.28.02233.26
    termin: L2
    ects: 2
    godziny: 10
    forma: wykład 10 h
    dyscyplina: Nauki socjologiczne
    przygotowanie_do_egzaminu_h: brak w karcie (przyjęto 8)
    zaliczenie: "prezentacja grupowa (70% treść, 30% forma) przy maks. 2 nieobecnościach; inaczej egzamin pisemny"
  - skrot: RUL
    nazwa: Rynek usług logistycznych
    karta: d62e40b5-60aa-4048-a041-0c06a18c47ca
    kod: UJ.WZMILN.28.04222.26
    termin: L2
    ects: 2
    godziny: 10
    forma: konwersatorium 10 h
    dyscyplina: Nauki o zarządzaniu i jakości
    przygotowanie_do_egzaminu_h: 10
    zaliczenie: "prace pisemne na zajęciach zwalniają z egzaminu; pozostali piszą egzamin"
```

## Tematy

### E1: przed sesją Z1 (semestr 1) (49 tematów, ok. 221 h)

```yaml
- id: STAT-01
  przedmiot: Statystyka matematyczna
  karta: 5dd01fe9-8e70-4309-b83a-a70f2e42e6fd
  termin: Z1
  etap_nauki: E1
  temat: "Najważniejsze pojęcia rachunku prawdopodobieństwa i statystyki matematycznej (zdarzenie, prawdopodobieństwo, zmienna losowa, wartość oczekiwana, wariancja, populacja, próba, parametr, statystyka)"
  poziom: liceum
  priorytet: wysoki
  umiec: "Liczyć prawdopodobieństwo klasyczne, wartość oczekiwaną i wariancję zmiennej dyskretnej; odróżniać parametr populacji od statystyki z próby"
  zalezy_od: []
  godziny: 5,5
  status: todo
- id: STAT-02
  przedmiot: Statystyka matematyczna
  karta: 5dd01fe9-8e70-4309-b83a-a70f2e42e6fd
  termin: Z1
  etap_nauki: E1
  temat: "Wybrane rozkłady prawdopodobieństwa zmiennych losowych (dwumianowy, Poissona, normalny i standaryzacja, t-Studenta, chi-kwadrat, F)"
  poziom: studia I stopnia
  priorytet: wysoki
  umiec: "Liczyć prawdopodobieństwa z rozkładu dwumianowego i normalnego (standaryzacja, tablica Φ), wiedzieć, kiedy używa się rozkładu t, chi-kwadrat i F"
  zalezy_od: [STAT-01]
  godziny: 5
  status: todo
- id: STAT-03
  przedmiot: Statystyka matematyczna
  karta: 5dd01fe9-8e70-4309-b83a-a70f2e42e6fd
  termin: Z1
  etap_nauki: E1
  temat: "Estymacja punktowa i przedziałowa dla wartości oczekiwanej, wariancji oraz wskaźnika struktury"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Budować przedziały ufności dla średniej (z i t), wariancji (chi-kwadrat) i frakcji; interpretować poziom ufności; wyznaczać minimalną liczebność próby"
  zalezy_od: [STAT-02]
  godziny: 6,5
  status: todo
- id: STAT-04
  przedmiot: Statystyka matematyczna
  karta: 5dd01fe9-8e70-4309-b83a-a70f2e42e6fd
  termin: Z1
  etap_nauki: E1
  temat: "Weryfikacja hipotez statystycznych dla jednej próby (wartość oczekiwana, wariancja, wskaźnik struktury)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Stawiać H0 i H1, liczyć statystykę testową, wyznaczać obszar krytyczny i p-value, rozumieć błąd I i II rodzaju"
  zalezy_od: [STAT-03]
  godziny: 6,5
  status: todo
- id: STAT-05
  przedmiot: Statystyka matematyczna
  karta: 5dd01fe9-8e70-4309-b83a-a70f2e42e6fd
  termin: Z1
  etap_nauki: E1
  temat: "Weryfikacja hipotez dla dwóch prób (dwie średnie, dwie wariancje, dwa wskaźniki struktury)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Porównywać dwie średnie (test z lub t), dwie wariancje (test F) i dwie frakcje (test z)"
  zalezy_od: [STAT-04]
  godziny: 6,5
  status: todo
- id: STAT-06
  przedmiot: Statystyka matematyczna
  karta: 5dd01fe9-8e70-4309-b83a-a70f2e42e6fd
  termin: Z1
  etap_nauki: E1
  temat: "Wybrane testy nieparametryczne: test serii, testy normalności rozkładu, testy dla dwóch median"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Policzyć liczbę serii i ocenić losowość próby, wybrać test normalności (chi-kwadrat zgodności, Shapiro-Wilka, Kołmogorowa-Lillieforsa), porównać mediany testem Manna-Whitneya"
  zalezy_od: [STAT-04]
  godziny: 5
  status: todo
- id: RZ-01
  przedmiot: Rachunkowość zarządcza
  karta: f6316f48-2187-4761-a2cc-8669f5fbbde8
  termin: Z1
  etap_nauki: E1
  temat: "Rachunkowość zarządcza jako źródło informacji dla decydentów; różnice między rachunkowością zarządczą a finansową; typy problemów decyzyjnych"
  poziom: studia I stopnia
  priorytet: sredni
  umiec: "Wymienić różnice między rachunkowością zarządczą a finansową (adresat, regulacje, horyzont, szczegółowość) i typy decyzji, które wspiera"
  zalezy_od: []
  godziny: 3,5
  status: todo
- id: RZ-02
  przedmiot: Rachunkowość zarządcza
  karta: f6316f48-2187-4761-a2cc-8669f5fbbde8
  termin: Z1
  etap_nauki: E1
  temat: "Decyzyjne klasyfikacje kosztów (stałe, zmienne, bezpośrednie, pośrednie, istotne, obojętne, zapadłe) i klasyfikacja kosztów w rachunkowości finansowej (koszty produktu i okresu, techniczny koszt wytworzenia, koszt własny)"
  poziom: studia I stopnia
  priorytet: wysoki
  umiec: "Przypisać koszt do właściwej kategorii, policzyć koszt całkowity i jednostkowy przy różnej skali produkcji"
  zalezy_od: [RZ-01]
  godziny: 4,5
  status: todo
- id: RZ-03
  przedmiot: Rachunkowość zarządcza
  karta: f6316f48-2187-4761-a2cc-8669f5fbbde8
  termin: Z1
  etap_nauki: E1
  temat: "Rachunek kosztów pełnych (kalkulacja kosztu jednostkowego, wycena zapasów, wynik finansowy)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Policzyć jednostkowy koszt wytworzenia i wynik przy rachunku kosztów pełnych, także gdy produkcja różni się od sprzedaży"
  zalezy_od: [RZ-02]
  godziny: 6
  status: todo
- id: RZ-04
  przedmiot: Rachunkowość zarządcza
  karta: f6316f48-2187-4761-a2cc-8669f5fbbde8
  termin: Z1
  etap_nauki: E1
  temat: "Rachunek kosztów zmiennych i analiza kontrybucji (rachunek marż pokrycia)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Liczyć marżę pokrycia jednostkową i całkowitą, wynik w rachunku kosztów zmiennych, różnicę wyniku względem rachunku kosztów pełnych"
  zalezy_od: [RZ-03]
  godziny: 6
  status: todo
- id: RZ-05
  przedmiot: Rachunkowość zarządcza
  karta: f6316f48-2187-4761-a2cc-8669f5fbbde8
  termin: Z1
  etap_nauki: E1
  temat: "Rachunek kosztów działań (ABC), rachunek kosztów docelowych (target costing), założenia zarządzania kosztami"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Policzyć stawkę nośnika kosztów i przypisać koszty działań do produktu; wyznaczyć koszt docelowy z ceny rynkowej i oczekiwanej marży"
  zalezy_od: [RZ-02]
  godziny: 4,5
  status: todo
- id: RZ-06
  przedmiot: Rachunkowość zarządcza
  karta: f6316f48-2187-4761-a2cc-8669f5fbbde8
  termin: Z1
  etap_nauki: E1
  temat: "Analiza progu rentowności: analiza wrażliwości, margines bezpieczeństwa, dźwignia operacyjna"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Policzyć próg rentowności ilościowo i wartościowo, sprzedaż dla zysku docelowego, margines bezpieczeństwa i stopień dźwigni operacyjnej"
  zalezy_od: [RZ-04]
  godziny: 6
  status: todo
- id: LOG-01
  przedmiot: Logistyka
  karta: 942f415f-0120-4bf0-b2f9-14ceb8c5e2f2
  termin: Z1
  etap_nauki: E1
  temat: "Pojęcie i rozwój logistyki"
  poziom: studia I stopnia
  priorytet: sredni
  umiec: "Zdefiniować logistykę, podać zasadę 7W (7R) i etapy rozwoju logistyki"
  zalezy_od: []
  godziny: 3
  status: todo
- id: LOG-02
  przedmiot: Logistyka
  karta: 942f415f-0120-4bf0-b2f9-14ceb8c5e2f2
  termin: Z1
  etap_nauki: E1
  temat: "Procesy logistyczne w zarządzaniu przedsiębiorstwem i infrastruktura procesów logistycznych"
  poziom: studia I stopnia
  priorytet: sredni
  umiec: "Wymienić procesy logistyczne (przepływ dóbr i informacji, magazynowanie, transport, gospodarka zapasami, opakowania) i elementy infrastruktury"
  zalezy_od: [LOG-01]
  godziny: 3
  status: todo
- id: LOG-03
  przedmiot: Logistyka
  karta: 942f415f-0120-4bf0-b2f9-14ceb8c5e2f2
  termin: Z1
  etap_nauki: E1
  temat: "Zarządzanie logistycznym łańcuchem dostaw"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Wyjaśnić koncepcję SCM, efekt byczego bicza i sposoby integracji łańcucha (VMI, CPFR, ECR)"
  zalezy_od: [LOG-02]
  godziny: 5,5
  status: todo
- id: LOG-04
  przedmiot: Logistyka
  karta: 942f415f-0120-4bf0-b2f9-14ceb8c5e2f2
  termin: Z1
  etap_nauki: E1
  temat: "Logistyka procesów zaopatrzenia, produkcji i dystrybucji"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Policzyć ekonomiczną wielkość zamówienia, punkt ponownego zamówienia i zapas bezpieczeństwa; przeprowadzić analizę ABC; opisać MRP, JIT i kanały dystrybucji"
  zalezy_od: [LOG-02]
  godziny: 5,5
  status: todo
- id: LOG-05
  przedmiot: Logistyka
  karta: 942f415f-0120-4bf0-b2f9-14ceb8c5e2f2
  termin: Z1
  etap_nauki: E1
  temat: "Strategie logistyczne i koszty logistyki"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Rozróżnić strategie logistyczne (lean, agile, leagile, outsourcing), grupy kosztów logistyki i zasadę wymienności kosztów (trade-off); policzyć poziom obsługi klienta"
  zalezy_od: [LOG-04]
  godziny: 4
  status: todo
- id: LOG-06
  przedmiot: Logistyka
  karta: 942f415f-0120-4bf0-b2f9-14ceb8c5e2f2
  termin: Z1
  etap_nauki: E1
  temat: "Logistyka międzynarodowa (wybrane aspekty), informatyczne wspomaganie procesów logistycznych, koncepcje i metody zarządzania logistycznego (case studies)"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Znać systemy WMS, TMS, ERP, EDI, kody kreskowe GS1 i RFID; omówić przykład wdrożenia koncepcji logistycznej"
  zalezy_od: [LOG-03]
  godziny: 4
  status: todo
- id: KZ-01
  przedmiot: Koncepcje zarządzania
  karta: 3e5020db-a4d2-45a8-8a12-1e022ded4166
  termin: Z1
  etap_nauki: E1
  temat: "Prekursorzy koncepcji zarządzania; szkoła klasyczna, behawioralna, ilościowa; współczesna szkoła P. Druckera"
  poziom: studia I stopnia
  priorytet: wysoki
  umiec: "Przypisać autorów (Taylor, Fayol, Weber, Mayo, Maslow, McGregor, Drucker) do szkół i ich główne idee (np. 14 zasad Fayola, MBO)"
  zalezy_od: []
  godziny: 6
  status: todo
- id: KZ-02
  przedmiot: Koncepcje zarządzania
  karta: 3e5020db-a4d2-45a8-8a12-1e022ded4166
  termin: Z1
  etap_nauki: E1
  temat: "Lean management, outsourcing, benchmarking"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Znać 5 zasad lean i rodzaje marnotrawstwa, rodzaje outsourcingu i benchmarkingu oraz etapy ich wdrażania"
  zalezy_od: [KZ-01]
  godziny: 8
  status: todo
- id: KZ-03
  przedmiot: Koncepcje zarządzania
  karta: 3e5020db-a4d2-45a8-8a12-1e022ded4166
  termin: Z1
  etap_nauki: E1
  temat: "Zarządzanie przez innowacje, Time Based Management, Customer management"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Rozróżnić rodzaje innowacji (produktowe, procesowe, organizacyjne, marketingowe; przełomowe i inkrementalne), cele TBM (skrócenie cyklu) i istotę orientacji na klienta"
  zalezy_od: [KZ-01]
  godziny: 6
  status: todo
- id: KZ-04
  przedmiot: Koncepcje zarządzania
  karta: 3e5020db-a4d2-45a8-8a12-1e022ded4166
  termin: Z1
  etap_nauki: E1
  temat: "CSR, zarządzanie różnorodnością, zarządzanie talentami"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Wyjaśnić piramidę CSR Carrolla, normę ISO 26000, wymiary różnorodności i etapy zarządzania talentami"
  zalezy_od: [KZ-01]
  godziny: 6
  status: todo
- id: KZ-05
  przedmiot: Koncepcje zarządzania
  karta: 3e5020db-a4d2-45a8-8a12-1e022ded4166
  termin: Z1
  etap_nauki: E1
  temat: "Struktury organizacyjne; organizacja sieciowa i wirtualna; organizacja ucząca się"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozróżnić struktury (liniowa, funkcjonalna, sztabowo-liniowa, dywizjonalna, macierzowa) i znać pięć dyscyplin organizacji uczącej się Senge’a"
  zalezy_od: [KZ-01]
  godziny: 8
  status: todo
- id: KZ-06
  przedmiot: Koncepcje zarządzania
  karta: 3e5020db-a4d2-45a8-8a12-1e022ded4166
  termin: Z1
  etap_nauki: E1
  temat: "AI w procesach zarządzania; Agile management"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Znać zastosowania AI w zarządzaniu i jej ryzyka, wartości Manifestu Agile i role w Scrumie"
  zalezy_od: [KZ-01]
  godziny: 6
  status: todo
- id: MK2-01
  przedmiot: Marketing II
  karta: 2db4fc43-d4d8-4640-989b-cda26e1cd774
  termin: Z1
  etap_nauki: E1
  temat: "Założenia klasycznej koncepcji marketingu, rozwój orientacji marketingowych przedsiębiorstw, uwarunkowania działania na rynku, tendencje rozwoju współczesnego marketingu"
  poziom: studia I stopnia
  priorytet: wysoki
  umiec: "Rozróżnić orientacje (produkcyjna, produktowa, sprzedażowa, marketingowa, społeczna), znać marketing-mix 4P/7P i etapy Marketing 1.0–6.0"
  zalezy_od: []
  godziny: 2
  status: todo
- id: MK2-02
  przedmiot: Marketing II
  karta: 2db4fc43-d4d8-4640-989b-cda26e1cd774
  termin: Z1
  etap_nauki: E1
  temat: "Nowoczesne metody badań marketingowych; strategia segmentacji rynku"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Wymienić kryteria segmentacji, strategie wyboru rynku docelowego i pozycjonowanie (STP); rozróżnić badania ilościowe i jakościowe (CAWI, CATI, FGI, IDI, eye-tracking)"
  zalezy_od: [MK2-01]
  godziny: 2,5
  status: todo
- id: MK2-03
  przedmiot: Marketing II
  karta: 2db4fc43-d4d8-4640-989b-cda26e1cd774
  termin: Z1
  etap_nauki: E1
  temat: "Nowe metody i narzędzia promocji: etapy budowy kampanii promocyjnej, tradycyjne i nowoczesne instrumenty promocji, zintegrowana komunikacja marketingowa"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Ułożyć etapy kampanii, rozróżnić reklamę, promocję sprzedaży, PR, sprzedaż osobistą i marketing bezpośredni, wyjaśnić IMC i model AIDA"
  zalezy_od: [MK2-01]
  godziny: 2,5
  status: todo
- id: MK2-04
  przedmiot: Marketing II
  karta: 2db4fc43-d4d8-4640-989b-cda26e1cd774
  termin: Z1
  etap_nauki: E1
  temat: "Marketing społeczny i zrównoważony: etyka i CSR w marketingu, gospodarka o obiegu zamkniętym, planowane postarzanie produktu, zielony marketing a greenwashing"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Odróżnić marketing społeczny od społecznie odpowiedzialnego, rozpoznać greenwashing, opisać zasady GOZ"
  zalezy_od: [MK2-01]
  godziny: 2
  status: todo
- id: MK2-05
  przedmiot: Marketing II
  karta: 2db4fc43-d4d8-4640-989b-cda26e1cd774
  termin: Z1
  etap_nauki: E1
  temat: "Analiza zachowań konsumentów na podstawie danych rynkowych (studia przypadków, projekt)"
  poziom: studia II stopnia
  priorytet: niski
  umiec: "Przygotować projekt grupowy z analizą danych rynkowych i rekomendacjami"
  zalezy_od: [MK2-02]
  godziny: 1,5
  status: todo
- id: MMI-01
  przedmiot: Marketing międzynarodowy
  karta: c328a418-588f-40a8-8a2f-127c98dae5e3
  termin: Z1
  etap_nauki: E1
  temat: "Marketing międzynarodowy w powiązaniu z internacjonalizacją przedsiębiorstwa; pojęcie marketingu międzynarodowego i globalnego"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozróżnić etapy internacjonalizacji (model uppsalski) i orientacje EPRG (etnocentryczna, policentryczna, regiocentryczna, geocentryczna)"
  zalezy_od: []
  godziny: 5
  status: todo
- id: MMI-02
  przedmiot: Marketing międzynarodowy
  karta: c328a418-588f-40a8-8a2f-127c98dae5e3
  termin: Z1
  etap_nauki: E1
  temat: "Standaryzacja i adaptacja na rynku międzynarodowym"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Podać argumenty za standaryzacją i adaptacją oraz przykład podejścia „glokalnego”"
  zalezy_od: [MMI-01]
  godziny: 5
  status: todo
- id: MMI-03
  przedmiot: Marketing międzynarodowy
  karta: c328a418-588f-40a8-8a2f-127c98dae5e3
  termin: Z1
  etap_nauki: E1
  temat: "Międzynarodowe otoczenie przedsiębiorstw: ekonomiczno-rynkowe, demograficzne, społeczno-kulturowe, polityczne, prawno-administracyjne, naturalne"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Przeprowadzić analizę otoczenia rynku zagranicznego, znać wymiary kultury Hofstedego"
  zalezy_od: [MMI-01]
  godziny: 3,5
  status: todo
- id: MMI-04
  przedmiot: Marketing międzynarodowy
  karta: c328a418-588f-40a8-8a2f-127c98dae5e3
  termin: Z1
  etap_nauki: E1
  temat: "Strategie wejścia przedsiębiorstw na rynki międzynarodowe"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Uszeregować formy wejścia od najmniejszego do największego zaangażowania i ryzyka (eksport pośredni, bezpośredni, licencja, franczyza, joint venture, inwestycja bezpośrednia)"
  zalezy_od: [MMI-01]
  godziny: 5
  status: todo
- id: MMI-05
  przedmiot: Marketing międzynarodowy
  karta: c328a418-588f-40a8-8a2f-127c98dae5e3
  termin: Z1
  etap_nauki: E1
  temat: "Elementy marketingu-mix na rynkach międzynarodowych: produkt, kanały dystrybucji, promocja i cena"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Policzyć eskalację ceny eksportowej, wyjaśnić dumping, ceny transferowe i szarą strefę importu równoległego"
  zalezy_od: [MMI-02]
  godziny: 5
  status: todo
- id: MMI-06
  przedmiot: Marketing międzynarodowy
  karta: c328a418-588f-40a8-8a2f-127c98dae5e3
  termin: Z1
  etap_nauki: E1
  temat: "Efekt kraju pochodzenia jako czynnik determinujący działania marketingowe"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Wyjaśnić efekt kraju pochodzenia (COO) i jego wpływ na decyzje konsumenta i strategię marki"
  zalezy_od: [MMI-01]
  godziny: 3,5
  status: todo
- id: MMI-07
  przedmiot: Marketing międzynarodowy
  karta: c328a418-588f-40a8-8a2f-127c98dae5e3
  termin: Z1
  etap_nauki: E1
  temat: "Międzynarodowe i globalne strategie konkurowania; organizacja marketingu międzynarodowego i jego struktury"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Rozróżnić strategie: międzynarodową, wielonarodową, globalną i transnarodową; struktury (dział eksportu, struktura geograficzna, produktowa, macierzowa)"
  zalezy_od: [MMI-04]
  godziny: 3,5
  status: todo
- id: MBN-01
  przedmiot: Metodyka badań naukowych II
  karta: ceaf3aa4-f972-4b15-ae96-400c7219234d
  termin: Z1
  etap_nauki: E1
  temat: "Zaawansowane zasady projektowania badań naukowych: język nauki i model IMRaD, problemy etyczne i prawne, trafność i rzetelność, standard projektu badawczego w pracy magisterskiej"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Znać strukturę IMRaD, zasady etyki badań (zgoda, anonimowość, plagiat) i różnicę między trafnością a rzetelnością"
  zalezy_od: []
  godziny: 4
  status: todo
- id: MBN-02
  przedmiot: Metodyka badań naukowych II
  karta: ceaf3aa4-f972-4b15-ae96-400c7219234d
  termin: Z1
  etap_nauki: E1
  temat: "Przebieg i uwarunkowania procesu badawczego: rodzaje badań, etapy, projektowanie badań w celu minimalizacji błędów"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Rozróżnić badania eksploracyjne, opisowe i wyjaśniające; przekrojowe i podłużne; ułożyć etapy procesu badawczego"
  zalezy_od: [MBN-01]
  godziny: 3
  status: todo
- id: MBN-03
  przedmiot: Metodyka badań naukowych II
  karta: ceaf3aa4-f972-4b15-ae96-400c7219234d
  termin: Z1
  etap_nauki: E1
  temat: "Krytyczna analiza literatury naukowej: przegląd literatury i luka badawcza, założenia systematycznego przeglądu literatury"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Opisać etapy systematycznego przeglądu literatury (PRISMA) i uzasadnić lukę badawczą"
  zalezy_od: [MBN-01]
  godziny: 3
  status: todo
- id: MBN-04
  przedmiot: Metodyka badań naukowych II
  karta: ceaf3aa4-f972-4b15-ae96-400c7219234d
  termin: Z1
  etap_nauki: E1
  temat: "Formułowanie problemów i hipotez badawczych: model badawczy, zmienne i wskaźniki, operacjonalizacja, skale pomiarowe"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Poprawnie sformułować problem i hipotezę, rozpoznać zmienną zależną, niezależną, pośredniczącą i moderującą, rozpoznać skalę pomiaru"
  zalezy_od: [MBN-02]
  godziny: 4
  status: todo
- id: MBN-05
  przedmiot: Metodyka badań naukowych II
  karta: ceaf3aa4-f972-4b15-ae96-400c7219234d
  termin: Z1
  etap_nauki: E1
  temat: "Dobór strategii badawczej: metody ilościowe i jakościowe, eksperyment, studium przypadku"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Dobrać metodę do problemu, znać schemat eksperymentu (grupa kontrolna, randomizacja) i kryteria studium przypadku"
  zalezy_od: [MBN-04]
  godziny: 4
  status: todo
- id: MBN-06
  przedmiot: Metodyka badań naukowych II
  karta: ceaf3aa4-f972-4b15-ae96-400c7219234d
  termin: Z1
  etap_nauki: E1
  temat: "Budowa narzędzi pomiarowych: kwestionariusz, trafność i rzetelność, redukcja stronniczości respondentów, anonimowość i ochrona danych"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozpoznać błędy w pytaniach ankietowych, wyjaśnić alfa Cronbacha i common method bias"
  zalezy_od: [MBN-04]
  godziny: 4
  status: todo
- id: MBN-07
  przedmiot: Metodyka badań naukowych II
  karta: ceaf3aa4-f972-4b15-ae96-400c7219234d
  termin: Z1
  etap_nauki: E1
  temat: "Metody doboru próby i analiza reprezentatywności"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozróżnić dobór probabilistyczny (losowy prosty, warstwowy, systematyczny, grupowy) i nieprobabilistyczny (celowy, kwotowy, kula śnieżna, dostępność); policzyć minimalną liczebność próby"
  zalezy_od: [MBN-02, STAT-03]
  godziny: 4
  status: todo
- id: MBN-08
  przedmiot: Metodyka badań naukowych II
  karta: ceaf3aa4-f972-4b15-ae96-400c7219234d
  termin: Z1
  etap_nauki: E1
  temat: "Redukcja i przygotowanie danych (instrukcja kodowa, pytania otwarte); interpretacja wyników, wnioski, ograniczenia i kierunki dalszych badań"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Przygotować instrukcję kodową i napisać część „ograniczenia badania” w pracy"
  zalezy_od: [MBN-06]
  godziny: 3
  status: todo
- id: ZS2-01
  przedmiot: Zarządzanie strategiczne II
  karta: d9f69c21-2131-40f1-b4ad-51e8c5924493
  termin: Z1
  etap_nauki: E1
  temat: "Rozwój teorii organizacji i zarządzania (w kontekście strategii)"
  poziom: studia I stopnia
  priorytet: niski
  umiec: "Wymienić szkoły myślenia strategicznego (planistyczna, pozycyjna, zasobowa, ewolucyjna)"
  zalezy_od: []
  godziny: 2
  status: todo
- id: ZS2-02
  przedmiot: Zarządzanie strategiczne II
  karta: d9f69c21-2131-40f1-b4ad-51e8c5924493
  termin: Z1
  etap_nauki: E1
  temat: "Definicje i rodzaje strategii"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozróżnić poziomy strategii (korporacyjna, biznesowa, funkcjonalna), strategie Portera, macierz Ansoffa i 5P Mintzberga"
  zalezy_od: [ZS2-01]
  godziny: 5
  status: todo
- id: ZS2-03
  przedmiot: Zarządzanie strategiczne II
  karta: d9f69c21-2131-40f1-b4ad-51e8c5924493
  termin: Z1
  etap_nauki: E1
  temat: "Wybrane modele zarządzania strategicznego"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Opisać fazy procesu zarządzania strategicznego, zrównoważoną kartę wyników (4 perspektywy) i mapę strategii"
  zalezy_od: [ZS2-02]
  godziny: 3,5
  status: todo
- id: ZS2-04
  przedmiot: Zarządzanie strategiczne II
  karta: d9f69c21-2131-40f1-b4ad-51e8c5924493
  termin: Z1
  etap_nauki: E1
  temat: "Analiza strategiczna (otoczenie dalsze i bliższe, zasoby)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Przeprowadzić analizę PESTEL i pięciu sił Portera, znać model VRIO"
  zalezy_od: [ZS2-02]
  godziny: 5
  status: todo
- id: ZS2-05
  przedmiot: Zarządzanie strategiczne II
  karta: d9f69c21-2131-40f1-b4ad-51e8c5924493
  termin: Z1
  etap_nauki: E1
  temat: "Wybrane techniki analizy strategicznej (SWOT/TOWS, macierze portfelowe BCG i GE-McKinsey, łańcuch wartości)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Sklasyfikować biznes w macierzy BCG, dobrać strategię z TOWS, opisać łańcuch wartości Portera"
  zalezy_od: [ZS2-04]
  godziny: 5
  status: todo
```

### E2: przed sesją L1 (semestr 2) (33 tematów, ok. 117 h)

```yaml
- id: BO-01
  przedmiot: Badania operacyjne
  karta: 0475bbce-58a9-452e-89bc-6b773059cb9d
  termin: L1
  etap_nauki: E2
  temat: "Geneza badań operacyjnych; pojęcia, definicje i terminologia"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Zbudować model decyzyjny: zmienne decyzyjne, funkcja celu, warunki ograniczające, rozwiązanie dopuszczalne i optymalne"
  zalezy_od: []
  godziny: 2,5
  status: todo
- id: BO-02
  przedmiot: Badania operacyjne
  karta: 0475bbce-58a9-452e-89bc-6b773059cb9d
  termin: L1
  etap_nauki: E2
  temat: "Programowanie liniowe (metoda graficzna, idea metody simpleks, dualność)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozwiązać zadanie PL z dwiema zmiennymi metodą graficzną, odczytać wartości wierzchołków"
  zalezy_od: [BO-01]
  godziny: 3
  status: todo
- id: BO-03
  przedmiot: Badania operacyjne
  karta: 0475bbce-58a9-452e-89bc-6b773059cb9d
  termin: L1
  etap_nauki: E2
  temat: "Problemy transportowe i przydziału"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Wyznaczyć rozwiązanie początkowe metodą kąta północno-zachodniego i minimalnego elementu macierzy, policzyć koszt, zbilansować zadanie"
  zalezy_od: [BO-02]
  godziny: 3
  status: todo
- id: BO-04
  przedmiot: Badania operacyjne
  karta: 0475bbce-58a9-452e-89bc-6b773059cb9d
  termin: L1
  etap_nauki: E2
  temat: "Programowanie sieciowe (CPM, PERT, ścieżka krytyczna)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Wyznaczyć ścieżkę krytyczną i czas projektu, zapasy czasu, oczekiwany czas i wariancję czynności w PERT"
  zalezy_od: [BO-01]
  godziny: 3
  status: todo
- id: BO-05
  przedmiot: Badania operacyjne
  karta: 0475bbce-58a9-452e-89bc-6b773059cb9d
  termin: L1
  etap_nauki: E2
  temat: "Programowanie nieliniowe i dynamiczne; zapasy i ryzyko w działalności biznesowej"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Policzyć optymalną wielkość zamówienia (EOQ) i koszty zapasów; znać zasadę optymalności Bellmana"
  zalezy_od: [BO-01]
  godziny: 2,5
  status: todo
- id: BO-06
  przedmiot: Badania operacyjne
  karta: 0475bbce-58a9-452e-89bc-6b773059cb9d
  termin: L1
  etap_nauki: E2
  temat: "Teoria gier i decyzje w warunkach niepewności i ryzyka"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Stosować kryteria Walda, maksimaksu, Hurwicza, Savage’a i Laplace’a, liczyć wartość oczekiwaną, znaleźć punkt siodłowy i wartość gry 2×2"
  zalezy_od: [BO-01]
  godziny: 3
  status: todo
- id: BO-07
  przedmiot: Badania operacyjne
  karta: 0475bbce-58a9-452e-89bc-6b773059cb9d
  termin: L1
  etap_nauki: E2
  temat: "Metody wielokryterialne; dobór i ocena kryteriów decyzyjnych, wpływ zmian kryteriów na rozwiązanie optymalne"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Policzyć metodę sumy ważonej, rozpoznać rozwiązanie zdominowane (Pareto), wyjaśnić ideę AHP"
  zalezy_od: [BO-01]
  godziny: 2,5
  status: todo
- id: MAK-01
  przedmiot: Makroekonomia II
  karta: d4762e11-e127-4fb1-8004-a1e884f7c429
  termin: L1
  etap_nauki: E2
  temat: "Rachunek dochodu narodowego: metody analizy i interpretacja kategorii dochodowych"
  poziom: studia I stopnia
  priorytet: wysoki
  umiec: "Policzyć PKB metodą wydatkową, PNB, deflator i realną stopę wzrostu; znać ograniczenia PKB („Poza PKB”)"
  zalezy_od: []
  godziny: 2,5
  status: todo
- id: MAK-02
  przedmiot: Makroekonomia II
  karta: d4762e11-e127-4fb1-8004-a1e884f7c429
  termin: L1
  etap_nauki: E2
  temat: "Model mnożnika Keynesa"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Policzyć mnożnik wydatków (także z podatkami i importem) i zmianę dochodu równowagi"
  zalezy_od: [MAK-01]
  godziny: 3
  status: todo
- id: MAK-03
  przedmiot: Makroekonomia II
  karta: d4762e11-e127-4fb1-8004-a1e884f7c429
  termin: L1
  etap_nauki: E2
  temat: "Model IS-LM w powiązaniu z polityką gospodarczą (fiskalną i monetarną)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Wyznaczyć równowagę IS-LM z równań, opisać skutki polityki fiskalnej i pieniężnej, efekt wypychania"
  zalezy_od: [MAK-02]
  godziny: 3
  status: todo
- id: MAK-04
  przedmiot: Makroekonomia II
  karta: d4762e11-e127-4fb1-8004-a1e884f7c429
  termin: L1
  etap_nauki: E2
  temat: "Makroekonomiczne modele rynku pracy: płace, zatrudnienie, bezrobocie"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Policzyć stopę bezrobocia, aktywności i zatrudnienia; rozróżnić rodzaje bezrobocia, NAIRU i krzywą Phillipsa"
  zalezy_od: [MAK-01]
  godziny: 2,5
  status: todo
- id: MAK-05
  przedmiot: Makroekonomia II
  karta: d4762e11-e127-4fb1-8004-a1e884f7c429
  termin: L1
  etap_nauki: E2
  temat: "Makroekonomiczna funkcja produkcji"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Liczyć produkcję z funkcji Cobba-Douglasa, rozpoznać korzyści skali, policzyć resztę Solowa (rachunek wzrostu)"
  zalezy_od: [MAK-01]
  godziny: 3
  status: todo
- id: MAK-06
  przedmiot: Makroekonomia II
  karta: d4762e11-e127-4fb1-8004-a1e884f7c429
  termin: L1
  etap_nauki: E2
  temat: "Model wzrostu Solowa"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Wyznaczyć kapitał i produkcję na pracownika w stanie ustalonym, złotą regułę akumulacji, wyjaśnić konwergencję"
  zalezy_od: [MAK-05]
  godziny: 3
  status: todo
- id: MAK-07
  przedmiot: Makroekonomia II
  karta: d4762e11-e127-4fb1-8004-a1e884f7c429
  termin: L1
  etap_nauki: E2
  temat: "Uogólnienia modelu Solowa: modele Mankiwa-Romera-Weila i Nonnemana-Vanhoudta, złote reguły akumulacji; modele nowej teorii wzrostu"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Policzyć stan ustalony z kapitałem ludzkim (MRW), wyjaśnić endogeniczny wzrost (model AK, Romer)"
  zalezy_od: [MAK-06]
  godziny: 2,5
  status: todo
- id: BE-01
  przedmiot: Business English
  karta: f1e0711b-14a2-453c-b4ae-dc75cf7111ed
  termin: L1
  etap_nauki: E2
  temat: "Management & leadership (słownictwo)"
  poziom: studia I stopnia
  priorytet: sredni
  umiec: "Rozumieć i używać słownictwa o zarządzaniu i przywództwie"
  zalezy_od: []
  godziny: 1,5
  status: todo
- id: BE-02
  przedmiot: Business English
  karta: f1e0711b-14a2-453c-b4ae-dc75cf7111ed
  termin: L1
  etap_nauki: E2
  temat: "Human resources & people (słownictwo)"
  poziom: studia I stopnia
  priorytet: sredni
  umiec: "Rozumieć i używać słownictwa o rekrutacji, wynagrodzeniach i pracy zespołowej"
  zalezy_od: []
  godziny: 1,5
  status: todo
- id: BE-03
  przedmiot: Business English
  karta: f1e0711b-14a2-453c-b4ae-dc75cf7111ed
  termin: L1
  etap_nauki: E2
  temat: "Marketing & sales (słownictwo)"
  poziom: studia I stopnia
  priorytet: wysoki
  umiec: "Rozumieć i używać słownictwa marketingowego i sprzedażowego"
  zalezy_od: []
  godziny: 2
  status: todo
- id: BE-04
  przedmiot: Business English
  karta: f1e0711b-14a2-453c-b4ae-dc75cf7111ed
  termin: L1
  etap_nauki: E2
  temat: "Finance & accounting (słownictwo)"
  poziom: studia I stopnia
  priorytet: sredni
  umiec: "Rozumieć i używać słownictwa finansowego i księgowego"
  zalezy_od: []
  godziny: 1,5
  status: todo
- id: BE-05
  przedmiot: Business English
  karta: f1e0711b-14a2-453c-b4ae-dc75cf7111ed
  termin: L1
  etap_nauki: E2
  temat: "Economics & economy (słownictwo)"
  poziom: studia I stopnia
  priorytet: sredni
  umiec: "Rozumieć i używać słownictwa ekonomicznego"
  zalezy_od: []
  godziny: 1,5
  status: todo
- id: BE-06
  przedmiot: Business English
  karta: f1e0711b-14a2-453c-b4ae-dc75cf7111ed
  termin: L1
  etap_nauki: E2
  temat: "Komunikacja biznesowa: e-maile, spotkania, prezentacje, negocjacje"
  poziom: studia I stopnia
  priorytet: sredni
  umiec: "Napisać e-mail i poprowadzić krótką rozmowę biznesową z typowymi zwrotami"
  zalezy_od: []
  godziny: 1,5
  status: todo
- id: ETY-01
  przedmiot: Etyka w zarządzaniu przedsiębiorstwem
  karta: a703908a-15b1-42fd-a430-623493399661
  termin: L1
  etap_nauki: E2
  temat: "Określenie pojęć: moralność, etyka, wartość, dobro, norma, ocena moralna, sankcje"
  poziom: studia I stopnia
  priorytet: wysoki
  umiec: "Zdefiniować pojęcia i odróżnić etykę opisową od normatywnej"
  zalezy_od: []
  godziny: 4,5
  status: todo
- id: ETY-02
  przedmiot: Etyka w zarządzaniu przedsiębiorstwem
  karta: a703908a-15b1-42fd-a430-623493399661
  termin: L1
  etap_nauki: E2
  temat: "Teorie wartości moralnych"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozróżnić etykę cnót, deontologię Kanta, utylitaryzm (Bentham, Mill), hedonizm, eudajmonizm i etykę umowy społecznej"
  zalezy_od: [ETY-01]
  godziny: 6
  status: todo
- id: ETY-03
  przedmiot: Etyka w zarządzaniu przedsiębiorstwem
  karta: a703908a-15b1-42fd-a430-623493399661
  termin: L1
  etap_nauki: E2
  temat: "Etyka komunikacji i motywowania w zarządzaniu przedsiębiorstwem; etyka kultury organizacyjnej"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Ocenić przykład manipulacji w komunikacji i motywowaniu, opisać rolę kodeksu etycznego w kulturze organizacji"
  zalezy_od: [ETY-02]
  godziny: 4,5
  status: todo
- id: ETY-04
  przedmiot: Etyka w zarządzaniu przedsiębiorstwem
  karta: a703908a-15b1-42fd-a430-623493399661
  termin: L1
  etap_nauki: E2
  temat: "Elementy etyki gospodarczej: patologie i dobre praktyki"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozpoznać patologie (korupcja, konflikt interesów, mobbing, nepotyzm) i dobre praktyki (kodeks etyczny, whistleblowing, teoria interesariuszy)"
  zalezy_od: [ETY-01]
  godziny: 6
  status: todo
- id: ETY-05
  przedmiot: Etyka w zarządzaniu przedsiębiorstwem
  karta: a703908a-15b1-42fd-a430-623493399661
  termin: L1
  etap_nauki: E2
  temat: "Etyczne tło doktryn gospodarczych i koncepcji organizacji (w tym państwowych); normatywne założenia planowania i kontrolowania"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Powiązać doktryny (liberalizm A. Smitha, socjalizm, społeczna gospodarka rynkowa, keynesizm) z ich założeniami etycznymi"
  zalezy_od: [ETY-02]
  godziny: 4,5
  status: todo
- id: MEL-01
  przedmiot: Marketing elektroniczny
  karta: 475c7dda-fda3-463e-ab82-9032ee228b64
  termin: L1
  etap_nauki: E2
  temat: "E-marketing – wprowadzenie: obszary wykorzystania internetu, rynek reklamy internetowej i trendy, kanały digital, zachowania internautów, przyszłość e-marketingu"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Rozróżnić media płatne, własne i zdobyte (paid, owned, earned) i opisać trendy rynku reklamy online"
  zalezy_od: []
  godziny: 2
  status: todo
- id: MEL-02
  przedmiot: Marketing elektroniczny
  karta: 475c7dda-fda3-463e-ab82-9032ee228b64
  termin: L1
  etap_nauki: E2
  temat: "Planowanie kampanii e-marketingowej: brief, metody i narzędzia (SEO, reklama internetowa, e-mail, social media, content, wideo na YouTube, influencer marketing)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Przygotować brief i dobrać narzędzia do celu kampanii; rozróżnić SEO i SEM"
  zalezy_od: [MEL-01]
  godziny: 3
  status: todo
- id: MEL-03
  przedmiot: Marketing elektroniczny
  karta: 475c7dda-fda3-463e-ab82-9032ee228b64
  termin: L1
  etap_nauki: E2
  temat: "Narzędzia badania marki w sieci; wskaźniki monitorowania i efektywności kampanii"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Policzyć CTR, CPC, CPM, CR, CPA, ROAS i ROI kampanii"
  zalezy_od: [MEL-02]
  godziny: 3
  status: todo
- id: ZP-01
  przedmiot: Zarządzanie procesami
  karta: 83639d26-90ce-4fb0-8905-07a53cfa4680
  termin: L1
  etap_nauki: E2
  temat: "Proces i jego ujęcia (definicje, funkcje)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Zdefiniować proces, rozróżnić procesy główne, pomocnicze i zarządcze, właściciela procesu i mapę procesów"
  zalezy_od: []
  godziny: 10
  status: todo
- id: ZP-02
  przedmiot: Zarządzanie procesami
  karta: 83639d26-90ce-4fb0-8905-07a53cfa4680
  termin: L1
  etap_nauki: E2
  temat: "Procesy w koncepcjach zarządzania (lean, reengineering, TQM, podejście systemowe)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Odróżnić reengineering (radykalna zmiana) od kaizen (ciągłe doskonalenie), znać podejście procesowe ISO 9001 i cykl PDCA"
  zalezy_od: [ZP-01]
  godziny: 10
  status: todo
- id: ZP-03
  przedmiot: Zarządzanie procesami
  karta: 83639d26-90ce-4fb0-8905-07a53cfa4680
  termin: L1
  etap_nauki: E2
  temat: "Sposoby zarządzania procesami"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Opisać cykl BPM, podstawowe symbole BPMN i mierniki procesu (czas cyklu, wydajność, koszt, jakość)"
  zalezy_od: [ZP-01]
  godziny: 7,5
  status: todo
- id: ZP-04
  przedmiot: Zarządzanie procesami
  karta: 83639d26-90ce-4fb0-8905-07a53cfa4680
  termin: L1
  etap_nauki: E2
  temat: "Możliwości doskonalenia procesów (diagnoza, optymalizacja)"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Dobrać narzędzie diagnozy (diagram Ishikawy, Pareto, 5 × dlaczego, VSM) i opisać etapy DMAIC"
  zalezy_od: [ZP-02]
  godziny: 7,5
  status: todo
- id: SEM-01
  przedmiot: Seminarium magisterskie
  karta: ddd8c498-20ef-4a93-ab8b-67ad7db238a9
  termin: L1
  etap_nauki: E2
  temat: "Problematyka i cel pracy, przegląd literatury, wstępna konceptualizacja, konspekt i założenia jednego rozdziału"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Oddać promotorowi konspekt pracy i założenia jednego rozdziału"
  zalezy_od: [MBN-03]
  godziny: 0
  status: todo
```

### E3: przed sesją Z2 (semestr 3) (26 tematów, ok. 86 h)

```yaml
- id: SEM-02
  przedmiot: Seminarium magisterskie
  karta: ddd8c498-20ef-4a93-ab8b-67ad7db238a9
  termin: Z2
  etap_nauki: E3
  temat: "Operacjonalizacja i procedura badania; kolejne rozdziały pracy"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Mieć gotowe kolejne rozdziały i zaplanowaną procedurę badania"
  zalezy_od: [SEM-01]
  godziny: 0
  status: todo
- id: LMI-01
  przedmiot: Logistyka międzynarodowa
  karta: ed07c2f2-255b-46ee-8aa7-f672188fd20a
  termin: Z2
  etap_nauki: E3
  temat: "Logistyka międzynarodowa w warunkach globalizacji, regionalizacji i internacjonalizacji"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Wyjaśnić wpływ globalizacji i regionalizacji (UE, jednolity rynek) na łańcuchy dostaw"
  zalezy_od: [LOG-06]
  godziny: 2
  status: todo
- id: LMI-02
  przedmiot: Logistyka międzynarodowa
  karta: ed07c2f2-255b-46ee-8aa7-f672188fd20a
  termin: Z2
  etap_nauki: E3
  temat: "Znaczenie logistyki międzynarodowej w biznesie; logistyka w wymianie towarów i usług"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozróżnić reguły Incoterms 2020 i transport intermodalny, znać podstawy odprawy celnej"
  zalezy_od: [LMI-01]
  godziny: 2,5
  status: todo
- id: LMI-03
  przedmiot: Logistyka międzynarodowa
  karta: ed07c2f2-255b-46ee-8aa7-f672188fd20a
  termin: Z2
  etap_nauki: E3
  temat: "Logistyka a przepływy czynników wytwórczych; wpływ logistyki na konkurencyjność krajów i przedsiębiorstw"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Znać wskaźnik LPI Banku Światowego i jego wymiary"
  zalezy_od: [LMI-01]
  godziny: 2
  status: todo
- id: LMI-04
  przedmiot: Logistyka międzynarodowa
  karta: ed07c2f2-255b-46ee-8aa7-f672188fd20a
  termin: Z2
  etap_nauki: E3
  temat: "Rola logistyki międzynarodowej w strategiach przedsiębiorstw globalnych i korporacji transnarodowych; case studies"
  poziom: studia II stopnia
  priorytet: niski
  umiec: "Przygotować prezentację projektu (20–30 slajdów) z bibliografią"
  zalezy_od: [LMI-02]
  godziny: 1,5
  status: todo
- id: MB-01
  przedmiot: Marketing bezpośredni
  karta: 4990cbe6-0507-47ce-8ef8-a00298065daa
  termin: Z2
  etap_nauki: E3
  temat: "Wprowadzenie do marketingu bezpośredniego: definicja, istota, korzyści, rozwój, prawo i etyka"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Zdefiniować marketing bezpośredni, wymienić jego korzyści i wymogi prawne (zgody marketingowe, RODO)"
  zalezy_od: []
  godziny: 2
  status: todo
- id: MB-02
  przedmiot: Marketing bezpośredni
  karta: 4990cbe6-0507-47ce-8ef8-a00298065daa
  termin: Z2
  etap_nauki: E3
  temat: "Formy, narzędzia i techniki marketingu bezpośredniego: telemarketing, direct mail, sprzedaż face-to-face, personalizacja, oferty i kampanie, systemy CRM"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Dobrać formę marketingu bezpośredniego do celu, opisać personalizację i rolę CRM"
  zalezy_od: [MB-01]
  godziny: 3
  status: todo
- id: MB-03
  przedmiot: Marketing bezpośredni
  karta: 4990cbe6-0507-47ce-8ef8-a00298065daa
  termin: Z2
  etap_nauki: E3
  temat: "Organizacja procesu sprzedaży: planowanie, lejek sprzedażowy, techniki perswazji i negocjacji, kontrola efektywności"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Ułożyć etapy sprzedaży, policzyć konwersję w lejku, znać reguły wpływu Cialdiniego i BATNA; napisać skrypt rozmowy sprzedażowej"
  zalezy_od: [MB-02]
  godziny: 3
  status: todo
- id: PRZ-01
  przedmiot: Przedsiębiorczość II
  karta: e92aaaef-7fe3-4b08-8600-0137297ac8ff
  termin: Z2
  etap_nauki: E3
  temat: "Proces przedsiębiorczości – od pomysłu do uruchomienia biznesu"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Opisać model przedsiębiorczości Timmonsa i różnicę między pomysłem a szansą rynkową"
  zalezy_od: []
  godziny: 6
  status: todo
- id: PRZ-02
  przedmiot: Przedsiębiorczość II
  karta: e92aaaef-7fe3-4b08-8600-0137297ac8ff
  termin: Z2
  etap_nauki: E3
  temat: "Ryzyko związane z podejmowaniem nowych przedsięwzięć biznesowych"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Rozróżnić rodzaje ryzyka i sposoby jego ograniczania; policzyć oczekiwany wynik przedsięwzięcia"
  zalezy_od: [PRZ-01]
  godziny: 5
  status: todo
- id: PRZ-03
  przedmiot: Przedsiębiorczość II
  karta: e92aaaef-7fe3-4b08-8600-0137297ac8ff
  termin: Z2
  etap_nauki: E3
  temat: "Tworzenie sieci współpracy w zakładaniu nowych przedsięwzięć"
  poziom: studia II stopnia
  priorytet: niski
  umiec: "Rozróżnić inkubator, akcelerator, park technologiczny i klaster"
  zalezy_od: [PRZ-01]
  godziny: 3,5
  status: todo
- id: PRZ-04
  przedmiot: Przedsiębiorczość II
  karta: e92aaaef-7fe3-4b08-8600-0137297ac8ff
  termin: Z2
  etap_nauki: E3
  temat: "Modele biznesowe i ich zastosowanie w praktyce (business model mix)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Wypełnić 9 bloków Business Model Canvas i odróżnić model biznesowy od biznesplanu"
  zalezy_od: [PRZ-01]
  godziny: 6
  status: todo
- id: PRZ-05
  przedmiot: Przedsiębiorczość II
  karta: e92aaaef-7fe3-4b08-8600-0137297ac8ff
  termin: Z2
  etap_nauki: E3
  temat: "Finansowanie nowych przedsięwzięć biznesowych"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Uszeregować źródła finansowania wg etapu rozwoju (FFF, aniołowie biznesu, crowdfunding, venture capital, kredyt, dotacje)"
  zalezy_od: [PRZ-01]
  godziny: 6
  status: todo
- id: PRZ-06
  przedmiot: Przedsiębiorczość II
  karta: e92aaaef-7fe3-4b08-8600-0137297ac8ff
  termin: Z2
  etap_nauki: E3
  temat: "Społeczny wymiar przedsiębiorczości"
  poziom: studia II stopnia
  priorytet: niski
  umiec: "Wyjaśnić przedsiębiorczość społeczną i formy podmiotów ekonomii społecznej"
  zalezy_od: [PRZ-01]
  godziny: 3,5
  status: todo
- id: PSY-01
  przedmiot: Psychologia w zarządzaniu
  karta: a5150b89-160e-4fbd-acad-faab33f042fa
  termin: Z2
  etap_nauki: E3
  temat: "Organizacja a zachowanie człowieka – ewolucja poglądów; postawy i role przyjmowane przez członków organizacji"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Opisać ewolucję poglądów (od człowieka ekonomicznego do społecznego), trzy komponenty postawy i role zespołowe Belbina"
  zalezy_od: []
  godziny: 2
  status: todo
- id: PSY-02
  przedmiot: Psychologia w zarządzaniu
  karta: a5150b89-160e-4fbd-acad-faab33f042fa
  termin: Z2
  etap_nauki: E3
  temat: "Zarządzanie, kierowanie i przywództwo; teorie cech, zachowań i sytuacyjne a praktyka przywództwa"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Odróżnić kierowanie od przywództwa; znać badania Ohio i Michigan, siatkę Blake’a-Mouton i model Fiedlera"
  zalezy_od: [PSY-01]
  godziny: 2,5
  status: todo
- id: PSY-03
  przedmiot: Psychologia w zarządzaniu
  karta: a5150b89-160e-4fbd-acad-faab33f042fa
  termin: Z2
  etap_nauki: E3
  temat: "Teoria podstaw władzy B.H. Ravena i jej znaczenie dla praktyki zarządzania"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozpoznać podstawę władzy w opisie sytuacji (nagradzanie, przymus, legitymizacja, ekspert, odniesienie, informacja)"
  zalezy_od: [PSY-02]
  godziny: 2,5
  status: todo
- id: PSY-04
  przedmiot: Psychologia w zarządzaniu
  karta: a5150b89-160e-4fbd-acad-faab33f042fa
  termin: Z2
  etap_nauki: E3
  temat: "Teoria przywództwa sytuacyjnego K. Blancharda; style kierowania: instruowanie, trenowanie, wspieranie, delegowanie"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Dopasować styl przywództwa (S1–S4) do poziomu rozwoju pracownika (D1–D4)"
  zalezy_od: [PSY-02]
  godziny: 2,5
  status: todo
- id: PSY-05
  przedmiot: Psychologia w zarządzaniu
  karta: a5150b89-160e-4fbd-acad-faab33f042fa
  termin: Z2
  etap_nauki: E3
  temat: "Etapy rozwoju zespołu a kierowanie; zespoły wirtualne i projektowe"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Ułożyć etapy Tuckmana i dobrać działania lidera do etapu"
  zalezy_od: [PSY-04]
  godziny: 2,5
  status: todo
- id: PSY-06
  przedmiot: Psychologia w zarządzaniu
  karta: a5150b89-160e-4fbd-acad-faab33f042fa
  termin: Z2
  etap_nauki: E3
  temat: "Kierowanie zmianą organizacyjną na poziomie organizacji, zespołu i pracownika; psychologiczne aspekty zmiany"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Opisać model Lewina i 8 kroków Kottera, przyczyny oporu wobec zmiany i sposoby jego ograniczania"
  zalezy_od: [PSY-01]
  godziny: 2,5
  status: todo
- id: ZK-01
  przedmiot: Zachowania konsumenckie
  karta: 247ea46d-9b77-4c10-9553-8d7fe8277695
  termin: Z2
  etap_nauki: E3
  temat: "Konsument jako podmiot decyzji rynkowych: istota zachowań, proces decyzyjny, rodzaje decyzji, ścieżka zakupowa (customer journey), trendy"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Ułożyć etapy procesu decyzyjnego, rozróżnić decyzje rutynowe, ograniczone, rozszerzone i impulsowe"
  zalezy_od: [MK2-01]
  godziny: 5
  status: todo
- id: ZK-02
  przedmiot: Zachowania konsumenckie
  karta: 247ea46d-9b77-4c10-9553-8d7fe8277695
  termin: Z2
  etap_nauki: E3
  temat: "Psychologiczne, społeczne i kulturowe uwarunkowania zachowań; konsument w środowisku cyfrowym i mediach społecznościowych"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Wyjaśnić hierarchię potrzeb Maslowa, percepcję selektywną, trójskładnikowy model postawy, grupy odniesienia, ROPO i webrooming"
  zalezy_od: [ZK-01]
  godziny: 5
  status: todo
- id: ZK-03
  przedmiot: Zachowania konsumenckie
  karta: 247ea46d-9b77-4c10-9553-8d7fe8277695
  termin: Z2
  etap_nauki: E3
  temat: "Segmentacja psychograficzna i behawioralna, insight konsumencki, Customer Experience Management, wpływ reklamy na decyzje"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Odróżnić segmentację psychograficzną od behawioralnej, sformułować insight, opisać punkty styku w CX"
  zalezy_od: [ZK-02]
  godziny: 5
  status: todo
- id: CRM-01
  przedmiot: Zarządzanie relacjami z klientem
  karta: b441e095-6a50-4aa6-95d3-6b90c379c99c
  termin: Z2
  etap_nauki: E3
  temat: "Zarządzanie relacjami z klientem – kluczowe pojęcia, źródła i cele; marketing relacji"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Odróżnić marketing transakcyjny od relacyjnego i opisać cele CRM (operacyjny, analityczny, komunikacyjny)"
  zalezy_od: [MK2-01]
  godziny: 4
  status: todo
- id: CRM-02
  przedmiot: Zarządzanie relacjami z klientem
  karta: b441e095-6a50-4aa6-95d3-6b90c379c99c
  termin: Z2
  etap_nauki: E3
  temat: "Etapy i działania CRM: wartość relacji, rodzaje i etapy relacji, determinanty (satysfakcja, zaufanie, zaangażowanie), metody analizy danych, aspekty prawne"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Policzyć CLV, NPS i wskaźnik utrzymania klientów, przeprowadzić analizę RFM, znać podstawy RODO w CRM"
  zalezy_od: [CRM-01]
  godziny: 4
  status: todo
- id: CRM-03
  przedmiot: Zarządzanie relacjami z klientem
  karta: b441e095-6a50-4aa6-95d3-6b90c379c99c
  termin: Z2
  etap_nauki: E3
  temat: "Studia przypadków; grupowe prezentacje projektowe"
  poziom: studia II stopnia
  priorytet: niski
  umiec: "Przygotować projekt grupowy z prezentacją"
  zalezy_od: [CRM-02]
  godziny: 2
  status: todo
```

### E4: przed sesją L2 (semestr 4) (24 tematów, ok. 63 h)

```yaml
- id: SEM-03
  przedmiot: Seminarium magisterskie
  karta: ddd8c498-20ef-4a93-ab8b-67ad7db238a9
  termin: L2
  etap_nauki: E4
  temat: "Realizacja badania, analiza wyników, rozdziały właściwe, korekty i złożenie pracy"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Złożyć pracę magisterską po akceptacji promotora"
  zalezy_od: [SEM-02]
  godziny: 0
  status: todo
- id: KO-01
  przedmiot: Kultura organizacji
  karta: ecadcfa8-d40e-488e-8ca4-c1b83754386d
  termin: L2
  etap_nauki: E4
  temat: "Kultura organizacyjna: narodziny perspektywy, teorie kultury w badaniach nad organizacjami, definicje i elementy kultury"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Opisać trzy poziomy kultury Scheina (artefakty, deklarowane wartości, założenia podstawowe)"
  zalezy_od: []
  godziny: 3
  status: todo
- id: KO-02
  przedmiot: Kultura organizacji
  karta: ecadcfa8-d40e-488e-8ca4-c1b83754386d
  termin: L2
  etap_nauki: E4
  temat: "Funkcje kultury organizacyjnej (regulująca, poznawcza, motywująca, integrująca, reprodukcji i stabilizacji)"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Podać przykład każdej funkcji kultury"
  zalezy_od: [KO-01]
  godziny: 2,5
  status: todo
- id: KO-03
  przedmiot: Kultura organizacji
  karta: ecadcfa8-d40e-488e-8ca4-c1b83754386d
  termin: L2
  etap_nauki: E4
  temat: "Typologie kultur organizacyjnych: kryteria, przykłady zastosowania, zalety i ograniczenia"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozróżnić typologie Hofstedego, Camerona-Quinna (klan, adhokracja, rynek, hierarchia), Handy’ego i Deala-Kennedy’ego"
  zalezy_od: [KO-01]
  godziny: 3
  status: todo
- id: KO-04
  przedmiot: Kultura organizacji
  karta: ecadcfa8-d40e-488e-8ca4-c1b83754386d
  termin: L2
  etap_nauki: E4
  temat: "Organizacja i kontekst kulturowy: organizacja wielokulturowa, dysonans kulturowy, pluralizm kulturowy"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Opisać źródła, symptomy i strategie radzenia sobie z dysonansem kulturowym"
  zalezy_od: [KO-03]
  godziny: 2,5
  status: todo
- id: KO-05
  przedmiot: Kultura organizacji
  karta: ecadcfa8-d40e-488e-8ca4-c1b83754386d
  termin: L2
  etap_nauki: E4
  temat: "Diagnozowanie i audyt kultury organizacyjnej"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Opisać procedurę diagnozy, źródła danych i narzędzie OCAI"
  zalezy_od: [KO-03]
  godziny: 2,5
  status: todo
- id: KO-06
  przedmiot: Kultura organizacji
  karta: ecadcfa8-d40e-488e-8ca4-c1b83754386d
  termin: L2
  etap_nauki: E4
  temat: "Możliwości i ograniczenia zarządzania kulturą organizacyjną"
  poziom: studia II stopnia
  priorytet: niski
  umiec: "Przedstawić poglądy na zarządzalność kultury i czynniki ją ograniczające"
  zalezy_od: [KO-05]
  godziny: 1,5
  status: todo
- id: PC-01
  przedmiot: Prawo cywilne
  karta: fe2dc111-3f82-4072-84c0-17a183b22ad8
  termin: L2
  etap_nauki: E4
  temat: "Część ogólna prawa cywilnego (system prawa w Polsce, źródła i gałęzie prawa, stosunek cywilnoprawny)"
  poziom: studia I stopnia
  priorytet: wysoki
  umiec: "Wymienić źródła prawa powszechnie obowiązującego, cechy prawa cywilnego i normy bezwzględnie i względnie obowiązujące"
  zalezy_od: []
  godziny: 3
  status: todo
- id: PC-02
  przedmiot: Prawo cywilne
  karta: fe2dc111-3f82-4072-84c0-17a183b22ad8
  termin: L2
  etap_nauki: E4
  temat: "Przedmioty i podmioty prawa cywilnego"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozróżnić zdolność prawną i zdolność do czynności prawnych (pełna, ograniczona, brak), osoby prawne, konsumenta i przedsiębiorcę, rzeczy ruchome i nieruchomości, części składowe i przynależności"
  zalezy_od: [PC-01]
  godziny: 4
  status: todo
- id: PC-03
  przedmiot: Prawo cywilne
  karta: fe2dc111-3f82-4072-84c0-17a183b22ad8
  termin: L2
  etap_nauki: E4
  temat: "Czynności prawne (oświadczenie woli, forma, wady oświadczenia woli, warunek i termin)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozpoznać wadę oświadczenia woli i jej skutek (nieważność bezwzględna czy wzruszalność), formę czynności i skutek jej niezachowania"
  zalezy_od: [PC-02]
  godziny: 4
  status: todo
- id: PC-04
  przedmiot: Prawo cywilne
  karta: fe2dc111-3f82-4072-84c0-17a183b22ad8
  termin: L2
  etap_nauki: E4
  temat: "Zawarcie umowy (oferta, aukcja, przetarg, negocjacje)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozróżnić tryby zawarcia umowy i moment jej zawarcia"
  zalezy_od: [PC-03]
  godziny: 4
  status: todo
- id: PC-05
  przedmiot: Prawo cywilne
  karta: fe2dc111-3f82-4072-84c0-17a183b22ad8
  termin: L2
  etap_nauki: E4
  temat: "Przedstawicielstwo (pełnomocnictwo, prokura)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozróżnić pełnomocnictwo ogólne, rodzajowe i szczególne oraz prokurę; znać skutki działania bez umocowania"
  zalezy_od: [PC-03]
  godziny: 4
  status: todo
- id: PC-06
  przedmiot: Prawo cywilne
  karta: fe2dc111-3f82-4072-84c0-17a183b22ad8
  termin: L2
  etap_nauki: E4
  temat: "Prawo rzeczowe (własność, współwłasność, ograniczone prawa rzeczowe, posiadanie, zasiedzenie)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Wymienić ograniczone prawa rzeczowe (katalog zamknięty), terminy zasiedzenia, rodzaje współwłasności"
  zalezy_od: [PC-02]
  godziny: 4
  status: todo
- id: PC-07
  przedmiot: Prawo cywilne
  karta: fe2dc111-3f82-4072-84c0-17a183b22ad8
  termin: L2
  etap_nauki: E4
  temat: "Zobowiązania (źródła, wykonanie, odpowiedzialność kontraktowa i deliktowa, przedawnienie)"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Odróżnić odpowiedzialność kontraktową od deliktowej, policzyć termin przedawnienia roszczenia"
  zalezy_od: [PC-03]
  godziny: 4
  status: todo
- id: PC-08
  przedmiot: Prawo cywilne
  karta: fe2dc111-3f82-4072-84c0-17a183b22ad8
  termin: L2
  etap_nauki: E4
  temat: "Podstawy prawa spadkowego"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Policzyć udziały spadkowe przy dziedziczeniu ustawowym i zachowek, znać formy testamentu i termin na przyjęcie lub odrzucenie spadku"
  zalezy_od: [PC-02]
  godziny: 3
  status: todo
- id: PR-01
  przedmiot: Public relations
  karta: b99e7f24-eac0-4530-bca7-b23fcafb5e52
  termin: L2
  etap_nauki: E4
  temat: "PR jako funkcja marketingu i zarządzania: specyfika PR wobec działań marketingowych, miejsce i rola PR w przedsiębiorstwie"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Odróżnić PR od reklamy i marketingu, wyjaśnić modele PR Gruniga i Hunta"
  zalezy_od: []
  godziny: 1,5
  status: todo
- id: PR-02
  przedmiot: Public relations
  karta: b99e7f24-eac0-4530-bca7-b23fcafb5e52
  termin: L2
  etap_nauki: E4
  temat: "Planowanie działań PR: elementy kampanii PR, specyfika odbiorców"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Ułożyć plan kampanii PR (badanie, cele, publiczności, przekaz, narzędzia, harmonogram, budżet, ewaluacja)"
  zalezy_od: [PR-01]
  godziny: 1,5
  status: todo
- id: PR-03
  przedmiot: Public relations
  karta: b99e7f24-eac0-4530-bca7-b23fcafb5e52
  termin: L2
  etap_nauki: E4
  temat: "Znaczenie budowania wizerunku: wizerunek a tożsamość, corporate identity i księga tożsamości"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Odróżnić wizerunek od tożsamości i reputacji, wymienić elementy księgi tożsamości wizualnej"
  zalezy_od: [PR-01]
  godziny: 1,5
  status: todo
- id: PR-04
  przedmiot: Public relations
  karta: b99e7f24-eac0-4530-bca7-b23fcafb5e52
  termin: L2
  etap_nauki: E4
  temat: "Metody i techniki PR: zewnętrzne, media relations, sponsoring, PR wewnętrzny"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Dobrać narzędzie media relations (informacja prasowa, konferencja, embargo) i PR wewnętrznego"
  zalezy_od: [PR-02]
  godziny: 1,5
  status: todo
- id: PR-05
  przedmiot: Public relations
  karta: b99e7f24-eac0-4530-bca7-b23fcafb5e52
  termin: L2
  etap_nauki: E4
  temat: "Organizowanie działań w sytuacjach kryzysowych"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Opisać fazy kryzysu, zadania zespołu kryzysowego i strategie odpowiedzi (SCCT Coombsa)"
  zalezy_od: [PR-04]
  godziny: 1,5
  status: todo
- id: RUL-01
  przedmiot: Rynek usług logistycznych
  karta: d62e40b5-60aa-4048-a041-0c06a18c47ca
  termin: L2
  etap_nauki: E4
  temat: "Rozwój rynku usług logistycznych w Polsce od lat 90."
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Opisać etapy rozwoju rynku TSL w Polsce i wpływ wejścia do UE"
  zalezy_od: [LOG-02]
  godziny: 2,5
  status: todo
- id: RUL-02
  przedmiot: Rynek usług logistycznych
  karta: d62e40b5-60aa-4048-a041-0c06a18c47ca
  termin: L2
  etap_nauki: E4
  temat: "Współczesne uwarunkowania rynku usług logistycznych"
  poziom: studia II stopnia
  priorytet: wysoki
  umiec: "Rozróżnić modele 1PL–5PL, rynek KEP i TSL, outsourcing logistyczny"
  zalezy_od: [RUL-01]
  godziny: 3,5
  status: todo
- id: RUL-03
  przedmiot: Rynek usług logistycznych
  karta: d62e40b5-60aa-4048-a041-0c06a18c47ca
  termin: L2
  etap_nauki: E4
  temat: "Wyzwania stojące przed firmami sektora logistycznego"
  poziom: studia II stopnia
  priorytet: sredni
  umiec: "Omówić wyzwania: brak kierowców, cyfryzacja, dekarbonizacja i ESG, e-commerce, nearshoring"
  zalezy_od: [RUL-02]
  godziny: 2,5
  status: todo
- id: RUL-04
  przedmiot: Rynek usług logistycznych
  karta: d62e40b5-60aa-4048-a041-0c06a18c47ca
  termin: L2
  etap_nauki: E4
  temat: "Predykcja rozwoju rynku usług logistycznych"
  poziom: studia II stopnia
  priorytet: niski
  umiec: "Przedstawić trendy (automatyzacja magazynów, AI, zielona logistyka) z uzasadnieniem"
  zalezy_od: [RUL-03]
  godziny: 2
  status: todo
```

## Podsumowanie

| Termin | Przedmioty | Tematy | Godziny |
|---|---|---|---|
| Z1 | STAT, RZ, LOG, KZ, MK2, MMI, MBN, ZS2 | 49 | 221 |
| L1 | BO, MAK, BE, ETY, MEL, ZP, SEM | 33 | 117 |
| Z2 | LMI, MB, PRZ, PSY, ZK, CRM | 26 | 86 |
| L2 | KO, PC, PR, RUL | 24 | 63 |
| razem | 25 | 132 | 487 |

## Do uzupełnienia

- Sprawdzić daty sesji Z1–L2 w organizacji roku akademickiego 2026/27 i 2027/28.
- Seminarium: wpisać temat pracy i promotora, gdy będą znane.
- Zajęcia fakultatywne od semestru 2 (opis programu o nich wspomina, ale lista przedmiotów na stronie kierunku ich nie pokazuje). Dopisać tematy po wyborze.
- Godziny i priorytety to szacunek. Po pierwszych tygodniach nauki warto je poprawić.

## Weryfikacja wiedzy (etap 3)

Sprawdzono wzory i fakty, na których opierają się zadania ABCDE. Źródła są w `zrodla-ml.md`.

| Obszar | Co sprawdzono | Źródło | Wynik |
|---|---|---|---|
| Statystyka | Kwantyle t-Studenta (df 1–30; 90, 95, 99%), χ² (0,025 i 0,975 dla df 9, 14, 19, 24, 29), dystrybuanta Φ | obliczenie numeryczne (całka gęstości metodą Simpsona) w teście generatorów | zgodne (odchyłka t < 6·10⁻⁵, Φ < 2·10⁻⁷) |
| Statystyka | Test serii: E(R) = 2n₁n₂/(n₁ + n₂) + 1; przedział dla wariancji ze statystyki χ² | Sobczyk (2024), Wasilewska (2015) | zgodne |
| Badania operacyjne | PERT tₑ = (a + 4m + b)/6, σ² = ((b − a)/6)²; kryteria Walda, Hurwicza, Savage'a, Laplace'a; wartość gry 2×2 | Anholcer (2023), Jędrzejczyk i in. (2016) | zgodne |
| Logistyka i zapasy | EOQ = √(2DK/h), TC = √(2DKh), ROP, zapas bezpieczeństwa z·σ·√L | Harris (1913), Blaik (2010) | zgodne |
| Rachunkowość zarządcza | Różnica RKP − RKZ = koszty stałe produkcji w zapasie; BEP, margines bezpieczeństwa, DOL | Czubakowska i in. (2014) | zgodne |
| Makroekonomia | Solow: √k* = s/(n + δ) dla y = k^0,5, złota reguła s = α; MRW przy α = β = 1/3: y* = s_K·s_H/(n + g + δ)² | Solow (1956), Mankiw, Romer, Weil (1992), Romer | zgodne |
| CRM | CLV = m·r/(1 + d − r); NPS = % promotorów − % krytyków | Gupta i in. (2006), Reichheld (2003) | zgodne |
| Psychologia | SLII: D1→S1, D2→S2, D3→S3, D4→S4 | Blanchard (2016) | zgodne |
| Prawo cywilne | Przedawnienie 6 lat lub 3 lata (świadczenia okresowe, działalność gospodarcza), koniec w ostatnim dniu roku (art. 118 KC); zasiedzenie 20/30 lat nieruchomości, 3 lata rzeczy ruchomej (art. 172, 174); udział małżonka ≥ 1/4 (art. 931); zachowek 1/2 lub 2/3 (art. 991) | Kodeks cywilny (ISAP), Goettel (2022) | zgodne |

### Poprawki po weryfikacji

Nie znaleziono błędów merytorycznych we wzorach ani w danych. Przy budowie generatorów poprawiono trzy rzeczy techniczne, zanim trafiły do repozytorium: zbędny fragment tekstu w rozwiązaniu zadania MAK-01 o PKB realnym oraz dwa martwe warunki przy losowaniu błędnych odpowiedzi w STAT-04.
