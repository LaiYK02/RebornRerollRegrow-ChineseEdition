import assert from "node:assert/strict";
import test from "node:test";
import { gameText, localizeGame } from "./assets/game-en.mjs";
import { englishCards } from "./assets/cards-en.mjs";
import { cards } from "./cards.mjs";
import { act, newGame, view } from "./game.mjs";

const fixed = () => 0.999999;
const die = (n) => () => (n - 0.5) / 6;
const english = (game, id = "a") => localizeGame(view(game, id), "en");

test("English prompts, actions, dice and logs preserve names, IDs and the canonical Chinese view", () => {
  const name = "确认判定 · 攻击";
  const g = newGame([{ id: "a", name }], fixed);
  const src = view(g, "a");
  const original = structuredClone(src);
  const en = localizeGame(src, "en-US");
  assert.equal(en.players[0].name, name);
  assert.equal(en.prompt, name + " · Ready to move");
  assert.deepEqual(en.actions[0], { id: "roll", label: "Roll to move" });
  assert.equal(localizeGame(src, "zh"), src);
  assert.deepEqual(src, original);
  act(g, "a", en.actions[0].id, die(1));
  const rolled = english(g);
  assert.equal(rolled.dice.label, name + " · Movement roll");
  assert.equal(rolled.dice.review.key, "board:a:move");
  assert.deepEqual(rolled.dice.values, [1]);
  assert.equal(rolled.actions[0].label, "Confirm result · 1");
  act(g, "a", rolled.actions[0].id);
  assert.ok(english(g).log.includes(name + " moved to space 2."));
  const chat = [{ text: "不要改写我的聊天内容", name }];
  assert.equal(localizeGame({ ...src, chat }, "en").chat, chat);
});

test("staged effect choices, history and announcements render without exposing an opponent's hand", () => {
  const g = newGame(
    [
      { id: "a", name: "Alex" },
      { id: "b", name: "自己 · 行动" },
    ],
    fixed,
  );
  const [p, q] = g.players;
  p.items = ["i15"];
  q.movePenalty = -2;
  q.items = ["i13"];
  act(g, "a", "use:i15");
  const first = english(g);
  const choice = first.actions.find((a) => a.effectType === "debuff");
  assert.equal(choice.label, "Select all debuffs on " + q.name);
  assert.equal(choice.targetId, q.id);
  assert.equal(first.players[1].items, undefined);
  act(g, "a", choice.id);
  const en = english(g);
  assert.equal(en.itemMenu.target, q.name);
  assert.equal(
    en.itemMenu.summary,
    "Confirm to dispel all debuffs from " + q.name,
  );
  assert.deepEqual(en.itemMenu.detail, ["Movement roll -2"]);
  assert.equal(english(g, "b").itemMenu, null);
  act(g, "a", en.actions.find((a) => a.id.endsWith(":confirm")).id);
  assert.equal(q.movePenalty, 0);
  assert.ok(english(g).log.includes("Alex used Greater Cleanse."));
  assert.equal(
    gameText("重生之“" + q.name + "”依旧是小兵", g.players),
    "Reborn: “" + q.name + "” is still a lowly recruit.",
  );
});

test("the final boss, persistent effect events and past combat frames each use their own subject", () => {
  const g = newGame([{ id: "a", name: "Alex" }], fixed);
  const p = g.players[0];
  p.gear = ["l01"];
  p.pos = 100;
  g.phase = "finish";
  act(g, p.id, "challenge", die(1));
  const battle = english(g).battle;
  assert.ok(
    battle.effectEntries.every((e) => !/\p{Script=Han}/u.test(e.label)),
  );
  const before = english(g);
  const binding = before.actions.find((a) => a.id === "bind:b03.1");
  assert.equal(
    binding.label,
    "Seal · The Primordial King gains 1 Attack each round.",
  );
  act(g, p.id, binding.id);
  const effect = english(g).battleEffectEvents.at(-1);
  assert.equal(effect.monster, "final");
  assert.equal(effect.changes[0].id, "b03.1");
  assert.equal(
    effect.changes[0].label,
    "The Primordial King gains 1 Attack each round.",
  );
  assert.ok(
    english(g).log.some((msg) =>
      msg.includes(
        "Sealed an effect of The Primordial King: The Primordial King",
      ),
    ),
  );

  const src = view(g, p.id);
  src.combatEvents = ["b03", "final"].map((id) => ({
    attacker: "$monster",
    defender: p.id,
    frame: {
      battle: {
        monster: id,
        effects: [cards.b03.effects[0]],
        strikeResult: "成功防御",
      },
      players: [p],
    },
  }));
  const replay = localizeGame(src, "en").combatEvents;
  assert.deepEqual(
    replay.map((e) => e.frame.battle.effects[0]),
    [
      englishCards.b03.effects[0],
      "The Primordial King gains 1 Attack each round.",
    ],
  );
  assert.equal(replay[1].frame.battle.strikeResultKind, "defense");
  assert.equal(replay[1].frame.battle.strikeResult, "Defense succeeded");
  assert.equal(src.combatEvents[1].frame.battle.strikeResult, "成功防御");
});

test("all published card and effect names, and the live log formats, have English equivalents", () => {
  for (const [id, card] of Object.entries(cards)) {
    assert.equal(gameText(card.name), englishCards[id].name, id);
    card.effects.forEach((effect, i) =>
      assert.equal(gameText(effect), englishCards[id].effects[i], id + "." + i),
    );
  }
  const messages = [
    ["普通怪物升至 2 级。", "Normal monsters rose to level 2."],
    ["Alex 为 Robin 的攻击提升 1 点。", "Alex increased Robin's Attack by 1."],
    [
      "Alex 的休息升级判定为 3 点 · 成功（已反转）。",
      "Alex's Rest upgrade check: 3 · Success (flipped).",
    ],
    [
      "连续 5 轮无人受到实际伤害，Alex以较高生命赢得决斗。",
      "No damage for five rounds. Alex won the duel with higher HP.",
    ],
    [
      "史莱姆攻击 3 对 Alex防御 2，成功攻击，造成 1 点伤害。",
      "Slime's Attack 3 vs. Alex's Defense 2. Attack succeeded, dealing 1 damage.",
    ],
    [
      "Robin 掉线判负并返回起点。Alex 可自选一次升级。",
      "Robin forfeited by disconnecting and returned to Start. Alex may choose an upgrade.",
    ],
    [
      "在线玩家确认跳过 Robin 的回合。",
      "The online players voted to skip Robin's turn.",
    ],
    [
      "Robin 赢得决斗。Alex 的防御点数 +1。胜者已净化骑士精神，本次无升级。",
      "Robin won the duel. Alex gained 1 Defense. The winner dispelled Chivalry and receives no upgrade.",
    ],
  ];
  for (const [source, expected] of messages)
    assert.equal(gameText(source, ["Alex", "Robin"]), expected);
});

test("Quick Battle and surrender translate actions and outcomes without changing IDs or player names", () => {
  const players = [
    { id: "a", name: "快速骑士" },
    { id: "b", name: "Robin" },
  ];
  const src = {
    players,
    actor: "a",
    prompt: "快速骑士 · 等待胜者执行斩杀",
    actions: [
      { id: "execute", label: "斩杀" },
      { id: "acceptQuick", label: "接受快速战斗" },
      { id: "finishQuickDraw", label: "结束平局" },
    ],
    log: [
      "快速骑士邀请对手快速战斗。",
      "Robin接受了快速战斗请求。",
      "快速骑士已投降，等待对方斩杀。",
      "Robin斩杀了快速骑士。",
      "Robin 赢得决斗。快速骑士 的攻击点数 +1。",
      "快速骑士 的攻击提升 1 点。",
    ],
  };
  const en = localizeGame(src, "en");
  assert.deepEqual(en.actions, [
    { id: "execute", label: "Execute" },
    { id: "acceptQuick", label: "Accept Quick Battle" },
    { id: "finishQuickDraw", label: "Accept draw" },
  ]);
  assert.equal(en.prompt, "快速骑士 · Waiting for the winner to execute");
  assert.deepEqual(en.log, [
    "快速骑士 invited their opponent to Quick Battle.",
    "Robin accepted the Quick Battle invitation.",
    "快速骑士 surrendered and is awaiting execution.",
    "Robin executed 快速骑士.",
    "Robin won the duel. 快速骑士 gained 1 Attack.",
    "快速骑士 gained 1 Attack.",
  ]);
});
