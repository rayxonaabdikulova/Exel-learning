import { Lesson } from "@/types/lesson";

export const module5Lessons: Lesson[] = [
  {
    id: "m5-l1",
    moduleId: "module-5",
    title: "IF funksiyasi bilan segmentlash",
    difficulty: "Ortacha",
    objective:
      "Savdo hajmiga qarab mahsulotlarni 'Yuqori' yoki 'Past' deb tasniflash.",
    theory: [
      "IF(shart, rost_bo'lsa, yolg'on_bo'lsa) — shart to'g'ri bo'lsa birinchi natija, aks holda ikkinchi.",
      "Shart: B2>100 kabi solishtirish; natija matn bo'lsa tirnoq ichida.",
    ],
    formulas: ['=IF(B2>100,"Yuqori","Past")'],
    shortcuts: [
      "Ctrl + Shift + Down — oxirgi qiymatgacha tanlash",
      "Alt + H + O + I (AutoFit) — ustun kengligini moslash",
    ],
    tasks: [
      "B ustunda mahsulot savdo hajmlari berilgan.",
      "C2 katakka IF formulasi yozing: savdo 100 dan katta bo'lsa 'Yuqori', aks holda 'Past'.",
      "Formulani C6 gacha nusxalang.",
    ],
    checkHint: 'C2 katakka \'=IF(B2>100,"Yuqori","Past")\' yozing.',
    mockSheet: {
      name: "M5_IF",
      matrix: [
        ["Mahsulot", "Savdo", "Segment"],
        ["Telefon", 120, null],
        ["Noutbuk", 85, null],
        ["Monitor", 150, null],
        ["Planshet", 95, null],
        ["Klaviatura", 110, null],
      ],
    },
    validation: {
      type: "formula",
      targetCell: { row: 1, col: 2 },
      expectedFormula: '=IF(B2>100,"Yuqori","Past")',
      successMessage: "Zo'r! IF funksiyasi bilan segmentlash muvaffaqiyatli bajarildi.",
      failMessage: 'C2 katakka \'=IF(B2>100,"Yuqori","Past")\' formulani yozing.',
    },
  },
  {
    id: "m5-l2",
    moduleId: "module-5",
    title: "AND va OR bilan murakkab shartlar",
    difficulty: "Ortacha",
    objective:
      "Bir nechta shartni birlashtirib, bonus berish qoidasini formulada ifodalash.",
    theory: [
      "AND barcha shartlar rost bo'lganda TRUE qaytaradi.",
      "OR kamida bitta shart rost bo'lganda TRUE qaytaradi.",
      "IF bilan birga ishlatilganda murakkab biznes qoidalari hosil bo'ladi.",
    ],
    formulas: ['=IF(AND(B2="Retail",C2>500),"Bonus","Yo\'q")'],
    shortcuts: ["Ctrl + Shift + F (Find)", "Ctrl + H (Replace)"],
    tasks: [
      "B ustunda segment, C ustunda savdo miqdori berilgan.",
      "D2 katakka AND funksiyasi bilan shart yozing: Retail VA savdo > 500 bo'lsa 'Bonus'.",
      "Formulani pastga nusxalang.",
    ],
    checkHint: 'D2 katakka \'=IF(AND(B2="Retail",C2>500),"Bonus","Yo\'q")\' yozing.',
    mockSheet: {
      name: "M5_AND_OR",
      matrix: [
        ["Mijoz", "Segment", "Savdo", "Bonus"],
        ["Ali Market", "Retail", 620, null],
        ["Noza Trade", "B2B", 800, null],
        ["Sardor Shop", "Retail", 480, null],
        ["Diyora Store", "Retail", 710, null],
        ["Bekzod LLC", "Online", 550, null],
      ],
    },
    validation: {
      type: "formula",
      targetCell: { row: 1, col: 3 },
      expectedFormula: '=IF(AND(B2="Retail",C2>500),"Bonus","Yo\'q")',
      successMessage:
        "Ajoyib! AND funksiyasi bilan murakkab shart to'g'ri modellashtirildi.",
      failMessage:
        'D2 katakka \'=IF(AND(B2="Retail",C2>500),"Bonus","Yo\'q")\' formulani yozing.',
    },
  },
  {
    id: "m5-l3",
    moduleId: "module-5",
    title: "Nested IF — ko'p darajali tasniflash",
    difficulty: "Ilgor",
    objective:
      "Savdo hajmiga qarab uch darajali reyting tizimini yaratish (A/B/C).",
    theory: [
      "Nested IF bir IF ichida yana IF ishlatish demakdir.",
      "Ko'p shartli tasniflash BI dashboardlarida tez-tez kerak bo'ladi.",
      "Murakkab qoidalarda IFS (Excel 365) yoki CASE (SQL) alternativlari ham mavjud.",
    ],
    formulas: ['=IF(B2>=1000,"A",IF(B2>=500,"B","C"))'],
    shortcuts: ["Alt + A + M (Remove Duplicates)", "Ctrl + T (Table)"],
    tasks: [
      "B ustunda oylik savdo hajmlari berilgan.",
      "C2 katakka nested IF yozing: >=1000 → A, >=500 → B, qolgani → C.",
      "Formulani C6 gacha nusxalang.",
    ],
    checkHint: 'C2 katakka \'=IF(B2>=1000,"A",IF(B2>=500,"B","C"))\' yozing.',
    mockSheet: {
      name: "M5_NestedIF",
      matrix: [
        ["Mijoz", "Oylik savdo", "Reyting"],
        ["Ali Corp", 1200, null],
        ["Noza LLC", 780, null],
        ["Sardor", 450, null],
        ["Diyora", 1500, null],
        ["Bekzod", 320, null],
      ],
    },
    validation: {
      type: "formula",
      targetCell: { row: 1, col: 2 },
      expectedFormula: '=IF(B2>=1000,"A",IF(B2>=500,"B","C"))',
      successMessage:
        "Barakalla! Nested IF bilan ko'p darajali reyting tizimi yaratildi.",
      failMessage:
        'C2 katakka \'=IF(B2>=1000,"A",IF(B2>=500,"B","C"))\' formulani yozing.',
    },
  },
  {
    id: "m5-l4",
    moduleId: "module-5",
    title: "SUMIF bilan pivotga tayyorgarlik",
    difficulty: "Ilgor",
    objective:
      "Pivot Table o'rniga SUMIF yordamida segment bo'yicha agregatsiya qilish.",
    theory: [
      "SUMIF — faqat shartga mos qatorlarning sonlarini yig'adi.",
      "Sintaksis: SUMIF(qaysi_ustun, shart, qaysi_sonlarni_yigish).",
    ],
    formulas: ['=SUMIF(A2:A6,"Retail",B2:B6)'],
    shortcuts: ["Alt + N + V (Pivot Table)", "Alt + F1 (Chart)"],
    tasks: [
      "A ustunda segment, B ustunda savdo miqdori berilgan.",
      "D2 katakka Retail segmenti uchun SUMIF formulasi yozing.",
      "Natija 2150 bo'lishi kerak.",
    ],
    checkHint: 'D2 katakka \'=SUMIF(A2:A6,"Retail",B2:B6)\' yozing.',
    mockSheet: {
      name: "M5_SUMIF",
      matrix: [
        ["Segment", "Savdo", "", "Retail jami"],
        ["Retail", 820, "", null],
        ["B2B", 1200, "", ""],
        ["Retail", 650, "", ""],
        ["Online", 430, "", ""],
        ["Retail", 680, "", ""],
      ],
    },
    validation: {
      type: "formula",
      targetCell: { row: 1, col: 3 },
      expectedFormula: '=SUMIF(A2:A6,"Retail",B2:B6)',
      successMessage:
        "Zo'r! SUMIF bilan segment agregatsiyasi pivot mantiqini mustahkamlaydi.",
      failMessage: 'D2 katakka \'=SUMIF(A2:A6,"Retail",B2:B6)\' formulani yozing.',
    },
  },
  {
    id: "m5-l5",
    moduleId: "module-5",
    title: "COUNTIF va diagramma uchun tayyor statistika",
    difficulty: "Ilgor",
    objective:
      "Segmentlar sonini hisoblash va vizualizatsiya uchun tayyor metrikalar yaratish.",
    theory: [
      "COUNTIF — shartga mos kataklar sonini sanaydi (yig'maydi).",
      "Diagramma chizishdan oldin sonni formulada tekshirish xavfsizroq.",
    ],
    formulas: ['=COUNTIF(A2:A6,"Retail")'],
    shortcuts: ["F11 (yangi chart)", "Alt + J + C (Chart tools)"],
    tasks: [
      "A ustunda segmentlar berilgan.",
      "D2 katakka Retail segmenti necha marta uchraganini COUNTIF bilan hisoblang.",
      "Natija 3 bo'lishi kerak.",
    ],
    checkHint: 'D2 katakka \'=COUNTIF(A2:A6,"Retail")\' yozing.',
    mockSheet: {
      name: "M5_COUNTIF",
      matrix: [
        ["Segment", "Savdo", "", "Retail soni"],
        ["Retail", 820, "", null],
        ["B2B", 1200, "", ""],
        ["Retail", 650, "", ""],
        ["Online", 430, "", ""],
        ["Retail", 680, "", ""],
      ],
    },
    validation: {
      type: "formula",
      targetCell: { row: 1, col: 3 },
      expectedFormula: '=COUNTIF(A2:A6,"Retail")',
      successMessage:
        "Ajoyib! COUNTIF statistikasi diagramma uchun tayyor. BI tahlil bosqichiga o'tdingiz!",
      failMessage: 'D2 katakka \'=COUNTIF(A2:A6,"Retail")\' formulani yozing.',
    },
  },
];
