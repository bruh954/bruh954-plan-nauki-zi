# Plan nauki ML

Aplikacja do nauki na studiach II stopnia **Marketing i logistyka** (Uniwersytet Jagielloński, Wydział Zarządzania i Komunikacji Społecznej, niestacjonarne, cykl 2026/27). Ta gałąź jest osobnym kierunkiem zbudowanym według `PODEJSCIE.md`. Nie scalać z `main`.

- `plan-nauki-ml.md`: specyfikacja z kart przedmiotów. Zawiera 25 przedmiotów i 132 tematy z poziomem, priorytetem, zależnościami i godzinami, a na końcu weryfikację wiedzy.
- `zrodla-ml.md`: 33 źródła. Literatura z kart oraz prace źródłowe do wzorów, z DOI sprawdzonymi w Crossref.
- `web/index.html`: aplikacja jako jedna strona. Ma cztery zakładki:
  - plan z mapą semestrów,
  - zadania ABCDE z losowanymi liczbami i rozwiązaniami,
  - fiszki z powtórkami (pojęcia i Business English),
  - harmonogram do sesji.
- `app/`: aplikacja na Androida, czyli WebView z tą samą stroną. Postęp zapisuje się w pamięci telefonu.

## APK

Każdy push uruchamia GitHub Actions (`.github/workflows/apk.yml`), które budują APK do wydania **latest-<gałąź>** (zakładka Releases). Na telefonie pobierz `plan-nauki-<gałąź>.apk` i zainstaluj; trzeba zezwolić na instalację z nieznanych źródeł.

Po zmianie strony skopiuj `web/index.html` do `app/src/main/assets/index.html`.
