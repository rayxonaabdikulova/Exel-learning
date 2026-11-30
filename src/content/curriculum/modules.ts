import { CourseModule } from "@/types/lesson";
import { module1Lessons } from "@/content/curriculum/lessons-module-1";
import { module2Lessons } from "@/content/curriculum/lessons-module-2";
import { module3Lessons } from "@/content/curriculum/lessons-module-3";
import { module4Lessons } from "@/content/curriculum/lessons-module-4";
import { module5Lessons } from "@/content/curriculum/lessons-module-5";

export const curriculum: CourseModule[] = [
  {
    id: "module-1",
    title: "1-modul: Excel'ga kirish",
    description: "Interfeys, kataklar, SUM va asosiy klaviatura yorliqlari.",
    lessons: module1Lessons,
  },
  {
    id: "module-2",
    title: "2-modul: Asosiy formulalar",
    description: "SUM, AVERAGE, MIN, MAX, COUNT, COUNTA va reference turlari.",
    lessons: module2Lessons,
  },
  {
    id: "module-3",
    title: "3-modul: Ma'lumotlarni tozalash",
    description: "TRIM, PROPER, UPPER, LOWER, duplicate va bo'sh kataklar.",
    lessons: module3Lessons,
  },
  {
    id: "module-4",
    title: "4-modul: Qidirish va bog'lash",
    description: "VLOOKUP, HLOOKUP, XLOOKUP hamda INDEX+MATCH.",
    lessons: module4Lessons,
  },
  {
    id: "module-5",
    title: "5-modul: Tahlil va BI",
    description: "IF, SUMIF/COUNTIF va shartli hisobotlar — BI tahliliga tayyorgarlik.",
    lessons: module5Lessons,
  },
];

import { enrichLesson } from "@/content/curriculum/lesson-pedagogy";

export const allLessons = curriculum
  .flatMap((moduleItem) => moduleItem.lessons)
  .map(enrichLesson);

export const defaultLessonId = "m1-l1";
