import { Lesson } from "@/types/lesson";

export const module3Lessons: Lesson[] = [
  {
    id: "m3-l1",
    moduleId: "module-3",
    title: "TRIM va PROPER bilan ism-familiyani tozalash",
    difficulty: "Ortacha",
    objective:
      "Messy text ma'lumotlarini Data Science oldi bosqichida standart shaklga keltirish.",
    theory: [
      "TRIM ortiqcha bo'shliqlarni olib tashlaydi.",
      "PROPER har bir so'zning birinchi harfini katta qiladi.",
      "Ikkalasini birga ishlatish uchun formula ichma-ich yoziladi.",
    ],
    formulas: ["=PROPER(TRIM(A2))"],
    shortcuts: [
      "Ctrl + Shift + Down — oxirgi bo‘sh bo‘lmagan joygacha tanlash",
    ],
    tasks: [
      "A ustundagi iflos matnlarni kuzating.",
      "B2 katakka '=PROPER(TRIM(A2))' formulani yozing.",
      "Formulani B6 gacha nusxalang.",
    ],
    checkHint: "B2 uchun kerakli formula: =PROPER(TRIM(A2))",
    mockSheet: {
      name: "M3_CleanText",
      matrix: [
        ["Xom mijoz nomi", "Tozalangan nom"],
        ["  ali   valiyev  ", null],
        ["sardor  RASULOV", null],
        ["   diyora   karimova", null],
        ["BEKZOD    saidov ", null],
        ["  noza  yo'ldasheva ", null],
      ],
    },
    validation: {
      type: "formula",
      targetCell: { row: 1, col: 1 },
      expectedFormula: "=PROPER(TRIM(A2))",
      successMessage: "Juda yaxshi! Matnni tozalash formulasi to'g'ri yozildi.",
      failMessage: "B2 formulani qayta yozing: '=PROPER(TRIM(A2))'.",
    },
  },
  {
    id: "m3-l2",
    moduleId: "module-3",
    title: "UPPER/LOWER va bo'sh kataklarni nazorat qilish",
    difficulty: "Ortacha",
    objective:
      "Email va kategoriyalarni bir xil formatga keltirib, bo'sh qiymatlarni aniqlash.",
    theory: [
      "LOWER — barcha harflarni kichik (email uchun).",
      "UPPER — barcha harflarni katta (kategoriya uchun).",
    ],
    formulas: ["=LOWER(A2)", "=UPPER(B2)"],
    shortcuts: [
      "Ctrl + F — Find (qidirish)",
      "Ctrl + H — Replace (almashtirish)",
    ],
    tasks: [
      "C2 katakka '=LOWER(A2)' yozing.",
      "D2 katakka '=UPPER(B2)' yozing.",
      "Formulalarni pastga nusxalab bo'sh qiymatlarni tekshiring.",
    ],
    checkHint: "C2 va D2 kataklarga LOWER va UPPER formulalarini yozing.",
    mockSheet: {
      name: "M3_EmailCategory",
      matrix: [
        ["Email", "Kategoriya", "Email clean", "Kategoriya clean"],
        ["ALI@MAIL.COM", "retail", null, null],
        ["SARDOR@GMAIL.COM", "B2B", null, null],
        ["NOZA@YANDEX.UZ", "online", null, null],
        ["", "retail", null, null],
        ["DIYORA@MAIL.COM", "", null, null],
      ],
    },
    validation: {
      type: "formula",
      targetCell: { row: 1, col: 2 },
      expectedFormula: "=LOWER(A2)",
      successMessage: "LOWER to'g'ri!",
      failMessage: "C2 katakka '=LOWER(A2)' yozing.",
    },
    validationSteps: [
      {
        type: "formula",
        targetCell: { row: 1, col: 2 },
        expectedFormula: "=LOWER(A2)",
        successMessage: "LOWER to'g'ri!",
        failMessage: "C2 katakka '=LOWER(A2)' yozing.",
      },
      {
        type: "formula",
        targetCell: { row: 1, col: 3 },
        expectedFormula: "=UPPER(B2)",
        successMessage: "UPPER ham to'g'ri!",
        failMessage: "D2 katakka '=UPPER(B2)' yozing.",
      },
    ],
  },
  {
    id: "m3-l3",
    moduleId: "module-3",
    title: "Bo'sh kataklarni aniqlash (COUNTBLANK)",
    difficulty: "Ortacha",
    objective:
      "Datasetdagi missing value (bo'sh kataklar) sonini tez hisoblash — EDA uchun muhim qadam.",
    theory: [
      "COUNTBLANK — faqat bo'sh kataklar soni (0 bo'lsa hammasi to'ldirilgan).",
      "Bo'sh katak nol emas: nol raqam, bo'sh — hech narsa yo'q.",
    ],
    formulas: ["=COUNTBLANK(B2:B7)"],
    shortcuts: [
      "Ctrl + G — Go To (tez katakka o‘tish)",
      "F5 → Special → Blanks — bo‘sh kataklarni tanlash",
    ],
    tasks: [
      "B2:B7 diapazonda ba'zi email kataklari bo'sh qoldirilgan.",
      "C2 katakka COUNTBLANK formulasi yozing.",
      "Natija 2 bo'lishi kerak.",
    ],
    checkHint: "C2 katakka '=COUNTBLANK(B2:B7)' yozing.",
    mockSheet: {
      name: "M3_Blanks",
      matrix: [
        ["Mijoz ID", "Email", "Bo'sh kataklar soni"],
        [1001, "ali@mail.com", null],
        [1002, "", null],
        [1003, "noza@gmail.com", null],
        [1004, "sardor@yandex.uz", null],
        [1005, "", null],
        [1006, "diyora@mail.com", null],
      ],
    },
    validation: {
      type: "formula",
      targetCell: { row: 1, col: 2 },
      expectedFormula: "=COUNTBLANK(B2:B7)",
      successMessage:
        "Ajoyib! Bo'sh kataklar soni to'g'ri hisoblandi. Data quality nazorati o'rnatildi.",
      failMessage: "C2 katakka '=COUNTBLANK(B2:B7)' formulani yozing.",
    },
  },
  {
    id: "m3-l4",
    moduleId: "module-3",
    title: "Dublikatlarni aniqlash (COUNTIF)",
    difficulty: "Ortacha",
    objective:
      "Takrorlangan qiymatlarni formulada aniqlash — duplicate removal oldi tekshiruv.",
    theory: [
      "COUNTIF diapazonda berilgan qiymat necha marta uchraganini sanaydi.",
      ">1 natija dublikat mavjudligini ko'rsatadi.",
      "Remove Duplicates funksiyasi (Data tab) formuladan keyin qo'llaniladi.",
    ],
    formulas: ['=COUNTIF(A$2:A$7,A2)'],
    shortcuts: [
      "Alt + A + M (Remove Duplicates) — dublikatlarni olib tashlash",
      "Ctrl + Shift + L — filter/filtrni yoqish",
    ],
    tasks: [
      "A ustunda ba'zi ID lar takrorlangan.",
      "C2 katakka '=COUNTIF(A$2:A$7,A2)' formulasi yozing.",
      "Formulani pastga nusxalang — 1 dan katta qiymatlar dublikat.",
    ],
    checkHint: "C2 katakka '=COUNTIF(A$2:A$7,A2)' yozing.",
    mockSheet: {
      name: "M3_Duplicates",
      matrix: [
        ["Buyurtma ID", "Mijoz", "Takror soni"],
        [501, "Ali", null],
        [502, "Noza", null],
        [501, "Ali (dup)", null],
        [503, "Sardor", null],
        [504, "Diyora", null],
        [502, "Noza (dup)", null],
      ],
    },
    validation: {
      type: "formula",
      targetCell: { row: 1, col: 2 },
      expectedFormula: "=COUNTIF(A$2:A$7,A2)",
      successMessage:
        "Zo'r! Dublikat aniqlash formulasi to'g'ri. Endi Remove Duplicates bilan tozalashingiz mumkin.",
      failMessage: "C2 katakka '=COUNTIF(A$2:A$7,A2)' formulani yozing.",
    },
  },
];
