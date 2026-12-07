import { fixedQuestions } from "./fixed";
import { branchingQuestions } from "./branching";
import type { Question } from "../types";
// 配置先: src/data/questions/section03_人との関わり/index.ts （上書き）

const [q3f001, q3f002, q3f003, q3f004, q3f005, q3f006, q3f007] = fixedQuestions;
const [
  q3b001, q3b002, q3b003, // F1由来
  q3b004, q3b005, q3b006, q3b007, // F2由来
  q3b013, q3b008, q3b009, // F3由来（D→断る理由 / F→B1→B2階層）
  q3b010, q3b011, // F5由来
  q3b012, // F6由来
  q3b014, q3b015, q3b016, q3b017, q3b018, q3b019, q3b020, // F7由来
  q3b021, // F4由来
] = branchingQuestions;

export const section03Questions: Question[] = [
  q3f001, q3b001, q3b002, q3b003,
  q3f002, q3b004, q3b005, q3b006, q3b007,
  q3f003, q3b013, q3b008, q3b009,
  q3f004, q3b021,
  q3f005, q3b010, q3b011,
  q3f006, q3b012,
  q3f007, q3b014, q3b015, q3b016, q3b017, q3b018, q3b019, q3b020,
];