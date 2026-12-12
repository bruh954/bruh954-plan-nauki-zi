# Plan nauki: Współczesne Chiny – społeczeństwo, polityka, gospodarka (UJ, studia podyplomowe)

Plik jest specyfikacją danych dla aplikacji do nauki (etap 0 z `PODEJSCIE.md`). Program studiów pochodzi z dokumentu „Program studiów podyplomowych” Wydziału Studiów Międzynarodowych i Politycznych UJ, załącznik nr 56 do uchwały nr 70/IX/2020 Senatu UJ z 30 września 2020 r. (prowadzi Instytut Bliskiego i Dalekiego Wschodu):
https://podyplomowe.uj.edu.pl/documents/16059160/16124308/wspolczesne_Chiny/719f5527-cbc0-c817-a767-9e450d6f2843

## Założenia

- Dane ze strony programu w ofercie 2025/26 (Instytut Bliskiego i Dalekiego Wschodu, kierownik studiów dr Joanna Wardęga): 2 semestry, 50 ECTS, 10 zjazdów (sobota 10:00–19:00, niedziela 9:00–18:00), zajęcia stacjonarne, początek 11 października 2025 r. Język wykładowy polski, część lektoratów i spotkań z praktykami po angielsku.
- Dokument z programem zawiera tylko ogólny opis i efekty uczenia się (W1–W7, U1–U8, K1–K7). Plan studiów (przedmioty, godziny) jest na stronie Instytutu: https://orient.uj.edu.pl/dla-kandydatow/-studia-podyplomowe. Jeszcze go nie pobrałem.
- **Dopóki nie ma planu studiów, podział na przedmioty jest moją rekonstrukcją z efektów uczenia się.** Każdy przedmiot ma w polu `efekty` numery efektów, z których wynika. W polu `karta` jest `brak`. Po pobraniu planu tematy trzeba przypisać do prawdziwych przedmiotów.
- Terminy: S1 (semestr zimowy, od października) i S2 (semestr letni). Daty zaliczeń do uzupełnienia.
- Język chiński: przy rekrutacji podaje się poziom HSK 1–6 albo 0 (brak znajomości) i według niego trafia się do grupy językowej. Program przewiduje poziom podstawowy albo język biznesu. Plan zakłada poziom 0, czyli naukę od zera.
- Pola `poziom` i `priorytet` to ocena autora planu. `liceum` znaczy wiedzę ogólną, `liceum rozszerzone` wiedzę do doczytania w podręczniku, `studia` wiedzę specjalistyczną. Liczby i daty w polu `umiec` zostaną sprawdzone ze źródłami na etapie weryfikacji.
- Etapy nauki: E1 przed startem, E2 w trakcie S1, E3 przed S2, E4 w trakcie S2.

## Efekty uczenia się (z programu)

| Kod | Efekt | Przedmiot w planie |
|---|---|---|
| W1 | Posiada wiedzę o historii Chin | Historia Chin |
| W2 | Posiada wiedzę na temat funkcjonowania struktur politycznych w Chinach | System polityczny ChRL |
| W3 | Ma rozszerzoną wiedzę na temat norm społecznych w cywilizacji chińskiej | Społeczeństwo i normy społeczne |
| W4 | Posiada wiedzę o chińskiej kulturze i jej znaczeniu dla relacji z Chinami | Kultura i sztuka Chin |
| W5 | Posiada wiedzę na temat funkcjonowania gospodarki Chin | Gospodarka Chin |
| W6 | Zna instytucjonalne i formalnoprawne zasady współpracy gospodarczej Polski i Chin | Współpraca gospodarcza Polska–Chiny |
| W7 | Posiada wiedzę na temat przeobrażeń społeczeństwa chińskiego w okresie reform | Społeczeństwo i normy społeczne |
| U1 | Potrafi wykorzystać wiedzę teoretyczną do budowy kontaktów biznesowych z chińskimi partnerami | Współpraca gospodarcza Polska–Chiny |
| U2 | Potrafi w podstawowym zakresie komunikować się z otoczeniem w języku chińskim | Język chiński (poziom podstawowy) |
| U3 | Analizuje relacje z Chinami na różnym poziomie struktur społecznych | wszystkie przedmioty wiedzy (HIS, POL, SPO, GOS) |
| U4 | Potrafi projektować przedsięwzięcie gospodarcze z uwzględnieniem chińskiego charakteru prowadzenia biznesu | Współpraca gospodarcza Polska–Chiny |
| U5 | Negocjuje uwzględniając chińskie zasady i specyfikę prowadzenia tego typu rozmów | Negocjacje i komunikacja międzykulturowa |
| U6 | Rozpoznaje twory chińskiej kultury i sztuki oraz wykorzystuje te wartości w pracy zawodowej | Kultura i sztuka Chin |
| U7 | Potrafi zaplanować imprezę turystyczną, której tematem są Chiny | Projekty turystyczne i kulturalne |
| U8 | Potrafi zaplanować imprezę kulturalną, której tematem jest cywilizacja Chin | Projekty turystyczne i kulturalne |
| K1 | Ma pogłębioną świadomość specyfiki pracy w grupie międzykulturowej | Negocjacje i komunikacja międzykulturowa |
| K2 | Potrafi zarządzać zespołem uwzględniając chińskie normy społeczne | Społeczeństwo i normy społeczne, Negocjacje i komunikacja międzykulturowa |
| K3 | Jest gotowy w podstawowym zakresie do uczestniczenia w relacjach politycznych z Chinami | System polityczny ChRL |
| K4 | … w relacjach gospodarczych z Chinami | Współpraca gospodarcza Polska–Chiny |
| K5 | … w relacjach społecznych z Chinami | Społeczeństwo i normy społeczne |
| K6 | Jest gotowy do pracy w instytucjach i organizacjach gospodarczych zajmujących się Chinami | Współpraca gospodarcza Polska–Chiny |
| K7 | Jest świadomy konieczności ciągłego rozwoju wiedzy i umiejętności istotnych dla współpracy z Chinami | cały plan (nie jest osobnym tematem) |

## Model danych

Taki sam jak w `plan-nauki-zi.md`: `id`, `przedmiot`, `karta`, `termin`, `etap_nauki`, `temat`, `poziom`, `priorytet`, `umiec`, `zalezy_od`, `status`. Dodatkowo przedmiot ma pole `efekty`.

## Przedmioty

```yaml
przedmioty:
  - nazwa: Historia Chin
    skrot: HIS
    karta: brak
    termin: S1
    efekty: [W1]
    tematow: 8
  - nazwa: System polityczny ChRL
    skrot: POL
    karta: brak
    termin: S1
    efekty: [W2, K3]
    tematow: 5
  - nazwa: Społeczeństwo i normy społeczne
    skrot: SPO
    karta: brak
    termin: S1
    efekty: [W3, W7, K2, K5]
    tematow: 6
  - nazwa: Kultura i sztuka Chin
    skrot: KUL
    karta: brak
    termin: S1
    efekty: [W4, U6]
    tematow: 6
  - nazwa: Język chiński (poziom podstawowy)
    skrot: JCH
    karta: brak
    termin: S1
    efekty: [U2]
    tematow: 6
  - nazwa: Gospodarka Chin
    skrot: GOS
    karta: brak
    termin: S2
    efekty: [W5]
    tematow: 6
  - nazwa: Współpraca gospodarcza Polska–Chiny
    skrot: PLC
    karta: brak
    termin: S2
    efekty: [W6, U1, U4, K4, K6]
    tematow: 6
  - nazwa: Negocjacje i komunikacja międzykulturowa
    skrot: NEG
    karta: brak
    termin: S2
    efekty: [U5, K1, K2]
    tematow: 5
  - nazwa: Projekty turystyczne i kulturalne
    skrot: PRO
    karta: brak
    termin: S2
    efekty: [U7, U8]
    tematow: 3
```

## Tematy

```yaml
tematy:
  - id: HIS-01
    przedmiot: Historia Chin
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: "Geografia Chin: regiony, prowincje, główne rzeki i miasta, grupy etniczne"
    poziom: liceum
    priorytet: wysoki
    umiec: "Wskazać na mapie główne regiony, Jangcy i Huang He, największe miasta; wiedzieć, że Han to ok. 91% ludności, a oficjalnie uznanych narodowości jest 56"
    zalezy_od: []
    status: todo
  - id: HIS-02
    przedmiot: Historia Chin
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: "Chiny cesarskie: główne dynastie (Qin, Han, Tang, Song, Yuan, Ming, Qing) i system cesarski"
    poziom: liceum
    priorytet: wysoki
    umiec: "Ułożyć dynastie w kolejności, podać jedno najważniejsze osiągnięcie każdej (np. Qin – zjednoczenie 221 p.n.e., Tang – „złoty wiek”)"
    zalezy_od: [HIS-01]
    status: todo
  - id: HIS-03
    przedmiot: Historia Chin
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: "Wiek XIX: wojny opiumowe, traktaty nierówne, powstanie tajpingów i bokserów"
    poziom: liceum rozszerzone
    priorytet: wysoki
    umiec: Wyjaśnić pojęcie „stulecia upokorzeń” i jego znaczenie we współczesnej narracji ChRL
    zalezy_od: [HIS-02]
    status: todo
  - id: HIS-04
    przedmiot: Historia Chin
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: "Republika Chińska (1912–1949): Sun Jat-sen, Guomindang, KPCh, wojna z Japonią, wojna domowa"
    poziom: liceum rozszerzone
    priorytet: wysoki
    umiec: Opisać drogę od rewolucji Xinhai do proklamacji ChRL 1 października 1949 r. i powstania władz na Tajwanie
    zalezy_od: [HIS-03]
    status: todo
  - id: HIS-05
    przedmiot: Historia Chin
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: "Epoka Mao Zedonga: Wielki Skok Naprzód, rewolucja kulturalna"
    poziom: studia
    priorytet: wysoki
    umiec: "Podać daty i skutki (głód 1959–1961, chaos 1966–1976) oraz jak ocenia je oficjalnie KPCh (rezolucja z 1981 r.)"
    zalezy_od: [HIS-04]
    status: todo
  - id: HIS-06
    przedmiot: Historia Chin
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: "Reformy i otwarcie: Deng Xiaoping (od 1978), Tiananmen 1989, Jiang Zemin, Hu Jintao"
    poziom: studia
    priorytet: wysoki
    umiec: "Wyjaśnić, co zmieniło 3. plenum KC z grudnia 1978 r., i nazwać kolejnych przywódców z ich hasłami"
    zalezy_od: [HIS-05]
    status: todo
  - id: HIS-07
    przedmiot: Historia Chin
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: "Chiny Xi Jinpinga (od 2012): „chińskie marzenie”, walka z korupcją, zmiana konstytucji 2018"
    poziom: studia
    priorytet: wysoki
    umiec: Opisać główne kierunki polityki po 2012 r. i ich znaczenie dla partnerów zagranicznych
    zalezy_od: [HIS-06, POL-01]
    status: todo
  - id: HIS-08
    przedmiot: Historia Chin
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: "Hongkong, Makau i Tajwan: zasada „jeden kraj, dwa systemy”, polityka jednych Chin"
    poziom: studia
    priorytet: sredni
    umiec: "Wyjaśnić status Hongkongu i Makau, spór o Tajwan i dlaczego ten temat jest drażliwy w rozmowach"
    zalezy_od: [HIS-06]
    status: todo
  - id: POL-01
    przedmiot: System polityczny ChRL
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: "Struktura władzy: KPCh i państwo, Biuro Polityczne i jego Stały Komitet, sekretarz generalny"
    poziom: studia
    priorytet: wysoki
    umiec: "Narysować schemat: partia – państwo – armia; wiedzieć, kto podejmuje decyzje i kto je wykonuje"
    zalezy_od: [HIS-04]
    status: todo
  - id: POL-02
    przedmiot: System polityczny ChRL
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: "Organy państwa: Ogólnochińskie Zgromadzenie Przedstawicieli Ludowych, przewodniczący ChRL, Rada Państwa, CMC"
    poziom: studia
    priorytet: wysoki
    umiec: "Opisać zadania OZPL, Rady Państwa (rząd, premier) i Centralnej Komisji Wojskowej; wyjaśnić „dwie sesje” (lianghui)"
    zalezy_od: [POL-01]
    status: todo
  - id: POL-03
    przedmiot: System polityczny ChRL
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: "Administracja terytorialna: prowincje, regiony autonomiczne, miasta wydzielone, specjalne regiony administracyjne"
    poziom: studia
    priorytet: sredni
    umiec: "Podać liczbę jednostek (22 prowincje, w oficjalnym podziale ChRL 23 z Tajwanem, 5 regionów autonomicznych, 4 miasta wydzielone, 2 SRA) i rolę sekretarza partii obok gubernatora"
    zalezy_od: [POL-01]
    status: todo
  - id: POL-04
    przedmiot: System polityczny ChRL
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: "Prawo i ideologia: konstytucja, „socjalizm o chińskiej specyfice”, myśl Xi Jinpinga"
    poziom: studia
    priorytet: sredni
    umiec: Wyjaśnić oficjalne hasła ideologiczne i jak przekładają się na prawo gospodarcze
    zalezy_od: [POL-02]
    status: todo
  - id: POL-05
    przedmiot: System polityczny ChRL
    karta: brak
    termin: S1
    etap_nauki: E3
    temat: "Polityka zagraniczna: Inicjatywa Pasa i Szlaku (2013), relacje z USA, UE i Rosją, format 14+1"
    poziom: studia
    priorytet: wysoki
    umiec: "Opisać cele BRI, stan relacji z głównymi partnerami i miejsce Europy Środkowej (format zainicjowany w 2012 r. jako 16+1)"
    zalezy_od: [POL-02, HIS-07]
    status: todo
  - id: SPO-01
    przedmiot: Społeczeństwo i normy społeczne
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: "Konfucjanizm, taoizm, buddyzm: wartości, które działają w życiu społecznym"
    poziom: liceum
    priorytet: wysoki
    umiec: "Wyjaśnić pojęcia ren, li, xiao (synowska nabożność) i harmonia; wskazać ich ślady we współczesnym zachowaniu"
    zalezy_od: []
    status: todo
  - id: SPO-02
    przedmiot: Społeczeństwo i normy społeczne
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: "Guanxi, mianzi (twarz), renqing: sieci relacji i wzajemność"
    poziom: studia
    priorytet: wysoki
    umiec: "Opisać, jak budować i utrzymywać guanxi, jak „dać twarz” i czego unikać, żeby ktoś jej nie stracił"
    zalezy_od: [SPO-01]
    status: todo
  - id: SPO-03
    przedmiot: Społeczeństwo i normy społeczne
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: "Rodzina i demografia: polityka jednego dziecka (1980–2015), starzenie się społeczeństwa, polityka trojga dzieci (2021)"
    poziom: studia
    priorytet: wysoki
    umiec: Podać daty zmian polityki ludnościowej i ich skutki dla rynku pracy i konsumpcji
    zalezy_od: [SPO-01]
    status: todo
  - id: SPO-04
    przedmiot: Społeczeństwo i normy społeczne
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: "Urbanizacja i migracje: system hukou, pracownicy migrujący, nierówności miasto–wieś"
    poziom: studia
    priorytet: sredni
    umiec: "Wyjaśnić, czym jest hukou i jak wpływa na dostęp do usług publicznych"
    zalezy_od: [SPO-03]
    status: todo
  - id: SPO-05
    przedmiot: Społeczeństwo i normy społeczne
    karta: brak
    termin: S1
    etap_nauki: E3
    temat: "Klasa średnia, konsumpcja, internet i media społecznościowe (WeChat, Weibo, Douyin)"
    poziom: studia
    priorytet: sredni
    umiec: Opisać zwyczaje zakupowe i komunikacyjne chińskich konsumentów i firm
    zalezy_od: [SPO-04]
    status: todo
  - id: SPO-06
    przedmiot: Społeczeństwo i normy społeczne
    karta: brak
    termin: S1
    etap_nauki: E3
    temat: "Hierarchia i praca w zespole: szacunek dla starszeństwa, decyzje, komunikacja z przełożonym"
    poziom: studia
    priorytet: wysoki
    umiec: Zaplanować pracę zespołu z chińskimi członkami z uwzględnieniem hierarchii i twarzy (K2)
    zalezy_od: [SPO-02]
    status: todo
  - id: KUL-01
    przedmiot: Kultura i sztuka Chin
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: "Pismo chińskie: znaki, klucze, znaki uproszczone i tradycyjne, kaligrafia"
    poziom: liceum
    priorytet: sredni
    umiec: "Rozpoznać zasadę budowy znaku, odróżnić znaki uproszczone od tradycyjnych i wiedzieć, gdzie się ich używa"
    zalezy_od: []
    status: todo
  - id: KUL-02
    przedmiot: Kultura i sztuka Chin
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: "Święta i kalendarz: Nowy Rok księżycowy, Qingming, Smocza Łódź, Święto Środka Jesieni, Złoty Tydzień"
    poziom: liceum
    priorytet: wysoki
    umiec: "Podać termin i zwyczaje każdego święta oraz wpływ na terminy w biznesie (przestoje fabryk, urlopy)"
    zalezy_od: []
    status: todo
  - id: KUL-03
    przedmiot: Kultura i sztuka Chin
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: "Symbolika: liczby, kolory, prezenty, tabu"
    poziom: liceum
    priorytet: wysoki
    umiec: "Wiedzieć, że 8 i 6 są pomyślne, a 4 nie; dobrać kolor i prezent (unikać zegarów, białych kopert)"
    zalezy_od: [KUL-02]
    status: todo
  - id: KUL-04
    przedmiot: Kultura i sztuka Chin
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: "Literatura i filozofia klasyczna: Konfucjusz, Laozi, Sunzi, „cztery wielkie powieści”"
    poziom: liceum rozszerzone
    priorytet: sredni
    umiec: "Wymienić główne dzieła i autorów, przywołać jedną myśl z każdego"
    zalezy_od: [SPO-01]
    status: todo
  - id: KUL-05
    przedmiot: Kultura i sztuka Chin
    karta: brak
    termin: S1
    etap_nauki: E3
    temat: "Sztuka: malarstwo tuszem, porcelana, opera pekińska, architektura i ogrody"
    poziom: liceum rozszerzone
    priorytet: sredni
    umiec: Rozpoznać główne formy sztuki i wykorzystać je przy planowaniu wydarzenia kulturalnego (U6)
    zalezy_od: [KUL-04]
    status: todo
  - id: KUL-06
    przedmiot: Kultura i sztuka Chin
    karta: brak
    termin: S1
    etap_nauki: E3
    temat: "Kuchnia i etykieta przy stole: osiem kuchni regionalnych, toasty, kto płaci, miejsce przy stole"
    poziom: liceum
    priorytet: wysoki
    umiec: "Zachować się poprawnie na bankiecie biznesowym: miejsce gościa, toast ganbei, kolejność dań"
    zalezy_od: [KUL-03]
    status: todo
  - id: GOS-01
    przedmiot: Gospodarka Chin
    karta: brak
    termin: S2
    etap_nauki: E2
    temat: "Model gospodarczy: od gospodarki planowej do „socjalistycznej gospodarki rynkowej”"
    poziom: studia
    priorytet: wysoki
    umiec: "Wyjaśnić, czym różni się chiński model od gospodarki rynkowej i jaką rolę ma plan pięcioletni"
    zalezy_od: [HIS-06]
    status: todo
  - id: GOS-02
    przedmiot: Gospodarka Chin
    karta: brak
    termin: S2
    etap_nauki: E2
    temat: "Wskaźniki makro: PKB, struktura (rolnictwo, przemysł, usługi), handel zagraniczny, juan"
    poziom: studia
    priorytet: wysoki
    umiec: Odczytać podstawowe dane NBS i opisać trendy wzrostu i spowolnienia
    zalezy_od: [GOS-01]
    status: todo
  - id: GOS-03
    przedmiot: Gospodarka Chin
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: "Przedsiębiorstwa państwowe i prywatne, SASAC, czempioni technologiczni"
    poziom: studia
    priorytet: wysoki
    umiec: "Rozróżnić SOE i firmy prywatne, podać przykłady firm (np. Huawei, Alibaba, CATL) i wyjaśnić ich związki z państwem"
    zalezy_od: [GOS-01]
    status: todo
  - id: GOS-04
    przedmiot: Gospodarka Chin
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: "Specjalne strefy ekonomiczne, Shenzhen, strefy wolnego handlu, regiony gospodarcze"
    poziom: studia
    priorytet: sredni
    umiec: Wyjaśnić historię SSE (Shenzhen 1980) i do czego służą dziś strefy wolnego handlu
    zalezy_od: [GOS-01]
    status: todo
  - id: GOS-05
    przedmiot: Gospodarka Chin
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: "Polityka przemysłowa i technologiczna: Made in China 2025, „podwójny obieg”, zielona transformacja"
    poziom: studia
    priorytet: sredni
    umiec: Opisać cele polityki przemysłowej i jej skutki dla zagranicznych konkurentów i dostawców
    zalezy_od: [GOS-03]
    status: todo
  - id: GOS-06
    przedmiot: Gospodarka Chin
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: "Finanse i waluta: system bankowy, RMB, kontrola kapitału, rynek nieruchomości"
    poziom: studia
    priorytet: sredni
    umiec: "Wyjaśnić, jak działają kontrole walutowe i dlaczego kryzys nieruchomości ma znaczenie dla gospodarki"
    zalezy_od: [GOS-02]
    status: todo
  - id: PLC-01
    przedmiot: Współpraca gospodarcza Polska–Chiny
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: "Historia relacji Polska–Chiny: uznanie ChRL (1949), stosunki dyplomatyczne, partnerstwo strategiczne (2011, 2016)"
    poziom: studia
    priorytet: wysoki
    umiec: Podać kamienie milowe relacji i ich obecny stan
    zalezy_od: [POL-05]
    status: todo
  - id: PLC-02
    przedmiot: Współpraca gospodarcza Polska–Chiny
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: "Handel Polska–Chiny: struktura eksportu i importu, deficyt handlowy, kolej Chiny–Europa (Małaszewicze)"
    poziom: studia
    priorytet: wysoki
    umiec: Opisać strukturę wymiany i rolę Polski jako bramy kolejowej do UE
    zalezy_od: [PLC-01, GOS-02]
    status: todo
  - id: PLC-03
    przedmiot: Współpraca gospodarcza Polska–Chiny
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: "Ramy prawne: polityka handlowa UE, umowa CAI, prawo o inwestycjach zagranicznych ChRL (2020), cła i kontrola eksportu"
    poziom: studia
    priorytet: wysoki
    umiec: "Wskazać, które reguły ustala UE, a które Polska, i co reguluje chińskie prawo o inwestycjach zagranicznych"
    zalezy_od: [PLC-02, POL-04]
    status: todo
  - id: PLC-04
    przedmiot: Współpraca gospodarcza Polska–Chiny
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: "Instytucje wsparcia: PAIH, ambasada i konsulaty, izby handlowe, targi (Canton Fair, CIIE)"
    poziom: studia
    priorytet: wysoki
    umiec: "Wiedzieć, do kogo zwrócić się po pomoc przy wejściu na rynek chiński"
    zalezy_od: [PLC-02]
    status: todo
  - id: PLC-05
    przedmiot: Współpraca gospodarcza Polska–Chiny
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: "Formy wejścia na rynek: eksport, dystrybutor, WFOE, joint venture, e-commerce transgraniczny"
    poziom: studia
    priorytet: wysoki
    umiec: "Porównać formy wejścia pod względem ryzyka i kosztu, wybrać formę dla danego produktu (U4)"
    zalezy_od: [PLC-03, GOS-03]
    status: todo
  - id: PLC-06
    przedmiot: Współpraca gospodarcza Polska–Chiny
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: "Projekt przedsięwzięcia z partnerem chińskim: analiza rynku, umowa, płatności, ochrona IP"
    poziom: studia
    priorytet: wysoki
    umiec: "Przygotować prosty plan przedsięwzięcia: produkt, partner, umowa, ryzyka, harmonogram"
    zalezy_od: [PLC-05]
    status: todo
  - id: NEG-01
    przedmiot: Negocjacje i komunikacja międzykulturowa
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: "Komunikacja międzykulturowa: modele Halla i Hofstedego, kontekst wysoki i niski"
    poziom: studia
    priorytet: wysoki
    umiec: Wyjaśnić różnice w stylu komunikacji Polaków i Chińczyków na przykładach
    zalezy_od: [SPO-02]
    status: todo
  - id: NEG-02
    przedmiot: Negocjacje i komunikacja międzykulturowa
    karta: brak
    termin: S2
    etap_nauki: E3
    temat: "Pierwsze spotkanie: wizytówki, tytuły, nazwiska, small talk, tematy do unikania"
    poziom: liceum
    priorytet: wysoki
    umiec: "Przeprowadzić poprawne powitanie: wizytówka oburącz, nazwisko przed imieniem, zwracanie się tytułem"
    zalezy_od: [NEG-01]
    status: todo
  - id: NEG-03
    przedmiot: Negocjacje i komunikacja międzykulturowa
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: "Przebieg negocjacji po chińsku: etapy, budowanie relacji, cierpliwość, rola tłumacza"
    poziom: studia
    priorytet: wysoki
    umiec: "Zaplanować negocjacje z chińskim partnerem i przewidzieć typowe taktyki (presja czasu, ponowne otwieranie ustaleń)"
    zalezy_od: [NEG-02, SPO-02]
    status: todo
  - id: NEG-04
    przedmiot: Negocjacje i komunikacja międzykulturowa
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: Strategie z „36 forteli” i Sunzi w praktyce negocjacyjnej
    poziom: studia
    priorytet: sredni
    umiec: Rozpoznać kilka forteli w zachowaniu drugiej strony i zareagować bez utraty twarzy
    zalezy_od: [NEG-03, KUL-04]
    status: todo
  - id: NEG-05
    przedmiot: Negocjacje i komunikacja międzykulturowa
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: "Umowa i po umowie: znaczenie podpisu, utrzymanie relacji, rozwiązywanie sporów (CIETAC, mediacja)"
    poziom: studia
    priorytet: wysoki
    umiec: "Wyjaśnić, dlaczego umowa to początek relacji, i wybrać sposób rozwiązywania sporów"
    zalezy_od: [NEG-03, PLC-03]
    status: todo
  - id: PRO-01
    przedmiot: Projekty turystyczne i kulturalne
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: "Turystyka: główne kierunki (Pekin, Xi'an, Szanghaj, Guilin, Syczuan), wizy, płatności (Alipay, WeChat Pay)"
    poziom: liceum
    priorytet: sredni
    umiec: "Zaplanować wyjazd do Chin: trasa, wiza, transport, płatności, aplikacje (U7)"
    zalezy_od: [HIS-01, KUL-06]
    status: todo
  - id: PRO-02
    przedmiot: Projekty turystyczne i kulturalne
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: "Chińscy turyści w Polsce i Europie: oczekiwania, obsługa, marketing"
    poziom: studia
    priorytet: niski
    umiec: Przygotować ofertę dla grupy chińskich turystów
    zalezy_od: [PRO-01, SPO-05]
    status: todo
  - id: PRO-03
    przedmiot: Projekty turystyczne i kulturalne
    karta: brak
    termin: S2
    etap_nauki: E4
    temat: "Wydarzenie kulturalne o Chinach: koncepcja, partnerzy (np. Instytut Konfucjusza), budżet, promocja"
    poziom: studia
    priorytet: sredni
    umiec: Zaplanować imprezę kulturalną o cywilizacji Chin od pomysłu do budżetu (U8)
    zalezy_od: [KUL-05]
    status: todo
  - id: JCH-01
    przedmiot: Język chiński (poziom podstawowy)
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: "Pinyin i tony: inicjały, finały, 4 tony i ton neutralny, zmiany tonów (3+3, 不, 一)"
    poziom: liceum
    priorytet: wysoki
    umiec: "Czytać pinyin, słyszeć i wymawiać tony, stosować zasady zmiany tonu"
    zalezy_od: []
    status: todo
  - id: JCH-02
    przedmiot: Język chiński (poziom podstawowy)
    karta: brak
    termin: S1
    etap_nauki: E1
    temat: "Powitania i przedstawianie się: 你好, 您, 我叫, 我是波兰人, 认识你很高兴"
    poziom: liceum
    priorytet: wysoki
    umiec: "Przywitać się, przedstawić, podać narodowość i zawód"
    zalezy_od: [JCH-01]
    status: todo
  - id: JCH-03
    przedmiot: Język chiński (poziom podstawowy)
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: "Liczby, daty, godziny, pieniądze: 一 do 万, 几点, 多少钱, 块/元"
    poziom: liceum
    priorytet: wysoki
    umiec: "Podać datę, godzinę, cenę; zrozumieć duże liczby (万 = 10 000)"
    zalezy_od: [JCH-01]
    status: todo
  - id: JCH-04
    przedmiot: Język chiński (poziom podstawowy)
    karta: brak
    termin: S1
    etap_nauki: E2
    temat: "Podstawowa gramatyka: szyk SVO, 是, 有, pytania z 吗 i 呢, przeczenie 不/没, klasyfikatory (个, 位, 张)"
    poziom: liceum
    priorytet: wysoki
    umiec: "Budować proste zdania twierdzące, przeczące i pytające"
    zalezy_od: [JCH-02]
    status: todo
  - id: JCH-05
    przedmiot: Język chiński (poziom podstawowy)
    karta: brak
    termin: S1
    etap_nauki: E3
    temat: "Język biznesu: firma, stanowisko, wizytówka, spotkanie, umowa, cena (公司, 经理, 名片, 会议, 合同, 价格)"
    poziom: liceum rozszerzone
    priorytet: wysoki
    umiec: "Przedstawić firmę i siebie w kontekście zawodowym, umówić spotkanie"
    zalezy_od: [JCH-04, JCH-03]
    status: todo
  - id: JCH-06
    przedmiot: Język chiński (poziom podstawowy)
    karta: brak
    termin: S1
    etap_nauki: E4
    temat: "Restauracja, podróż, zakupy: zamawianie, toasty, pytanie o drogę, bilety"
    poziom: liceum
    priorytet: sredni
    umiec: "Zamówić jedzenie, kupić bilet, zapytać o drogę"
    zalezy_od: [JCH-05]
    status: todo
```

## Podsumowanie

- Tematów: 51, w tym priorytet wysoki: 35, średni: 15, niski: 1.
- E1: 10 tematów.
- E2: 16 tematów.
- E3: 15 tematów.
- E4: 10 tematów.

## Do uzupełnienia

- Plan studiów ze strony orient.uj.edu.pl: lista przedmiotów, godziny, ECTS, forma zaliczenia i daty zjazdów. Wtedy tematy trzeba przypisać do prawdziwych przedmiotów i ustawić terminy.
- Grupa językowa (HSK 0 czy wyższy poziom).
- Forma zakończenia studiów (praca końcowa, egzamin), jeśli jest.
- Daty i liczby w polu `umiec` do sprawdzenia ze źródłami (etap 3).
