# Plan nauki TiL

Aplikacja do nauki na kierunku Transport i logistyka, II stopień, stacjonarne, Politechnika Gdańska (start luty 2027). Gałąź zbudowana według `PODEJSCIE.md` i niezależna od `main` (kierunek ZI).

- `plan-nauki-til.md`: specyfikacja danych z kart przedmiotów (tematy, priorytety, zależności, specjalności ISTS i TW).
- `web/index.html`: aplikacja jako jedna strona (w budowie; na razie jest tu jeszcze wersja z `main`).
- `app/`: aplikacja na Androida (WebView z tą samą stroną).

## APK

Każdy push na tę gałąź buduje APK w GitHub Actions i wrzuca je do wydania `latest-<gałąź>` w zakładce Releases. Identyfikator aplikacji dostaje dopisek z nazwy gałęzi, więc instaluje się obok wersji ZI.
