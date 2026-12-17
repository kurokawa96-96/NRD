import data from "../../src/data/compatibility.json";
import type { NRDTypeId } from "../../src/data/types";

export const sections = [
  ["rewardResonance", "報酬共鳴"],
  ["mutualComplement", "相互補完"],
  ["mutualActivation", "相互活性"],
  ["friction", "摩擦"],
  ["exhaustion", "消耗"],
  ["relationshipConditions", "関係を活かす条件"],
  ["summary", "総括"],
] as const;
export type SectionKey = typeof sections[number][0];
export type Perspective = Record<SectionKey, string>;
export interface CompatibilityPair {
  id: string;
  types: [NRDTypeId, NRDTypeId];
  perspectives: Partial<Record<NRDTypeId, Perspective>>;
  note?: string;
}
export const compatibilityNames: Record<NRDTypeId, string> = {
  type_01: "即時達成型", type_02: "影響・支配型",
  type_03: "構造理解型", type_04: "承認・貢献型",
  type_05: "成長・挑戦型", type_06: "安定・秩序型",
  type_07: "美・意味型",
};
export function pairId(a: NRDTypeId, b: NRDTypeId) {
  return [a, b].sort().join("_");
}
const pairs: CompatibilityPair[] = data.map(entry => {
  const [a, b] = entry.types as NRDTypeId[];
  if (entry.types.length !== 2 || !a || !b || a === b || !Object.prototype.hasOwnProperty.call(compatibilityNames,a) || !Object.prototype.hasOwnProperty.call(compatibilityNames,b) || entry.id !== pairId(a,b)) throw new Error("Invalid compatibility pair");
  const perspectives = entry.perspectives as Partial<Record<NRDTypeId, Perspective>>;
  for (const id of [a,b]) {
    const p = perspectives[id];
    if (!p || sections.some(([key]) => !p[key]?.trim())) throw new Error("Incomplete compatibility perspective");
  }
  return { ...entry, types: [a,b], perspectives };
});
if (new Set(pairs.map(p => p.id)).size !== pairs.length) throw new Error("Duplicate compatibility pair");
export function getCompatibility(id: string) {
  return pairs.find(p => p.id === id);
}

export function listCompatibility(): readonly CompatibilityPair[] {
  return pairs;
}
