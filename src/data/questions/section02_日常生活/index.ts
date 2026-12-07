import { fixedQuestions } from "./fixed";
import { branchingQuestions } from "./branching";
import type { Question } from "../types";

export const section02Questions: Question[] = [
  ...fixedQuestions,
  ...branchingQuestions,
];
