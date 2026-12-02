import { cards } from "../cards.mjs?v=20261202b";
import { englishCards } from "./cards-en.mjs?v=20261202b";

// These strings come from saved/local games as well as older room servers.
// Keep the authoritative action IDs and saved Chinese prose out of the display conversion.
const phrases = new Map(
  Object.entries({
    攻击: "Attack",
    防御: "Defense",
    行动: "Action",
    装备: "Equipment",
    移动: "Movement",
    雨林: "Rainforest",
    交锋: "Skirmish",
    休息升级: "Rest upgrade",
    增益: "buffs",
    减益: "debuffs",
    全部增益: "All buffs",
    全部减益: "All debuffs",
    成功: "Success",
    失败: "Failure",
    成功攻击: "Attack succeeded",
    成功防御: "Defense succeeded",
    命中: "Hit",
    未命中: "Miss",
    自己: "Self",
    确认: "Confirm",
    取消: "Cancel",
    嫉妒诅咒: "Envy's curse",
    装备失效诅咒: "Equipment curse",
    怠惰削弱: "Sloth's weakening",
    缴械: "Disarmed",
    晕眩: "Stunned",
    滑倒: "Slipped",
    黄金骰: "Golden die",
    暴怒蓄力: "Wrath charge",
    逐轮增强: "Attack growth",
    防御衰减: "Defense decay",
    缚足: "Snared",
    临时攻击: "Temporary Attack",
    临时防御: "Temporary Defense",
    临时行动: "Temporary Action",
    原初之王诅咒: "The Primordial King's curse",
    原初之王削弱: "The Primordial King's weakening",
    原初之王蓄力: "The Primordial King's charge",
    普通怪物: "Normal monsters",
    精英怪物: "Elite monsters",
    头目: "Bosses",
    七宗罪头目: "Sin bosses",
    普通装备: "Common equipment",
    传说装备: "Legendary equipment",
    准备移动: "Ready to move",
    本回合的格子已结算: "Space resolved",
    投骰进行同格交锋: "Roll for the same-space skirmish",
    踩到香蕉皮: "Stepped on a banana peel",
    可以净化后继续移动: "Cleanse it to continue moving",
    "结算当前格，或使用跨步符前进":
      "Resolve this space or use a Stepstone Charm to advance",
    选择回复生命或掷骰争取升级: "Recover HP or roll for an upgrade",
    "挑战原初之王，或返回起点并升级一次":
      "Challenge the Primordial King or return to Start for an upgrade",
    选择一张奖励牌: "Choose a reward card",
    "选择要替换的牌，或放弃新牌": "Replace a card or decline the new one",
    从落败者的装备与道具中选择一件:
      "Take one piece of equipment or one item from the defeated player",
    选择要弃置的传说装备: "Choose legendary equipment to discard",
    "已离线，等待在线玩家确认":
      "Offline. Waiting for the other players to confirm",
    "选择一项已升级的属性降低 1 点": "Choose an upgraded stat to reduce by 1",
    立即选择悟技徽章加成的属性: "Choose a stat for the Training Badge bonus",
    立即选择一项属性升级: "Choose a stat to upgrade",
    正在选择行动目标: "Choosing a target",
    选择要驱散的一项状态: "Choose a status to dispel",
    选择目标或点数: "Choose a target or die value",
    战斗已结束: "Battle over",
    选择要封印的怪物效果: "Choose a monster effect to seal",
    选择攻击或使用道具: "Attack or use an item",
    "确认攻击骰点，或使用道具调整":
      "Confirm the attack roll or modify it with an item",
    进行防御判定: "Roll defense",
    "确认本次判定，或使用道具调整":
      "Confirm the result or modify it with an item",
    选择是否发动装备效果: "Choose whether to activate your equipment",
    查看并确认装备判定: "Review and confirm the equipment check",
    "再行动一次，或转入防御": "Attack again or switch to defense",
    "确认放弃将按死亡结算，返回起点": "Confirm surrender to respawn at Start",
    确认向对手投降: "Confirm surrender to your opponent",
    确认邀请对手快速战斗: "Confirm the Quick Battle invitation",
    等待对方回应快速战斗请求: "Waiting for your opponent to respond",
    "快速战斗结束，请查看结果": "Quick Battle complete. Review the result.",
    等待胜者执行斩杀: "Waiting for the winner to execute",
    战斗结算中: "Resolving battle",
    战斗判定: "Combat roll",
    攻击判定: "Attack roll",
    防御判定: "Defense roll",
    装备判定: "Equipment check",
    移动判定: "Movement roll",
    雨林判定: "Rainforest check",
    交锋判定: "Skirmish roll",
    休息升级判定: "Rest upgrade check",
    确认跳过离线玩家的回合: "Skip the offline player's turn",
    停在当前格: "Stop on this space",
    继续移动: "Continue moving",
    香蕉皮: "Banana peel",
    确认判定: "Confirm result",
    投掷雨林判定: "Roll the rainforest check",
    投骰移动: "Roll to move",
    结算当前格: "Resolve this space",
    结束回合: "End turn",
    投掷交锋判定: "Roll for the skirmish",
    "回复 5 点生命": "Recover 5 HP",
    掷骰争取升级: "Roll for an upgrade",
    "5–6 成功": "Succeed on 5–6",
    挑战原初之王: "Challenge the Primordial King",
    返回起点: "Return to Start",
    升级一次: "Gain an upgrade",
    放弃领取: "Decline reward",
    重新选择目标: "Choose another target",
    反转为失败: "Flip to failure",
    反转为成功: "Flip to success",
    反转装备判定: "Flip the equipment result",
    反转攻防结果: "Reverse the outcome of the attack",
    重掷我的判定: "Reroll my check",
    "回复 2 点生命": "Recover 2 HP",
    "下次攻击伤害 +1": "+1 damage on the next attack",
    逃离战斗: "Flee the battle",
    重新分配属性点: "Redistribute stat points",
    本次多掷一枚骰子: "Roll an extra die",
    选择目标: "Choose a target",
    双方展开骑士对决: "Apply Chivalry to both duelists",
    确认放弃并重生: "Confirm surrender and respawn",
    投降: "Surrender",
    确认投降: "Confirm surrender",
    斩杀: "Execute",
    快速战斗: "Quick Battle",
    发送快速战斗请求: "Send Quick Battle invitation",
    接受快速战斗: "Accept Quick Battle",
    拒绝快速战斗: "Decline Quick Battle",
    结束平局: "Accept draw",
    继续战斗: "Continue fighting",
    放弃战斗: "Surrender",
    再次行动: "Attack again",
    转入防御: "Switch to defense",
    封印: "Seal",
    放弃发动: "Skip activation",
    确认装备判定: "Confirm equipment check",
    确认攻击判定: "Confirm attack roll",
    当前成功: "Success",
    当前失败: "Failure",
    承受攻击: "Take the hit",
    掷骰防御: "Roll defense",
    无法攻击: "Cannot attack",
    跳过本轮: "Skip this round",
    行动用尽: "No actions left",
    结束本轮: "End this round",
    掷骰攻击: "Roll attack",
    "冒险开始。所有玩家从第 1 格出发。":
      "The adventure begins. Everyone starts on space 1.",
    "替偿木偶代替传说装备被弃置。":
      "The Sacrificial Effigy was discarded in place of legendary equipment.",
    "牌池暂时没有可领取的卡牌。": "There are no reward cards available.",
    "交锋平手，双方重新判定。": "Skirmish tied. Both players roll again.",
    "怪物战斗已保留，玩家回归后可继续。":
      "Monster battle paused until the player returns.",
    "战斗因玩家离线中断。": "Battle ended when a player went offline.",
    "左边的史莱姆已击败，接下来攻击右边。":
      "The left Slime was defeated. Attack the one on the right.",
    未造成伤害: "No damage",
    移动减益: "Movement penalty",
    "决斗双方均已离线，各自返回起点。":
      "Both duelists went offline and returned to Start.",
    "原初之王在落败时引爆自身！": "The Primordial King detonated on defeat!",
    "两只史莱姆分裂登场，先攻击左边。":
      "Two Slimes appeared. Attack the one on the left first.",
    "连续 5 轮无人受到实际伤害，双方生命相同，决斗平局。":
      "No damage for five rounds. The duelists have equal HP and draw.",
    "兽人防御成功，回复 1 点生命。":
      "The Orc defended successfully and recovered 1 HP.",
    "第 10 轮结束或被击败时引爆自身，造成 8 点实际伤害。挑战者须在爆炸后存活才获胜。":
      "Detonates at the end of round 10 or on defeat, dealing 8 actual damage. The challenger must survive the explosion to win.",
    当前无法执行这个行动: "This action is unavailable right now.",
    "当前无法执行此战斗行动。": "This combat action is unavailable right now.",
  }),
);

const finalEffects = new Map();
for (const [id, card] of Object.entries(cards)) {
  const en = englishCards[id];
  phrases.set(card.name, en.name);
  for (let i = 0; i < card.effects.length; i++) {
    const effect = card.effects[i];
    const translation = en.effects[i];
    phrases.set(effect, translation);
    if (id.startsWith("b")) {
      const finalEffect = effect.replace(
        /傲慢|嫉妒|暴怒|怠惰|贪婪|暴食|色欲/g,
        "原初之王",
      );
      const finalTranslation = translation.replace(
        /\b(?:Pride|Envy|Wrath|Sloth|Greed|Gluttony|Lust)\b/g,
        (name, index) =>
          index === 0 ? "The Primordial King" : "the Primordial King",
      );
      finalEffects.set(finalEffect, finalTranslation);
      if (finalEffect !== effect) phrases.set(finalEffect, finalTranslation);
    }
  }
}

// Named slots distinguish a player's identity from the surrounding prose, even
// when their chosen name is also a stat, action, or card name.
const messages = [
  [
    "{p} 触发并弃置归途传承印，三项属性各永久 +1。",
    "{p} used and discarded the Homeward Seal. All three stats permanently increased by 1.",
  ],
  ["重生之“{p}”TM又重生了", "Reborn: “{p}” respawned. Again. Damn it."],
  ["重生之“{p}”依旧是小兵", "Reborn: “{p}” is still a lowly recruit."],
  ["{p}掉线了", "{p} disconnected."],
  ["{p} 在起点以 10 点生命重生。", "{p} respawned at Start with 10 HP."],
  ["{p} 获得随机升级，{stat} +1。", "{p} gained a random upgrade: {stat} +1."],
  ["{p} 收下了一件道具。", "{p} took an item."],
  ["{p} 装备了{card}。", "{p} equipped {card}."],
  [
    "{p} 掉线判负并返回起点。{q} 可自选一次升级。",
    "{p} forfeited by disconnecting and returned to Start. {q} may choose an upgrade.",
  ],
  [
    "{p} 赢得决斗。{q} 的{stat}点数 +1。胜者已净化骑士精神，本次无升级。",
    "{p} won the duel. {q} gained 1 {stat}. The winner dispelled Chivalry and receives no upgrade.",
  ],
  [
    "{p} 赢得决斗。{q} 的{stat}点数 +1。",
    "{p} won the duel. {q} gained 1 {stat}.",
  ],
  ["{p} 赢得决斗，获得 1 次升级。", "{p} won the duel and gained an upgrade."],
  [
    "{p} 逃离最终头目，按战败结算。",
    "{p} fled the final boss and was defeated.",
  ],
  ["{p} 逃离战斗。", "{p} fled the battle."],
  ["{p} 击败原初之王，赢得本局！", "{p} defeated the Primordial King and won!"],
  ["{p} 击败原初之王，赢得本局。", "{p} defeated the Primordial King and won."],
  ["{p} 击败怪物。", "{p} defeated the monster."],
  [
    "{p} 经传送门抵达第 {n} 格。",
    "{p} traveled through a portal to space {n}.",
  ],
  [
    "{p} 触发陷阱，但没有可扣除的永久升级。",
    "{p} triggered a trap with no permanent upgrades to lose.",
  ],
  ["{p} 移动至第 {n} 格。", "{p} moved to space {n}."],
  ["{p} 踩到第 {n} 格的香蕉皮。", "{p} stepped on a banana peel on space {n}."],
  [
    "{p} 踩到香蕉皮，停在第 {n} 格。",
    "{p} stepped on a banana peel and stopped on space {n}.",
  ],
  [
    "{p} 使用跨步符前进至第 {n} 格。",
    "{p} used a Stepstone Charm to advance to space {n}.",
  ],
  [
    "{p} 的逐客路障使 {q} 后退 2 格。",
    "{p}'s Trespasser's Barricade pushed {q} back 2 spaces.",
  ],
  ["{p} 与 {q} 同格交锋。", "{p} and {q} skirmish on the same space."],
  [
    "{p} 为擂主，先攻击挑战者 {q}。",
    "{p} holds the arena and attacks challenger {q} first.",
  ],
  ["{p} 在沙漠后退至第 {n} 格。", "The desert pushed {p} back to space {n}."],
  ["{p} 受到 1 点火山伤害。", "{p} took 1 volcanic damage."],
  [
    "{p} 使用凤凰之泪满血复活。",
    "{p} used a Phoenix's Tear to revive at full HP.",
  ],
  ["{p} 的{check}判定为 {result}。", "{p}'s {check} check: {result}."],
  [
    "{p} 雨林判定失败，无法移动。",
    "{p} failed the rainforest check and cannot move.",
  ],
  ["{p} 休息格升级判定失败。", "{p} failed the rest upgrade check."],
  [
    "{p} 交锋落败，后退 1 格。",
    "{p} lost the skirmish and moved back one space.",
  ],
  ["{p} 留在当前格。", "{p} stayed on the same space."],
  ["{p} 使用了{card}。", "{p} used {card}."],
  [
    "{p} 回到起点，当前生命 {n}（+{m}）。",
    "{p} returned to Start with {n} HP (+{m}).",
  ],
  [
    "{p} 净化了香蕉皮，继续移动。",
    "{p} cleansed the banana peel and continued moving.",
  ],
  ["{p} 为 {q} 的{stat}提升 {n} 点。", "{p} increased {q}'s {stat} by {n}."],
  ["{p} 为 {q} 的{stat}降低 1 点。", "{p} reduced {q}'s {stat} by 1."],
  ["{p} 的{stat}提升 {n} 点。", "{p} gained {n} {stat}."],
  ["{p} 的{stat}降低 1 点。", "{p} lost 1 {stat}."],
  ["{p} 在休息格回复生命。", "{p} recovered HP at a rest space."],
  [
    "{p} 放弃最终挑战，返乡获得 1 次升级。",
    "{p} declined the final challenge and returned to Start for an upgrade.",
  ],
  [
    "在线玩家确认跳过 {p} 的回合。",
    "The online players voted to skip {p}'s turn.",
  ],
  ["{p} 已重新连接。", "{p} reconnected."],
  ["{p} 暂时离线。", "{p} went offline."],
  ["{tier}升至 {n} 级。", "{tier} rose to level {n}."],
  ["{tier}降至 {n} 级。", "{tier} fell to level {n}."],
  [
    "{p}的名刀司命挡下了致命伤害。",
    "{p}'s Blade of Fate prevented lethal damage.",
  ],
  [
    "{p}消耗凤凰之泪，满血复活。",
    "{p} consumed a Phoenix's Tear and revived at full HP.",
  ],
  ["封印了{a}的效果「{effect}」。", "Sealed an effect of {a}: {effect}"],
  ["{p}与{card}开始战斗。", "{p} entered battle against {card}."],
  ["{p}与{q}开始决斗。", "{p} and {q} began a duel."],
  ["{a}死亡时触发了反击。", "{a} counterattacked on defeat."],
  [
    "连续 5 轮无人受到实际伤害，{p}以较高生命赢得决斗。",
    "No damage for five rounds. {p} won the duel with higher HP.",
  ],
  ["{a}在第 10 轮结束时自爆！", "{a} detonated at the end of round 10!"],
  [
    "护盾抵挡 {n} 点攻击判定，剩余耐久 {m}。",
    "The shield blocked {n} attack points. Durability remaining: {m}.",
  ],
  [
    "{a}攻击 {n} 对 {b}防御 {m}，{result}，造成 {damage} 点伤害。",
    "{a}'s Attack {n} vs. {b}'s Defense {m}. {result}, dealing {damage} damage.",
  ],
  [
    "{a}攻击 {n} 对 {b}防御 {m}，{result}。",
    "{a}'s Attack {n} vs. {b}'s Defense {m}. {result}.",
  ],
  [
    "{a}的荆棘战甲反击，造成 {n} 点伤害。",
    "{a}'s Thorn Armor retaliated for {n} damage.",
  ],
  ["{a}获得一次追击。", "{a} gained a follow-up attack."],
  ["{a}无法攻击。", "{a} cannot attack."],
  ["{p}使用了{card}。", "{p} used {card}."],
  [
    "{p}发动{card}，判定 {n}，{result}。",
    "{p} activated {card}: {n}, {result}.",
  ],
  ["{p}放弃战斗，按死亡结算。", "{p} surrendered and suffered defeat."],
  ["{p}邀请对手快速战斗。", "{p} invited their opponent to Quick Battle."],
  ["{p}拒绝了快速战斗请求。", "{p} declined the Quick Battle invitation."],
  ["{p}接受了快速战斗请求。", "{p} accepted the Quick Battle invitation."],
  ["{p}已投降，等待对方斩杀。", "{p} surrendered and is awaiting execution."],
  ["{p}斩杀了{q}。", "{p} executed {q}."],
  ["{p}发动了震魂锤。", "{p} activated the Shock Hammer."],
  [
    "需要 1 至 {n} 名不同的玩家",
    "Between 1 and {n} distinct players are required.",
  ],
];

const fragments = [
  ["替{p}选择一项属性升级", "Choose a stat upgrade for {p}"],
  ["选择{card}的目标或点数", "Choose a target or die value for {card}"],
  ["确认后驱散{p}的全部{group}", "Confirm to dispel all {group} from {p}"],
  ["确认驱散{p}的全部{group}", "Dispel all {group} from {p}"],
  ["选择{p}的全部{group}", "Select all {group} on {p}"],
  ["装备封锁（{card}）", "Equipment locked ({card})"],
  ["封锁的{card}", "Locked: {card}"],
  ["{card}（左）", "{card} (left)"],
  ["{card}（右）", "{card} (right)"],
  ["指定 {n} 点", "Set the die to {n}"],
  ["下枚骰子为 {n}", "Set the next die to {n}"],
  ["剩余 {n} 次", "{n} remaining"],
  ["取得面朝下的道具 {n}", "Take face-down item {n}"],
  ["{result}（已反转）", "{result} (flipped)"],
  ["{n} 点", "{n}"],
  ["本场{stat} +1", "+1 {stat} for this battle"],
  ["{stat} {sign}", "{stat} {sign}"],
  ["移动判定 {sign}", "Movement roll {sign}"],
  ["判定值 {sign}", "Check total {sign}"],
  ["判定 {sign}", "Check {sign}"],
  ["{check}判定 {result}", "{check} check: {result}"],
  ["替换{card}", "Replace {card}"],
  ["放弃{card}", "Decline {card}"],
  ["取得{card}", "Take {card}"],
  ["弃置{card}", "Discard {card}"],
  ["使用{card}", "Use {card}"],
  ["发动{card}", "Activate {card}"],
];

const escapeRegex = (s) => s.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&");
const cardNames = Object.values(cards)
  .map((c) => c.name)
  .sort((a, b) => b.length - a.length);
const alternatives = (values) => values.map(escapeRegex).join("|");
const slot = /\{(\w+)\}/g;

function compile(templates, names) {
  const person = names.length ? "(?:" + alternatives(names) + "|.+?)" : ".+?";
  const sources = {
    p: person,
    q: person,
    a: person,
    b: person,
    n: "-?\\d+",
    m: "-?\\d+",
    damage: "\\d+",
    sign: "[+−-]\\d+",
    stat: "攻击|防御|行动",
    group: "增益|减益",
    tier: "普通怪物|精英怪物|头目",
    check: "移动|雨林|交锋|休息升级|攻击|防御|装备",
    card: alternatives(cardNames),
  };
  return templates.map(([source, english]) => {
    const fields = [];
    let pattern = "^",
      start = 0;
    for (const match of source.matchAll(slot)) {
      const field = match[1];
      fields.push(field);
      pattern +=
        escapeRegex(source.slice(start, match.index)) +
        "(" +
        (sources[field] ?? ".+?") +
        ")";
      start = match.index + match[0].length;
    }
    return {
      regex: new RegExp(pattern + escapeRegex(source.slice(start)) + "$", "su"),
      fields,
      english,
    };
  });
}

const recentTranslators = new Map();
function translator(players, monster) {
  const names = players
    .map((p) => (typeof p === "string" ? p : p.name))
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
  const final = monster === "final";
  const key = JSON.stringify([names, final]);
  if (recentTranslators.has(key)) return recentTranslators.get(key);
  const playerNames = new Set(names);
  const events = compile(messages, names);
  const options = compile(fragments, names);
  const actorName = (value) => (playerNames.has(value) ? value : render(value));
  const cache = new Map();

  function matchTemplate(value, templates) {
    for (const { regex, fields, english } of templates) {
      const match = regex.exec(value);
      if (!match) continue;
      return english.replace(slot, (_, field) => {
        const part = match[fields.indexOf(field) + 1];
        if (field === "p" || field === "q") return part;
        if (field === "a" || field === "b") return actorName(part);
        return render(part);
      });
    }
  }

  function convert(value) {
    if (final && finalEffects.has(value)) return finalEffects.get(value);
    if (phrases.has(value)) return phrases.get(value);
    // A check result inside a complete log sentence can itself contain a middle dot.
    const event = matchTemplate(value, events);
    if (event !== undefined) return event;
    const fragment = matchTemplate(value, options);
    if (fragment !== undefined) return fragment;
    if (value.includes(" · ")) {
      return value.split(" · ").map(render).join(" · ");
    }
    return value;
  }

  function render(value) {
    if (typeof value !== "string" || !/\p{Script=Han}/u.test(value))
      return value;
    if (cache.has(value)) return cache.get(value);
    const result = convert(value);
    // A long-lived room may produce a different message after every roll.
    if (cache.size >= 1024) cache.clear();
    cache.set(value, result);
    return result;
  }

  function withActorPrefix(value, candidate) {
    const name = candidate ?? names.find((n) => value.startsWith(n + " · "));
    return name && value.startsWith(name + " · ")
      ? name + " · " + render(value.slice(name.length + 3))
      : render(value);
  }

  const context = { render, actorName, withActorPrefix };
  if (recentTranslators.size >= 6)
    recentTranslators.delete(recentTranslators.keys().next().value);
  recentTranslators.set(key, context);
  return context;
}

export function gameText(value, players = [], monster) {
  const context = translator(players, monster);
  if (
    typeof value === "string" &&
    / · (?:攻击判定|防御判定|装备判定|移动判定|雨林判定|交锋判定|休息升级判定|战斗判定|调运砝码)$/.test(
      value,
    )
  )
    return context.withActorPrefix(value);
  return context.render(value);
}

function displayRecord(record, context, players = []) {
  if (!record) return record;
  const result = { ...record };
  const cardName = cards[record.card]?.name;
  for (const field of ["label", "text", "summary", "detail", "result"]) {
    const value = record[field];
    if (Array.isArray(value)) result[field] = value.map(context.render);
    else if (typeof value === "string") {
      // Some names are also valid player names. A card action identifies its own heading.
      if (
        field === "label" &&
        record.id === "confirmItem" &&
        value.startsWith("确认 · " + cardName + " · ")
      ) {
        const target = value.slice(("确认 · " + cardName + " · ").length);
        result[field] =
          "Confirm · " +
          englishCards[record.card].name +
          " · " +
          context.actorName(target);
      } else if (
        field === "label" &&
        cardName &&
        value.startsWith(cardName + " · ")
      ) {
        const suffix = value.slice(cardName.length + 3);
        const target = record.target;
        const detail =
          target && suffix.startsWith(target + " · ")
            ? context.actorName(target) +
              " · " +
              context.render(suffix.slice(target.length + 3))
            : context.render(suffix);
        result[field] = englishCards[record.card].name + " · " + detail;
      } else if (field === "label" && record.id?.startsWith("target:")) {
        const target = players[Number(record.id.split(":")[1])];
        result[field] = context.withActorPrefix(value, target?.name);
      } else result[field] = context.render(value);
    }
  }
  if (typeof record.target === "string")
    result.target = context.actorName(record.target);
  return result;
}

function displayBattle(battle, context) {
  if (!battle) return battle;
  const result = displayRecord(battle, context);
  if (battle.strikeResult) {
    result.strikeResultKind =
      battle.strikeResult === "成功攻击"
        ? "attack"
        : battle.strikeResult === "成功防御"
          ? "defense"
          : battle.strikeResultKind;
    result.strikeResult = context.render(battle.strikeResult);
  }
  if (battle.itemMenu)
    result.itemMenu = displayRecord(battle.itemMenu, context);
  if (battle.effects) result.effects = battle.effects.map(context.render);
  if (battle.effectEntries)
    result.effectEntries = battle.effectEntries.map((e) =>
      displayRecord(e, context),
    );
  if (battle.statuses)
    result.statuses = Object.fromEntries(
      Object.entries(battle.statuses).map(([id, labels]) => [
        id,
        labels.map(context.render),
      ]),
    );
  if (battle.statusEntries)
    result.statusEntries = Object.fromEntries(
      Object.entries(battle.statusEntries).map(([id, entries]) => [
        id,
        entries.map((e) => displayRecord(e, context)),
      ]),
    );
  for (const key of ["attackRoll", "defenseRoll", "equipmentRoll", "last"]) {
    if (battle[key]) result[key] = displayRecord(battle[key], context);
  }
  return result;
}

export function localizeGame(game, language) {
  if (!game || !/^en(?:-|$)/i.test(language || "")) return game;
  const players = game.players || [];
  const context = translator(players, game.battle?.monster);
  const result = { ...game };
  if (game.players)
    result.players = game.players.map((p) => ({
      ...p,
      ...(p.statusEntries && {
        statusEntries: p.statusEntries.map((e) => displayRecord(e, context)),
      }),
      ...(p.statuses && {
        statuses: p.statuses.map((e) =>
          typeof e === "string" ? context.render(e) : displayRecord(e, context),
        ),
      }),
    }));
  if (game.actions)
    result.actions = game.actions.map((a) =>
      displayRecord(a, context, game.players),
    );
  if (game.log) {
    const plain = translator(players);
    result.log = game.log.map((message) =>
      message.startsWith("封印了原初之王的效果")
        ? translator(players, "final").render(message)
        : plain.render(message),
    );
  }
  if (game.prompt)
    result.prompt = context.withActorPrefix(
      game.prompt,
      game.players?.find((p) => p.id === game.actor)?.name,
    );
  if (game.dice) {
    result.dice = displayRecord(game.dice, context);
    if (game.dice.label)
      result.dice.label = context.withActorPrefix(game.dice.label);
    if (game.dice.review)
      result.dice.review = displayRecord(game.dice.review, context);
  }
  if (game.battle) result.battle = displayBattle(game.battle, context);
  if (game.itemMenu) result.itemMenu = displayRecord(game.itemMenu, context);
  if (game.announcements)
    result.announcements = game.announcements.map((e) =>
      displayRecord(e, context),
    );
  if (game.battleEffectEvents)
    result.battleEffectEvents = game.battleEffectEvents.map((e) => ({
      ...e,
      changes: e.changes.map((change) =>
        displayRecord(
          change,
          translator(players, e.monster ?? game.battle?.monster),
        ),
      ),
    }));
  if (game.combatEvents)
    result.combatEvents = game.combatEvents.map((e) => ({
      ...e,
      ...(e.frame && {
        frame: {
          ...e.frame,
          battle: displayBattle(
            e.frame.battle,
            translator(players, e.frame.battle?.monster),
          ),
        },
      }),
    }));
  return result;
}
