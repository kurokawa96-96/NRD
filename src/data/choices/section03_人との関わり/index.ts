import { fixedChoices } from "./fixed";
import { branchingChoices } from "./branching";
import type { Choice } from "../types";
// 配置先: src/data/choices/section03_人との関わり/index.ts （新規作成）

export const section03Choices: Choice[] = [
  ...fixedChoices,
  ...branchingChoices,
];