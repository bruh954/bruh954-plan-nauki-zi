# Plan nauki FiC

Aplikacja do nauki na kierunku **Finanse i controlling**, Uniwersytet Jagielloński, Wydział Zarządzania i Komunikacji Społecznej, studia II stopnia stacjonarne, cykl 2026/27 ([program](https://sylabus.uj.edu.pl/pl/9/1/3/9/175)).

- `plan-nauki-fic.md`: specyfikacja (40 przedmiotów, 272 tematy z kart przedmiotów, priorytety, zależności, semestry).
- `fiszki-fic.md`: 521 fiszek z pojęć (pojęcie i definicja), pogrupowanych według tematów.
- `zrodla-fic.md`: źródła z kart przedmiotów i poprawki po weryfikacji.
- `narzedzia/buduj.py`: sprawdza oba pliki .md i wstawia z nich dane do `web/index.html`, a stronę kopiuje do aplikacji na Androida.
- `narzedzia/test-generatorow.js`: test generatorów zadań (`node narzedzia/test-generatorow.js`).
- `web/index.html`: aplikacja jako jedna strona, działa w każdej przeglądarce. Zakładki: plan nauki, zadania ABCDE, fiszki, harmonogram.
- `app/`: aplikacja na Androida (WebView z tą samą stroną). Postęp zapisuje się w pamięci telefonu.

Po zmianie tematów lub fiszek w plikach .md uruchom `python3 narzedzia/buduj.py`.

## APK

Każdy push uruchamia GitHub Actions (`.github/workflows/apk.yml`), które buduje APK. Z tej gałęzi trafia ono do wydania **latest-<gałąź>** (zakładka Releases), plik `plan-nauki-<gałąź>.apk`. Na telefonie pobierz plik i zainstaluj (trzeba zezwolić na instalację z nieznanych źródeł).

Jak zbudować taką aplikację dla innego kierunku: `PODEJSCIE.md` na gałęzi `main`.
