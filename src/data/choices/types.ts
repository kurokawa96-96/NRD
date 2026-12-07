// =====================================================
// NRD - 選択肢データの型定義（全セクション共通）
// =====================================================
// 配置先: src/data/choices/types.ts （既存ファイルの上書き・修正）
//
// ※このファイルには本来「NRDTypeId」「NRDType」「nrdTypes」等の
//   7タイプマスターデータ（src/data/types.ts の内容）が誤って
//   混入していたため、正しい Choice 型定義に差し替える。

import type { NRDTypeId } from "../types";
import type { ScoreGrade } from "../scoring";

export type NRDRelationMap = Partial<Record<NRDTypeId, ScoreGrade>>;

export interface Choice {
  id: string;
  questionId: string; // どの質問に属するか
  label: string;
  relation: NRDRelationMap; // 各タイプとの関連度（A〜D）
  active: boolean;
}