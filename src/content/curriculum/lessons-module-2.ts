import { Lesson } from "@/types/lesson";

export const module2Lessons: Lesson[] = [
  {
    id: "m2-l1",
    moduleId: "module-2",
    title: "SUM va AVERAGE funksiyalari",
    difficulty: "Boshlang'ich",
    objective:
      "Kunlik savdo ma'lumotlarida yig'indi va o'rtacha qiymatni tez hisoblash.",
    theory: [
      "SUM — diapazondagi barcha sonlarni qo'shadi (jami).",
      "AVERAGE — jami ÷ qatorlar soni (o'rtacha).",
    ],
    formulas: ["=SUM(B2:B6)", "=AVERAGE(B2:B6)"],
    shortcuts: [
      "Alt + = — Auto SUM (avtomatik SUM)",
      "Ctrl + Shift + Tilda — formulalarni ko‘rsatish/o‘chirish",
    ],
    tasks: [
      "B2:B6 kataklardagi savdo qiymatlarini ko'rib chiqing.",
      "B7 katakka jami savdoni hisoblovchi SUM formulasi yozing.",
      "B8 katakka o'rtacha savdoni hisoblovchi AVERAGE formulasi yozing.",
    ],
    checkHint: "B7 ga =SUM(B2:B6), B8 ga =AVERAGE(B2:B6) yozing.",
    mockSheet: {
      name: "M2_SumAvg",
      matrix: [
        ["Kun", "Savdo"],
        ["Dushanba", 25],
        ["Seshanba", 30],
        ["Chorshanba", 27],
        ["Payshanba", 42],
        ["Juma", 33],
        ["Jami", null],
        ["O'rtacha", null],
      ],
    },
    validation: {
      type: "formulaOrValue",
      targetCell: { row: 6, col: 1 },
      expectedFormula: "=SUM(B2:B6)",
      expectedValue: 157,
      successMessage: "SUM to'g'ri!",
      failMessage: "B7 katakka '=SUM(B2:B6)' yozing.",
    },
    validationSteps: [
      {
        type: "formulaOrValue",
        targetCell: { row: 6, col: 1 },
        expectedFormula: "=SUM(B2:B6)",
        expectedValue: 157,
        successMessage: "SUM to'g'ri!",
        failMessage: "B7 katakka '=SUM(B2:B6)' yozing.",
      },
      {
        type: "formulaOrValue",
        targetCell: { row: 7, col: 1 },
        expectedFormula: "=AVERAGE(B2:B6)",
        expectedValue: 31.4,
        successMessage: "AVERAGE ham to'g'ri!",
        failMessage: "B8 katakka '=AVERAGE(B2:B6)' yozing.",
      },
    ],
  },
  {
    id: "m2-l2",
    moduleId: "module-2",
    title: "MIN, MAX, COUNT va COUNTA",
    difficulty: "Boshlang'ich",
    objective:
      "Dataset chegaralarini va to'ldirilgan kataklar sonini tez aniqlash.",
    theory: [
      "MIN eng kichik qiymatni, MAX eng katta qiymatni qaytaradi.",
      "COUNT faqat sonli kataklarni sanaydi.",
      "COUNTA bo'sh bo'lmagan barcha kataklarni sanaydi (matn ham kiradi).",
    ],
    formulas: [
      "=MIN(B2:B6)",
      "=MAX(B2:B6)",
      "=COUNT(B2:B6)",
      "=COUNTA(A2:A6)",
    ],
    shortcuts: [
      "Ctrl + Shift + Arrow — diapazonni tez tanlash",
      "F2 (katakni tahrirlash)",
    ],
    tasks: [
      "C2 katakka (Min ustuni) '=MIN(B2:B6)' yozing.",
      "D2 katakka (Max ustuni) '=MAX(B2:B6)' yozing.",
      "E2 katakka (COUNT ustuni) '=COUNT(B2:B6)' yozing.",
      "F2 katakka (COUNTA ustuni) '=COUNTA(A2:A6)' yozing.",
    ],
    checkHint: "C2, D2, E2 va F2 kataklarga to'rtta formulani yozing.",
    mockSheet: {
      name: "M2_Aggregates",
      matrix: [
        ["Mahsulot", "Savdo", "Min", "Max", "COUNT", "COUNTA"],
        ["Telefon", 120, null, null, null, null],
        ["Noutbuk", 85, null, null, null, null],
        ["Planshet", 64, null, null, null, null],
        ["Monitor", 95, null, null, null, null],
        ["Klaviatura", 48, null, null, null, null],
      ],
    },
    validation: {
      type: "formulaOrValue",
      targetCell: { row: 1, col: 2 },
      expectedFormula: "=MIN(B2:B6)",
      expectedValue: 48,
      successMessage: "MIN to'g'ri!",
      failMessage: "C2 katakka '=MIN(B2:B6)' yozing.",
    },
    validationSteps: [
      {
        type: "formulaOrValue",
        targetCell: { row: 1, col: 2 },
        expectedFormula: "=MIN(B2:B6)",
        expectedValue: 48,
        successMessage: "MIN to'g'ri!",
        failMessage: "C2 katakka '=MIN(B2:B6)' yozing.",
      },
      {
        type: "formulaOrValue",
        targetCell: { row: 1, col: 3 },
        expectedFormula: "=MAX(B2:B6)",
        expectedValue: 120,
        successMessage: "MAX to'g'ri!",
        failMessage: "D2 katakka '=MAX(B2:B6)' yozing.",
      },
      {
        type: "formulaOrValue",
        targetCell: { row: 1, col: 4 },
        expectedFormula: "=COUNT(B2:B6)",
        expectedValue: 5,
        successMessage: "COUNT to'g'ri!",
        failMessage: "E2 katakka '=COUNT(B2:B6)' yozing.",
      },
      {
        type: "formulaOrValue",
        targetCell: { row: 1, col: 5 },
        expectedFormula: "=COUNTA(A2:A6)",
        expectedValue: 5,
        successMessage: "COUNTA to'g'ri!",
        failMessage: "F2 katakka '=COUNTA(A2:A6)' yozing.",
      },
    ],
  },
  {
    id: "m2-l3",
    moduleId: "module-2",
    title: "Nisbiy va absolyut reference amaliyoti",
    difficulty: "Ortacha",
    objective:
      "Foiz stavkasini absolyut manzil orqali barcha qatorlarga qo'llash.",
    theory: [
      "B2 nisbiy reference — formula pastga ko'chirilganda o'zgaradi.",
      "$F$2 absolyut reference — har bir qatorda bir xil foiz stavkasini ushlab turadi (F1 da «Soliq» yozuvi, F2 da 0.12).",
      "F4 tugmasi reference turini tez almashtirishga yordam beradi.",
      "Nega 1 qo'shiladi: C2*(1+$F$2) = C2 + C2*$F$2 — avval to'liq narx (100%), keyin unga soliq qo'shiladi. Masalan, F2=0.12 bo'lsa: 100*(1+0.12)=112.",
    ],
    formulas: ["=C2*(1+$F$2)"],
    shortcuts: [
      "F4 — reference turini almashtirish",
      "Ctrl + D (pastga nusxalash)",
    ],
    tasks: [
      "F2 katakda 0.12 (12% soliq) berilgan — F1 da «Soliq» yozuvi.",
      "D2 katakka '=C2*(1+$F$2)' formulani yozing.",
      "Formulani D6 gacha nusxalang va natijalarni tekshiring.",
    ],
    checkHint: "D2 katakka '=C2*(1+$F$2)' yozing.",
    mockSheet: {
      name: "M2_Reference",
      matrix: [
        ["Mahsulot", "Miqdor", "Narx", "Soliq bilan narx", "", "Soliq"],
        ["A", 3, 100, null, "", 0.12],
        ["B", 2, 150, null, "", ""],
        ["C", 5, 80, null, "", ""],
        ["D", 1, 220, null, "", ""],
        ["E", 4, 60, null, "", ""],
      ],
    },
    validation: {
      type: "formula",
      targetCell: { row: 1, col: 3 },
      expectedFormula: "=C2*(1+$F$2)",
      successMessage:
        "Barakalla! Absolyut reference bilan soliq formulasi to'g'ri yozildi.",
      failMessage: "D2 formulada $F$2 absolyut manzili bo'lishi kerak.",
    },
  },
];
