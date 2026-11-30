import { Lesson } from "@/types/lesson";

export const module4Lessons: Lesson[] = [
  {
    id: "m4-l1",
    moduleId: "module-4",
    title: "VLOOKUP bilan mijoz statusini topish",
    difficulty: "Ortacha",
    objective:
      "Vertikal jadvaldan kalit bo'yicha qiymat qidirish — BI reporting uchun asosiy ko'nikma.",
    theory: [
      "VLOOKUP(lookup_value, table_array, col_index_num, [range_lookup]) formatida yoziladi.",
      "FALSE yoki 0 aniq moslik (exact match) uchun ishlatiladi.",
      "Qidiruv kaliti jadvalning chap ustunida bo'lishi kerak.",
    ],
    formulas: ['=VLOOKUP(F2,A2:C6,3,FALSE)'],
    shortcuts: ["Ctrl + [` (formulalarni ko'rsatish)", "F9 (formula natijasini hisoblash)"],
    tasks: [
      "A2:C6 jadvalida ID, Mijoz va Status ustunlari berilgan.",
      "F2 katakda qidiriladigan ID = 103.",
      "G2 katakka VLOOKUP formulasi yozib statusni toping.",
    ],
    checkHint: "G2 katakka '=VLOOKUP(F2,A2:C6,3,FALSE)' yozing.",
    mockSheet: {
      name: "M4_VLOOKUP",
      matrix: [
        ["ID", "Mijoz", "Status", "", "Qidiruv ID", "Natija"],
        [101, "Ali Valiyev", "Active", "", 103, null],
        [102, "Noza Karimova", "Inactive", "", "", ""],
        [103, "Sardor Rasulov", "Active", "", "", ""],
        [104, "Diyora Saidova", "Pending", "", "", ""],
        [105, "Bekzod Yo'ldashev", "Active", "", "", ""],
      ],
    },
    validation: {
      type: "formula",
      targetCell: { row: 1, col: 6 },
      expectedFormula: "=VLOOKUP(F2,A2:C6,3,FALSE)",
      successMessage:
        "Ajoyib! VLOOKUP orqali ID bo'yicha status muvaffaqiyatli topildi.",
      failMessage:
        "G2 katakka '=VLOOKUP(F2,A2:C6,3,FALSE)' formulani yozing.",
    },
  },
  {
    id: "m4-l2",
    moduleId: "module-4",
    title: "HLOOKUP bilan oylik reja ma'lumotini olish",
    difficulty: "Ortacha",
    objective: "Gorizontal jadvaldan oy nomi bo'yicha reja qiymatini qidirish.",
    theory: [
      "HLOOKUP lookup_value ni birinchi qator bo'ylab qidiradi.",
      "Row_index_num qaysi qator qiymatini olishni belgilaydi.",
      "Gorizontal KPI jadvallarida HLOOKUP tez-tez ishlatiladi.",
    ],
    formulas: ['=HLOOKUP(F2,A1:E3,3,FALSE)'],
    shortcuts: [
      "Ctrl + Space — ustun tanlash",
      "Shift + Space — qator tanlash",
    ],
    tasks: [
      "A1:E3 jadvalida oylar va reja/fakt qatorlari berilgan.",
      "F2 katakda qidiriladigan oy = 'Mart'.",
      "G2 katakka HLOOKUP bilan fakt qiymatini toping.",
    ],
    checkHint: "G2 katakka '=HLOOKUP(F2,A1:E3,3,FALSE)' yozing.",
    mockSheet: {
      name: "M4_HLOOKUP",
      matrix: [
        ["Ko'rsatkich", "Yanvar", "Fevral", "Mart", "Aprel", "Qidiruv", "Natija"],
        ["Reja", 100, 120, 140, 160, "Mart", null],
        ["Fakt", 95, 118, 152, 149, "", ""],
      ],
    },
    validation: {
      type: "formula",
      targetCell: { row: 1, col: 6 },
      expectedFormula: "=HLOOKUP(F2,A1:E3,3,FALSE)",
      successMessage: "Zo'r! HLOOKUP orqali Mart oyi fakt qiymati topildi.",
      failMessage: "G2 katakka '=HLOOKUP(F2,A1:E3,3,FALSE)' formulani yozing.",
    },
  },
  {
    id: "m4-l3",
    moduleId: "module-4",
    title: "XLOOKUP — zamonaviy qidiruv",
    difficulty: "Ortacha",
    objective:
      "XLOOKUP bilan chapga ham qidirish va aniq moslikni sodda formulada bajarish.",
    theory: [
      "XLOOKUP VLOOKUP/HLOOKUP cheklovlarini bartaraf etadi.",
      "Return array qaysi ustundan qiymat olishni belgilaydi.",
      "Excel 365 va Google Sheetsda tavsiya etiladigan zamonaviy yondashuv.",
    ],
    formulas: ['=XLOOKUP(F2,A2:A6,C2:C6)'],
    shortcuts: [
      "Ctrl + Shift + L (filter) — filtrni yoqish",
      "Alt + Down — filtr ro‘yxatini ochish",
    ],
    tasks: [
      "A ustunda mahsulot IDlari, C ustunda narxlar berilgan.",
      "F2 katakda qidiriladigan ID = 204.",
      "G2 katakka XLOOKUP formulasi yozing.",
    ],
    checkHint: "G2 katakka '=XLOOKUP(F2,A2:A6,C2:C6)' yozing.",
    mockSheet: {
      name: "M4_XLOOKUP",
      matrix: [
        ["ID", "Mahsulot", "Narx", "", "Qidiruv ID", "Natija"],
        [201, "Telefon", 450, "", 204, null],
        [202, "Noutbuk", 890, "", "", ""],
        [203, "Monitor", 320, "", "", ""],
        [204, "Planshet", 560, "", "", ""],
        [205, "Klaviatura", 75, "", "", ""],
      ],
    },
    validation: {
      type: "formula",
      targetCell: { row: 1, col: 6 },
      expectedFormula: "=XLOOKUP(F2,A2:A6,C2:C6)",
      successMessage:
        "Ajoyib! XLOOKUP zamonaviy qidiruv usulini to'g'ri qo'lladingiz.",
      failMessage: "G2 katakka '=XLOOKUP(F2,A2:A6,C2:C6)' formulani yozing.",
    },
  },
  {
    id: "m4-l4",
    moduleId: "module-4",
    title: "INDEX + MATCH kombinatsiyasi",
    difficulty: "Ilgor",
    objective:
      "Moslashuvchan ikki bosqichli qidiruv — katta BI datasetlarida barqaror yechim.",
    theory: [
      "MATCH qidiruv qiymatining pozitsiyasini topadi.",
      "INDEX berilgan qator/ustundan qiymatni qaytaradi.",
      "INDEX+MATCH VLOOKUPdan ko'ra moslashuvchan, chunki ustun tartibi muhim emas.",
    ],
    formulas: ["=INDEX(C2:C6,MATCH(F2,A2:A6,0))"],
    shortcuts: [
      "Ctrl + Shift + Enter (eski massiv formulalar)",
      "F2 — katakni tahrirlash",
    ],
    tasks: [
      "A ustunda ID, C ustunda region ma'lumotlari berilgan.",
      "F2 katakda qidiriladigan ID = 302.",
      "G2 katakka INDEX+MATCH formulasi yozing.",
    ],
    checkHint: "G2 katakka '=INDEX(C2:C6,MATCH(F2,A2:A6,0))' yozing.",
    mockSheet: {
      name: "M4_INDEX_MATCH",
      matrix: [
        ["ID", "Mijoz", "Region", "", "Qidiruv ID", "Natija"],
        [301, "Ali", "Toshkent", "", 302, null],
        [302, "Noza", "Samarqand", "", "", ""],
        [303, "Sardor", "Buxoro", "", "", ""],
        [304, "Diyora", "Farg'ona", "", "", ""],
        [305, "Bekzod", "Namangan", "", "", ""],
      ],
    },
    validation: {
      type: "formula",
      targetCell: { row: 1, col: 6 },
      expectedFormula: "=INDEX(C2:C6,MATCH(F2,A2:A6,0))",
      successMessage:
        "Ajoyib! INDEX+MATCH kombinatsiyasi professional darajada qo'llanildi.",
      failMessage:
        "G2 katakka '=INDEX(C2:C6,MATCH(F2,A2:A6,0))' formulani yozing.",
    },
  },
];
