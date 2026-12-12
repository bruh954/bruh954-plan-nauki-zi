# Plan nauki PZP

Aplikacja do nauki na studiach podyplomowych „Prawo zamówień publicznych” (Uniwersytet Jagielloński, WPiA, edycja 2026/2027). Plan powstał na podstawie programu i harmonogramu zjazdów ze stron UJ.

- `plan-nauki-pzp.md`: specyfikacja danych (zjazdy, tematy, priorytety, zależności), generowana z danych aplikacji.
- `zrodla-pzp.md`: źródła (strony UJ, akty prawne, orzecznictwo).
- `web/index.html`: aplikacja jako jedna strona, działa w każdej przeglądarce. Zakładki: plan nauki według zjazdów, zadania ABCDE (pytania z przepisów i zadania liczbowe z losowanymi danymi), fiszki z powtórkami, harmonogram nauki do testu.
- `app/`: aplikacja na Androida (WebView z tą samą stroną). Postęp zapisuje się w pamięci telefonu.
- `tools/test-zadania.js`: test pytań, fiszek i generatorów zadań (`node tools/test-zadania.js`).

## APK

Każdy push uruchamia GitHub Actions (`.github/workflows/apk.yml`), które buduje APK. Z gałęzi `claude/serene-brahmagupta-7w0dtz` trafia ono do wydania **latest-claude-serene-brahmagupta-7w0dtz** (zakładka Releases), plik `plan-nauki-claude-serene-brahmagupta-7w0dtz.apk`. Na telefonie pobierz go i zainstaluj (trzeba zezwolić na instalację z nieznanych źródeł). Ta wersja instaluje się obok aplikacji ZI, nie zastępuje jej.

Po zmianie strony skopiuj `web/index.html` do `app/src/main/assets/index.html`.

Jak zbudować taką aplikację dla innego kierunku: `PODEJSCIE.md`.
