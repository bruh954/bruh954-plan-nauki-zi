# Pobiera zrodla do chinskiego wycenowego do folderu C:\inz (z kropka)
# Uruchom: prawy klik na pliku -> "Uruchom za pomoca programu PowerShell"
# albo w PowerShell:  powershell -ExecutionPolicy Bypass -File .\pobierz-zrodla.ps1
$ErrorActionPreference = 'Continue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$dir = 'C:\in' + [char]0x017C
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
$files = @(
  @('01_CAS_standard_wyceny_maszyn_2017.pdf','https://www.chinaacc.com/upload/html/2017/09/19/wa47fa11f5f42644eaa15fd098f6f52d00.pdf'),
  @('02_CAS_metody_wyceny.pdf','https://www.chinaacc.com/upload/resources/file/2020/02/24/411696.pdf'),
  @('03_CAS_szkolenie_podejscie_kosztowe_2025.pdf','https://www.chinaacc.com/upload/resources/file/2025/07/09/2710670.pdf'),
  @('04_CAS_program_egzaminu.pdf','https://www.chinaacc.com/upload/resources/file/2023/08/01/2174719.pdf'),
  @('05_CAS_typy_wartosci.pdf','https://att.dongao.com/jijiao/pinggu/jzlx.pdf'),
  @('06_Tsinghua_podrecznik_wyceny_1.pdf','https://www.tup.tsinghua.edu.cn/upload/books/yz/113455-01.pdf'),
  @('07_Tsinghua_podrecznik_wyceny_2.pdf','https://www.tup.tsinghua.edu.cn/upload/books/yz/089526-01.pdf'),
  @('08_Zhang_Sun_zuzycie_fizyczne_2009.html','https://opaj.napstic.cn/periodicalArticle/0120100283250183'),
  @('09_SJTU_metody_wyceny_przejec.pdf','https://www.acem.sjtu.edu.cn/ueditor/jsp/upload/20140522/19261400728140529.pdf'),
  @('10_Nankai_metoda_dochodowa.html','https://ibs.nankai.edu.cn/lib/web/student_paperinfo.asp?id=275'),
  @('11_GBT_6477-2008_terminologia_obrabiarek.html','https://www.chinesestandard.net/AMP/English.amp.aspx/GBT6477-2008'),
  @('12_GBT_36484-2018_terminologia_pras.html','https://www.chinesestandard.net/AMP/English.amp.aspx/GBT36484-2018'),
  @('13_GBT_13306-2011_tabliczki.html','https://www.codeofchina.com/standard/GBT13306-2011.html'),
  @('14_TZZB_0546-2018_tokarki_CNC.pdf','https://www.ttbz.org.cn/upload/file/20250701/6388696859325701609378225.pdf'),
  @('15_USST_specyfikacja_centrum_obrobczego.doc','https://www.usst.edu.cn/_upload/article/files/29/b2/b269ad3a4ce09267aef285638a08/3b11c048-ab27-4ebb-8f8a-1b99565f70c5.doc'),
  @('16_HEIDENHAIN_TNC640_zh.pdf','https://www.heidenhain.de/fileadmin/pdf/zh_CN/Prospekte/PR_TNC640_HSCI_GEN3_OEM_ID1303179_zh.pdf'),
  @('17_CMTBA_kontakt.html','https://www.showsbee.com/contact-916.html'),
  @('18_CMTBA_targi.html','https://chinaexhibition.com/china_trade_shows_organizer/156-China_Machine_Tool_and_Tool_Builders_Association_%28CMTBA%29.html'),
  @('19_Hualong_dane_CMTBA_2025.pdf','https://pdf.dfcfw.com/pdf/H3_AP202512021792566844_1.pdf'),
  @('20_Xinhua_przemysl_maszynowy_2025.html','https://www.news.cn/fortune/20260205/529db9589dd14e7e94c2224d029a5d54/c.html'),
  @('21_DHL_Incoterms2020_zh.html','https://www.dhl.com/cn-zh/home/our-divisions/global-forwarding/customer-service/incoterms-2020.html'),
  @('22_UPS_Incoterms2020_zh.html','https://www.ups.com/hk/zh/supplychain/resources/incoterms-2020'),
  @('23_UPS_konosament_zh.html','https://www.ups.com/cn/zh/supplychain/resources/glossary-term/bill-of-lading'),
  @('24_import_uzywanych_maszyn_przepisy.html','https://www.gov.cn/gongbao/content/2017/content_5222947.htm'),
  @('25_RenminRibao_odprawa_uzywanych_maszyn_2024.html','https://paper.people.com.cn/hwbwap/html/2024-04/06/content_26050761.htm'),
  @('26_EU-OSHA_rozporzadzenie_2023-1230.html','https://osha.europa.eu/pl/legislation/directive/regulation-20231230eu-machinery'),
  @('27_HMS_rozporzadzenie_maszynowe_zh.pdf','https://media.hms-networks.com/image/upload/v1715136112/Documents/Whitepapers/HMS_New_EU_Machinery-Regulation_CN.pdf'),
  @('28_BSI_oznakowanie_CE_zh.pdf','https://www.bsigroup.com/globalassets/localfiles/zh-cn/pdf/2021/ce-marking-brochure-v2.3-cn-0421.pdf'),
  @('29_TUV_SUD_bezpieczenstwo_maszyn_zh.html','https://www.tuvsud.com/zh-cn/industries/manufacturing/machinery-safety'),
  @('30_Easecert_upowazniony_przedstawiciel_zh.html','https://easecert.com/zh/pages/eu-authorised-representative-for-ce-marked-products'),
  @('31_przepisy_certyfikat_3C_2022.html','https://www.gov.cn/zhengce/2022-10/08/content_5723510.htm'),
  @('32_CC-CEDICT_MDBG.html','https://www.mdbg.net/chinese/dictionary')
)
$ok = 0; $bad = @()
foreach ($f in $files) {
  $out = Join-Path $dir $f[0]
  try {
    Invoke-WebRequest -Uri $f[1] -OutFile $out -UserAgent $ua -UseBasicParsing -TimeoutSec 90
    Write-Host ('OK    ' + $f[0]) -ForegroundColor Green; $ok++
  } catch {
    Write-Host ('BLAD  ' + $f[0] + '  (' + $_.Exception.Message + ')') -ForegroundColor Red
    $bad += ($f[0] + '  ' + $f[1])
  }
}
try {
  Invoke-WebRequest -Uri 'https://raw.githubusercontent.com/bruh954/bruh954-plan-nauki-zi/main/zrodla-chinski-wycenowy.md' -OutFile (Join-Path $dir '00_lista_zrodel.md') -UseBasicParsing
} catch {}
if ($bad.Count) { $bad | Set-Content -Encoding UTF8 (Join-Path $dir 'nie_pobrane.txt') }
Write-Host ''
Write-Host ("Pobrano $ok z $($files.Count) plikow do $dir")
if ($bad.Count) { Write-Host 'Lista niepobranych (do otwarcia recznie w przegladarce): nie_pobrane.txt' }
Read-Host 'Nacisnij Enter, aby zamknac'
