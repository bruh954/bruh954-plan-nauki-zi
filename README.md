# Plan nauki ONN – opodatkowanie nieruchomości

Aplikacja do nauki na studiach podyplomowych UJ „Opodatkowanie nieruchomości i obrotu nieruchomościami” (Wydział Prawa i Administracji). Gałąź `onn` tego repozytorium; gałąź `main` zawiera aplikację dla kierunku ZI.

- `plan-nauki-onn.md`: specyfikacja danych (57 tematów w 10 modułach, priorytety, zależności), weryfikacja i poprawki.
- `zrodla-onn.md`: 30 źródeł (program studiów, teksty jednolite ustaw, obwieszczenia, orzecznictwo).
- `web/index.html`: aplikacja jako jedna strona (plan, zadania ABCDE, fiszki, harmonogram), działa w każdej przeglądarce.
- `app/`: aplikacja na Androida (WebView z tą samą stroną).
- `narzedzia/`: testy zadań (`node narzedzia/test-zadan.js web/index.html`, `node narzedzia/sprawdz-odpowiedzi.js web/index.html`).

## APK

Każdy push na `onn` buduje APK w GitHub Actions i publikuje je w wydaniu **latest-onn**:
https://github.com/bruh954/bruh954-plan-nauki-zi/releases/download/latest-onn/plan-nauki-onn.apk

Aplikacja ma inny identyfikator niż wersja ZI, więc obie instalują się obok siebie i mają osobne dane.

Po zmianie strony skopiuj `web/index.html` do `app/src/main/assets/index.html` i zwiększ `versionCode` w `app/build.gradle`.

Jak powstała aplikacja i jak zrobić kolejną dla innego kierunku: `PODEJSCIE.md`.
