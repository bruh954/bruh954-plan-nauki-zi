# Plan nauki: Prawo spółek (UJ, 2026/2027)

Aplikacja do nauki na studiach podyplomowych „Prawo spółek” (Wydział Prawa i Administracji UJ). Gałąź zbudowana według `PODEJSCIE.md` z gałęzi `main`.

- `plan-nauki-prawo-spolek.md`: specyfikacja danych (12 zjazdów, 79 tematów, przepisy, priorytety, zależności, źródła).
- `web/index.html`: aplikacja jako jedna strona, działa w każdej przeglądarce. Postęp zapisuje się w `localStorage` (klucze `pnps-`).
- `app/`: aplikacja na Androida (WebView z tą samą stroną).

## APK

Każdy push buduje APK w GitHub Actions. Z tej gałęzi trafia ono do wydania `latest-claude-wizardly-dirac-l75e6l`:
https://github.com/bruh954/bruh954-plan-nauki-zi/releases/download/latest-claude-wizardly-dirac-l75e6l/plan-nauki-claude-wizardly-dirac-l75e6l.apk

Aplikacja ma inny identyfikator niż „Plan nauki ZI”, więc obie instalują się obok siebie.

Po zmianie strony skopiuj `web/index.html` do `app/src/main/assets/index.html`.
