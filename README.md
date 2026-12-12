# Plan nauki: Współczesne prawo spadkowe (UJ)

Aplikacja do nauki na studiach podyplomowych „Współczesne prawo spadkowe” (Wydział Prawa i Administracji UJ). Gałąź tego repozytorium; nie scalać z `main`.

- `plan-nauki-ps.md`: specyfikacja (przedmioty, 66 tematów, zależności, założenia).
- `fiszki-ps.md`: 141 fiszek z przepisów.
- `zrodla-ps.md`: źródła, poprawki po weryfikacji, opis testów.
- `narzedzia/buduj.py`: wstawia dane z plików `.md` do `web/index.html` i kopiuje stronę do APK (`python3 narzedzia/buduj.py`).
- `narzedzia/test-generatorow.js`: test generatorów zadań (`node narzedzia/test-generatorow.js 500`).
- `web/index.html`: aplikacja (plan, zadania ABCDE, fiszki, harmonogram).
- `app/`: aplikacja na Androida (WebView z tą samą stroną).

APK buduje GitHub Actions przy każdym pushu; z tej gałęzi trafia do wydania `latest-<gałąź>` w zakładce Releases.

Jak zbudować taką aplikację dla innego kierunku: `PODEJSCIE.md`.
