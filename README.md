# Plan nauki ZI

Aplikacja do śledzenia nauki przedmiotów ścisłych i technicznych (Zarządzanie inżynierskie PG, niestacjonarne).

- `plan-nauki-zi.md`: specyfikacja danych (tematy, priorytety, zależności).
- `chinski-techniczny-wycenowy.md`: słówka, zwroty i zadania do chińskiego wycenowego (z poprawkami po weryfikacji na końcu).
- `zrodla-chinski-wycenowy.md`: około 30 źródeł do chińskiego wycenowego.
- `web/index.html`: aplikacja jako jedna strona, działa w każdej przeglądarce.
- `app/`: aplikacja na Androida (WebView z tą samą stroną). Statusy zapisują się w pamięci telefonu.

## APK

Każdy push na `main` uruchamia GitHub Actions (`.github/workflows/apk.yml`), które buduje APK i publikuje je w wydaniu **latest** (zakładka Releases). Na telefonie pobierz `plan-nauki-zi.apk` i zainstaluj (trzeba zezwolić na instalację z nieznanych źródeł).

Po zmianie strony skopiuj `web/index.html` do `app/src/main/assets/index.html`.
