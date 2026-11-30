import { Lesson } from "@/types/lesson";

type LessonPedagogy = Pick<
  Lesson,
  | "scenario"
  | "plainGuide"
  | "deepDive"
  | "fullDetails"
  | "formulaNotes"
  | "quickStartSteps"
>;

export const lessonPedagogy: Record<string, LessonPedagogy> = {
  "m1-l1": {
    scenario: "Haftalik savdo ro'yxatida rahbar «jami qancha?» deb so'radi.",
    plainGuide:
      "Har katak ustun harfi + qator raqami bilan nomlanadi (masalan, B2). Formula doimo «=» bilan boshlanadi. SUM(B2:B7) — B2 dan B7 gacha bo'lgan barcha sonlarni qo'shadi. Ma'lumot o'zgarganda faqat sonlarni yangilaysiz; jami avtomatik qayta hisoblanadi.",
    deepDive: [
      "B2:B7 degani: B2, B3, … B7 — ikkala chegaradagi kataklar ham kiradi.",
      "B8 bo'sh bo'lsa ham muammo emas: formula natijani o'zi chiqaradi.",
      "Keyingi darslarda SUMIF va Pivot ham «yig'ish» mantiqida ishlaydi.",
    ],
    fullDetails: [
      "Bosqichma-bosqich: B2:B7 ni ko'zdan kechiring → B8 ni tanlang → =SUM(B2:B7) yozing → Enter.",
      "Power BI / SQL da ham «yig'indi» eng ko'p ishlatiladigan metrika — SUM mantiqini yodda tuting.",
      "Xato: B2:B8 deb yozish (sarlavha qatorini qo'shish) — ba'zan natija noto'g'ri chiqadi.",
      "Xato: =SUM B2:B7 ($ belgisiz) — Excel formulani qabul qilmaydi.",
    ],
    formulaNotes: {
      "=SUM(B2:B7)": "B2 va B7 ham kiradi; «B2 dan B7 gacha» degani shu.",
    },
    quickStartSteps: [
      "O'ngdagi jadvalda B8 katakni bosing (ustun B, qator 8).",
      "Formula satriga =SUM(B2:B7) yozing va Enter bosing.",
      "«Javobni tekshirish» tugmasini bosing — natija 630 bo'lishi kerak.",
    ],
  },
  "m1-l2": {
    scenario: "USD narxlar bor, hisobot UZS da kerak; kurs bitta katakda (E2).",
    plainGuide:
      "B2 nisbiy manzil — formulani pastga tortsangiz B3, B4… ga o'zgaradi (har qatorning o'z USD narxi). $E$2 absolyut — har qatorda kurs bir xil qoladi. Shuning uchun =B2*$E$2 yozasiz: narx har qatorda o'zgaradi, kurs — yo'q. E1 faqat «Kurs» yozuvi; hisoblash uchun E2 (12600) ishlatiladi.",
    deepDive: [
      "Agar $ belgisiz *E2 yozsangiz, pastga tortganda kurs ham siljiydi — natija buziladi.",
      "F4 tugmasi: tanlangan manzilni A1 → $A$1 → A$1 aylanishiga o'tkazadi.",
      "Tekshiruv: C2=10×12600=126000; C3=12×12600=151200 bo'lishi kerak.",
    ],
    fullDetails: [
      "Nisbiy (B2) — har qator o'z qiymati; absolyut ($E$2) — bitta katak butun ustunda qotadi.",
      "Moliyaviy modellarda kurs, soliq, foiz stavkasi odatda absolyut reference bilan bog'lanadi.",
      "Fill down: C2 ni tanlang → pastki burchakni C6 gacha torting — 5 formulani qo'lda yozmasdan nusxalaysiz.",
      "Tekshiruvdan oldin: E2 da 12600, E1 da faqat «Kurs» yozuvi ekanini tasdiqlang.",
    ],
    formulaNotes: {
      "=B2*$E$2": "B2 har qatorda o'zgaradi; $E$2 — kurs har joyda bir xil.",
    },
    quickStartSteps: [
      "C2 katakni bosing va =B2*$E$2 yozib Enter bosing.",
      "C2 tanlangan holatda pastki o'ng burchakdagi kichik kvadratni C6 gacha torting.",
      "Agar tortish qiyin bo'lsa: C2 tanlang → Ctrl + D — formula pastga nusxalanadi.",
    ],
  },
  "m1-l3": {
    scenario: "Miqdor va narx bor — jami summani formulada hisoblaysiz.",
    plainGuide:
      "=B2+C2 degani: B2 dagi son + C2 dagi son. D2 ga formulani yozgach, D2 katakning pastki o'ng burchagidagi kichik kvadratni pastga tortsangiz formula keyingi qatorlarga tushadi (D3, D4). Name Box ga D2 deb yozib Enter bosish ham mumkin.",
    deepDive: [
      "Ctrl+Arrow — jadval chegarasigacha tez tanlash (katta ro'yxatda foydali).",
      "Ctrl+1 — format (pul, foiz, sana) — keyingi modullarda kerak bo'ladi.",
    ],
    fullDetails: [
      "Oddiy arifmetika (=B2+C2) keyinchalik IF ichidagi shartlarga aylanadi — asosini mustahkamlang.",
      "Name Box: chap yuqoridagi katak — D2 deb yozib Enter = to'g'ridan-to'g'ri D2 ga o'tish.",
      "Formulani ko'paytirishning 2 yo'li: (1) fill handle bilan pastga tortish, (2) Ctrl + D.",
      "Ctrl+Z bir necha marta — xatoni tuzatishning eng xavfsiz yo'li; jadvalni qayta ochish shart emas.",
    ],
    formulaNotes: {
      "=B2+C2": "Ikki katakni qo'shish; keyinroq =B2-B2, =B2*C2 ham xuddi shu prinsip.",
    },
    quickStartSteps: [
      "D2 katakni bosing va =B2+C2 yozib Enter bosing.",
      "D2 tanlangan bo'lsa, pastki o'ng burchakdagi kvadratni D4 gacha pastga torting.",
      "«Javobni tekshirish» bosing — D2, D3, D4 hammasi to'g'ri bo'lishi kerak.",
    ],
  },
  "m2-l1": {
    scenario: "Kunlik savdo bor — menejer «jami» va «o'rtacha» so'raydi.",
    plainGuide:
      "SUM — barcha sonlarni qo'shadi (jami savdo). AVERAGE — yig'indini qatorlar soniga bo'ladi (o'rtacha kun). B7 — «Jami» qatori, B8 — «O'rtacha» qatori; ikkalasi ham Savdo ustunida (B ustuni).",
    deepDive: [
      "AVERAGE avtomatik bo'sh kataklarni hisobga olmaydi (faqat raqamlar).",
      "Alt + = — tez SUM taklifi (Excel interfeysida).",
      "Diapazon B2:B6 — faqat hafta kunlari; B7 va B8 ni diapazonga qo'shmang.",
    ],
    fullDetails: [
      "Har bir natija o'z qatorida: jami va o'rtacha alohida — haqiqiy hisobotlar ham shunday tuziladi.",
      "Dashboardda: jami — «qancha sotdik?», o'rtacha — «kunlik odatiy daraja qanday?»",
      "BI da: jami = KPI, o'rtacha = trendni sezish uchun.",
    ],
    formulaNotes: {
      "=SUM(B2:B6)": "B7 — «Jami» qatoridagi savdo yig'indisi.",
      "=AVERAGE(B2:B6)": "B8 — «O'rtacha» qatoridagi kunlik o'rtacha savdo.",
    },
    quickStartSteps: [
      "B7 ga =SUM(B2:B6) yozing (jami savdo).",
      "B8 ga =AVERAGE(B2:B6) yozing (o'rtacha savdo).",
      "Ikkala natijani tekshirib «Javobni tekshirish» tugmasini bosing.",
    ],
  },
  "m2-l2": {
    scenario: "5 ta mahsulot savdosi — eng kam, eng ko'p va qatorlar soni kerak.",
    plainGuide:
      "MIN — eng kichik son. MAX — eng katta. COUNT — faqat raqamli kataklar soni. COUNTA — bo'sh bo'lmagan har qanday katak (matn ham). C2–F2 — har bir ustun sarlavhasi ostida o'z formulasi.",
    deepDive: [
      "COUNTA(A2:A6) — A ustunida nechta to'ldirilgan qator bor (mahsulot nomi).",
      "COUNT(B2:B6) — savdo ustunida nechta raqam bor (odatda 5).",
      "Outlier: MAX juda katta bo'lsa — shu qatorni alohida tekshiring.",
    ],
    fullDetails: [
      "C2–F2: Min, Max, COUNT, COUNTA ustunlari ostida — har biri alohida formula.",
      "COUNT vs COUNTA: biri faqat raqam, biri matn ham sanaydi — import tekshiruvida muhim.",
      "Anomaliya tahlili: MAX ancha katta bo'lsa — shu qatorni filter bilan ajrating va sababini izlang.",
    ],
    quickStartSteps: [
      "C2 ga =MIN(B2:B6), D2 ga =MAX(B2:B6) yozing.",
      "E2 ga =COUNT(B2:B6), F2 ga =COUNTA(A2:A6) yozing.",
      "Har bir ustun sarlavhasi ostidagi katakka yozganingizni tekshiring.",
    ],
  },
  "m2-l3": {
    scenario: "Soliq 12% bitta katakda (F2) — 100 qatorni qo'lda o'zgartirmaysiz.",
    plainGuide:
      "=C2*(1+$F$2) — C2 narx, F2 soliq stavkasi (0.12). «1» bu to'liq narx (100%): C2*1 + C2*$F$2 = narx + soliq. $F$2 absolyut — pastga nusxalanganda ham F2, faqat C2, C3… o'zgaradi.",
    deepDive: [
      "Nega +1: 0.12 faqat soliq ulushi; 1+0.12=1.12 — narxning 112% i (asosiy narx + 12% soliq).",
      "F4 bilan F2 ni $F$2 qiling — aks holda D3 da noto'g'ri katakka ishora qiladi.",
      "Ctrl+D — yuqoridagi formulani tanlangan qatorlarga nusxalash.",
    ],
    fullDetails: [
      "1+$F$2 = 1.12 (12% soliq qo'shilganda) — foizni qo'lda 1.12 deb yozmasdan katakka bog'lang.",
      "Xuddi shu natija: =C2+C2*$F$2 — lekin (1+$F$2) qisqaroq va stavka o'zgarganda ham ishlaydi.",
      "100 qatorli narx ro'yxatida F2 ni o'zgartirsangiz — barcha qatorlar avtomatik yangilanadi.",
      "Ctrl+D: D2 formulasi tanlangan D3:D100 ga bir xil nusxalanadi (absolyut reference saqlanadi).",
    ],
    formulaNotes: {
      "=C2*(1+$F$2)":
        "C2 narx; F2=0.12. 1 — asl narx (100%), +$F$2 — soliq qo'shimchasi. Natija: narx + 12% soliq.",
    },
    quickStartSteps: [
      "D2 ga =C2*(1+$F$2) yozing (F2 soliq stavkasi).",
      "D2 ni tanlab pastki burchakdan pastga torting yoki Ctrl + D bosing.",
      "«Javobni tekshirish» bilan barcha qatorlarni tekshiring.",
    ],
  },
  "m3-l1": {
    scenario: "CRM dan kelgan ismlar: ortiqcha bo'shliq, aralash harflar.",
    plainGuide:
      "TRIM — boshidagi, oxiridagi va ortadagi ortiqcha bo'shliqlarni olib tashlaydi. PROPER — har so'zning birinchi harfini katta qiladi. =PROPER(TRIM(A2)) — avval tozalash, keyin format: ichma-ich yoziladi.",
    deepDive: [
      "« Ali » va «ali» tizim uchun turli odam — merge oldidan tozalash shart.",
      "B2 da natija: «Ali Valiyev» ko'rinishi kerak (misol bo'yicha).",
    ],
    fullDetails: [
      "ETL pipeline: import → TRIM/PROPER → keyingi qadam (merge, VLOOKUP) — tartib muhim.",
      "Power Query da ham «Trim» va «Capitalize Each Word» mavjud — Excel formulasi bilan bir xil maqsad.",
      "Ichma-ich: avval TRIM (bo'shliq), keyin PROPER (harf) — tartibni almashtirmang.",
    ],
    formulaNotes: {
      "=PROPER(TRIM(A2))": "Tashqi funksiya PROPER, ichki TRIM — avval tozalash, keyin format.",
    },
    quickStartSteps: [
      "B2 katakni bosing va =PROPER(TRIM(A2)) yozing.",
      "Enter bosing — tozalangan ism chiqishi kerak.",
      "«Javobni tekshirish» tugmasini bosing.",
    ],
  },
  "m3-l2": {
    scenario: "Email ba'zi katta, ba'zi kichik harfda — tizim chalkashadi.",
    plainGuide:
      "LOWER — hamma harfni kichik (email uchun). UPPER — hamma harfni katta (kategoriya uchun). C2 va D2 — ikkala formula alohida. Bo'sh qatorlar keyingi darsda COUNTBLANK bilan sanaladi.",
    deepDive: [
      "Email: ali@mail.com — bitta standart; aks holda takroriy hisoblar chiqadi.",
      "Kategoriya: RETAIL — filter va hisobotda bir xil ko'rinish.",
    ],
    fullDetails: [
      "CRM/email tizimlarida LOWER — dublikat va login xatolarini kamaytiradi.",
      "UPPER — kategoriya kodlari (RETAIL, WHOLESALE) uchun; filter bir xil ishlaydi.",
      "C2 va D2 alohida — ikkala ustun ham tozalangan bo'lishi kerak.",
    ],
    quickStartSteps: [
      "C2 ga =LOWER(A2) yozing (email kichik harf).",
      "D2 ga =UPPER(B2) yozing (kategoriya katta harf).",
      "Ikkala formulani yozgach «Javobni tekshirish» bosing.",
    ],
  },
  "m3-l3": {
    scenario: "Importda ba'zi email kataklari bo'sh — nechtasi ekanini bilish kerak.",
    plainGuide:
      "COUNTBLANK(B2:B7) — faqat bo'sh kataklar sonini qaytaradi. 0 bo'lsa — hammasi to'ldirilgan. Katta son bo'lsa — qaysi qatorlarni to'ldirish yoki o'chirish kerakligini rejalashtirasiz.",
    deepDive: [
      "Bo'sh ≠ nol: nol raqam, bo'sh katak — boshqa narsa.",
      "Hisobot ishonchi: to'ldirilgan qatorlar ulushi muhim.",
    ],
    fullDetails: [
      "Data quality KPI: COUNTBLANK / qatorlar soni = «to'ldirilmagan ulush».",
      "Importdan keyin: 0 bo'lsa yaxshi; 10+ bo'lsa — qaysi qatorlarni to'ldirish rejasini tuzing.",
      "BI da bo'sh qiymatlar diagramma va o'rtachani noto'g'ri ko'rsatishi mumkin.",
    ],
    formulaNotes: {
      "=COUNTBLANK(B2:B7)": "Faqat haqiqiy bo'sh kataklar; 0 raqam emas.",
    },
    quickStartSteps: [
      "C2 katakni bosing va =COUNTBLANK(B2:B7) yozing.",
      "Enter bosing — bo'sh email soni chiqadi.",
      "«Javobni tekshirish» tugmasini bosing.",
    ],
  },
  "m3-l4": {
    scenario: "Bir xil buyurtma ID ikki marta — savdo ikki barobar hisoblanishi mumkin.",
    plainGuide:
      "=COUNTIF(A$2:A$7,A2) — A2 dagi ID butun ro'yxatda necha marta takrorlanganini sanaydi. Natija 1 — normal. 2 yoki undan ko'p — dublikat. $A$2:A$7 absolyut: formulani pastga tortsangiz diapazon siljimaydi.",
    deepDive: [
      "Keyin Excel: Ma'lumotlar → Takrorlarni olib tashlash (Remove Duplicates).",
      "Dublikat KPI ni sun'iy oshiradi — tozalashdan oldin tekshiring.",
    ],
    fullDetails: [
      "COUNTIF > 1 bo'lgan qatorlarni filter qiling — qaysi ID takrorlanganini ko'rasiz.",
      "Remove Duplicates dan oldin: nusxa (backup) saqlang yoki faqat kerakli ustunlarni tanlang.",
      "SQL: GROUP BY + HAVING COUNT(*) > 1 — xuddi shu mantiq, boshqa til.",
    ],
    formulaNotes: {
      "=COUNTIF(A$2:A$7,A2)": "A2 dagi qiymat butun A$2:A$7 da necha marta — 1=normal, 2+=dublikat.",
    },
    quickStartSteps: [
      "C2 ga =COUNTIF(A$2:A$7,A2) yozing.",
      "Enter bosing — 1 dan katta bo'lsa dublikat bor.",
      "Formulani pastga tortib boshqa qatorlarni ham tekshiring.",
    ],
  },
  "m4-l1": {
    scenario: "1000 qatorli jadval — ID=103 uchun status kerak, qo'lda qidirmaysiz.",
    plainGuide:
      "VLOOKUP(F2,A2:C6,3,FALSE) — F2 dagi ID ni A ustunda qidiradi, topilsa 3-ustundan (C) javob oladi. FALSE — aniq moslik (103=103). Kalit ustun doim chapda bo'lishi kerak.",
    deepDive: [
      "#N/A — ID topilmadi: yozuv xato yoki jadvalda yo'q.",
      "3-raqam — A=1, B=2, C=3 (qaysi ustundan olish).",
      "SQL dagi JOIN ga o'xshash, lekin bitta formula.",
    ],
    fullDetails: [
      "Kalit ustun (ID) doim chapda — VLOOKUP shu cheklovga ega; keyingi darsda XLOOKUP yechadi.",
      "FALSE (0) — aniq moslik; TRUE taxminiy qidiruv (boshqa darslar uchun).",
      "Power BI: RELATED yoki merge — ma'lumotni bog'lashning vizual ekvivalenti.",
    ],
    formulaNotes: {
      "=VLOOKUP(F2,A2:C6,3,FALSE)": "F2 qidiruv; A2:C6 jadval; 3=C ustuni; FALSE=aniq mos.",
    },
    quickStartSteps: [
      "G2 katakni bosing — F2 dagi ID bo'yicha qidirasiz.",
      "=VLOOKUP(F2,A2:C6,3,FALSE) yozib Enter bosing.",
      "«Javobni tekshirish» tugmasini bosing.",
    ],
  },
  "m4-l2": {
    scenario: "Oylar ustunda, «Fakt» qatorida — Mart oyi faktisi qayerda?",
    plainGuide:
      "HLOOKUP gorizontal qidiradi (VLOOKUP vertikal). =HLOOKUP(F2,A1:E3,3,FALSE) — F2 dagi oy nomini birinchi qatorda qidiradi, 3-qatordan (Fakt) qiymatni oladi.",
    deepDive: [
      "VLOOKUP bu jadvalda ishlamaydi — sarlavhalar yuqorida.",
      "Row index 3 — «Fakt» qatori (A=1, B=2, C=3 hisobida).",
    ],
    fullDetails: [
      "KPI jadvali: oylar ustunda, ko'rsatkichlar qatorida — HLOOKUP aynan shu tuzilma uchun.",
      "Row index: qaysi qatordan qiymat olish (1=sarlavha, 2=Reja, 3=Fakt).",
      "Agar jadval aylantirilsa (transpose) — VLOOKUP ishlashi mumkin, lekin tuzilishni bilish kerak.",
    ],
    quickStartSteps: [
      "G2 katakni bosing — F2 dagi oy nomi bo'yicha qidiruv.",
      "=HLOOKUP(F2,A1:E3,3,FALSE) yozib Enter bosing.",
      "«Javobni tekshirish» tugmasini bosing.",
    ],
  },
  "m4-l3": {
    scenario: "Zamonaviy Excel: VLOOKUP cheklovisiz qidiruv.",
    plainGuide:
      "=XLOOKUP(F2,A2:A6,C2:C6) — F2 ni A da qidiradi, topilgan qatordan C dagi qiymatni qaytaradi. Ustun tartibi muhim emas (VLOOKUP dan farqi). Excel 365 / yangi versiyalarda mavjud.",
    deepDive: [
      "Eski Excelda XLOOKUP bo'lmasa — VLOOKUP yoki INDEX+MATCH.",
      "Aniq moslik odatda standart; #N/A — topilmadi.",
    ],
    fullDetails: [
      "XLOOKUP: qidiruv ustuni va natija ustuni alohida — VLOOKUP «ustun raqami» muammosini yo'q qiladi.",
      "Excel 365 / 2021+ da mavjud; eski versiyada INDEX+MATCH ishlating.",
      "BI: ikki jadvalni ID bo'yicha merge — XLOOKUP bitta qatorda shu bog'lanish.",
    ],
    quickStartSteps: [
      "G2 katakni bosing.",
      "=XLOOKUP(F2,A2:A6,C2:C6) yozib Enter bosing.",
      "«Javobni tekshirish» tugmasini bosing.",
    ],
  },
  "m4-l4": {
    scenario: "Katta jadval — VLOOKUP sekin yoki ustun qo'shilganda sinadi.",
    plainGuide:
      "MATCH(F2,A2:A6,0) — F2 qaysi qatorda ekanini topadi (0 = aniq). INDEX(C2:C6, …) — shu qatordan C ustunidagi qiymat. Birlashtirganda: =INDEX(C2:C6,MATCH(F2,A2:A6,0)).",
    deepDive: [
      "Professional lookup — ustun qo'shilsa ham ishlaydi.",
      "VLOOKUP «ustun raqami» ni qo'lda sanashni talab qiladi — xato ko'p.",
    ],
    fullDetails: [
      "MATCH(...,0) — 0 = aniq moslik; 1 va -1 boshqa tartibli qidiruv uchun.",
      "INDEX + MATCH = VLOOKUP dan mustaqil; ustun qo'shilsa ham formula buzilmaydi.",
      "Katta modellarda INDEX+MATCH professional standart hisoblanadi.",
    ],
    formulaNotes: {
      "=INDEX(C2:C6,MATCH(F2,A2:A6,0))": "MATCH qatorni topadi, INDEX shu qatordan C qiymatini oladi.",
    },
    quickStartSteps: [
      "G2 katakni bosing.",
      "=INDEX(C2:C6,MATCH(F2,A2:A6,0)) yozib Enter bosing.",
      "«Javobni tekshirish» tugmasini bosing.",
    ],
  },
  "m5-l1": {
    scenario: "Savdo 100 dan yuqori — «Yuqori», aks holda «Past».",
    plainGuide:
      '=IF(B2>100,"Yuqori","Past") — shart rost bo\'lsa birinchi matn, yolg\'on bo\'lsa ikkinchi. B2>100 — solishtirish. Matn tirnoq ichida.',
    deepDive: [
      "Chegara (100) o'zgarishi mumkin — shartni biznes qoidasiga moslang.",
      "Python: if / numpy.where — xuddi shu mantiq.",
    ],
    fullDetails: [
      "IF tuzilishi: IF(shart, rost_bo'lsa, yolg'on_bo'lsa) — uch qism, vergul bilan ajratiladi.",
      "Segmentatsiya: savdoni «Yuqori/Past» ga bo'lish — keyingi SUMIF va diagrammalar uchun asos.",
      "DAX / Power BI: IF jadval funksiyasiga o'xshash CALCULATE shartlari bilan ishlatiladi.",
    ],
    quickStartSteps: [
      "C2 katakni bosing.",
      '=IF(B2>100,"Yuqori","Past") yozib Enter bosing.',
      "«Javobni tekshirish» tugmasini bosing.",
    ],
  },
  "m5-l2": {
    scenario: "Bonus faqat Retail VA savdo 500 dan katta bo'lganda.",
    plainGuide:
      'AND(B2="Retail",C2>500) — ikkala shart ham rost bo\'lishi kerak. IF(...,"Bonus","Yo\'q") — natija matn. Bitta shart yetmaydi.',
    deepDive: [
      "OR — kamida bitta shart rost (boshqa qoidalar uchun).",
      "Matn shartida tirnoq: \"Retail\" — katta-kichik mos kelishi kerak.",
    ],
    fullDetails: [
      "AND: barcha shartlar rost bo'lishi kerak; bittasi yolg'on — butun natija «Yo'q».",
      "Bonus qoidalari odatda AND bilan — segment VA minimal savdo.",
      "Matnni oldindan UPPER/PROPER bilan standartlashtirsangiz — IF shartlari ishonchliroq.",
    ],
    quickStartSteps: [
      "C2 katakni bosing.",
      'Formulani yozing: =IF(AND(B2="Retail",C2>500),"Bonus","Yo\'q").',
      "Enter va «Javobni tekshirish» tugmasi.",
    ],
  },
  "m5-l3": {
    scenario: "Uch daraja: A (≥1000), B (≥500), qolgani C.",
    plainGuide:
      'Ichma-ich IF: avval eng yuqori chegarani tekshiring. =IF(B2>=1000,"A",IF(B2>=500,"B","C")). Agar tartib noto\'g\'ri bo\'lsa — hamma «A» chiqishi mumkin.',
    deepDive: [
      "Excel 365: IFS(B2>=1000,\"A\",B2>=500,\"B\",TRUE,\"C\") — o'qish osonroq.",
      "ABC tahlil — biznesda tez-tez uchraydi.",
    ],
    fullDetails: [
      "Ichma-ich IF: eng yuqori chegaradan boshlang (1000 → 500 → qolgani).",
      "ABC tahlil: A — eng qimmat segment, C — kichik; ombor va marketingda qo'llanadi.",
      "IFS funksiyasi (Excel 365) bir xil mantiqni qavssiz yozishga yordam beradi.",
    ],
    quickStartSteps: [
      "C2 katakni bosing.",
      '=IF(B2>=1000,"A",IF(B2>=500,"B","C")) yozing.',
      "Enter va «Javobni tekshirish» tugmasi.",
    ],
  },
  "m5-l4": {
    scenario: "«Retail jami savdo qancha?» — Pivot ochmasdan.",
    plainGuide:
      '=SUMIF(A2:A6,"Retail",B2:B6) — A ustunida «Retail» yozilgan qatorlarning B savdosini yig\'adi. Segment bo\'yicha jami — Pivot mantiqining sodda ko\'rinishi.',
    deepDive: [
      "Kriteriya ustuni va yig'iladigan ustun turlicha bo'lishi mumkin.",
      "SQL: WHERE segment='Retail' SUM(sales) ga o'xshash.",
    ],
    fullDetails: [
      "SUMIF = shartli yig'indi; Pivot jadvalning sodda ko'rinishi.",
      "Kriteriya «Retail» — matn; tirnoq ichida, aniq yozilgan bo'lishi kerak.",
      "Power BI: CALCULATE(SUM(sales), segment=\"Retail\") — xuddi shu biznes savol.",
    ],
    quickStartSteps: [
      "D2 katakni bosing.",
      '=SUMIF(A2:A6,"Retail",B2:B6) yozing.',
      "Enter va «Javobni tekshirish» tugmasi.",
    ],
  },
  "m5-l5": {
    scenario: "«Retail necha marta uchragan?» — diagrammadan oldin raqam.",
    plainGuide:
      "=COUNTIF(A2:A6,\"Retail\") — A da «Retail» necha marta yozilgan. Diagramma chizishdan oldin son to'g'riligini tekshiring.",
    deepDive: [
      "COUNTIF ≠ SUMIF: biri sanaydi, biri yig'adi.",
      "Noto'g'ri metrika — chalg'ituvchi grafik.",
    ],
    fullDetails: [
      "COUNTIF — nechta marta; SUMIF — qancha summa — diagramma oldidan to'g'ri metrikani tanlang.",
      "Retail 3 marta va jami 5000 — COUNTIF=3, SUMIF=5000; ikkalasi ham kerak bo'lishi mumkin.",
      "Keyingi qadam: Pivot Table — bir nechta segmentni bir vaqtda tahlil qilish.",
    ],
    quickStartSteps: [
      "D2 katakni bosing.",
      '=COUNTIF(A2:A6,"Retail") yozing.',
      "Enter va «Javobni tekshirish» tugmasi.",
    ],
  },
};

export function enrichLesson<T extends { id: string }>(
  lesson: T,
): T & LessonPedagogy {
  const pedagogy = lessonPedagogy[lesson.id];

  if (!pedagogy) {
    return {
      ...lesson,
      scenario: "",
      plainGuide: "",
      deepDive: [],
      fullDetails: [],
      quickStartSteps: [],
    };
  }

  return { ...lesson, ...pedagogy };
}
