import { cards } from "../cards.mjs?v=20261202b";
import { englishCards } from "./cards-en.mjs?v=20261202b";

const knight = {
  id: "knight",
  name: "初始骑士",
  kind: "角色",
  text: "初始攻击、防御与行动点数均为 1。拥有 3 个装备栏和 5 个道具栏。",
  hp: 10,
  atk: 1,
  def: 1,
};
const englishKnight = {
  name: "Starting Knight",
  kind: "Character",
  text: "Starts with 1 Attack, 1 Defense, and 1 Action Point. Holds up to 3 pieces of equipment and 5 items.",
};
let language = "zh";

export function setLanguage(value) {
  language = value === "en" ? "en" : "zh";
  return language;
}

export function getLanguage() {
  return language;
}

export function t(chinese, english) {
  return language === "en" ? english : chinese;
}

export function cardFor(id, locale = language) {
  const base = id === "knight" ? knight : cards[id];
  if (!base || locale !== "en") return base;
  return { ...base, ...(id === "knight" ? englishKnight : englishCards[id]) };
}
