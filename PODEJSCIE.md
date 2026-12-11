# Jak powstała aplikacja „Plan nauki” i jak zrobić taką dla innego kierunku

Ten plik opisuje podejście, a nie kod linijka po linijce. Ma wystarczyć, żeby od zera zbudować aplikację do nauki dla innego kierunku studiów na osobnej gałęzi tego repozytorium. Na końcu jest gotowy prompt startowy do nowej sesji Claude Code.

## 1. Założenia, które się sprawdziły

- **Jedna strona HTML, bez frameworków i bez budowania.** Cała aplikacja to `web/index.html`: HTML, CSS i JavaScript w jednym pliku. Działa w każdej przeglądarce, można ją otworzyć z dysku, opublikować jako artefakt claude.ai i zapakować w APK bez zmian.
- **Dane w kodzie, postęp w przeglądarce.** Przedmioty, tematy, zadania i fiszki są stałymi w JavaScripcie. Statusy, wyniki i powtórki zapisują się w `localStorage`. Nie ma serwera ani logowania.
- **APK to tylko opakowanie.** Aplikacja na Androida to WebView, który ładuje ten sam `index.html` z `app/src/main/assets/` (przez `WebViewAssetLoader`, żeby `localStorage` działał). Logika jest tylko w jednym miejscu.
- **GitHub Actions buduje APK przy każdym pushu.** Nie trzeba Android Studio. APK pojawia się w zakładce Releases pod stałym linkiem.
- **Najpierw specyfikacja danych, potem aplikacja.** Kolejność pracy była: plik `.md` z tematami → aplikacja planu → zadania → weryfikacja → fiszki → harmonogram.

## 2. Kolejność budowy (etapy)

### Etap 0. Specyfikacja kierunku (`plan-nauki-<kierunek>.md`)

To najważniejszy krok, bo z niego wynika wszystko inne.

1. Wybierz przedmioty, które trzeba zaliczyć, i przypisz je do terminów (np. Z1, L1, Z2, L2, Z3).
2. Treść tematów bierz z **kart przedmiotów (sylabusów) uczelni**, np. katalog ECTS. Zapisz numer karty przy przedmiocie. Jeśli karty nie ma, napisz to wprost zamiast zgadywać.
3. Każdy temat opisz tym samym modelem danych:

| Pole | Znaczenie |
|---|---|
| `id` | np. `MAT1-03` |
| `przedmiot`, `karta`, `termin` | skąd temat i na kiedy |
| `etap_nauki` | E1 przed startem, E2 w trakcie pierwszego terminu itd. |
| `temat` | zagadnienie z sylabusu |
| `poziom` | `liceum`, `liceum rozszerzone`, `studia` |
| `priorytet` | `wysoki`, `sredni`, `niski` |
| `umiec` | co konkretnie trzeba umieć po temacie (to potem staje się zadaniami) |
| `zalezy_od` | lista `id` tematów, które trzeba znać wcześniej |

4. Oddziel to, co pochodzi z kart, od własnej oceny (poziom, priorytet). Zapisz to w sekcji „Założenia”.

### Etap 1. Plan nauki (pierwsza wersja aplikacji)

- Tablice `P` (przedmioty: nazwa, skrót, karta, termin, ECTS, godziny) i `T` (tematy z modelem jak wyżej).
- Status tematu: `todo` / `w_trakcie` / `zrobione`, zapis w `localStorage`. Każda zmiana wywołuje `renderAll()`, które odświeża wszystkie widoki.
- Widoki: nagłówek z liczbami postępu, mapa terminów (przedmiot × termin, każdy temat jako kwadracik), karty „co dalej” (tematy, których zależności są już zrobione), filtry, lista według etapów.
- Na telefonie wszystko w jednej kolumnie. Zawsze sprawdzaj, że przy szerokości 400 px strona się nie rozjeżdża w poziomie.
- Motyw jasny i ciemny przez `light-dark()` w CSS.

### Etap 2. Zadania ABCDE (przedmioty ścisłe)

Zadania nie są wpisane na sztywno. Każdy typ zadania to **generator**, który losuje dane i zwraca obiekt:

```js
G['MAT1-03'] = [ () => ({
  q: 'treść z wylosowanymi liczbami',
  a: 'poprawna odpowiedź',
  w: ['błędna 1', 'błędna 2', 'błędna 3', 'błędna 4'], // z typowych pomyłek
  h: 'podpowiedź',
  s: 'pełne rozwiązanie krok po kroku, z wynikiem końcowym',
}) ];
```

Zasady, które zrobiły różnicę:
- **Złe odpowiedzi biorą się z typowych błędów** (zgubiony znak, zła jednostka, pomylony wzór), a nie z losowych liczb. Wtedy zadanie czegoś uczy.
- **Założenia są w treści zadania** (np. g = 9,81 m/s², opór powietrza pomijamy, wynik zaokrąglony do 2 miejsc). Bez tego kilka odpowiedzi bywa „prawie dobrych”.
- **Każde zadanie z obliczeniami ma pełne rozwiązanie** (przycisk „Pokaż całe rozwiązanie”) i podpowiedź.
- Opcje A–E są tasowane, a zadanie pilnuje, żeby wszystkie pięć się różniło po zaokrągleniu.
- Wynik per temat zapisuje się w `localStorage`, więc widać, które tematy są słabe.
- Pomocnicze funkcje do formatowania (ułamki, potęgi, macierze, wektory, liczby po polsku z przecinkiem) siedzą w jednym module `QZ`, żeby generatory były krótkie.

**Test obciążeniowy generatorów:** skrypt w Node wycina moduł z `index.html` i wywołuje każdy generator kilkaset razy. Sprawdza, czy nie ma `NaN`, `undefined`, `Infinity`, powtórzonych opcji ani pustego rozwiązania. Przy 123 typach zadań i 16 000 losowaniach wynik musi wynosić 0 błędów, zanim cokolwiek trafi do repozytorium.

### Etap 3. Weryfikacja wiedzy

Każdą wiedzę w aplikacji trzeba sprawdzić, bo błędny wzór w aplikacji do nauki jest gorszy niż jego brak.
- **Wzory i odpowiedzi:** niezależne przeliczenie numeryczne (inna metoda niż w generatorze, np. całka numeryczna zamiast wzoru, wyznacznik liczony dwoma sposobami) na losowych danych, plus ręczne sprawdzenie próbki każdego generatora.
- **Słownictwo i fakty:** porównanie ze źródłami. Do artykułów naukowych przydaje się Crossref (`api.crossref.org`, trzeba go dodać do dozwolonych hostów środowiska). Część stron (np. chińskie portale rządowe, CNKI) jest w chmurze zablokowana. Wtedy trzeba pobierać źródła w lokalnej sesji (skrypt typu `pobierz-zrodla.ps1`).
- Poprawki zapisuj w pliku źródłowym `.md` (sekcja „poprawki po weryfikacji”), nie tylko w aplikacji.
- Lista źródeł w osobnym pliku (`zrodla-*.md`), około 30 pozycji, z linkiem i jednym zdaniem, do czego służy.

### Etap 4. Fiszki i powtórki rozłożone w czasie

- Do nauki słówek, definicji i wzorów: zakładka z fiszkami (przód / tył, „umiem” / „nie umiem”).
- Powtórki co 1, 3, 7, 14 i 30 dni (prosty system Leitnera), stan w `localStorage`.
- Dla przedmiotów nieścisłych fiszki często wystarczą zamiast generatorów zadań.

### Etap 5. Harmonogram

Zakładka, która z listy tematów robi plan dzienny:
- Godziny na temat to szacunek: bazowo studia 14 h, liceum rozszerzone 11 h, liceum 7 h, pomnożone przez priorytet (wysoki 1,3, średni 1, niski 0,7).
- Kolejność: najpierw termin sesji, w obrębie terminu **najbardziej ścisłe przedmioty najpierw**, wewnątrz przedmiotu sortowanie topologiczne po `zalezy_od`.
- Tryb „pilnuj sesji”: zalecane minuty dziennie dobiera się tak, żeby tematy każdego terminu skończyły się przed jego sesją (liczone narastająco dla Z1, L1, …). Bez niego wystarczy mniej minut, ale część przedmiotów kończy się po sesji.
- 15% czasu na końcu zostaje na powtórki.
- Ustawienia (data końca, dni w tygodniu, minuty, fiszki) zapisują się lokalnie. Zrobione tematy znikają z planu i harmonogram przelicza się sam.

## 3. Jak sprawdzać każdą zmianę

1. Test generatorów w Node (jeśli zmieniały się zadania).
2. Playwright (Chromium) na `web/index.html`: brak błędów `pageerror`, kliknięcie każdej zakładki, zrzut ekranu.
3. Szerokość 400 px: `document.documentElement.scrollWidth` musi wynosić 400. Jeśli więcej, znajdź element, którego prawa krawędź wychodzi poza ekran.
4. Szerokość 1280 px: zrzut ekranu i ocena wzrokowa.
5. Dopiero potem commit.

## 4. Wydanie nowej wersji

1. Zmień `versionCode` (+1) i `versionName` w `app/build.gradle`.
2. Skopiuj `web/index.html` do `app/src/main/assets/index.html`.
3. Commit, potem osobno `git push`.
4. Poczekaj na GitHub Actions (status: `api.github.com/repos/<owner>/<repo>/actions/runs?per_page=1`).
5. Opcjonalnie opublikuj `index.html` jako artefakt claude.ai, żeby działał w przeglądarce. Przed nadpisaniem sprawdź wersję artefaktu: jeśli ktoś w międzyczasie zapisał w nim statusy, najpierw je przenieś.

## 5. Nowy kierunek jako gałąź tego repozytorium

Workflow `.github/workflows/apk.yml` buduje APK z **każdej gałęzi**:

| Gałąź | Wydanie (Releases) | Plik | Identyfikator aplikacji |
|---|---|---|---|
| `main` | `latest` | `plan-nauki-zi.apk` | `pl.plannauki.zi` |
| `kierunek-x` | `latest-kierunek-x` | `plan-nauki-kierunek-x.apk` | `pl.plannauki.zi.b_kierunek_x` |

Dzięki innemu identyfikatorowi obie aplikacje instalują się na telefonie obok siebie i mają osobne dane.

Link do APK z gałęzi:
`https://github.com/<owner>/<repo>/releases/download/latest-<gałąź>/plan-nauki-<gałąź>.apk`
(nazwa gałęzi małymi literami, `/` i `_` zamieniają się na `-`).

Kroki:

1. Utwórz gałąź od `main`, np. `kierunek-x`. Zostaw `app/`, `build.gradle`, `settings.gradle`, `gradle.properties`, `.github/`, `.gitignore`.
2. Usuń treść kierunku ZI: `plan-nauki-zi.md`, `chinski-techniczny-wycenowy.md`, `zrodla-chinski-wycenowy.md`, `pobierz-zrodla.ps1`.
3. Zmień nazwę aplikacji w `app/src/main/res/values/strings.xml` i `<title>` w `index.html`.
4. Zmień prefiks kluczy `localStorage` (tutaj `pnzi-`) na własny, żeby wersja przeglądarkowa nie mieszała danych z ZI.
5. Zbuduj `web/index.html` od nowa według etapów 0–5. Obecny `index.html` z `main` można czytać jako wzór (silnik zadań `QZ`, fiszki, harmonogram), ale dane muszą być nowe.
6. Zacznij `versionCode` od 1. Na tej gałęzi nie zmieniaj `applicationId` ręcznie, bo dopisek dodaje workflow.
7. Nie scalaj tej gałęzi z `main`.

## 6. Prompt startowy do nowej sesji

Skopiuj, uzupełnij nawiasy i wklej w nowej sesji Claude Code z dostępem do tego repozytorium:

```text
Pracujemy w repozytorium bruh954/bruh954-plan-nauki-zi. Przeczytaj PODEJSCIE.md z gałęzi main
i postępuj według niego. Zbuduj od zera aplikację do nauki dla kierunku [NAZWA KIERUNKU],
[UCZELNIA], [stopień, forma], na nowej gałęzi [nazwa-galezi] utworzonej od main.

Przedmioty do zaliczenia i terminy: [lista albo "znajdź w katalogu ECTS uczelni"].
Mam około [X] miesięcy. Priorytet: [np. im bardziej ścisły przedmiot, tym wcześniej].
Dodatkowo: [np. fiszki z angielskiego technicznego / brak].

Kolejność: najpierw plik plan-nauki-[skrót].md ze specyfikacją z kart przedmiotów (pokaż mi go),
potem aplikacja planu, zadania ABCDE z założeniami, podpowiedzią i pełnym rozwiązaniem,
weryfikacja wiedzy ze źródłami, fiszki z powtórkami, harmonogram. Po każdym etapie testy
z PODEJSCIE.md, commit i push na [nazwa-galezi], podaj mi link do APK z tej gałęzi.
Odpowiadaj po polsku.
```
