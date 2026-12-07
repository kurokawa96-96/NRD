import { fixedQuestions } from "./fixed";
import { branchingQuestions } from "./branching";
import type { Question } from "../types";

// Q2F001の直後にQ2B001・Q2B002（趣味に関する分岐）を差し込み、
// 選択直後に自然な流れで表示されるようにする。
export const section02Questions: Question[] = [
  fixedQuestions[0], // Q2F001「休日、何をして過ごすか」
  ...branchingQuestions, // Q2B001「趣味は何ですか？」→ Q2B002「どんな本を読むか」
  ...fixedQuestions.slice(1), // Q2F002 〜 Q2F007
];