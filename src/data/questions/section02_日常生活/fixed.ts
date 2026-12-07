import type { Question } from "../types";
// 配置先: src/data/questions/section02_日常生活/fixed.ts （既存ファイルの上書き・差し替え）

// 固定質問（分岐なし・全員に表示）
// 日常生活セクション F質問7問
// ※旧Q2F001「日々のスケジュールについて」は本改訂により廃止し、
//   下記7問に差し替える。
export const fixedQuestions: Question[] = [
  {
    id: "Q2F001",
    section: "life",
    question: "休日、あなたは何をして過ごすことが多いですか？",
    type: "single",
    required: true,
    active: true,
  },
  {
    id: "Q2F002",
    section: "life",
    question:
      "新しいものや、よく分からないものに触れたとき、あなたはどうなりやすいですか？",
    type: "single",
    required: true,
    active: true,
  },
  {
    id: "Q2F003",
    section: "life",
    question: "休日でも、あまりやらないことは何ですか？",
    type: "single",
    required: true,
    active: true,
  },
  {
    id: "Q2F004",
    section: "life",
    question: "料理をするとき、あなたは何を重視することが多いですか？",
    type: "single",
    required: true,
    active: true,
  },
  {
    id: "Q2F005",
    section: "life",
    question: "買い物をするとき、あなたはどの方法を選ぶことが多いですか？",
    type: "single",
    required: true,
    active: true,
  },
  {
    id: "Q2F006",
    section: "life",
    question:
      "日常生活で困ったことが起きたとき、あなたはどうすることが多いですか？",
    type: "single",
    required: true,
    active: true,
  },
  {
    id: "Q2F007",
    section: "life",
    question:
      "それほど親しくない人にプレゼントを選ぶことになったとき、あなたは何を重視しますか？",
    type: "single",
    required: true,
    active: true,
  },
];