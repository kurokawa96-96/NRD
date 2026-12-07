import { section01Questions } from "./section01_無意識";
import { section02Questions } from "./section02_日常生活";
import { section03Questions } from "./section03_人との関わり";
import { section04Questions } from "./section04_活動行動";

export const questions = [
  ...section01Questions,
  ...section02Questions,
  ...section03Questions,
  ...section04Questions,
];

export type { Question, QuestionSection, QuestionType } from "./types";
