#!/usr/bin/env python3
"""Wstawia dane z plan-nauki-ps.md i fiszki-ps.md do web/index.html
i kopiuje stronę do app/src/main/assets/index.html.

Uruchom z katalogu repozytorium:  python3 narzedzia/buduj.py
Skrypt przerywa pracę, jeśli dane są niespójne (zły id, brak zależności,
cykl w zależnościach, za mało fiszek w przedmiocie).
"""
import json, re, sys, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PLAN = ROOT / 'plan-nauki-ps.md'
FISZ = ROOT / 'fiszki-ps.md'
HTML = ROOT / 'web' / 'index.html'
APK = ROOT / 'app' / 'src' / 'main' / 'assets' / 'index.html'

TERMS = ['Z1', 'L1']
ETAPY = ['E1', 'E2']
POZ = ['podstawy', 'studia', 'praktyka']
PRI = ['wysoki', 'sredni', 'niski']
bledy = []


def tabele(text):
    """Zwraca listę (nagłówek sekcji, wiersze jako dict) dla każdej tabeli."""
    out, sec, rows, head = [], '', None, None
    for line in text.splitlines() + ['']:
        if line.startswith('#'):
            sec = line.lstrip('#').strip()
        if line.startswith('|'):
            cells = [c.strip() for c in line.strip().strip('|').split('|')]
            if head is None:
                head, rows = cells, []
            elif set(''.join(cells)) <= set('-: '):
                continue
            else:
                rows.append(dict(zip(head, cells)))
        elif head is not None:
            out.append((sec, rows))
            head = None
    return out


def main():
    plan = tabele(PLAN.read_text(encoding='utf-8'))
    przedmioty, tematy = [], []
    for sec, rows in plan:
        if rows and 'skrot' in rows[0]:
            for r in rows:
                przedmioty.append({
                    's': r['skrot'], 'n': r['przedmiot'], 't': r['termin'],
                    'ef': r['efekty'], 'pod': r['podstawa']})
        elif rows and 'umiec' in rows[0]:
            skrot = sec.split('·')[0].strip()
            for r in rows:
                dep = [d.strip() for d in r['zalezy_od'].split(',') if d.strip()]
                tematy.append([r['id'], skrot, r['etap'], r['termin'], r['temat'],
                               r['poziom'], r['priorytet'], r['umiec'], dep])
    sk = {p['s'] for p in przedmioty}
    ids = [t[0] for t in tematy]
    if len(set(ids)) != len(ids):
        bledy.append('powtórzone id tematów: ' + str({i for i in ids if ids.count(i) > 1}))
    for t in tematy:
        i, s, et, te, _, po, pr, um, dep = t
        if s not in sk: bledy.append(f'{i}: nieznany przedmiot {s}')
        if not i.startswith(s + '-'): bledy.append(f'{i}: id nie pasuje do przedmiotu {s}')
        if et not in ETAPY: bledy.append(f'{i}: zły etap {et}')
        if te not in TERMS: bledy.append(f'{i}: zły termin {te}')
        if po not in POZ: bledy.append(f'{i}: zły poziom {po}')
        if pr not in PRI: bledy.append(f'{i}: zły priorytet {pr}')
        if not um: bledy.append(f'{i}: brak „umiec”')
        for d in dep:
            if d not in ids: bledy.append(f'{i}: zależność {d} nie istnieje')
    # cykle i zależności „w przyszłość”
    byid = {t[0]: t for t in tematy}
    stan = {}
    def odwiedz(i, droga):
        if stan.get(i) == 1: bledy.append('cykl: ' + ' → '.join(droga + [i])); return
        if stan.get(i) == 2: return
        stan[i] = 1
        for d in byid[i][8]:
            if d in byid: odwiedz(d, droga + [i])
        stan[i] = 2
    for i in ids: odwiedz(i, [])
    for t in tematy:
        for d in t[8]:
            if d in byid and TERMS.index(byid[d][3]) > TERMS.index(t[3]):
                bledy.append(f'{t[0]} ({t[3]}) zależy od późniejszego {d} ({byid[d][3]})')
    for p in przedmioty:
        if p['t'] not in TERMS: bledy.append(f'{p["s"]}: zły termin {p["t"]}')
        if not any(t[1] == p['s'] for t in tematy): bledy.append(f'{p["s"]}: brak tematów')
    for t in tematy:
        pt = next((p['t'] for p in przedmioty if p['s'] == t[1]), None)
        if pt and pt != t[3]: bledy.append(f'{t[0]}: termin tematu {t[3]} inny niż przedmiotu {pt}')

    fisz = []
    for sec, rows in tabele(FISZ.read_text(encoding='utf-8')):
        for r in rows:
            fisz.append([r['id'], r['temat'], r['pojecie'], r['definicja']])
    fids = [f[0] for f in fisz]
    if len(set(fids)) != len(fids):
        bledy.append('powtórzone id fiszek: ' + str({i for i in fids if fids.count(i) > 1}))
    for f in fisz:
        if f[1] not in ids: bledy.append(f'{f[0]}: temat {f[1]} nie istnieje')
        if not f[0].startswith(f[1].split('-')[0] + '-F'): bledy.append(f'{f[0]}: id nie pasuje do tematu {f[1]}')
    for p in przedmioty:
        n = sum(1 for f in fisz if f[1].split('-')[0] == p['s'])
        if n < 5: bledy.append(f'{p["s"]}: tylko {n} fiszek (potrzeba co najmniej 5 na pytania ABCDE)')
    for s in sk:
        pj = [f[2] for f in fisz if f[1].split('-')[0] == s]
        if len(set(pj)) != len(pj): bledy.append(f'{s}: powtórzone pojęcia w fiszkach')

    if bledy:
        print('Błędy w danych:'); [print(' -', b) for b in bledy]; sys.exit(1)

    dane = {'P': przedmioty, 'T': tematy, 'F': fisz}
    js = json.dumps(dane, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    html = HTML.read_text(encoding='utf-8')
    nowy, n = re.subn(r'(<script type="application/json" id="dane" data-o>).*?(</script>)',
                      lambda m: m.group(1) + js + m.group(2), html, count=1, flags=re.S)
    if n != 1: print('Nie znalazłem <script id="dane"> w index.html'); sys.exit(1)
    HTML.write_text(nowy, encoding='utf-8')
    APK.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(HTML, APK)
    print(f'OK: {len(przedmioty)} przedmiotów, {len(tematy)} tematów, {len(fisz)} fiszek; '
          f'index.html skopiowany do {APK.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
