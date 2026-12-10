# Chiński techniczny i wycenowy: specyfikacja danych dla aplikacji do nauki

Zestaw słownictwa i zadań do pracy o wycenie maszyn produkcji chińskiej (rynek, import, certyfikacja, wycena). Układ modułów odpowiada rozdziałom pracy inżynierskiej. Pinyin jest zapisany ze znakami tonów.

Uwaga o jakości danych: słownictwo przygotowano z wiedzy ogólnej, bez weryfikacji ze słownikiem. Przed użyciem w pracy lub w korespondencji handlowej trzeba sprawdzić terminy w słowniku (np. MDBG, Pleco) i w chińskich dokumentach branżowych. Nazwy norm i organizacji warto sprawdzić na ich oficjalnych stronach.

## Model danych

| Pole | Opis |
|---|---|
| `id` | unikalny identyfikator (moduł + numer) |
| `han` | zapis w znakach uproszczonych |
| `pinyin` | wymowa ze znakami tonów |
| `pl` | polskie znaczenie |
| `kat` | kategoria: `wycena`, `maszyna`, `parametr`, `import`, `certyfikacja`, `rynek`, `zwrot` |
| `modul` | moduł nauki (M1–M6) |
| `praca` | numer rozdziału pracy, którego dotyczy (np. 2.3) |
| `priorytet` | `wysoki`, `sredni`, `niski` (moja ocena użyteczności) |
| `uwaga` | dodatkowa informacja, np. użycie |
| `status` | `nowe`, `uczy_sie`, `znane` (domyślnie `nowe`) |
| `nastepna_powtorka` | data kolejnej powtórki (puste na starcie) |

## Moduły

```yaml
moduly:
  - id: M1
    nazwa: Wycena maszyn i urządzeń
    praca: "1.1, 1.2"
    cel: Czytać chińskie opisy metod wyceny, wartości i zużycia
  - id: M2
    nazwa: Rodzaje maszyn i urządzeń
    praca: "3.3"
    cel: Nazywać główne grupy maszyn i ich części
  - id: M3
    nazwa: Parametry techniczne i tabliczka znamionowa
    praca: "1.2, 3.3"
    cel: Odczytać tabliczkę znamionową i kartę techniczną maszyny
  - id: M4
    nazwa: Chiński rynek maszyn i źródła danych
    praca: "2.1"
    cel: Wyszukiwać ceny, producentów i statystyki w chińskich źródłach
  - id: M5
    nazwa: Import i dokumenty handlowe
    praca: "2.2"
    cel: Rozumieć dokumenty importowe i prowadzić korespondencję z dostawcą
  - id: M6
    nazwa: Certyfikacja i zgodność
    praca: "2.3, 2.4"
    cel: Rozumieć terminy związane z CE, dokumentacją i normami
```

## Słownictwo

```yaml
slownictwo:
  # --- M1: wycena ---
  - {id: M1-01, han: 评估, pinyin: pínggū, pl: wycena; ocena, kat: wycena, modul: M1, praca: "1.1", priorytet: wysoki}
  - {id: M1-02, han: 估价, pinyin: gūjià, pl: oszacowanie ceny, kat: wycena, modul: M1, praca: "1.1", priorytet: wysoki}
  - {id: M1-03, han: 价值, pinyin: jiàzhí, pl: wartość, kat: wycena, modul: M1, praca: "1.1", priorytet: wysoki}
  - {id: M1-04, han: 市场价值, pinyin: shìchǎng jiàzhí, pl: wartość rynkowa, kat: wycena, modul: M1, praca: "1.1", priorytet: wysoki}
  - {id: M1-05, han: 重置成本, pinyin: chóngzhì chéngběn, pl: koszt odtworzenia (zastąpienia), kat: wycena, modul: M1, praca: "1.1", priorytet: wysoki}
  - {id: M1-06, han: 成本法, pinyin: chéngběn fǎ, pl: podejście kosztowe, kat: wycena, modul: M1, praca: "1.1", priorytet: wysoki}
  - {id: M1-07, han: 市场法, pinyin: shìchǎng fǎ, pl: podejście porównawcze (rynkowe), kat: wycena, modul: M1, praca: "1.1", priorytet: wysoki}
  - {id: M1-08, han: 收益法, pinyin: shōuyì fǎ, pl: podejście dochodowe, kat: wycena, modul: M1, praca: "1.1", priorytet: wysoki}
  - {id: M1-09, han: 资产基础法, pinyin: zīchǎn jīchǔ fǎ, pl: metoda majątkowa (aktywów), kat: wycena, modul: M1, praca: "3.4", priorytet: wysoki}
  - {id: M1-10, han: 折旧, pinyin: zhéjiù, pl: amortyzacja; deprecjacja, kat: wycena, modul: M1, praca: "1.2", priorytet: wysoki}
  - {id: M1-11, han: 成新率, pinyin: chéngxīnlǜ, pl: wskaźnik nowości (stopień zużycia), kat: wycena, modul: M1, praca: "1.2", priorytet: wysoki, uwaga: Typowy wskaźnik w chińskiej wycenie maszyn}
  - {id: M1-12, han: 残值, pinyin: cánzhí, pl: wartość rezydualna, kat: wycena, modul: M1, praca: "1.1", priorytet: sredni}
  - {id: M1-13, han: 实体性贬值, pinyin: shítǐxìng biǎnzhí, pl: zużycie fizyczne, kat: wycena, modul: M1, praca: "1.2", priorytet: wysoki}
  - {id: M1-14, han: 功能性贬值, pinyin: gōngnéngxìng biǎnzhí, pl: zużycie funkcjonalne, kat: wycena, modul: M1, praca: "1.2", priorytet: wysoki}
  - {id: M1-15, han: 经济性贬值, pinyin: jīngjìxìng biǎnzhí, pl: zużycie ekonomiczne, kat: wycena, modul: M1, praca: "1.2", priorytet: wysoki}
  - {id: M1-16, han: 使用年限, pinyin: shǐyòng niánxiàn, pl: okres użytkowania, kat: wycena, modul: M1, praca: "1.2", priorytet: sredni}
  - {id: M1-17, han: 经济寿命, pinyin: jīngjì shòumìng, pl: ekonomiczny okres życia, kat: wycena, modul: M1, praca: "1.2", priorytet: sredni}
  - {id: M1-18, han: 评估师, pinyin: pínggūshī, pl: rzeczoznawca (wyceniający), kat: wycena, modul: M1, praca: "1.1", priorytet: sredni}
  - {id: M1-19, han: 评估报告, pinyin: pínggū bàogào, pl: operat szacunkowy (raport z wyceny), kat: wycena, modul: M1, praca: "1.1", priorytet: sredni}
  - {id: M1-20, han: 机器设备评估, pinyin: jīqì shèbèi pínggū, pl: wycena maszyn i urządzeń, kat: wycena, modul: M1, praca: "1.1", priorytet: wysoki}
  - {id: M1-21, han: 二手设备, pinyin: èrshǒu shèbèi, pl: urządzenia używane, kat: wycena, modul: M1, praca: "1.3", priorytet: wysoki}

  # --- M2: rodzaje maszyn ---
  - {id: M2-01, han: 机床, pinyin: jīchuáng, pl: obrabiarka, kat: maszyna, modul: M2, praca: "3.3", priorytet: wysoki}
  - {id: M2-02, han: 数控机床, pinyin: shùkòng jīchuáng, pl: obrabiarka sterowana numerycznie (CNC), kat: maszyna, modul: M2, praca: "3.3", priorytet: wysoki}
  - {id: M2-03, han: 加工中心, pinyin: jiāgōng zhōngxīn, pl: centrum obróbcze, kat: maszyna, modul: M2, praca: "3.3", priorytet: wysoki}
  - {id: M2-04, han: 车床, pinyin: chēchuáng, pl: tokarka, kat: maszyna, modul: M2, praca: "3.3", priorytet: sredni}
  - {id: M2-05, han: 铣床, pinyin: xǐchuáng, pl: frezarka, kat: maszyna, modul: M2, praca: "3.3", priorytet: sredni}
  - {id: M2-06, han: 磨床, pinyin: móchuáng, pl: szlifierka, kat: maszyna, modul: M2, praca: "3.3", priorytet: sredni}
  - {id: M2-07, han: 压力机, pinyin: yālìjī, pl: prasa, kat: maszyna, modul: M2, praca: "3.3", priorytet: sredni}
  - {id: M2-08, han: 冲床, pinyin: chōngchuáng, pl: prasa wykrawająca (wykrojnik), kat: maszyna, modul: M2, praca: "3.3", priorytet: sredni}
  - {id: M2-09, han: 注塑机, pinyin: zhùsùjī, pl: wtryskarka, kat: maszyna, modul: M2, praca: "3.3", priorytet: sredni}
  - {id: M2-10, han: 起重机, pinyin: qǐzhòngjī, pl: dźwig; żuraw, kat: maszyna, modul: M2, praca: "3.3", priorytet: sredni}
  - {id: M2-11, han: 叉车, pinyin: chāchē, pl: wózek widłowy, kat: maszyna, modul: M2, praca: "3.3", priorytet: sredni}
  - {id: M2-12, han: 挖掘机, pinyin: wājuéjī, pl: koparka, kat: maszyna, modul: M2, praca: "3.3", priorytet: sredni}
  - {id: M2-13, han: 拖拉机, pinyin: tuōlājī, pl: ciągnik rolniczy, kat: maszyna, modul: M2, praca: "3.3", priorytet: sredni}
  - {id: M2-14, han: 生产线, pinyin: shēngchǎnxiàn, pl: linia produkcyjna, kat: maszyna, modul: M2, praca: "3.3", priorytet: wysoki}
  - {id: M2-15, han: 空压机, pinyin: kōngyājī, pl: sprężarka powietrza, kat: maszyna, modul: M2, praca: "3.3", priorytet: niski}
  - {id: M2-16, han: 锅炉, pinyin: guōlú, pl: kocioł, kat: maszyna, modul: M2, praca: "3.2", priorytet: niski}
  - {id: M2-17, han: 焊接机器人, pinyin: hànjiē jīqìrén, pl: robot spawalniczy, kat: maszyna, modul: M2, praca: "3.3", priorytet: niski}
  - {id: M2-18, han: 设备, pinyin: shèbèi, pl: urządzenie; wyposażenie, kat: maszyna, modul: M2, praca: "1.1", priorytet: wysoki}
  - {id: M2-19, han: 机器, pinyin: jīqì, pl: maszyna, kat: maszyna, modul: M2, praca: "1.1", priorytet: wysoki}

  # --- M3: parametry i tabliczka znamionowa ---
  - {id: M3-01, han: 铭牌, pinyin: míngpái, pl: tabliczka znamionowa, kat: parametr, modul: M3, praca: "1.2", priorytet: wysoki}
  - {id: M3-02, han: 型号, pinyin: xínghào, pl: model; typ, kat: parametr, modul: M3, praca: "1.2", priorytet: wysoki}
  - {id: M3-03, han: 制造商, pinyin: zhìzàoshāng, pl: producent, kat: parametr, modul: M3, praca: "1.2", priorytet: wysoki}
  - {id: M3-04, han: 出厂日期, pinyin: chūchǎng rìqī, pl: data produkcji, kat: parametr, modul: M3, praca: "1.2", priorytet: wysoki}
  - {id: M3-05, han: 出厂编号, pinyin: chūchǎng biānhào, pl: numer fabryczny, kat: parametr, modul: M3, praca: "1.2", priorytet: wysoki}
  - {id: M3-06, han: 额定功率, pinyin: édìng gōnglǜ, pl: moc znamionowa, kat: parametr, modul: M3, praca: "1.2", priorytet: wysoki}
  - {id: M3-07, han: 额定电压, pinyin: édìng diànyā, pl: napięcie znamionowe, kat: parametr, modul: M3, praca: "1.2", priorytet: sredni}
  - {id: M3-08, han: 转速, pinyin: zhuànsù, pl: prędkość obrotowa, kat: parametr, modul: M3, praca: "1.2", priorytet: sredni}
  - {id: M3-09, han: 重量, pinyin: zhòngliàng, pl: masa, kat: parametr, modul: M3, praca: "1.2", priorytet: sredni}
  - {id: M3-10, han: 工作小时, pinyin: gōngzuò xiǎoshí, pl: motogodziny (godziny pracy), kat: parametr, modul: M3, praca: "1.2", priorytet: wysoki, uwaga: W praktyce spotyka się też 运行小时 (yùnxíng xiǎoshí)}
  - {id: M3-11, han: 保养, pinyin: bǎoyǎng, pl: konserwacja; przegląd, kat: parametr, modul: M3, praca: "1.2", priorytet: sredni}
  - {id: M3-12, han: 大修, pinyin: dàxiū, pl: remont kapitalny, kat: parametr, modul: M3, praca: "1.2", priorytet: wysoki}
  - {id: M3-13, han: 改造, pinyin: gǎizào, pl: modernizacja; przebudowa, kat: parametr, modul: M3, praca: "1.2", priorytet: wysoki}
  - {id: M3-14, han: 使用状况, pinyin: shǐyòng zhuàngkuàng, pl: stan użytkowania, kat: parametr, modul: M3, praca: "1.2", priorytet: sredni}
  - {id: M3-15, han: 技术参数, pinyin: jìshù cānshù, pl: parametry techniczne, kat: parametr, modul: M3, praca: "1.2", priorytet: wysoki}

  # --- M4: rynek i źródła danych ---
  - {id: M4-01, han: 市场, pinyin: shìchǎng, pl: rynek, kat: rynek, modul: M4, praca: "2.1", priorytet: wysoki}
  - {id: M4-02, han: 厂家, pinyin: chǎngjiā, pl: wytwórca; fabryka, kat: rynek, modul: M4, praca: "2.1", priorytet: wysoki}
  - {id: M4-03, han: 供应商, pinyin: gōngyìngshāng, pl: dostawca, kat: rynek, modul: M4, praca: "2.1", priorytet: wysoki}
  - {id: M4-04, han: 报价, pinyin: bàojià, pl: oferta cenowa, kat: rynek, modul: M4, praca: "2.1", priorytet: wysoki}
  - {id: M4-05, han: 询价, pinyin: xúnjià, pl: zapytanie ofertowe, kat: rynek, modul: M4, praca: "2.1", priorytet: wysoki}
  - {id: M4-06, han: 行业协会, pinyin: hángyè xiéhuì, pl: stowarzyszenie branżowe, kat: rynek, modul: M4, praca: "2.1", priorytet: sredni}
  - {id: M4-07, han: 中国机床工具工业协会, pinyin: Zhōngguó Jīchuáng Gōngjù Gōngyè Xiéhuì, pl: Chińskie Stowarzyszenie Przemysłu Obrabiarek i Narzędzi (CMTBA), kat: rynek, modul: M4, praca: "2.1", priorytet: sredni, uwaga: Źródło statystyk branżowych; sprawdzić aktualną stronę}
  - {id: M4-08, han: 统计, pinyin: tǒngjì, pl: statystyka, kat: rynek, modul: M4, praca: "2.1", priorytet: sredni}
  - {id: M4-09, han: 年鉴, pinyin: niánjiàn, pl: rocznik, kat: rynek, modul: M4, praca: "2.1", priorytet: niski}
  - {id: M4-10, han: 阿里巴巴, pinyin: Ālǐbābā, pl: Alibaba (platforma B2B), kat: rynek, modul: M4, praca: "2.1", priorytet: sredni}
  - {id: M4-11, han: 品牌, pinyin: pǐnpái, pl: marka, kat: rynek, modul: M4, praca: "2.4", priorytet: sredni}
  - {id: M4-12, han: 国产, pinyin: guóchǎn, pl: produkcji krajowej (chińskiej), kat: rynek, modul: M4, praca: "2.1", priorytet: sredni}
  - {id: M4-13, han: 进口设备, pinyin: jìnkǒu shèbèi, pl: urządzenia importowane, kat: rynek, modul: M4, praca: "2.2", priorytet: sredni}

  # --- M5: import i dokumenty ---
  - {id: M5-01, han: 进口, pinyin: jìnkǒu, pl: import, kat: import, modul: M5, praca: "2.2", priorytet: wysoki}
  - {id: M5-02, han: 出口, pinyin: chūkǒu, pl: eksport, kat: import, modul: M5, praca: "2.2", priorytet: wysoki}
  - {id: M5-03, han: 海关, pinyin: hǎiguān, pl: urząd celny, kat: import, modul: M5, praca: "2.2", priorytet: wysoki}
  - {id: M5-04, han: 关税, pinyin: guānshuì, pl: cło, kat: import, modul: M5, praca: "2.2", priorytet: wysoki}
  - {id: M5-05, han: 增值税, pinyin: zēngzhíshuì, pl: podatek VAT, kat: import, modul: M5, praca: "2.2", priorytet: wysoki}
  - {id: M5-06, han: 报关, pinyin: bàoguān, pl: odprawa celna (zgłoszenie celne), kat: import, modul: M5, praca: "2.2", priorytet: wysoki}
  - {id: M5-07, han: 发票, pinyin: fāpiào, pl: faktura, kat: import, modul: M5, praca: "2.2", priorytet: wysoki}
  - {id: M5-08, han: 装箱单, pinyin: zhuāngxiāngdān, pl: specyfikacja pakowania (packing list), kat: import, modul: M5, praca: "2.2", priorytet: sredni}
  - {id: M5-09, han: 提单, pinyin: dīdān, pl: konosament, kat: import, modul: M5, praca: "2.2", priorytet: sredni}
  - {id: M5-10, han: 海运, pinyin: hǎiyùn, pl: transport morski, kat: import, modul: M5, praca: "2.2", priorytet: sredni}
  - {id: M5-11, han: 离岸价, pinyin: lí'àn jià, pl: cena FOB, kat: import, modul: M5, praca: "2.2", priorytet: wysoki}
  - {id: M5-12, han: 到岸价, pinyin: dào'àn jià, pl: cena CIF, kat: import, modul: M5, praca: "2.2", priorytet: wysoki}
  - {id: M5-13, han: 进口商, pinyin: jìnkǒushāng, pl: importer, kat: import, modul: M5, praca: "2.2", priorytet: wysoki}
  - {id: M5-14, han: 安装调试, pinyin: ānzhuāng tiáoshì, pl: montaż i uruchomienie, kat: import, modul: M5, praca: "2.2", priorytet: sredni}
  - {id: M5-15, han: 售后服务, pinyin: shòuhòu fúwù, pl: serwis posprzedażowy, kat: import, modul: M5, praca: "2.4", priorytet: wysoki}
  - {id: M5-16, han: 备件, pinyin: bèijiàn, pl: części zamienne, kat: import, modul: M5, praca: "2.4", priorytet: wysoki}
  - {id: M5-17, han: 保修, pinyin: bǎoxiū, pl: gwarancja, kat: import, modul: M5, praca: "2.4", priorytet: sredni}

  # --- M6: certyfikacja i zgodność ---
  - {id: M6-01, han: 认证, pinyin: rènzhèng, pl: certyfikacja, kat: certyfikacja, modul: M6, praca: "2.3", priorytet: wysoki}
  - {id: M6-02, han: CE认证, pinyin: CE rènzhèng, pl: certyfikacja CE, kat: certyfikacja, modul: M6, praca: "2.3", priorytet: wysoki}
  - {id: M6-03, han: 欧盟, pinyin: Ōuméng, pl: Unia Europejska, kat: certyfikacja, modul: M6, praca: "2.3", priorytet: wysoki}
  - {id: M6-04, han: 机械指令, pinyin: jīxiè zhǐlìng, pl: dyrektywa maszynowa, kat: certyfikacja, modul: M6, praca: "2.3", priorytet: wysoki, uwaga: Dyrektywa 2006/42/WE, zastępowana rozporządzeniem (UE) 2023/1230 stosowanym od 20.01.2027}
  - {id: M6-05, han: 符合性声明, pinyin: fúhéxìng shēngmíng, pl: deklaracja zgodności, kat: certyfikacja, modul: M6, praca: "2.3", priorytet: wysoki}
  - {id: M6-06, han: 技术文件, pinyin: jìshù wénjiàn, pl: dokumentacja techniczna, kat: certyfikacja, modul: M6, praca: "2.3", priorytet: wysoki}
  - {id: M6-07, han: 使用说明书, pinyin: shǐyòng shuōmíngshū, pl: instrukcja obsługi, kat: certyfikacja, modul: M6, praca: "2.3", priorytet: wysoki}
  - {id: M6-08, han: 合格评定, pinyin: hégé píngdìng, pl: ocena zgodności, kat: certyfikacja, modul: M6, praca: "2.3", priorytet: wysoki}
  - {id: M6-09, han: 公告机构, pinyin: gōnggào jīgòu, pl: jednostka notyfikowana, kat: certyfikacja, modul: M6, praca: "2.3", priorytet: sredni}
  - {id: M6-10, han: 授权代表, pinyin: shòuquán dàibiǎo, pl: upoważniony przedstawiciel, kat: certyfikacja, modul: M6, praca: "2.3", priorytet: sredni}
  - {id: M6-11, han: 安全标准, pinyin: ānquán biāozhǔn, pl: norma bezpieczeństwa, kat: certyfikacja, modul: M6, praca: "2.3", priorytet: sredni}
  - {id: M6-12, han: 国家标准, pinyin: guójiā biāozhǔn, pl: norma krajowa (GB), kat: certyfikacja, modul: M6, praca: "2.3", priorytet: sredni}
  - {id: M6-13, han: 3C认证, pinyin: 3C rènzhèng, pl: certyfikat CCC (chiński obowiązkowy), kat: certyfikacja, modul: M6, praca: "2.3", priorytet: niski, uwaga: Dotyczy rynku chińskiego, nie UE}
  - {id: M6-14, han: 质量管理体系, pinyin: zhìliàng guǎnlǐ tǐxì, pl: system zarządzania jakością (np. ISO 9001), kat: certyfikacja, modul: M6, praca: "2.3", priorytet: sredni}
  - {id: M6-15, han: 安全防护, pinyin: ānquán fánghù, pl: zabezpieczenia i osłony bezpieczeństwa, kat: certyfikacja, modul: M6, praca: "2.3", priorytet: sredni}
```

## Zwroty do korespondencji z dostawcą i do oględzin

```yaml
zwroty:
  - {id: Z-01, han: 请提供设备的铭牌照片。, pinyin: Qǐng tígōng shèbèi de míngpái zhàopiàn., pl: Proszę o zdjęcie tabliczki znamionowej urządzenia., modul: M3}
  - {id: Z-02, han: 这台设备的出厂日期是哪一年？, pinyin: Zhè tái shèbèi de chūchǎng rìqī shì nǎ yī nián?, pl: W którym roku wyprodukowano to urządzenie?, modul: M3}
  - {id: Z-03, han: 设备累计运行了多少小时？, pinyin: Shèbèi lěijì yùnxíngle duōshao xiǎoshí?, pl: Ile godzin łącznie przepracowało urządzenie?, modul: M3}
  - {id: Z-04, han: 设备是否经过大修或改造？, pinyin: Shèbèi shìfǒu jīngguò dàxiū huò gǎizào?, pl: Czy urządzenie przeszło remont kapitalny lub modernizację?, modul: M3}
  - {id: Z-05, han: 请提供报价，并说明是离岸价还是到岸价。, pinyin: Qǐng tígōng bàojià, bìng shuōmíng shì lí'àn jià háishi dào'àn jià., pl: Proszę o ofertę i wskazanie, czy cena jest FOB czy CIF., modul: M5}
  - {id: Z-06, han: 请发送装箱单和提单。, pinyin: Qǐng fāsòng zhuāngxiāngdān hé dīdān., pl: Proszę o przesłanie packing listy i konosamentu., modul: M5}
  - {id: Z-07, han: 设备是否有CE认证和符合性声明？, pinyin: Shèbèi shìfǒu yǒu CE rènzhèng hé fúhéxìng shēngmíng?, pl: Czy urządzenie ma certyfikat CE i deklarację zgodności?, modul: M6}
  - {id: Z-08, han: 有没有原厂使用说明书和技术文件？, pinyin: Yǒu méiyǒu yuánchǎng shǐyòng shuōmíngshū hé jìshù wénjiàn?, pl: Czy jest oryginalna instrukcja obsługi i dokumentacja techniczna od producenta?, modul: M6}
  - {id: Z-09, han: 备件能供应多少年？, pinyin: Bèijiàn néng gōngyìng duōshao nián?, pl: Przez ile lat dostępne będą części zamienne?, modul: M5}
  - {id: Z-10, han: 保修期是多长时间？, pinyin: Bǎoxiūqī shì duō cháng shíjiān?, pl: Jak długi jest okres gwarancji?, modul: M5}
```

## Zadania czytania i pisania (poza kartami słówek)

```yaml
zadania:
  - {id: T-01, modul: M3, typ: czytanie, opis: Odczytać z zdjęcia chińskiej tabliczki znamionowej model, producenta, datę produkcji, numer fabryczny i moc znamionową}
  - {id: T-02, modul: M3, typ: czytanie, opis: Przeczytać chińską kartę techniczną obrabiarki CNC i wypisać 8 parametrów istotnych dla wyceny}
  - {id: T-03, modul: M4, typ: wyszukiwanie, opis: Znaleźć w chińskojęzycznych serwisach trzy oferty tej samej klasy maszyny i zapisać cenę, rok i warunki}
  - {id: T-04, modul: M5, typ: pisanie, opis: Napisać krótkie zapytanie ofertowe do dostawcy z pytaniami o rok produkcji, godziny pracy, FOB lub CIF}
  - {id: T-05, modul: M6, typ: czytanie, opis: Odnaleźć w dokumentach dostawcy deklarację zgodności i sprawdzić, czy wymienia rozporządzenie lub dyrektywę maszynową}
  - {id: T-06, modul: M1, typ: czytanie, opis: Przeczytać fragment chińskiej metodyki wyceny maszyn i wypisać stosowane wskaźniki zużycia}
```

## Kolejność nauki

1. **M3 i M1** najpierw: tabliczka znamionowa, parametry i podstawowe terminy wyceny. To najczęściej potrzebne słownictwo (priorytet wysoki).
2. **M5 i M6** przed pisaniem rozdziału 2 pracy: import i certyfikacja.
3. **M4** równolegle z zadaniem T-03, gdy zbierasz dane do rozdziału 2.1.
4. **M2** stopniowo, według grup maszyn z przypadków w rozdziale 3.

## Do weryfikacji

- Wszystkie terminy sprawdzić w słowniku. Szczególnie: 成新率, 资产基础法, 离岸价 i 到岸价 (formy zapisu bywają różne), 公告机构 oraz 授权代表.
- Chińska nazwa stowarzyszenia branżowego i jego strona.
- Status prawny rozporządzenia (UE) 2023/1230 przed pisaniem rozdziału 2.3.

## Poprawki po weryfikacji (wprowadzone w aplikacji)

- M5-09 i Z-06: 提单 czyta się **tídān**, nie dīdān (CC-CEDICT; dī tylko w 提防, 提溜).
- M2-08: 冲床 **chòngchuáng** (CC-CEDICT: 冲 chòng „wykrawać prasą”); w Tajwanie i części słowników spotyka się chōngchuáng.
- M1-05: 重置成本 chóngzhì chéngběn jest poprawne (重 = chóng, „ponownie”).
- M1-09: 资产基础法 to nazwa metody w wycenie przedsiębiorstwa (企业价值评估); dla pojedynczej maszyny stosuje się 成本法.
- M1-11: 成新率 potwierdzony w materiałach CAS: 评估值 = 重置全价 × 成新率.
- M5-11, M5-12: 离岸价 i 到岸价 to nazwy potoczne; oficjalne nazwy Incoterms 2020 to 船上交货 (FOB) i 成本加保险费加运费 (CIF).
- M6-04: rozporządzenie (UE) 2023/1230 = 机械法规; stosuje się od 20.01.2027 (EU-OSHA).
- M6-09, M6-10: 公告机构 i 授权代表 potwierdzone w chińskojęzycznych materiałach BSI, TÜV SÜD i Easecert (欧盟公告机构, 欧盟授权代表).
- M4-07: CMTBA = 中国机床工具工业协会, www.cmtba.org.cn, działa od 1988 r.
