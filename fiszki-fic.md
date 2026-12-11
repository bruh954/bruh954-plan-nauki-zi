# Fiszki: Finanse i controlling (UJ, II stopień)

Pojęcia i definicje do powtórek rozłożonych w czasie (1, 3, 7, 14, 30 dni). Skrypt `narzedzia/buduj.py` wstawia je do aplikacji. Z fiszek powstają też pytania ABCDE „które pojęcie pasuje do opisu”, a złe odpowiedzi to inne pojęcia z tego samego przedmiotu.

Kolumny: `id` karty, `temat` (id tematu z `plan-nauki-fic.md`), `pojecie` (przód), `definicja` (tył). W ANG przód to termin angielski, tył to znaczenie po polsku.

Definicje są napisane własnymi słowami na podstawie literatury z kart przedmiotów (lista w `zrodla-fic.md`). Jeśli prowadzący definiuje pojęcie inaczej, liczy się jego wersja.

### PDS

| id | temat | pojecie | definicja |
|---|---|---|---|
| PDS-F01 | PDS-01 | Wartość przyszła (FV) | Kwota, do której urośnie kapitał po n okresach: FV = PV · (1 + r)ⁿ przy kapitalizacji składanej. |
| PDS-F02 | PDS-01 | Dyskontowanie | Sprowadzenie przyszłej kwoty do wartości dzisiejszej: PV = FV / (1 + r)ⁿ. |
| PDS-F03 | PDS-01 | Efektywna stopa procentowa | Stopa roczna uwzględniająca kapitalizację m razy w roku: r_ef = (1 + r/m)ᵐ − 1. |
| PDS-F04 | PDS-02 | Aktywa obrotowe | Zasoby zużywane lub zamieniane na gotówkę w ciągu roku (zapasy, należności krótkoterminowe, środki pieniężne). |
| PDS-F05 | PDS-02 | Kapitał własny | Aktywa netto należące do właścicieli: aktywa minus zobowiązania i rezerwy. |
| PDS-F06 | PDS-02 | Wariant kalkulacyjny RZiS | Układ rachunku zysków i strat, w którym koszty pokazuje się w podziale na koszt wytworzenia sprzedanych produktów, koszty sprzedaży i ogólnego zarządu. |
| PDS-F07 | PDS-03 | Współczynnik zmienności | Odchylenie standardowe podzielone przez średnią (zwykle w %); pozwala porównać zmienność cech o różnych jednostkach. |
| PDS-F08 | PDS-04 | Prawdopodobieństwo warunkowe | P(A | B) = P(A ∩ B) / P(B): szansa zdarzenia A, gdy wiadomo, że zaszło B. |
| PDS-F09 | PDS-06 | Elastyczność cenowa popytu | Procentowa zmiana popytu wywołana jednoprocentową zmianą ceny; popyt elastyczny, gdy |E| > 1. |

### SM

| id | temat | pojecie | definicja |
|---|---|---|---|
| SM-F01 | SM-01 | Dystrybuanta | Funkcja F(x) = P(X ≤ x); jest niemalejąca, prawostronnie ciągła, od 0 do 1. |
| SM-F02 | SM-01 | Wariancja zmiennej losowej | D²(X) = E(X²) − [E(X)]²; średni kwadrat odchylenia od wartości oczekiwanej. |
| SM-F03 | SM-02 | Rozkład dwumianowy | Liczba sukcesów w n niezależnych próbach z prawdopodobieństwem sukcesu p; E(X) = np, D²(X) = np(1 − p). |
| SM-F04 | SM-02 | Rozkład Poissona | Liczba rzadkich zdarzeń w ustalonym przedziale; P(X = k) = λᵏe^(−λ)/k!, a E(X) = D²(X) = λ. |
| SM-F05 | SM-03 | Standaryzacja | Przekształcenie Z = (X − μ)/σ, które sprowadza rozkład normalny do N(0, 1). |
| SM-F06 | SM-03 | Kurtoza | Miara skupienia rozkładu wokół średniej i grubości ogonów; dla rozkładu normalnego wynosi 3 (kurtoza nadwyżkowa 0). |
| SM-F07 | SM-03 | Skośność | Miara asymetrii rozkładu; dodatnia, gdy prawy ogon jest dłuższy (średnia > mediana). |
| SM-F08 | SM-04 | Estymator nieobciążony | Estymator, którego wartość oczekiwana równa się szacowanemu parametrowi. |
| SM-F09 | SM-04 | Estymator zgodny | Estymator, który wraz ze wzrostem liczebności próby zbiega (według prawdopodobieństwa) do prawdziwej wartości parametru. |
| SM-F10 | SM-04 | Estymator efektywny | Estymator nieobciążony o najmniejszej wariancji spośród estymatorów nieobciążonych. |
| SM-F11 | SM-04 | Błąd standardowy średniej | Odchylenie standardowe średniej z próby: σ/√n (albo s/√n, gdy σ nieznane). |
| SM-F12 | SM-05 | Poziom ufności | Prawdopodobieństwo 1 − α, że przedział ufności zbudowany tą metodą pokryje prawdziwą wartość parametru. |
| SM-F13 | SM-07 | Błąd I rodzaju | Odrzucenie hipotezy zerowej, która jest prawdziwa; jego prawdopodobieństwo to poziom istotności α. |
| SM-F14 | SM-07 | Błąd II rodzaju | Nieodrzucenie hipotezy zerowej, która jest fałszywa; prawdopodobieństwo β. |
| SM-F15 | SM-07 | Moc testu | Prawdopodobieństwo odrzucenia fałszywej hipotezy zerowej: 1 − β. |
| SM-F16 | SM-07 | p-value | Najmniejszy poziom istotności, przy którym odrzucamy H0; gdy p < α, odrzucamy H0. |
| SM-F17 | SM-07 | Obszar krytyczny | Zbiór wartości statystyki testowej, przy których odrzucamy hipotezę zerową. |
| SM-F18 | SM-09 | Test F (Fishera-Snedecora) | Test równości dwóch wariancji; statystyka to iloraz wariancji z prób (większa w liczniku). |
| SM-F19 | SM-10 | Test serii | Test losowości próby oparty na liczbie serii (ciągów jednakowych symboli); za mało albo za dużo serii przeczy losowości. |
| SM-F20 | SM-11 | Test Jarque-Bera | Test normalności rozkładu oparty na skośności S i kurtozie K: JB = n/6 · [S² + (K − 3)²/4], rozkład χ² z 2 stopniami swobody. |
| SM-F21 | SM-11 | Test Shapiro-Wilka | Test normalności rozkładu, szczególnie mocny dla małych prób; H0: rozkład jest normalny. |
| SM-F22 | SM-11 | Test zgodności chi-kwadrat | Test porównujący liczebności empiryczne z teoretycznymi: χ² = Σ (nᵢ − npᵢ)²/(npᵢ). |
| SM-F23 | SM-12 | Test Manna-Whitneya | Nieparametryczny test porównujący dwie niezależne próby na podstawie rang; alternatywa dla testu t, gdy brak normalności. |
| SM-F24 | SM-13 | Współczynnik determinacji R² | Część zmienności zmiennej objaśnianej wyjaśniona przez model: R² = 1 − SSE/SST, od 0 do 1. |
| SM-F25 | SM-13 | Metoda najmniejszych kwadratów | Metoda szacowania parametrów, która minimalizuje sumę kwadratów reszt. |

### RZ

| id | temat | pojecie | definicja |
|---|---|---|---|
| RZ-F01 | RZ-01 | Rachunkowość zarządcza | Dostarcza informacji kierownictwu do podejmowania decyzji; nie jest regulowana ustawą, dotyczy też przyszłości. |
| RZ-F02 | RZ-02 | Koszt stały | Koszt, który w krótkim okresie nie zmienia się wraz z wielkością produkcji (np. czynsz, amortyzacja liniowa). |
| RZ-F03 | RZ-02 | Koszt zmienny | Koszt, który zmienia się wraz z wielkością produkcji (np. materiały bezpośrednie, prowizje od sprzedaży). |
| RZ-F04 | RZ-02 | Koszt zapadły (utopiony) | Koszt już poniesiony, którego żadna decyzja nie zmieni; nie powinien wpływać na decyzje. |
| RZ-F05 | RZ-02 | Koszt istotny (relewantny) | Przyszły koszt, który różni się między rozważanymi wariantami decyzji. |
| RZ-F06 | RZ-02 | Koszt alternatywny | Utracona korzyść z najlepszego odrzuconego wariantu. |
| RZ-F07 | RZ-02 | Koszt bezpośredni | Koszt, który można jednoznacznie przypisać do produktu na podstawie dokumentów (np. materiał bezpośredni). |
| RZ-F08 | RZ-03 | Techniczny koszt wytworzenia | Koszty bezpośrednie plus uzasadniona część kosztów pośrednich produkcji (bez kosztów sprzedaży i ogólnego zarządu). |
| RZ-F09 | RZ-03 | Koszty okresu | Koszty obciążające wynik okresu, w którym powstały (koszty sprzedaży, ogólnego zarządu), niezależnie od zapasów. |
| RZ-F10 | RZ-04 | Rachunek kosztów pełnych | System, w którym koszt produktu obejmuje koszty zmienne i stałe produkcji, a zapasy wycenia się w technicznym koszcie wytworzenia. |
| RZ-F11 | RZ-05 | Rachunek kosztów zmiennych | System, w którym produkty i zapasy wycenia się tylko kosztem zmiennym, a koszty stałe w całości obciążają wynik okresu. |
| RZ-F12 | RZ-06 | Marża pokrycia (kontrybucja) | Przychód minus koszty zmienne; kwota na pokrycie kosztów stałych i zysk. |
| RZ-F13 | RZ-06 | Wskaźnik marży pokrycia | Marża pokrycia podzielona przez przychód; ile groszy z każdej złotówki sprzedaży zostaje na koszty stałe i zysk. |
| RZ-F14 | RZ-07 | Nośnik kosztów działania (cost driver) | Miara, która wywołuje koszty działania i służy do ich rozliczenia na produkty (np. liczba zamówień, liczba przezbrojeń). |
| RZ-F15 | RZ-07 | Rachunek kosztów działań (ABC) | Rozliczanie kosztów pośrednich najpierw na działania, a potem na produkty według nośników kosztów. |
| RZ-F16 | RZ-08 | Koszt docelowy | Cena, którą akceptuje rynek, minus oczekiwany zysk: najwyższy dopuszczalny koszt produktu. |
| RZ-F17 | RZ-08 | Kaizen costing | Ciągłe, stopniowe obniżanie kosztów w fazie produkcji. |
| RZ-F18 | RZ-09 | Próg rentowności | Wielkość sprzedaży, przy której zysk wynosi zero: koszty stałe / jednostkowa marża pokrycia. |
| RZ-F19 | RZ-09 | Margines bezpieczeństwa | O ile (zwykle w %) sprzedaż może spaść, zanim firma zacznie ponosić stratę: (sprzedaż − próg) / sprzedaż. |
| RZ-F20 | RZ-10 | Stopień dźwigni operacyjnej | Marża pokrycia / zysk operacyjny; o ile procent zmieni się zysk przy zmianie sprzedaży o 1%. |

### CS

| id | temat | pojecie | definicja |
|---|---|---|---|
| CS-F01 | CS-01 | Controlling strategiczny | Wspomaganie zarządzania w długim horyzoncie: sterowanie potencjałem sukcesu i wartością firmy, a nie bieżącym wynikiem. |
| CS-F02 | CS-01 | Controlling operacyjny | Wspomaganie zarządzania w krótkim horyzoncie (do roku): planowanie, budżetowanie i kontrola zysku i płynności. |
| CS-F03 | CS-02 | Strategiczna karta wyników (BSC) | Narzędzie Kaplana i Nortona przekładające strategię na cele i mierniki w czterech perspektywach. |
| CS-F04 | CS-02 | Perspektywa uczenia się i rozwoju | Część BSC dotycząca kompetencji pracowników, systemów informacyjnych i kultury, które napędzają pozostałe perspektywy. |
| CS-F05 | CS-02 | Perspektywa procesów wewnętrznych | Część BSC z miernikami procesów, w których firma musi być doskonała, by zadowolić klientów i właścicieli. |
| CS-F06 | CS-02 | Mapa strategii | Diagram związków przyczynowo-skutkowych między celami czterech perspektyw BSC. |
| CS-F07 | CS-02 | KPI | Kluczowy wskaźnik efektywności: miernik pokazujący postęp w realizacji ważnego celu. |
| CS-F08 | CS-03 | Kapitał intelektualny | Niematerialne zasoby firmy: kapitał ludzki, strukturalny (organizacyjny) i relacyjny. |
| CS-F09 | CS-04 | EVA (ekonomiczna wartość dodana) | Zysk operacyjny po opodatkowaniu minus koszt całego zaangażowanego kapitału (WACC · kapitał). |
| CS-F10 | CS-04 | Value Based Management | Zarządzanie, w którym decyzje ocenia się według wpływu na wartość dla właścicieli. |
| CS-F11 | CS-05 | Analiza PEST | Analiza makrootoczenia w czterech grupach czynników: politycznych, ekonomicznych, społecznych, technologicznych. |
| CS-F12 | CS-05 | Pięć sił Portera | Rywalizacja w sektorze, groźba nowych wejść, groźba substytutów, siła dostawców, siła nabywców. |
| CS-F13 | CS-05 | Mapa grup strategicznych | Wykres grupujący konkurentów stosujących podobne strategie według dwóch wymiarów (np. cena, zakres asortymentu). |
| CS-F14 | CS-06 | Dojna krowa (BCG) | Biznes o wysokim względnym udziale w rynku i niskim tempie wzrostu rynku; generuje gotówkę. |
| CS-F15 | CS-06 | Znak zapytania (BCG) | Biznes o niskim względnym udziale w szybko rosnącym rynku; wymaga inwestycji, przyszłość niepewna. |
| CS-F16 | CS-06 | Gwiazda (BCG) | Biznes o wysokim względnym udziale w szybko rosnącym rynku. |
| CS-F17 | CS-06 | Macierz GE (McKinseya) | Macierz 3 × 3 z osiami: atrakcyjność sektora i pozycja konkurencyjna (siła) biznesu. |
| CS-F18 | CS-08 | ERM | Enterprise Risk Management: całościowe zarządzanie ryzykiem w całej organizacji, powiązane ze strategią. |

### KZM

| id | temat | pojecie | definicja |
|---|---|---|---|
| KZM-F01 | KZM-01 | Naukowe zarządzanie (Taylor) | Szkoła klasyczna: badanie czasu i ruchów, normowanie pracy, dobór robotników, płaca akordowa. |
| KZM-F02 | KZM-01 | Funkcje zarządzania (Fayol) | Przewidywanie, organizowanie, rozkazywanie, koordynowanie i kontrolowanie; 14 zasad zarządzania. |
| KZM-F03 | KZM-01 | Biurokracja (Weber) | Model organizacji opartej na formalnych przepisach, hierarchii, specjalizacji i bezosobowości. |
| KZM-F04 | KZM-01 | Eksperymenty Hawthorne | Badania Mayo, które pokazały wpływ czynników społecznych i uwagi przełożonych na wydajność; początek szkoły behawioralnej. |
| KZM-F05 | KZM-01 | Teoria X i Y (McGregor) | Dwa założenia o pracowniku: X – niechętny pracy, trzeba go kontrolować; Y – zaangażowany i odpowiedzialny. |
| KZM-F06 | KZM-01 | Zarządzanie przez cele (MBO) | Koncepcja Druckera: przełożony i podwładny wspólnie ustalają mierzalne cele i z nich rozliczają pracę. |
| KZM-F07 | KZM-01 | Szkoła ilościowa | Stosowanie metod matematycznych, statystyki i modeli (badania operacyjne) do decyzji kierowniczych. |
| KZM-F08 | KZM-02 | Muda | W lean: marnotrawstwo, czyli czynność, która zużywa zasoby i nie dodaje wartości dla klienta. |
| KZM-F09 | KZM-02 | Kaizen | Ciągłe doskonalenie małymi krokami z udziałem wszystkich pracowników. |
| KZM-F10 | KZM-02 | 5S | Sortowanie, systematyka, sprzątanie, standaryzacja, samodyscyplina: metoda porządkowania stanowiska pracy. |
| KZM-F11 | KZM-02 | Just in Time | Dostarczanie i wytwarzanie dokładnie tego, co potrzebne, w potrzebnej ilości i w potrzebnym momencie. |
| KZM-F12 | KZM-03 | Outsourcing | Przekazanie wykonywania funkcji lub procesu firmie zewnętrznej. |
| KZM-F13 | KZM-03 | Benchmarking | Porównywanie własnych procesów i wyników z najlepszymi i przenoszenie dobrych praktyk. |
| KZM-F14 | KZM-04 | Time Based Management | Konkurowanie czasem: skracanie cyklu produkcji, dostaw i wprowadzania nowych produktów. |
| KZM-F15 | KZM-05 | CSR | Społeczna odpowiedzialność biznesu: dobrowolne uwzględnianie interesów społecznych i środowiskowych w działalności i relacjach z interesariuszami. |
| KZM-F16 | KZM-05 | Piramida Carrolla | Cztery poziomy odpowiedzialności firmy: ekonomiczna, prawna, etyczna, filantropijna. |
| KZM-F17 | KZM-06 | Zarządzanie talentami | Pozyskiwanie, rozwijanie i zatrzymywanie pracowników o wysokim potencjale i wynikach. |
| KZM-F18 | KZM-07 | Struktura macierzowa | Struktura, w której pracownik podlega jednocześnie kierownikowi funkcjonalnemu i kierownikowi projektu lub produktu. |
| KZM-F19 | KZM-07 | Organizacja ucząca się | Organizacja, która stale zdobywa i przekształca wiedzę; u Senge'a pięć dyscyplin, w tym myślenie systemowe. |
| KZM-F20 | KZM-07 | Organizacja wirtualna | Sieć niezależnych partnerów łączących zasoby za pomocą technologii informacyjnych do realizacji wspólnego celu. |
| KZM-F21 | KZM-08 | Agile | Zwinne zarządzanie: krótkie iteracje, współpraca z klientem, reagowanie na zmiany zamiast trzymania się planu. |
| KZM-F22 | KZM-08 | Scrum | Zwinna metoda pracy w sprintach z rolami Product Owner, Scrum Master i zespół deweloperski. |

### MM

| id | temat | pojecie | definicja |
|---|---|---|---|
| MM-F01 | MM-01 | Internacjonalizacja | Proces zwiększania zaangażowania firmy w działalność na rynkach zagranicznych. |
| MM-F02 | MM-01 | Model Uppsala | Teoria stopniowej internacjonalizacji: firma wchodzi najpierw na rynki bliskie psychicznie i zwiększa zaangażowanie wraz z wiedzą. |
| MM-F03 | MM-02 | Standaryzacja | Stosowanie tego samego programu marketingowego na wielu rynkach, żeby obniżyć koszty. |
| MM-F04 | MM-02 | Adaptacja | Dostosowanie produktu lub komunikacji do lokalnych warunków rynku zagranicznego. |
| MM-F05 | MM-03 | Wymiary kultury Hofstede | Dystans władzy, indywidualizm, męskość, unikanie niepewności, orientacja długoterminowa, pobłażliwość. |
| MM-F06 | MM-04 | Licencja | Odpłatne udostępnienie zagranicznej firmie praw do patentu, znaku lub technologii. |
| MM-F07 | MM-04 | Joint venture | Wspólne przedsiębiorstwo zakładane przez firmę zagraniczną i lokalnego partnera, którzy dzielą kapitał i ryzyko. |
| MM-F08 | MM-04 | Bezpośrednia inwestycja zagraniczna | Forma wejścia o największym zaangażowaniu i kontroli: własna spółka zależna za granicą (greenfield albo przejęcie). |
| MM-F09 | MM-04 | Eksport pośredni | Sprzedaż za granicę przez krajowego pośrednika; najmniejsze ryzyko i zaangażowanie. |
| MM-F10 | MM-05 | Efekt kraju pochodzenia | Wpływ wizerunku kraju, z którego pochodzi produkt, na ocenę produktu przez nabywców. |
| MM-F11 | MM-05 | Eskalacja cen | Wzrost ceny na rynku zagranicznym w wyniku kosztów transportu, ceł, marż pośredników. |
| MM-F12 | MM-05 | Dumping | Sprzedaż za granicą po cenie niższej niż na rynku krajowym lub poniżej kosztów. |

### MBN

| id | temat | pojecie | definicja |
|---|---|---|---|
| MBN-F01 | MBN-01 | IMRaD | Układ artykułu naukowego: wprowadzenie, metody, wyniki i dyskusja. |
| MBN-F02 | MBN-02 | Luka badawcza | Obszar, którego dotychczasowe badania nie wyjaśniają lub wyjaśniają niespójnie; uzasadnia nowe badanie. |
| MBN-F03 | MBN-02 | Systematyczny przegląd literatury | Przegląd według jawnego protokołu: pytanie, bazy, słowa kluczowe, kryteria włączenia i wykluczenia, selekcja, synteza. |
| MBN-F04 | MBN-03 | Operacjonalizacja | Określenie, jak mierzyć pojęcie: przełożenie go na wskaźniki i pytania. |
| MBN-F05 | MBN-03 | Skala porządkowa | Skala, która pozwala uporządkować obiekty, ale odległości między kategoriami nie są znane (np. Likerta w ścisłym ujęciu). |
| MBN-F06 | MBN-03 | Skala ilorazowa | Skala z naturalnym zerem, na której sensowne są ilorazy (np. przychód, liczba pracowników). |
| MBN-F07 | MBN-03 | Zmienna moderująca | Zmienna, która zmienia siłę lub kierunek związku między zmienną niezależną a zależną. |
| MBN-F08 | MBN-03 | Zmienna pośrednicząca (mediator) | Zmienna, przez którą zmienna niezależna wpływa na zależną. |
| MBN-F09 | MBN-05 | Trafność | Stopień, w jakim narzędzie mierzy to, co ma mierzyć. |
| MBN-F10 | MBN-05 | Rzetelność | Dokładność i powtarzalność pomiaru; często szacowana alfą Cronbacha. |
| MBN-F11 | MBN-05 | Common method bias | Zniekształcenie wyników, gdy zmienne mierzy się tą samą metodą u tych samych respondentów. |
| MBN-F12 | MBN-06 | Dobór warstwowy | Podział populacji na rozłączne warstwy i losowanie z każdej z nich. |
| MBN-F13 | MBN-06 | Dobór kwotowy | Nielosowy dobór, w którym badacz wypełnia ustalone kwoty (np. płeć, wiek) zgodne ze strukturą populacji. |
| MBN-F14 | MBN-06 | Dobór metodą kuli śnieżnej | Nielosowy dobór, w którym respondenci wskazują kolejnych respondentów; stosowany przy trudno dostępnych grupach. |
| MBN-F15 | MBN-04 | Studium przypadku | Pogłębione badanie jednego lub kilku przypadków w ich rzeczywistym kontekście, z wielu źródeł danych. |

### UBZ

| id | temat | pojecie | definicja |
|---|---|---|---|
| UBZ-F01 | UBZ-01 | Ubezpieczający | Strona, która zawiera umowę z zakładem ubezpieczeń i płaci składkę. |
| UBZ-F02 | UBZ-01 | Uposażony | Osoba wskazana w ubezpieczeniu na życie, która otrzyma świadczenie w razie śmierci ubezpieczonego. |
| UBZ-F03 | UBZ-01 | Dział I ubezpieczeń | Ubezpieczenia na życie. |
| UBZ-F04 | UBZ-01 | Dział II ubezpieczeń | Pozostałe ubezpieczenia osobowe (wypadkowe, chorobowe) oraz ubezpieczenia majątkowe. |
| UBZ-F05 | UBZ-01 | Suma ubezpieczenia | Górna granica odpowiedzialności ubezpieczyciela ustalona w umowie. |
| UBZ-F06 | UBZ-02 | KNF | Komisja Nadzoru Finansowego: organ nadzoru nad rynkiem ubezpieczeń, bankowym i kapitałowym. |
| UBZ-F07 | UBZ-02 | UFG | Ubezpieczeniowy Fundusz Gwarancyjny: wypłaca świadczenia m.in. za szkody wyrządzone przez nieubezpieczonych i nieznanych sprawców. |
| UBZ-F08 | UBZ-02 | Wypłacalność II (Solvency II) | Unijny system wymogów kapitałowych, zarządzania ryzykiem i sprawozdawczości zakładów ubezpieczeń. |
| UBZ-F09 | UBZ-03 | Agent ubezpieczeniowy | Pośrednik działający w imieniu i na rzecz zakładu ubezpieczeń. |
| UBZ-F10 | UBZ-03 | Broker ubezpieczeniowy | Pośrednik działający w imieniu i na rzecz klienta. |
| UBZ-F11 | UBZ-05 | Autocasco (AC) | Dobrowolne ubezpieczenie pojazdu od uszkodzenia, zniszczenia i kradzieży. |
| UBZ-F12 | UBZ-05 | OC komunikacyjne | Obowiązkowe ubezpieczenie odpowiedzialności cywilnej posiadacza pojazdu za szkody wyrządzone innym. |
| UBZ-F13 | UBZ-06 | UFK | Ubezpieczeniowy fundusz kapitałowy: składki inwestowane w fundusze, ryzyko inwestycyjne ponosi klient. |
| UBZ-F14 | UBZ-07 | Reasekuracja | Ubezpieczenie zakładu ubezpieczeń: przekazanie części ryzyka i składki reasekuratorowi. |
| UBZ-F15 | UBZ-07 | Reasekuracja kwotowa | Reasekurator przejmuje stały procent każdego ryzyka, składek i szkód. |
| UBZ-F16 | UBZ-07 | Reasekuracja nadwyżki szkody (excess of loss) | Reasekurator pokrywa część szkody powyżej ustalonego udziału własnego, do limitu. |
| UBZ-F17 | UBZ-08 | Niedoubezpieczenie | Suma ubezpieczenia niższa od wartości mienia; przy zasadzie proporcji odszkodowanie maleje w tej samej proporcji. |
| UBZ-F18 | UBZ-08 | Franszyza integralna | Ubezpieczyciel nie płaci szkód do ustalonej kwoty, a szkody wyższe pokrywa w całości. |
| UBZ-F19 | UBZ-08 | Franszyza redukcyjna (udział własny) | Ustalona kwota odejmowana od każdego odszkodowania. |
| UBZ-F20 | UBZ-08 | Składka netto | Część składki odpowiadająca oczekiwanej wartości świadczeń (ryzyku), bez kosztów i zysku ubezpieczyciela. |

### ZS2

| id | temat | pojecie | definicja |
|---|---|---|---|
| ZS2-F01 | ZS2-01 | Przewaga konkurencyjna | Zdolność firmy do osiągania wyników lepszych niż konkurenci dzięki niższym kosztom lub wyróżniającej ofercie. |
| ZS2-F02 | ZS2-01 | VRIO | Zasób daje trwałą przewagę, gdy jest wartościowy, rzadki, trudny do imitacji i organizacja umie go wykorzystać. |
| ZS2-F03 | ZS2-01 | Podejście zasobowe | Źródłem przewagi są unikalne zasoby i kompetencje firmy, a nie tylko pozycja w sektorze. |
| ZS2-F04 | ZS2-02 | Kompetencje dynamiczne | Zdolność firmy do dostrzegania szans, ich wykorzystania i przekształcania zasobów w zmiennym otoczeniu (Teece). |
| ZS2-F05 | ZS2-03 | Przywództwo kosztowe | Strategia bazowa Portera: konkurowanie najniższymi kosztami w sektorze. |
| ZS2-F06 | ZS2-03 | Zróżnicowanie | Strategia bazowa Portera: oferowanie produktu postrzeganego jako wyjątkowy, za który klienci płacą więcej. |
| ZS2-F07 | ZS2-03 | Hiperkonkurencja | Stan szybkich, agresywnych ruchów konkurencyjnych, w którym przewaga jest krótkotrwała (D'Aveni). |
| ZS2-F08 | ZS2-04 | Koopetycja | Jednoczesna współpraca i konkurencja tych samych firm. |
| ZS2-F09 | ZS2-04 | Alians strategiczny | Porozumienie niezależnych firm o współpracy dla wspólnych celów bez łączenia się. |
| ZS2-F10 | ZS2-05 | Dywersyfikacja niepokrewna (konglomeratowa) | Wejście w dziedziny niezwiązane technologicznie ani rynkowo z dotychczasową działalnością. |
| ZS2-F11 | ZS2-05 | Integracja pionowa | Przejmowanie kolejnych ogniw łańcucha dostaw: wstecz (dostawców) albo w przód (dystrybucji). |
| ZS2-F12 | ZS2-05 | Synergia | Efekt, w którym połączone jednostki dają więcej niż suma ich osobnych wyników. |
| ZS2-F13 | ZS2-07 | Kontrola strategiczna | Śledzenie, czy założenia strategii są aktualne i czy jej wdrożenie przebiega zgodnie z planem. |

### ANG

| id | temat | pojecie | definicja |
|---|---|---|---|
| ANG-F01 | ANG-01 | liabilities | zobowiązania |
| ANG-F02 | ANG-01 | equity (shareholders' equity) | kapitał własny |
| ANG-F03 | ANG-01 | receivables | należności |
| ANG-F04 | ANG-01 | overheads | koszty ogólne, pośrednie |
| ANG-F05 | ANG-01 | budget variance | odchylenie od budżetu |
| ANG-F06 | ANG-01 | cash flow statement | rachunek przepływów pieniężnych |
| ANG-F07 | ANG-01 | depreciation | amortyzacja (środków trwałych) |
| ANG-F08 | ANG-01 | break-even point | próg rentowności |
| ANG-F09 | ANG-01 | bond | obligacja |
| ANG-F10 | ANG-01 | dividend | dywidenda |
| ANG-F11 | ANG-01 | turnover (UK, finance) | przychody ze sprzedaży, obroty |
| ANG-F12 | ANG-01 | audit | badanie sprawozdania, audyt |
| ANG-F13 | ANG-02 | staff turnover | rotacja pracowników |
| ANG-F14 | ANG-02 | performance appraisal | ocena okresowa pracownika |
| ANG-F15 | ANG-02 | market share | udział w rynku |
| ANG-F16 | ANG-02 | lead (in sales) | potencjalny klient, kontakt handlowy |
| ANG-F17 | ANG-03 | Please find attached | W załączeniu przesyłam |
| ANG-F18 | ANG-03 | I look forward to hearing from you | Czekam na odpowiedź |
| ANG-F19 | ANG-04 | to level off | ustabilizować się po wzroście lub spadku |
| ANG-F20 | ANG-04 | to peak | osiągnąć szczyt |
| ANG-F21 | ANG-04 | to fluctuate | wahać się |
| ANG-F22 | ANG-04 | a sharp rise | gwałtowny wzrost |
| ANG-F23 | ANG-04 | rose by 5% | wzrosło o 5% |
| ANG-F24 | ANG-04 | rose to 5% | wzrosło do 5% |
| ANG-F25 | ANG-05 | to chair a meeting | prowadzić zebranie |
| ANG-F26 | ANG-05 | Any other business (AOB) | Sprawy różne (punkt porządku zebrania) |
| ANG-F27 | ANG-06 | bribery | przekupstwo |
| ANG-F28 | ANG-06 | whistleblower | sygnalista |
| ANG-F29 | ANG-06 | interest rate | stopa procentowa |
| ANG-F30 | ANG-06 | GDP | PKB (produkt krajowy brutto) |

### BO

| id | temat | pojecie | definicja |
|---|---|---|---|
| BO-F01 | BO-01 | Funkcja celu | Funkcja zmiennych decyzyjnych, którą maksymalizujemy (zysk) albo minimalizujemy (koszt). |
| BO-F02 | BO-01 | Rozwiązanie dopuszczalne | Wektor zmiennych decyzyjnych spełniający wszystkie ograniczenia. |
| BO-F03 | BO-02 | Twierdzenie o wierzchołku | Jeśli zadanie PL ma rozwiązanie optymalne, to co najmniej jedno leży w wierzchołku obszaru dopuszczalnego. |
| BO-F04 | BO-03 | Cena dualna (cień ceny) | O ile zmieni się optymalna wartość funkcji celu, gdy zasób zwiększymy o jednostkę. |
| BO-F05 | BO-03 | Zmienna swobodna (luzu) | Zmienna dodawana do ograniczenia ≤, mierząca niewykorzystaną część zasobu. |
| BO-F06 | BO-04 | Zadanie transportowe zbilansowane | Zadanie, w którym suma podaży równa się sumie popytu; inaczej dodaje się fikcyjnego dostawcę lub odbiorcę. |
| BO-F07 | BO-04 | Metoda kąta północno-zachodniego | Wyznaczenie rozwiązania początkowego przez wypełnianie tablicy od lewego górnego rogu bez patrzenia na koszty. |
| BO-F08 | BO-05 | Ścieżka krytyczna | Najdłuższa ścieżka w sieci czynności; jej długość to minimalny czas projektu, a czynności na niej mają zerowy zapas. |
| BO-F09 | BO-05 | Zapas całkowity czasu | O ile można opóźnić czynność bez opóźnienia całego projektu: najpóźniejszy minus najwcześniejszy termin rozpoczęcia. |
| BO-F10 | BO-06 | Zasada optymalności Bellmana | W programowaniu dynamicznym: dalsza część strategii optymalnej jest optymalna dla stanu, do którego doprowadziły wcześniejsze decyzje. |
| BO-F11 | BO-07 | Punkt siodłowy | Element macierzy wypłat, który jest minimum w swoim wierszu i maksimum w swojej kolumnie; wtedy maksymin = minimaks. |
| BO-F12 | BO-07 | Strategia mieszana | Losowy wybór strategii czystych z ustalonymi prawdopodobieństwami. |
| BO-F13 | BO-08 | Kryterium Walda | Wybór decyzji o najlepszym najgorszym wyniku (maksymin); postawa pesymisty. |
| BO-F14 | BO-08 | Kryterium Hurwicza | Wybór według α · najlepszy wynik + (1 − α) · najgorszy wynik, gdzie α to współczynnik optymizmu. |
| BO-F15 | BO-08 | Kryterium Laplace'a | Wybór decyzji o najwyższej średniej wypłacie, przy założeniu jednakowo prawdopodobnych stanów. |
| BO-F16 | BO-08 | Kryterium Savage'a | Wybór decyzji o najmniejszym maksymalnym żalu (utraconej korzyści) w macierzy żalu. |
| BO-F17 | BO-10 | EOQ (model Wilsona) | Ekonomiczna wielkość zamówienia: √(2 · popyt · koszt zamówienia / koszt utrzymania jednostki). |

### ETH

| id | temat | pojecie | definicja |
|---|---|---|---|
| ETH-F01 | ETH-01 | Etyka normatywna | Dział etyki, który formułuje normy i oceny: mówi, jak należy postępować. |
| ETH-F02 | ETH-01 | Etyka opisowa | Opis rzeczywistych przekonań i zachowań moralnych ludzi bez ich oceniania. |
| ETH-F03 | ETH-01 | Metaetyka | Badanie znaczenia pojęć moralnych i statusu sądów moralnych. |
| ETH-F04 | ETH-01 | Sankcja moralna | Reakcja otoczenia lub sumienia na zachowanie zgodne lub niezgodne z normą moralną (pochwała, potępienie, wyrzuty sumienia). |
| ETH-F05 | ETH-02 | Utylitaryzm | Słuszny jest czyn dający największe szczęście największej liczbie osób (Bentham, Mill). |
| ETH-F06 | ETH-02 | Imperatyw kategoryczny | Zasada Kanta: postępuj według maksymy, którą mógłbyś chcieć uczynić prawem powszechnym; traktuj człowieka zawsze jako cel, nigdy tylko jako środek. |
| ETH-F07 | ETH-02 | Etyka cnót | Ocena moralna oparta na charakterze i cnotach działającego (Arystoteles), a nie na regułach czy skutkach. |
| ETH-F08 | ETH-02 | Sprawiedliwość jako bezstronność | Teoria Rawlsa: zasady wybrane za zasłoną niewiedzy; nierówności dopuszczalne, jeśli korzystają najmniej uprzywilejowani. |
| ETH-F09 | ETH-02 | Konsekwencjalizm | Pogląd, że o słuszności czynu decydują wyłącznie jego skutki. |
| ETH-F10 | ETH-03 | Manipulacja | Wpływanie na kogoś w sposób ukryty, omijający jego racjonalną zgodę. |
| ETH-F11 | ETH-04 | Konflikt interesów | Sytuacja, w której prywatny interes osoby może wpływać na wykonywanie jej obowiązków wobec organizacji. |
| ETH-F12 | ETH-04 | Whistleblowing | Zgłaszanie nieprawidłowości w organizacji przez jej członka (sygnalistę) osobom, które mogą je naprawić. |
| ETH-F13 | ETH-04 | Greenwashing | Wprowadzające w błąd przedstawianie firmy lub produktu jako bardziej ekologicznych, niż są. |
| ETH-F14 | ETH-04 | Mobbing | Uporczywe i długotrwałe nękanie lub zastraszanie pracownika (art. 94³ Kodeksu pracy). |
| ETH-F15 | ETH-05 | Kodeks etyczny | Spisane zasady i wartości, którymi organizacja chce kierować się w działaniu. |
| ETH-F16 | ETH-06 | Teoria interesariuszy | Pogląd Freemana, że firma odpowiada przed wszystkimi grupami, na które wpływa, a nie tylko przed właścicielami. |
| ETH-F17 | ETH-06 | Teoria udziałowców | Pogląd Friedmana, że społeczną odpowiedzialnością biznesu jest zwiększanie zysku w granicach prawa. |

### LOG

| id | temat | pojecie | definicja |
|---|---|---|---|
| LOG-F01 | LOG-01 | Zasada 7R (7W) | Właściwy produkt, w właściwej ilości, stanie, miejscu, czasie, dla właściwego klienta i po właściwym koszcie. |
| LOG-F02 | LOG-03 | Łańcuch dostaw | Sieć firm i przepływów (materiałów, informacji, pieniędzy) od surowca do klienta końcowego. |
| LOG-F03 | LOG-03 | Efekt byczego bicza | Wzrost wahań zamówień w miarę oddalania się od klienta końcowego w łańcuchu dostaw. |
| LOG-F04 | LOG-04 | Zapas bezpieczeństwa | Zapas utrzymywany na wypadek wahań popytu lub czasu dostawy. |
| LOG-F05 | LOG-04 | Punkt ponownego zamówienia | Poziom zapasu, przy którym składa się nowe zamówienie: popyt w czasie dostawy plus zapas bezpieczeństwa. |
| LOG-F06 | LOG-04 | Analiza ABC | Podział zapasów według udziału w wartości: A – niewiele pozycji o dużej wartości, C – wiele pozycji o małej wartości. |
| LOG-F07 | LOG-04 | Analiza XYZ | Podział pozycji według regularności popytu: X stały, Y zmienny, Z nieregularny. |
| LOG-F08 | LOG-05 | MRP | Planowanie potrzeb materiałowych na podstawie harmonogramu produkcji, struktury wyrobu i stanów zapasów (system push). |
| LOG-F09 | LOG-05 | Kanban | System ssący (pull) sterowany kartami, które uruchamiają produkcję lub dostawę dopiero po zużyciu. |
| LOG-F10 | LOG-05 | Cross-docking | Przeładunek towarów z dostaw przychodzących bezpośrednio na wysyłkowe, bez składowania. |
| LOG-F11 | LOG-07 | Incoterms | Międzynarodowe reguły ICC określające podział kosztów, ryzyka i obowiązków między sprzedającym a kupującym. |
| LOG-F12 | LOG-07 | EXW (Ex Works) | Reguła Incoterms o najmniejszych obowiązkach sprzedającego: udostępnia towar w swoim zakładzie. |
| LOG-F13 | LOG-07 | DDP | Reguła Incoterms o największych obowiązkach sprzedającego: dostarcza towar z opłaconym cłem. |
| LOG-F14 | LOG-07 | WMS | System informatyczny do zarządzania magazynem (lokalizacje, przyjęcia, kompletacja, wydania). |
| LOG-F15 | LOG-07 | RFID | Identyfikacja radiowa: odczyt danych z etykiet bez kontaktu i bez linii widzenia. |

### MAK

| id | temat | pojecie | definicja |
|---|---|---|---|
| MAK-F01 | MAK-01 | PKB | Wartość rynkowa dóbr i usług finalnych wytworzonych na terytorium kraju w danym okresie. |
| MAK-F02 | MAK-01 | PNB (DNB) | Dochód wytworzony przez czynniki produkcji należące do rezydentów kraju, także za granicą. |
| MAK-F03 | MAK-01 | Deflator PKB | PKB nominalny / PKB realny · 100; ogólny wskaźnik cen dóbr wytworzonych w kraju. |
| MAK-F04 | MAK-02 | Mnożnik Keynesa | O ile zmieni się dochód, gdy wydatki autonomiczne zmienią się o jednostkę; w prostym modelu 1/(1 − c). |
| MAK-F05 | MAK-02 | Krańcowa skłonność do konsumpcji | Część dodatkowej złotówki dochodu przeznaczona na konsumpcję. |
| MAK-F06 | MAK-03 | Krzywa IS | Kombinacje dochodu i stopy procentowej, przy których rynek dóbr jest w równowadze. |
| MAK-F07 | MAK-03 | Krzywa LM | Kombinacje dochodu i stopy procentowej, przy których rynek pieniądza jest w równowadze. |
| MAK-F08 | MAK-03 | Efekt wypierania | Spadek inwestycji prywatnych wywołany wzrostem stopy procentowej po ekspansji fiskalnej. |
| MAK-F09 | MAK-03 | Pułapka płynności | Sytuacja bardzo niskich stóp procentowych, w której zwiększanie podaży pieniądza nie obniża już stopy (pozioma LM). |
| MAK-F10 | MAK-04 | Naturalna stopa bezrobocia | Stopa bezrobocia przy równowadze na rynku pracy: bezrobocie frykcyjne plus strukturalne. |
| MAK-F11 | MAK-04 | Krzywa Phillipsa | Odwrotna zależność między inflacją a bezrobociem w krótkim okresie. |
| MAK-F12 | MAK-05 | Łączna produktywność czynników (TFP) | Część wzrostu produkcji niewyjaśniona wzrostem kapitału i pracy (reszta Solowa). |
| MAK-F13 | MAK-06 | Stan ustalony (Solow) | Poziom kapitału na pracownika, przy którym inwestycje równoważą deprecjację i przyrost ludności: s·f(k) = (n + δ)k. |
| MAK-F14 | MAK-06 | Złota reguła akumulacji | Stopa oszczędności maksymalizująca konsumpcję w stanie ustalonym; przy funkcji Cobba-Douglasa s = α. |
| MAK-F15 | MAK-07 | Konwergencja warunkowa | Kraje zbliżają się do własnych stanów ustalonych; biedniejszy rośnie szybciej tylko przy podobnych parametrach. |
| MAK-F16 | MAK-07 | Model Mankiwa-Romera-Weila | Rozszerzenie modelu Solowa o kapitał ludzki jako osobny czynnik produkcji. |
| MAK-F17 | MAK-08 | Model AK | Model wzrostu endogenicznego ze stałymi przychodami z kapitału; wyższa stopa oszczędności trwale podnosi tempo wzrostu. |

### SEM

| id | temat | pojecie | definicja |
|---|---|---|---|
| SEM-F01 | SEM-01 | Cel pracy | Zdanie mówiące, co praca ma ustalić, wyjaśnić lub zaprojektować; z niego wynikają pytania badawcze. |
| SEM-F02 | SEM-02 | Scoping review | Przegląd zakresu: mapuje, co i jak badano w danej dziedzinie, bez oceny jakości badań. |
| SEM-F03 | SEM-04 | Konspekt pracy | Plan pracy: temat, cel, pytania i hipotezy, metoda, spis treści i wstępna literatura. |
| SEM-F04 | SEM-07 | Styl bibliograficzny APA | Sposób cytowania „autor, rok” w tekście i bibliografia alfabetyczna; często wymagany w naukach o zarządzaniu. |
| SEM-F05 | SEM-05 | Hipoteza badawcza | Przypuszczenie o związku między zmiennymi, które można sprawdzić empirycznie. |

### ZPR

| id | temat | pojecie | definicja |
|---|---|---|---|
| ZPR-F01 | ZPR-01 | Proces biznesowy | Ciąg powiązanych czynności, który z wejść tworzy wynik mający wartość dla klienta. |
| ZPR-F02 | ZPR-01 | Reengineering (BPR) | Fundamentalne przemyślenie i radykalne przeprojektowanie procesów (Hammer i Champy). |
| ZPR-F03 | ZPR-01 | Proces główny | Proces, który bezpośrednio tworzy wartość dla klienta zewnętrznego. |
| ZPR-F04 | ZPR-02 | Właściciel procesu | Osoba odpowiedzialna za przebieg, wyniki i doskonalenie całego procesu. |
| ZPR-F05 | ZPR-03 | Łańcuch wartości (Porter) | Podział działalności firmy na działania podstawowe i pomocnicze, z których każde może tworzyć wartość i koszt. |
| ZPR-F06 | ZPR-04 | Czas przejścia (lead time) | Całkowity czas od wejścia do wyjścia z procesu, łącznie z oczekiwaniem. |
| ZPR-F07 | ZPR-04 | Wskaźnik wartości dodanej | Czas czynności dodających wartość podzielony przez czas przejścia. |
| ZPR-F08 | ZPR-04 | OEE | Całkowita efektywność wyposażenia: dostępność × wydajność × jakość. |
| ZPR-F09 | ZPR-04 | Takt time | Dostępny czas pracy podzielony przez popyt: tempo, w jakim trzeba wytwarzać. |
| ZPR-F10 | ZPR-05 | SIPOC | Opis procesu w pięciu elementach: dostawcy, wejścia, proces, wyjścia, klienci. |
| ZPR-F11 | ZPR-05 | BPMN | Standard graficznego modelowania procesów (zdarzenia, czynności, bramki, tory). |
| ZPR-F12 | ZPR-06 | Wąskie gardło | Etap procesu o najmniejszej przepustowości, który ogranicza wydajność całości. |
| ZPR-F13 | ZPR-07 | Cykl PDCA | Cykl Deminga: zaplanuj, wykonaj, sprawdź, działaj. |

### INR

| id | temat | pojecie | definicja |
|---|---|---|---|
| INR-F01 | INR-01 | Koszty transakcyjne | Koszty zawierania i egzekwowania umów: wyszukiwania, negocjacji, kontroli (Coase, Williamson). |
| INR-F02 | INR-03 | Leasing finansowy | Leasing, w którym przedmiot amortyzuje korzystający, a umowa zwykle kończy się przeniesieniem własności. |
| INR-F03 | INR-03 | Leasing operacyjny | Leasing, w którym przedmiot amortyzuje finansujący, a raty są w całości kosztem korzystającego. |
| INR-F04 | INR-03 | Franczyza | Umowa, w której franczyzodawca udostępnia markę i know-how, a franczyzobiorca płaci opłaty i stosuje jego standardy. |
| INR-F05 | INR-04 | Aukcja holenderska | Aukcja, w której cena spada od wysokiej, aż ktoś zgłosi chęć zakupu. |
| INR-F06 | INR-04 | Aukcja angielska | Aukcja, w której uczestnicy podbijają cenę, a wygrywa najwyższa oferta. |
| INR-F07 | INR-02 | Hurtownia | Pośrednik kupujący duże partie od producentów i sprzedający je detalistom lub firmom. |

### IE

| id | temat | pojecie | definicja |
|---|---|---|---|
| IE-F01 | IE-01 | Strefa wolnego handlu | Zniesienie ceł między członkami, każdy zachowuje własną taryfę wobec krajów trzecich. |
| IE-F02 | IE-01 | Unia celna | Strefa wolnego handlu ze wspólną zewnętrzną taryfą celną. |
| IE-F03 | IE-01 | Wspólny rynek | Unia celna z dodatkowo swobodnym przepływem czynników produkcji (pracy i kapitału). |
| IE-F04 | IE-02 | Traktat z Maastricht | Traktat o Unii Europejskiej z 1992 r.; utworzył UE i wyznaczył drogę do unii walutowej. |
| IE-F05 | IE-02 | Traktat lizboński | Traktat z 2007 r. (w mocy od 2009 r.) reformujący instytucje UE; nadał UE osobowość prawną. |
| IE-F06 | IE-03 | Komisja Europejska | Organ wykonawczy UE z prawem inicjatywy ustawodawczej; „strażniczka traktatów”. |
| IE-F07 | IE-03 | Rada Unii Europejskiej | Instytucja złożona z ministrów państw członkowskich; współdecyduje o prawie i budżecie z Parlamentem. |
| IE-F08 | IE-05 | Kryteria konwergencji | Warunki wejścia do strefy euro: stabilność cen, finanse publiczne, kurs walutowy, długoterminowe stopy procentowe. |
| IE-F09 | IE-05 | Optymalny obszar walutowy | Obszar, dla którego wspólna waluta daje więcej korzyści niż kosztów, np. dzięki mobilności pracy (Mundell). |

### RKP

| id | temat | pojecie | definicja |
|---|---|---|---|
| RKP-F01 | RKP-01 | Rynek pierwotny | Rynek, na którym emitent sprzedaje nowo wyemitowane papiery wartościowe pierwszym nabywcom. |
| RKP-F02 | RKP-01 | Rynek wtórny | Rynek obrotu już wyemitowanymi papierami między inwestorami (np. giełda). |
| RKP-F03 | RKP-02 | KDPW | Krajowy Depozyt Papierów Wartościowych: prowadzi depozyt i rozliczenia transakcji. |
| RKP-F04 | RKP-02 | NewConnect | Alternatywny system obrotu prowadzony przez GPW dla mniejszych spółek, z lżejszymi wymogami. |
| RKP-F05 | RKP-03 | Prawo poboru | Pierwszeństwo dotychczasowych akcjonariuszy do objęcia nowych akcji w proporcji do posiadanych. |
| RKP-F06 | RKP-03 | PDA (prawo do akcji) | Papier wartościowy uprawniający do otrzymania nowych akcji po rejestracji podwyższenia kapitału. |
| RKP-F07 | RKP-03 | Warrant subskrypcyjny | Papier uprawniający do zapisu na akcje nowej emisji po określonej cenie. |
| RKP-F08 | RKP-04 | Model Gordona | Wartość akcji = D₁ / (r − g): dywidenda za rok podzielona przez różnicę wymaganej stopy zwrotu i stałego tempa wzrostu. |
| RKP-F09 | RKP-04 | Wskaźnik C/Z (P/E) | Cena akcji podzielona przez zysk na akcję. |
| RKP-F10 | RKP-05 | Obligacja zerokuponowa | Obligacja bez odsetek, sprzedawana z dyskontem i wykupywana po wartości nominalnej. |
| RKP-F11 | RKP-05 | Bieżąca stopa dochodu | Roczny kupon podzielony przez bieżącą cenę obligacji. |
| RKP-F12 | RKP-05 | Rentowność do wykupu (YTM) | Stopa dyskontowa, przy której wartość obecna przepływów obligacji równa się jej cenie. |
| RKP-F13 | RKP-05 | List zastawny | Dłużny papier wartościowy emitowany przez bank hipoteczny, zabezpieczony wierzytelnościami hipotecznymi. |
| RKP-F14 | RKP-06 | Opcja kupna (call) | Prawo, nie obowiązek, kupna instrumentu bazowego po cenie wykonania; nabywca płaci premię. |
| RKP-F15 | RKP-06 | Opcja sprzedaży (put) | Prawo, nie obowiązek, sprzedaży instrumentu bazowego po cenie wykonania. |
| RKP-F16 | RKP-06 | Kontrakt futures | Standaryzowany giełdowy kontrakt terminowy z obowiązkiem kupna lub sprzedaży w przyszłości i dziennym rozliczaniem wyniku. |
| RKP-F17 | RKP-06 | Depozyt zabezpieczający | Kwota wpłacana przy otwarciu pozycji na kontraktach, zabezpieczająca rozliczenia; daje efekt dźwigni. |
| RKP-F18 | RKP-07 | Notowania ciągłe | System, w którym transakcje zawiera się na bieżąco przez całą sesję, a kurs zmienia się po każdej transakcji. |
| RKP-F19 | RKP-08 | ETF | Fundusz inwestycyjny notowany na giełdzie, zwykle odwzorowujący indeks. |
| RKP-F20 | RKP-09 | Bon skarbowy | Krótkoterminowy dłużny papier Skarbu Państwa sprzedawany z dyskontem. |
| RKP-F21 | RKP-09 | WIRON | Wskaźnik stopy procentowej z transakcji overnight na rynku polskim, następca WIBOR-u. |

### SF

| id | temat | pojecie | definicja |
|---|---|---|---|
| SF-F01 | SF-01 | Informacja dodatkowa | Część sprawozdania finansowego z zasadami rachunkowości i objaśnieniami do pozostałych elementów. |
| SF-F02 | SF-01 | MSSF | Międzynarodowe Standardy Sprawozdawczości Finansowej; obowiązkowe m.in. dla skonsolidowanych sprawozdań spółek giełdowych w UE. |
| SF-F03 | SF-02 | Zasada memoriału | Przychody i związane z nimi koszty ujmuje się w okresie, którego dotyczą, niezależnie od zapłaty. |
| SF-F04 | SF-02 | Zasada ostrożności | Nie zawyża się aktywów i wyniku; uwzględnia się straty i ryzyka, gdy tylko są prawdopodobne. |
| SF-F05 | SF-02 | Zasada kontynuacji działalności | Założenie, że jednostka będzie działać w dającej się przewidzieć przyszłości, nie krócej niż rok. |
| SF-F06 | SF-03 | Analiza pionowa (struktury) | Udział pozycji w sumie bilansowej lub w przychodach. |
| SF-F07 | SF-03 | Analiza pozioma (dynamiki) | Porównanie pozycji sprawozdania w kolejnych latach: zmiany bezwzględne i dynamika. |
| SF-F08 | SF-04 | Metoda pośrednia | Ustalanie przepływów operacyjnych od zysku netto, korygowanego o amortyzację i zmiany kapitału obrotowego. |
| SF-F09 | SF-04 | Przepływy z działalności inwestycyjnej | Wpływy i wydatki związane z nabyciem i sprzedażą aktywów trwałych i inwestycji finansowych. |
| SF-F10 | SF-06 | Model Altmana (Z-score) | Model dyskryminacyjny oceniający zagrożenie upadłością na podstawie kilku wskaźników z wagami. |

### CO

| id | temat | pojecie | definicja |
|---|---|---|---|
| CO-F01 | CO-02 | Ośrodek kosztów | Jednostka rozliczana z poniesionych kosztów przy danym poziomie działalności. |
| CO-F02 | CO-02 | Ośrodek przychodów | Jednostka rozliczana z przychodów (np. dział sprzedaży); nie odpowiada za koszty produkcji. |
| CO-F03 | CO-02 | Ośrodek zysku | Jednostka odpowiadająca za przychody i koszty, czyli za wynik. |
| CO-F04 | CO-02 | Ośrodek inwestycji | Jednostka odpowiadająca za zysk i zaangażowany kapitał; oceniana np. przez ROI lub RI. |
| CO-F05 | CO-03 | Budżet główny | Zestaw powiązanych budżetów operacyjnych i finansowych na okres, zaczynający się od budżetu sprzedaży. |
| CO-F06 | CO-04 | Budżet elastyczny | Budżet przeliczony na rzeczywisty poziom działalności: koszty stałe bez zmian, zmienne według stawek. |
| CO-F07 | CO-04 | Odchylenie cenowe materiałów | (cena rzeczywista − cena standardowa) · rzeczywista ilość. |
| CO-F08 | CO-04 | Odchylenie ilościowe (zużycia) | (ilość rzeczywista − ilość standardowa dla rzeczywistej produkcji) · cena standardowa. |
| CO-F09 | CO-05 | Odchylenie wolumenu sprzedaży | (ilość rzeczywista − ilość budżetowana) · budżetowana jednostkowa marża pokrycia. |
| CO-F10 | CO-06 | ROI | Zwrot z inwestycji: zysk / zaangażowane aktywa. |
| CO-F11 | CO-06 | Zysk rezydualny (RI) | Zysk minus minimalna wymagana stopa zwrotu razy zaangażowany kapitał. |
| CO-F12 | CO-07 | Budżetowanie odgórne (top-down) | Budżet ustala zarząd i narzuca jednostkom. |
| CO-F13 | CO-07 | Budżetowanie oddolne (bottom-up) | Jednostki przygotowują projekty budżetów, które zarząd zatwierdza. |

### DEP

| id | temat | pojecie | definicja |
|---|---|---|---|
| DEP-F01 | DEP-01 | Generatory wartości (Rappaport) | Czynniki wartości: wzrost sprzedaży, marża operacyjna, stopa podatku, inwestycje w aktywa trwałe i obrotowe, koszt kapitału, okres przewagi. |
| DEP-F02 | DEP-02 | Business Model Canvas | Opis modelu biznesowego w 9 blokach: segmenty klientów, propozycja wartości, kanały, relacje, przychody, zasoby, działania, partnerzy, koszty. |
| DEP-F03 | DEP-02 | Propozycja wartości | Korzyści, które oferta daje wybranemu segmentowi klientów: rozwiązanie ich problemów i spełnienie potrzeb. |
| DEP-F04 | DEP-04 | ROE | Rentowność kapitału własnego: zysk netto / kapitał własny. |
| DEP-F05 | DEP-04 | Model DuPonta | Rozkład ROE = rentowność sprzedaży × rotacja aktywów × mnożnik kapitałowy (aktywa / kapitał własny). |
| DEP-F06 | DEP-05 | Wskaźnik płynności bieżącej | Aktywa obrotowe / zobowiązania krótkoterminowe; często podawana norma 1,2–2,0. |
| DEP-F07 | DEP-05 | Wskaźnik płynności szybkiej | (Aktywa obrotowe − zapasy) / zobowiązania krótkoterminowe. |
| DEP-F08 | DEP-05 | Kapitał obrotowy netto | Aktywa obrotowe minus zobowiązania krótkoterminowe; część aktywów obrotowych finansowana kapitałem stałym. |
| DEP-F09 | DEP-06 | Wskaźnik ogólnego zadłużenia | Zobowiązania ogółem / aktywa ogółem. |
| DEP-F10 | DEP-06 | Wskaźnik pokrycia odsetek | Zysk operacyjny (EBIT) / odsetki; ile razy zysk pokrywa koszt odsetek. |
| DEP-F11 | DEP-07 | Cykl operacyjny | Cykl zapasów + cykl należności w dniach: czas od zakupu zapasów do otrzymania gotówki od klienta. |
| DEP-F12 | DEP-07 | Cykl konwersji gotówki | Cykl operacyjny minus cykl zobowiązań: ile dni firma musi finansować kapitał obrotowy. |

### DO

| id | temat | pojecie | definicja |
|---|---|---|---|
| DO-F01 | DO-01 | Doradztwo organizacyjne | Niezależna usługa, w której konsultant pomaga klientowi rozpoznać problemy organizacji i wdrożyć rozwiązania. |
| DO-F02 | DO-02 | Model ekspercki (zakupu wiedzy) | Klient zna problem i kupuje od konsultanta gotowe rozwiązanie. |
| DO-F03 | DO-02 | Model lekarz – pacjent | Konsultant diagnozuje organizację i zaleca „kurację”; klient zależy od jego diagnozy. |
| DO-F04 | DO-02 | Doradztwo procesowe (Schein) | Konsultant pomaga klientowi samemu zrozumieć i rozwiązać problem; buduje kompetencje klienta. |
| DO-F05 | DO-02 | Doradca wewnętrzny | Pracownik organizacji pełniący rolę konsultanta; zna kontekst, ale bywa mniej niezależny. |
| DO-F06 | DO-03 | Zasada MECE | Podział problemu na części wzajemnie rozłączne i łącznie wyczerpujące. |
| DO-F07 | DO-03 | Drzewo problemów (issue tree) | Rozbicie głównego problemu na coraz mniejsze podproblemy lub hipotezy do sprawdzenia. |
| DO-F08 | DO-04 | Poufność w doradztwie | Obowiązek nieujawniania informacji klienta uzyskanych w trakcie projektu. |

### PRZ

| id | temat | pojecie | definicja |
|---|---|---|---|
| PRZ-F01 | PRZ-01 | Model Timmonsa | Przedsiębiorczość jako równowaga trzech elementów: szansy, zasobów i zespołu, prowadzona przez przedsiębiorcę. |
| PRZ-F02 | PRZ-02 | MVP | Minimalny produkt: najprostsza wersja, która pozwala sprawdzić pomysł na prawdziwych klientach. |
| PRZ-F03 | PRZ-02 | Pivot | Istotna zmiana kierunku przedsięwzięcia po sprawdzeniu, że pierwotne założenia się nie potwierdziły. |
| PRZ-F04 | PRZ-03 | Inkubator przedsiębiorczości | Instytucja wspierająca nowe firmy we wczesnej fazie (lokal, doradztwo, kontakty). |
| PRZ-F05 | PRZ-04 | Freemium | Model, w którym podstawowa wersja jest darmowa, a płaci się za funkcje rozszerzone. |
| PRZ-F06 | PRZ-05 | Anioł biznesu | Prywatny inwestor wnoszący własny kapitał i doświadczenie do młodej firmy w zamian za udziały. |
| PRZ-F07 | PRZ-05 | Venture capital | Fundusze inwestujące w udziały szybko rosnących firm o wysokim ryzyku, z planowanym wyjściem po kilku latach. |
| PRZ-F08 | PRZ-05 | Crowdfunding | Finansowanie od wielu drobnych wpłacających przez platformę internetową (nagrodowy, udziałowy, pożyczkowy). |
| PRZ-F09 | PRZ-05 | NPV | Wartość bieżąca netto: suma zdyskontowanych przepływów minus nakład; projekt opłacalny, gdy NPV > 0. |
| PRZ-F10 | PRZ-05 | Bootstrapping | Finansowanie rozwoju z własnych środków i przychodów, bez inwestorów zewnętrznych. |
| PRZ-F11 | PRZ-06 | Przedsiębiorstwo społeczne | Firma, która realizuje cele społeczne, a zysk przeznacza głównie na te cele. |

### PSY

| id | temat | pojecie | definicja |
|---|---|---|---|
| PSY-F01 | PSY-01 | Człowiek społeczny | Założenie szkoły stosunków międzyludzkich, że pracownika motywują relacje i przynależność, nie tylko płaca. |
| PSY-F02 | PSY-02 | Role zespołowe Belbina | Dziewięć ról, m.in. lider (koordynator), kreator (siewca), ewaluator (sędzia), perfekcjonista, praktyk (realizator). |
| PSY-F03 | PSY-02 | Postawa | Względnie trwała ocena obiektu z komponentem poznawczym, emocjonalnym i behawioralnym. |
| PSY-F04 | PSY-03 | Przywództwo | Wpływanie na ludzi, by dobrowolnie dążyli do celów; nie wymaga formalnego stanowiska. |
| PSY-F05 | PSY-03 | Siatka kierownicza Blake'a i Mouton | Style kierowania opisane dwiema osiami: troska o ludzi i troska o zadanie (np. styl 9.9 zespołowy). |
| PSY-F06 | PSY-03 | Model Fiedlera | Teoria sytuacyjna: skuteczność stylu (zadaniowy lub relacyjny) zależy od korzystności sytuacji. |
| PSY-F07 | PSY-04 | Władza eksperta | Wpływ wynikający z wiedzy i umiejętności, które inni cenią. |
| PSY-F08 | PSY-04 | Władza odniesienia | Wpływ wynikający z sympatii i chęci utożsamiania się z osobą. |
| PSY-F09 | PSY-04 | Władza legitymizowana | Wpływ wynikający z formalnego stanowiska i uznanego prawa do wydawania poleceń. |
| PSY-F10 | PSY-04 | Władza przymusu | Wpływ wynikający z możliwości karania. |
| PSY-F11 | PSY-05 | Styl instruowania (S1) | Dużo poleceń, mało wsparcia; dla osoby entuzjastycznej, ale bez kompetencji (D1). |
| PSY-F12 | PSY-05 | Styl delegowania (S4) | Mało poleceń i mało wsparcia; dla osoby kompetentnej i zaangażowanej (D4). |
| PSY-F13 | PSY-05 | Styl wspierania (S3) | Mało poleceń, dużo wsparcia; dla osoby kompetentnej, ale niepewnej lub mało zmotywowanej (D3). |
| PSY-F14 | PSY-05 | Styl trenowania (S2) | Dużo poleceń i dużo wsparcia; dla osoby rozczarowanej, z częściowymi kompetencjami (D2). |
| PSY-F15 | PSY-06 | Storming | Etap rozwoju zespołu (Tuckman) z konfliktami o role, cele i przywództwo. |
| PSY-F16 | PSY-06 | Norming | Etap rozwoju zespołu, w którym ustalają się normy, zasady współpracy i spójność. |
| PSY-F17 | PSY-07 | Model zmiany Lewina | Trzy fazy: rozmrożenie, zmiana, ponowne zamrożenie. |
| PSY-F18 | PSY-07 | 8 kroków Kottera | Model zmiany zaczynający się od poczucia pilności i koalicji, a kończący zakorzenieniem zmiany w kulturze. |

### ANR

| id | temat | pojecie | definicja |
|---|---|---|---|
| ANR-F01 | ANR-01 | Dane wtórne | Dane zebrane wcześniej w innym celu (GUS, raporty branżowe), wykorzystywane w analizie. |
| ANR-F02 | ANR-03 | Elastyczność dochodowa popytu | Procentowa zmiana popytu przy zmianie dochodu o 1%; ujemna dla dóbr niższego rzędu, powyżej 1 dla luksusowych. |
| ANR-F03 | ANR-03 | Elastyczność krzyżowa | Procentowa zmiana popytu na dobro A przy zmianie ceny dobra B o 1%; dodatnia dla substytutów, ujemna dla komplementów. |
| ANR-F04 | ANR-03 | Paradoks Giffena | Wzrost popytu na dobro niższego rzędu po wzroście jego ceny. |
| ANR-F05 | ANR-03 | Efekt Veblena | Wzrost popytu na dobro prestiżowe po wzroście jego ceny. |
| ANR-F06 | ANR-04 | Pojemność rynku | Ilość lub wartość dóbr, jaką rynek może wchłonąć przy danych cenach i dochodach w danym okresie. |
| ANR-F07 | ANR-04 | Chłonność rynku | Potencjalna, maksymalna ilość dóbr, którą nabywcy kupiliby przy pełnym zaspokojeniu potrzeb. |
| ANR-F08 | ANR-05 | Wskaźnik sezonowości | Stosunek wartości w danym podokresie do trendu (model multiplikatywny); 1,2 oznacza poziom o 20% wyższy niż trend. |

### EKF

| id | temat | pojecie | definicja |
|---|---|---|---|
| EKF-F01 | EKF-01 | Logarytmiczna stopa zwrotu | ln(Pₜ / Pₜ₋₁); stopy logarytmiczne można sumować w czasie. |
| EKF-F02 | EKF-01 | Stacjonarność (słaba) | Stała w czasie średnia i wariancja, a autokowariancja zależy tylko od odstępu. |
| EKF-F03 | EKF-01 | Biały szum | Proces o zerowej średniej, stałej wariancji i braku autokorelacji. |
| EKF-F04 | EKF-02 | Test Durbina-Watsona | Test autokorelacji reszt pierwszego rzędu; DW ≈ 2 oznacza brak autokorelacji, DW bliskie 0 – dodatnią. |
| EKF-F05 | EKF-02 | Heteroskedastyczność | Niestała wariancja składnika losowego; łamie założenie KMRL i obciąża błędy standardowe. |
| EKF-F06 | EKF-02 | Współliniowość | Silna korelacja zmiennych objaśniających, która utrudnia oddzielenie ich wpływu. |
| EKF-F07 | EKF-03 | MAPE | Średni bezwzględny błąd procentowy prognoz ex post. |
| EKF-F08 | EKF-03 | Błąd ex post | Różnica między wartością rzeczywistą a prognozą, liczona, gdy wartość rzeczywista jest już znana. |
| EKF-F09 | EKF-04 | Model Browna (proste wygładzanie) | Prognoza Fₜ₊₁ = α·yₜ + (1 − α)·Fₜ; dla szeregu bez trendu. |
| EKF-F10 | EKF-04 | Model Holta | Wygładzanie wykładnicze z dwoma parametrami: dla poziomu i trendu. |
| EKF-F11 | EKF-05 | ARIMA(p, d, q) | Model z p wyrazami autoregresji, d-krotnym różnicowaniem i q wyrazami średniej ruchomej. |
| EKF-F12 | EKF-05 | Funkcja PACF | Funkcja autokorelacji cząstkowej; w procesie AR(p) zanika po opóźnieniu p. |

### POD

| id | temat | pojecie | definicja |
|---|---|---|---|
| POD-F01 | POD-01 | Podatek pośredni | Podatek wliczony w cenę towaru lub usługi, ekonomicznie ponoszony przez konsumenta (VAT, akcyza). |
| POD-F02 | POD-01 | Podstawa opodatkowania | Wartość przedmiotu opodatkowania, od której liczy się podatek według stawki. |
| POD-F03 | POD-03 | VAT naliczony | Podatek zapłacony w cenie zakupów, który czynny podatnik może odliczyć. |
| POD-F04 | POD-03 | VAT należny | Podatek doliczony do ceny sprzedaży, który podatnik musi rozliczyć. |
| POD-F05 | POD-05 | Tarcza podatkowa | Oszczędność podatku wynikająca z kosztu uzyskania przychodu: koszt × stawka podatku. |
| POD-F06 | POD-05 | Klauzula przeciwko unikaniu opodatkowania | Przepis pozwalający pominąć skutki podatkowe czynności sztucznej, której głównym celem była korzyść podatkowa. |
| POD-F07 | POD-05 | MDR | Obowiązek raportowania schematów podatkowych do Szefa KAS. |
| POD-F08 | POD-06 | Koszty niestanowiące KUP | Koszty ujęte w księgach, których ustawa nie pozwala odliczyć od przychodu (np. część kosztów reprezentacji, kary umowne za wady). |
| POD-F09 | POD-07 | Zasada ceny rynkowej (arm's length) | Ceny między podmiotami powiązanymi powinny być takie, jakie ustaliłyby podmioty niezależne. |
| POD-F10 | POD-07 | Metoda koszt plus | Metoda cen transferowych: koszty sprzedawcy powiększone o rynkową marżę zysku. |
| POD-F11 | POD-08 | Nieograniczony obowiązek podatkowy | Opodatkowanie wszystkich dochodów rezydenta, bez względu na kraj ich osiągnięcia. |
| POD-F12 | POD-08 | Umowa o unikaniu podwójnego opodatkowania | Umowa międzynarodowa ustalająca, które państwo opodatkowuje dany dochód i jak unika się podwójnego podatku. |
| POD-F13 | POD-09 | Karuzela VAT | Oszustwo, w którym towar krąży między firmami w różnych krajach, a jedna z nich znika bez zapłaty VAT. |
| POD-F14 | POD-09 | Mechanizm podzielonej płatności | Zapłata ceny na rachunek dostawcy, a kwoty VAT na jego osobny rachunek VAT. |

### ISZ

| id | temat | pojecie | definicja |
|---|---|---|---|
| ISZ-F01 | ISZ-01 | MRP II | Planowanie zasobów produkcyjnych: rozwinięcie MRP o moce produkcyjne, finanse i sprzedaż. |
| ISZ-F02 | ISZ-01 | ERP | Zintegrowany system obejmujący wszystkie obszary firmy na jednej bazie danych. |
| ISZ-F03 | ISZ-01 | ERP II | ERP rozszerzony o współpracę z partnerami zewnętrznymi (łańcuch dostaw, klienci) przez internet. |
| ISZ-F04 | ISZ-03 | CRM | System do zarządzania relacjami z klientami: kontakty, sprzedaż, obsługa, marketing. |
| ISZ-F05 | ISZ-03 | ECM | System do zarządzania treściami całej organizacji (dokumenty, rekordy, treści internetowe). |
| ISZ-F06 | ISZ-03 | DMS | System do zarządzania dokumentami: obieg, wersje, archiwizacja. |
| ISZ-F07 | ISZ-03 | Business Intelligence | Narzędzia do analizy danych i raportowania wspierające decyzje (hurtownie danych, OLAP, pulpity). |
| ISZ-F08 | ISZ-04 | Tabela przestawna | Narzędzie arkusza do szybkiego grupowania i sumowania danych według wybranych kategorii. |

### INN

| id | temat | pojecie | definicja |
|---|---|---|---|
| INN-F01 | INN-01 | Twórcza destrukcja | Pojęcie Schumpetera: innowacje wypierają stare produkty, technologie i firmy. |
| INN-F02 | INN-01 | Innowacja procesowa | Nowa lub znacząco ulepszona metoda produkcji lub dostawy (Podręcznik Oslo). |
| INN-F03 | INN-01 | Innowacja przełomowa | Innowacja tworząca nowy rynek lub zmieniająca zasady konkurencji (Christensen: disruptive). |
| INN-F04 | INN-02 | Innowacje otwarte | Koncepcja Chesbrougha: firma korzysta z zewnętrznych pomysłów i udostępnia własne na zewnątrz. |
| INN-F05 | INN-02 | Model liniowy podażowy | Innowacja jako sekwencja: badania podstawowe, stosowane, rozwój, produkcja, rynek (technology push). |
| INN-F06 | INN-03 | Potrójna helisa | Model współpracy nauki, biznesu i administracji publicznej w tworzeniu innowacji. |
| INN-F07 | INN-05 | Europejski Ranking Innowacyjności | Coroczna ocena innowacyjności państw UE na podstawie wielu wskaźników (European Innovation Scoreboard). |
| INN-F08 | INN-06 | Foresight | Systematyczne badanie przyszłości w celu budowania wizji i wspierania decyzji (np. metodą Delphi). |
| INN-F09 | INN-07 | Spin-off | Firma założona przez pracowników uczelni lub instytutu w celu komercjalizacji wyników badań. |
| INN-F10 | INN-07 | Patent | Prawo wyłącznego korzystania z wynalazku na danym terytorium, zwykle przez 20 lat. |
| INN-F11 | INN-07 | Wzór użytkowy | Ochrona nowego i użytecznego rozwiązania technicznego dotyczącego kształtu lub budowy przedmiotu (do 10 lat). |

### CF

| id | temat | pojecie | definicja |
|---|---|---|---|
| CF-F01 | CF-01 | Controlling finansowy | Część controllingu wspierająca zarządzanie płynnością, rentownością, strukturą kapitału i wartością. |
| CF-F02 | CF-03 | WACC | Średni ważony koszt kapitału: wagi kapitału własnego i obcego razy ich koszt (obcy po podatku). |
| CF-F03 | CF-03 | Dźwignia finansowa | Wpływ długu na rentowność kapitału własnego; dodatnia, gdy ROA jest wyższe od kosztu długu. |
| CF-F04 | CF-04 | Kredyt kupiecki | Odroczony termin zapłaty u dostawcy; rezygnacja ze skonta za wcześniejszą zapłatę ma swój koszt. |
| CF-F05 | CF-05 | Wielostopniowy rachunek marż | Rachunek, w którym od marży pokrycia odejmuje się kolejno koszty stałe produktu, grupy, działu i firmy. |
| CF-F06 | CF-06 | Odchylenie korzystne | Odchylenie zwiększające wynik w stosunku do budżetu (niższe koszty lub wyższe przychody). |
| CF-F07 | CF-07 | Preliminarz wpływów i wydatków | Plan przepływów pieniężnych w krótkich okresach, pokazujący nadwyżkę lub niedobór gotówki. |

### CP

| id | temat | pojecie | definicja |
|---|---|---|---|
| CP-F01 | CP-01 | Controlling personalny | System wspierający zarządzanie ludźmi przez planowanie, mierniki i kontrolę efektywności działań personalnych. |
| CP-F02 | CP-03 | Wskaźnik fluktuacji | Liczba odejść w okresie / przeciętne zatrudnienie · 100%. |
| CP-F03 | CP-03 | Wskaźnik absencji | Dni (godziny) nieobecności / nominalny czas pracy · 100%. |
| CP-F04 | CP-03 | Przychód na pracownika | Przychody ze sprzedaży / przeciętne zatrudnienie; miara produktywności pracy. |
| CP-F05 | CP-04 | Koszt rotacji | Koszt zastąpienia pracownika: rekrutacja, wdrożenie, utracona wydajność. |
| CP-F06 | CP-05 | HRIS | System informatyczny do obsługi danych kadrowych, płac i procesów HR. |

### DZ

| id | temat | pojecie | definicja |
|---|---|---|---|
| DZ-F01 | DZ-01 | Pośrednictwo pracy | Pomoc w znalezieniu pracy i pracowników przez kojarzenie ofert z kandydatami. |
| DZ-F02 | DZ-01 | Doradztwo zawodowe | Pomoc w wyborze zawodu, kierunku kształcenia lub ścieżki kariery. |
| DZ-F03 | DZ-03 | Typologia Hollanda (RIASEC) | Sześć typów osobowości zawodowej: realistyczny, badawczy, artystyczny, społeczny, przedsiębiorczy, konwencjonalny. |
| DZ-F04 | DZ-03 | Bilans kompetencji | Metoda, w której klient z doradcą analizuje swoje kompetencje, zainteresowania i plan rozwoju. |
| DZ-F05 | DZ-03 | Metoda dyrektywna | Doradca ocenia klienta i wskazuje mu rozwiązanie; klient przyjmuje rolę bierną. |
| DZ-F06 | DZ-03 | Metoda liberalna | Doradca wspiera klienta, który sam podejmuje decyzję; przeciwieństwo metody dyrektywnej. |

### KTZ

| id | temat | pojecie | definicja |
|---|---|---|---|
| KTZ-F01 | KTZ-01 | Kontrola zarządcza | Ogół działań dla zapewnienia realizacji celów i zadań w sposób zgodny z prawem, efektywny, oszczędny i terminowy (ustawa o finansach publicznych). |
| KTZ-F02 | KTZ-02 | COSO | Koncepcja kontroli wewnętrznej: środowisko kontroli, ocena ryzyka, działania kontrolne, informacja i komunikacja, monitorowanie. |
| KTZ-F03 | KTZ-03 | Mechanizmy kontroli | Konkretne działania ograniczające ryzyko: zatwierdzanie, rozdział obowiązków, uzgadnianie, nadzór. |
| KTZ-F04 | KTZ-04 | Kontrola wstępna głównego księgowego | Sprawdzenie zgodności operacji gospodarczej z planem finansowym i kompletności dokumentów; potwierdza ją podpis. |
| KTZ-F05 | KTZ-05 | Oświadczenie o stanie kontroli zarządczej | Coroczny dokument kierownika jednostki oceniający, czy kontrola zarządcza działa w wystarczającym stopniu. |
| KTZ-F06 | KTZ-04 | Rozdział obowiązków | Zasada, że jedna osoba nie wykonuje całej operacji (zatwierdzenie, wykonanie, ewidencja, kontrola). |

### PC

| id | temat | pojecie | definicja |
|---|---|---|---|
| PC-F01 | PC-01 | Zdolność prawna | Możność bycia podmiotem praw i obowiązków; człowiek ma ją od urodzenia. |
| PC-F02 | PC-01 | Pełna zdolność do czynności prawnych | Możność samodzielnego dokonywania czynności prawnych; od 18 lat (lub wcześniej przez małżeństwo), jeśli osoba nie jest ubezwłasnowolniona. |
| PC-F03 | PC-01 | Ograniczona zdolność do czynności prawnych | Przysługuje osobom od 13 do 18 lat i ubezwłasnowolnionym częściowo. |
| PC-F04 | PC-02 | Część składowa rzeczy | Element, którego nie można odłączyć bez uszkodzenia całości lub istotnej zmiany; nie może być osobnym przedmiotem własności. |
| PC-F05 | PC-02 | Przynależność | Rzecz ruchoma potrzebna do korzystania z innej rzeczy (głównej), pozostająca z nią w faktycznym związku. |
| PC-F06 | PC-03 | Pozorność | Oświadczenie woli złożone drugiej stronie za jej zgodą dla pozoru; jest nieważne. |
| PC-F07 | PC-03 | Błąd (wada oświadczenia woli) | Mylne wyobrażenie o treści czynności prawnej; gdy istotny, pozwala uchylić się od skutków oświadczenia. |
| PC-F08 | PC-03 | Forma dokumentowa | Złożenie oświadczenia woli w postaci dokumentu (np. e-mail, SMS), który pozwala ustalić osobę składającą. |
| PC-F09 | PC-04 | Prokura | Pełnomocnictwo udzielane przez przedsiębiorcę wpisanego do CEIDG lub KRS, obejmujące czynności związane z prowadzeniem przedsiębiorstwa. |
| PC-F10 | PC-04 | Pełnomocnictwo rodzajowe | Pełnomocnictwo do czynności określonego rodzaju. |
| PC-F11 | PC-04 | Ogólny termin przedawnienia | 6 lat; dla świadczeń okresowych i roszczeń związanych z działalnością gospodarczą 3 lata. |
| PC-F12 | PC-05 | Użytkowanie wieczyste | Prawo do gruntu Skarbu Państwa lub samorządu, oddawanego zwykle na 99 lat za opłatą roczną. |
| PC-F13 | PC-05 | Hipoteka | Ograniczone prawo rzeczowe zabezpieczające wierzytelność na nieruchomości; wymaga wpisu do księgi wieczystej. |
| PC-F14 | PC-05 | Służebność | Ograniczone prawo rzeczowe obciążające nieruchomość na rzecz innej nieruchomości (gruntowa) lub osoby (osobista). |
| PC-F15 | PC-05 | Posiadanie | Faktyczne władanie rzeczą jak właściciel (samoistne) albo jak np. najemca (zależne). |
| PC-F16 | PC-06 | Odpowiedzialność deliktowa | Obowiązek naprawienia szkody wyrządzonej czynem niedozwolonym, bez łączącej strony umowy. |
| PC-F17 | PC-06 | Zadatek | Kwota dana przy zawarciu umowy; gdy jedna strona nie wykona umowy, druga może odstąpić i zatrzymać zadatek albo żądać jego dwukrotności. |
| PC-F18 | PC-07 | Zachowek | Część wartości udziału spadkowego należna najbliższym, gdy zostali pominięci w testamencie (zwykle połowa, a dla małoletnich i niezdolnych do pracy dwie trzecie). |
| PC-F19 | PC-07 | Testament holograficzny | Testament napisany w całości pismem ręcznym, podpisany i opatrzony datą przez spadkodawcę. |

### AUD

| id | temat | pojecie | definicja |
|---|---|---|---|
| AUD-F01 | AUD-01 | Badanie sprawozdania finansowego | Usługa atestacyjna, w której biegły rewident wyraża opinię, czy sprawozdanie rzetelnie i jasno przedstawia sytuację jednostki. |
| AUD-F02 | AUD-02 | PANA | Polska Agencja Nadzoru Audytowego: organ nadzoru publicznego nad biegłymi rewidentami i firmami audytorskimi. |
| AUD-F03 | AUD-02 | PIBR | Polska Izba Biegłych Rewidentów: samorząd zawodowy biegłych rewidentów. |
| AUD-F04 | AUD-03 | Istotność | Próg, powyżej którego zniekształcenie mogłoby wpłynąć na decyzje użytkowników; często % przychodów, zysku lub aktywów. |
| AUD-F05 | AUD-03 | Ryzyko badania | Ryzyko wyrażenia niewłaściwej opinii: ryzyko nieodłączne × ryzyko kontroli × ryzyko wykrycia. |
| AUD-F06 | AUD-04 | Opinia z zastrzeżeniem | Opinia, gdy zniekształcenia są istotne, ale nie mają rozległego wpływu na całe sprawozdanie. |
| AUD-F07 | AUD-04 | Opinia negatywna | Opinia, gdy zniekształcenia są istotne i rozległe: sprawozdanie nie przedstawia rzetelnie sytuacji. |
| AUD-F08 | AUD-04 | Odmowa wyrażenia opinii | Stosowana, gdy biegły nie mógł uzyskać wystarczających dowodów, a możliwy wpływ jest istotny i rozległy. |
| AUD-F09 | AUD-06 | Potwierdzenie sald | Procedura, w której biegły uzyskuje od kontrahenta bezpośrednie potwierdzenie salda należności lub zobowiązań. |
| AUD-F10 | AUD-06 | Stwierdzenie kompletności | Założenie, że wszystkie transakcje i salda, które powinny być ujęte, zostały ujęte. |
| AUD-F11 | AUD-07 | Trójkąt oszustwa | Model Cresseya: presja (motyw), okazja i racjonalizacja prowadzą do nadużycia. |
| AUD-F12 | AUD-08 | MSB (ISA) | Międzynarodowe Standardy Badania wydawane przez IAASB; w Polsce przyjęte jako Krajowe Standardy Badania. |

### KS

| id | temat | pojecie | definicja |
|---|---|---|---|
| KS-F01 | KS-01 | Model Shannona-Weavera | Liniowy model komunikacji: nadawca, koder, kanał z szumem, dekoder, odbiorca. |
| KS-F02 | KS-01 | Formuła Lasswella | Kto mówi, co, jakim kanałem, do kogo i z jakim skutkiem. |
| KS-F03 | KS-03 | Efekt zakotwiczenia | Błąd poznawczy: nadmierne opieranie się na pierwszej usłyszanej liczbie lub informacji. |
| KS-F04 | KS-03 | Efekt potwierdzenia | Skłonność do szukania i dostrzegania informacji zgodnych z własnymi przekonaniami. |
| KS-F05 | KS-03 | Efekt ramowania | Zmiana decyzji zależnie od sposobu przedstawienia tej samej informacji (zysk albo strata). |
| KS-F06 | KS-04 | Aktywne słuchanie | Skupienie na rozmówcy, parafrazowanie i dopytywanie, by upewnić się co do zrozumienia. |
| KS-F07 | KS-06 | Kultura wysokokontekstowa | Kultura, w której znaczenie przekazu zależy od kontekstu i relacji, a mniej od słów (Hall). |
| KS-F08 | KS-04 | Szum komunikacyjny | Każde zakłócenie, które zniekształca komunikat między nadawcą a odbiorcą. |

### OKK

| id | temat | pojecie | definicja |
|---|---|---|---|
| OKK-F01 | OKK-02 | Rynek właściwy | Rynek towarów uznawanych za substytuty na obszarze, na którym panują zbliżone warunki konkurencji. |
| OKK-F02 | OKK-02 | Przeciętny konsument | Konsument dostatecznie dobrze poinformowany, uważny i ostrożny; wzorzec oceny praktyk rynkowych. |
| OKK-F03 | OKK-03 | Porozumienie ograniczające konkurencję | Umowa lub uzgodnione działanie przedsiębiorców, które ma na celu lub skutkuje ograniczeniem konkurencji (np. ustalanie cen). |
| OKK-F04 | OKK-03 | Pozycja dominująca | Pozycja pozwalająca działać w znacznym zakresie niezależnie od konkurentów i klientów; domniemanie przy udziale powyżej 40%. |
| OKK-F05 | OKK-03 | Zmowa przetargowa | Porozumienie oferentów co do warunków ofert w przetargu. |
| OKK-F06 | OKK-04 | Koncentracja | Połączenie przedsiębiorców, przejęcie kontroli lub utworzenie wspólnego przedsiębiorcy; powyżej progów obrotu wymaga zgłoszenia. |
| OKK-F07 | OKK-05 | Klauzula niedozwolona (abuzywna) | Postanowienie umowy z konsumentem nieuzgodnione indywidualnie, które rażąco narusza jego interesy; nie wiąże konsumenta. |
| OKK-F08 | OKK-05 | Praktyka naruszająca zbiorowe interesy konsumentów | Bezprawne działanie przedsiębiorcy godzące w interesy konsumentów jako grupy (np. wprowadzające w błąd reklamy). |
| OKK-F09 | OKK-06 | Leniency | Program łagodzenia kar dla uczestnika kartelu, który pierwszy zgłosi zmowę i współpracuje z urzędem. |

### ZO2

| id | temat | pojecie | definicja |
|---|---|---|---|
| ZO2-F01 | ZO2-02 | Zaangażowanie afektywne | Emocjonalne przywiązanie do organizacji: pracownik zostaje, bo chce (Meyer i Allen). |
| ZO2-F02 | ZO2-02 | Zaangażowanie normatywne | Poczucie obowiązku pozostania w organizacji: pracownik zostaje, bo czuje, że powinien. |
| ZO2-F03 | ZO2-02 | Sprawiedliwość proceduralna | Postrzegana uczciwość procedur, według których podejmuje się decyzje w organizacji. |
| ZO2-F04 | ZO2-03 | Zachowania kontrproduktywne | Celowe działania szkodzące organizacji lub jej członkom (kradzież, sabotaż, obmowa). |
| ZO2-F05 | ZO2-03 | UPB | Nieetyczne zachowania prospołeczne wobec organizacji: łamanie norm etycznych dla korzyści firmy. |
| ZO2-F06 | ZO2-04 | OCB | Zachowania obywatelskie: dobrowolne działania wykraczające poza obowiązki, które pomagają organizacji. |
| ZO2-F07 | ZO2-04 | Sportowa postawa (sportsmanship) | Wymiar OCB: znoszenie drobnych niedogodności bez narzekania. |
| ZO2-F08 | ZO2-05 | Myślenie grupowe | Dążenie do zgody w spójnej grupie kosztem krytycznej oceny alternatyw (Janis). |
| ZO2-F09 | ZO2-05 | Próżniactwo społeczne | Mniejszy wysiłek jednostki w zespole niż przy pracy indywidualnej. |

### ZM

| id | temat | pojecie | definicja |
|---|---|---|---|
| ZM-F01 | ZM-01 | Przemysł 4.0 | Integracja produkcji z cyfrowymi technologiami: internet rzeczy, analiza dużych zbiorów danych, automatyzacja, systemy cyberfizyczne. |
| ZM-F02 | ZM-03 | Korporacja transnarodowa | Przedsiębiorstwo kontrolujące działalność gospodarczą w wielu krajach przez spółki zależne. |
| ZM-F03 | ZM-04 | Paradygmat OLI (eklektyczny) | Teoria Dunninga: inwestycja zagraniczna wymaga przewag własności, lokalizacji i internalizacji. |
| ZM-F04 | ZM-05 | Offshoring | Przeniesienie działalności do innego kraju, we własnej spółce lub u zewnętrznego dostawcy. |
| ZM-F05 | ZM-05 | Nearshoring | Przeniesienie działalności do kraju bliskiego geograficznie i kulturowo. |
| ZM-F06 | ZM-06 | Strategia globalna | Duża standaryzacja i integracja globalna, mała lokalna adaptacja (Bartlett i Ghoshal). |
| ZM-F07 | ZM-06 | Strategia wielonarodowa | Duża lokalna adaptacja, mała integracja globalna. |
| ZM-F08 | ZM-06 | Strategia transnarodowa | Jednoczesne dążenie do integracji globalnej i lokalnej adaptacji. |
| ZM-F09 | ZM-07 | Dystans władzy | Wymiar Hofstede: stopień, w jakim mniej wpływowi członkowie społeczeństwa akceptują nierówny podział władzy. |
