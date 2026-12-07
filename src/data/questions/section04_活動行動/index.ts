import { fixedQuestions } from "./fixed";
import { branchingQuestions } from "./branching";
import type { Question } from "../types";
// 配置先: src/data/choices/section04_活動行動/index.ts （上書き）

export const section04Choices: Question[] = [
  ...fixedQuestions,
  ...branchingQuestions,
];
