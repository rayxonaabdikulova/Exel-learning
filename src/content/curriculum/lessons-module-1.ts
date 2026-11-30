import { Lesson } from "@/types/lesson";

export const module1Lessons: Lesson[] = [
  {
    id: "m1-l1",
    moduleId: "module-1",
    title: "Jadval interfeysi va birinchi formula",
    difficulty: "Boshlang'ich",
    objective:
      "Qator, ustun, cell manzilini tushunish va birinchi SUM formulasini yozish.",
    theory: [
      "Excel/Sheetsda har bir katak manzili ustun harfi + qator raqamidan tuziladi (masalan, B2).",
      "Formula doimo '=' belgisi bilan boshlanadi.",
      "SUM funksiyasi berilgan diapazondagi sonlarni yig'adi.",
    ],
    formulas: ["=SUM(B2:B7)"],
    shortcuts: [
      "Ctrl + C — nusxa olish",
      "Ctrl + V — joylash (paste)",
      "Ctrl + Z — bekor qilish (undo)",
      "Ctrl + S — saqlash (save)",
    ],
    tasks: [
      "B2:B7 kataklardagi sonlarni tekshiring.",
      "B8 katakka umumiy yig'indini hisoblovchi formula yozing.",
      "Natijada B8 qiymati 630 bo'lishi kerak.",
    ],
    checkHint: "B8 katakka '=SUM(B2:B7)' yozing.",
    mockSheet: {
      name: "M1_Bazaviy",
      matrix: [
        ["Hafta", "Sotuvlar"],
        ["1-hafta", 80],
        ["2-hafta", 120],
        ["3-hafta", 95],
        ["4-hafta", 110],
        ["5-hafta", 130],
        ["6-hafta", 95],
        ["Jami", null],
      ],
    },
    validation: {
      type: "formulaOrValue",
      targetCell: { row: 7, col: 1 },
      expectedFormula: "=SUM(B2:B7)",
      expectedValue: 630,
      successMessage:
        "Zo'r! SUM formulasini to'g'ri qo'lladingiz va B8 katakda 630 natija ko'rinmoqda.",
      failMessage:
        "B8 noto'g'ri. '=SUM(B2:B7)' formulani yozing yoki natija 630 bo'lishi kerak.",
    },
  },
  {
    id: "m1-l2",
    moduleId: "module-1",
    title: "Nisbiy va absolyut murojaat (B2 va $E$2)",
    difficulty: "Boshlang'ich",
    objective:
      "Nisbiy va absolyut cell reference farqini tushunish va amalda ishlatish.",
    theory: [
      "B2 nisbiy murojaat — formulani pastga ko'chirsangiz B3, B4... ga o'zgaradi (har qatordagi USD narx).",
      "$E$2 absolyut murojaat — formulani pastga ko'chirsangiz ham E2 o'zgarmaydi (kurs doim bir xil).",
      "Shuning uchun kurs bitta katakda (E2) turadi va $ belgisi bilan 'qotib qo'yiladi'.",
    ],
    formulas: ["=B2*$E$2"],
    shortcuts: [
      "F4 — tanlangan katakda reference turini almashtirish (A1 → $A$1)",
      "Ctrl + D — yuqoridagi formulani pastga nusxalash",
    ],
    tasks: [
      "E1 katakda faqat 'Kurs' yozuvi (sarlavha). Asosiy qiymat E2 katakda: 12600.",
      "C2 katakka formulani yozing: =B2*$E$2 (B2 — USD narx, $E$2 — kurs).",
      "C2 ni tanlang va pastki burchakdan C6 gacha torting (fill down).",
      "Tekshiring: C2=126000, C3=151200, C4=100800 — har qator o'z USD narxi × 12600.",
    ],
    checkHint:
      "C2 ga =B2*$E$2 yozing. Agar natija 126000 chiqsa ham to'g'ri. Kurs E2 da, E1 emas.",
    mockSheet: {
      name: "M1_Ref",
      matrix: [
        ["Mahsulot", "USD Narx", "UZS Narx", "", "Kurs"],
        ["A", 10, null, "", 12600],
        ["B", 12, null, "", ""],
        ["C", 8, null, "", ""],
        ["D", 15, null, "", ""],
        ["E", 20, null, "", ""],
      ],
    },
    validation: {
      type: "formulaOrValue",
      targetCell: { row: 1, col: 2 },
      expectedFormula: "=B2*$E$2",
      expectedValue: 126000,
      successMessage:
        "Ajoyib! Absolyut reference to'g'ri ishlatildi. Kurs o'zgarmasa, hamma qatorlar avtomatik yangilanadi.",
      failMessage:
        "C2 noto'g'ri. Formula: '=B2*$E$2' yoki natija 126000 bo'lishi kerak (10 × 12600).",
    },
  },
  {
    id: "m1-l3",
    moduleId: "module-1",
    title: "Ma'lumot kiritish, formatlash va shortcutlar",
    difficulty: "Boshlang'ich",
    objective:
      "Interfeysda tez ishlash, oddiy arifmetika va asosiy klaviatura yorliqlarini o'rganish.",
    theory: [
      "Name Box orqali tez katakka o'tish mumkin (masalan, D2 yozib Enter).",
      "Oddiy formula: =B2+C2 kabi katak manzillarini qo'shish.",
      "Ctrl+Z bekor qilish, Ctrl+S saqlash, Ctrl+Arrow katta diapazonga o'tish.",
    ],
    formulas: ["=B2+C2"],
    shortcuts: [
      "Ctrl + Z (bekor qilish)",
      "Ctrl + S (saqlash)",
      "Ctrl + Arrow (diapazon chegarasi)",
      "Ctrl + 1 (format oynasi)",
    ],
    tasks: [
      "B2 va C2 kataklarda miqdor va narx berilgan.",
      "D2 katakka umumiy summa formulasi '=B2+C2' yozing.",
      "D2 ni tanlang va pastki o'ng burchakdagi kichik kvadratni D4 gacha torting (yoki Ctrl + D).",
      "Tekshiring: D2=250, D3=123, D4=352.",
    ],
    checkHint:
      "1) D2 ga =B2+C2. 2) D2 ni D4 gacha torting (fill handle) yoki Ctrl + D. Natija: D2=250, D3=123, D4=352.",
    mockSheet: {
      name: "M1_Format",
      matrix: [
        ["Mahsulot", "Miqdor", "Narx", "Jami"],
        ["Klaviatura", 5, 245, null],
        ["Sichqoncha", 3, 120, null],
        ["Monitor", 2, 350, null],
      ],
    },
    validation: {
      type: "formulaOrValue",
      targetCell: { row: 1, col: 3 },
      expectedFormula: "=B2+C2",
      expectedValue: 250,
      successMessage: "D2 to'g'ri!",
      failMessage: "D2 katakka '=B2+C2' formulani yozing.",
    },
    validationSteps: [
      {
        type: "formulaOrValue",
        targetCell: { row: 1, col: 3 },
        expectedFormula: "=B2+C2",
        expectedValue: 250,
        successMessage: "D2 to'g'ri!",
        failMessage: "D2 katakka '=B2+C2' formulani yozing.",
      },
      {
        type: "formulaOrValue",
        targetCell: { row: 2, col: 3 },
        expectedFormula: "=B3+C3",
        expectedValue: 123,
        successMessage: "D3 ham to'g'ri!",
        failMessage:
          "D3 noto'g'ri. D2 formulani pastga tushiring (D2 dagi kichik kvadratni pastga torting).",
      },
      {
        type: "formulaOrValue",
        targetCell: { row: 3, col: 3 },
        expectedFormula: "=B4+C4",
        expectedValue: 352,
        successMessage:
          "Zo'r! Formulani pastga tushirishni ham o'zlashtirdingiz.",
        failMessage:
          "D4 noto'g'ri. Formulani D4 gacha pastga tushiring yoki Ctrl + D ishlating.",
      },
    ],
  },
];
