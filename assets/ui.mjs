import { cards } from "../cards.mjs";
import { t, cardFor } from "./i18n.mjs?v=20261202b";
export const esc = (x = "") =>
  String(x ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const paths = {
  cards:
    '<rect x="6" y="4" width="14" height="17" rx="2"/><path d="M4 17 2 5l11-3M10 13l3-4 3 4-3 4z"/>',
  book: '<path d="M3 4q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1zM12 5v15"/>',
  sound: '<path d="m3 9 4 0 5-5v16l-5-5H3zM15 8q4 4 0 8m3-11q7 7 0 14"/>',
  mute: '<path d="m3 9 4 0 5-5v16l-5-5H3zM16 9l5 6m0-6-5 6"/>',
  expand: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  knight:
    '<path d="M5 12a7 7 0 0 1 14 0v5l-7 5-7-5zM5 13l14-2M9 14v3m3-4v5m3-5v3M12 5l2-3 4 1-4 3"/>',
  sword: '<path d="m3 21 7-7m-5-2 7 7m-4-5L17 4l4-1-1 5-10 8"/>',
  shield: '<path d="m12 2 8 3v7q-1 6-8 10-7-4-8-10V5zM12 6v11"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  door: '<path d="M13 3h7v18h-7M3 12h12m-5-5 5 5-5 5"/>',
  pen: '<path d="m4 16 12-12 4 4L8 20l-5 1zM13 7l4 4"/>',
  users:
    '<circle cx="9" cy="7" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m1 3q5 1 5 6"/>',
  leaf: '<path d="M3 20C7 16 10 12 16 7M5 16C1 5 12 5 21 3c-1 10-5 17-16 13z"/>',
  desert:
    '<path d="M2 19h20M5 18l6-11 6 11M13 17l3-6 5 7"/><circle cx="18" cy="5" r="2"/>',
  forest:
    '<path d="m7 2-5 9h3l-4 6h12l-4-6h3zM7 17v5m9-18-3 6 4 7h5l-3-6h2zM17 17v5"/>',
  fire: '<path d="M13 2c2 7-3 8 0 11l4-5c8 9 0 15-5 14S1 17 6 10l1 4c1-5 4-7 6-12z"/>',
  map: '<path d="m2 5 7-2 6 3 7-2v15l-7 2-6-3-7 2zM9 3v15m6-12v15"/>',
  key: '<circle cx="8" cy="9" r="5"/><path d="m12 12 9 9m-5-5 3-3m-1 5 3-3"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  chest: '<path d="M3 11V8q0-4 4-4h10q4 0 4 4v3zm0 0v9h18v-9M10 11v4h4v-4"/>',
  item: '<path d="M8 3h8M9 3v5l-5 7q-2 6 4 6h8q6 0 4-6l-5-7V3M7 14h11"/>',
  portal:
    '<ellipse cx="12" cy="12" rx="8" ry="10"/><path d="M13 7c-7 1-6 12 0 9 3-2 3-7-1-6"/>',
  rest: '<path d="M3 20 20 16M4 16l16 5M12 2c1 5 9 8 3 12q-7 4-9-2-1-3 3-6l1 4z"/>',
  crown: '<path d="m2 6 5 4 5-7 5 7 5-4-3 12H5zM5 21h14"/>',
  skull:
    '<path d="M7 18v3h10v-3c8-4 4-15-5-15S0 14 7 18z"/><circle cx="8" cy="11" r="1.5"/><circle cx="16" cy="11" r="1.5"/><path d="m11 16 1-2 1 2"/>',
  flag: '<path d="M5 22V3m1 1c6-4 8 4 15 0v9c-7 4-10-4-15 0"/>',
  duel: '<path d="m3 3 4 1 13 15-2 2L5 7zM4 20l6-7m4-4 5-6 2 1-4 6m-3 10 6-6M3 14l7 7"/>',
  log: '<path d="M5 4h15v17H5zM8 8h9M8 12h9m-9 4h6"/>',
  chat: '<path d="M3 4h18v13H9l-6 4zM7 9h10m-10 4h6"/>',
  send: '<path d="m2 3 20 9-20 9 4-9zm4 9h16"/>',
  step: '<path d="m3 17 6-1 1-10 5 1 1 7 5 3v3H3z"/>',
  dice: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 7h.1m5 5h.1m5 5h.1"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  settings:
    '<circle cx="12" cy="12" r="3"/><path d="M9.5 3h5l.7 2.7 1.7 1 2.8-.8 2.5 4.3-2 2v1.8l2 2-2.5 4.3-2.8-.8-1.7 1-.7 2.5h-5l-.7-2.5-1.7-1-2.8.8-2.5-4.3 2-2v-1.8l-2-2 2.5-4.3 2.8.8 1.7-1z"/>',
  copy: '<path d="M7 7V3h13v14h-4"/><rect x="3" y="7" width="13" height="14" rx="2"/>',
  heart: '<path d="M12 21 3 12C-2 3 9 0 12 8c3-8 14-5 9 4z"/>',
};
export const icon = (k) =>
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' +
  (paths[k] || paths.dice) +
  "</svg>";
const cardArtVersion = "?v=20261204";
export function art(id, cls = "") {
  return (
    '<img class="' +
    cls +
    '" alt="' +
    esc(id === "knight" ? t("骑士", "Knight") : cardFor(id)?.name) +
    '" src="./assets/cards/' +
    (cards[id] ||
    ["knight", "magicdie", "camp", "portal", "chest", "bag"].includes(id)
      ? id
      : "knight") +
    ".jpg" +
    cardArtVersion +
    '">'
  );
}
export function textLines(value) {
  return String(value ?? "")
    .split(/\r?\n/)
    .map((line) => esc(line))
    .join("<br>");
}
export function cardEffects(card) {
  return [...new Set([card?.text, ...(card?.effects || [])].filter(Boolean))]
    .map(
      (effect) =>
        "<span>" +
        textLines(
          effect.replace(
            /\s*[（(]\s*(?:(?:仅\s*)?\d+\s*张|(?:only\s+)?\d+\s+cop(?:y|ies))\s*[）)]\s*$/iu,
            "",
          ),
        ) +
        "</span>",
    )
    .join("");
}
function cardTheme(id) {
  if (id === "knight") return "knight";
  if (id === "final") return "monster-final";
  const kind = cards[id]?.kind;
  if (kind === "普通装备") return "gear-common";
  if (kind === "传说装备") return "gear-legendary";
  return (
    {
      n: "monster-normal",
      e: "monster-elite",
      b: "monster-boss",
      i: "item",
    }[id?.[0]] || "knight"
  );
}
function portraitStat(stat, value, description = value) {
  const attack = stat === "attack";
  const label =
    (attack ? t("攻击 ", "Attack ") : t("防御 ", "Defense ")) + description;
  return (
    '<span class="portrait-stat" data-card-stat="' +
    stat +
    '" title="' +
    esc(label) +
    '" aria-label="' +
    esc(label) +
    '">' +
    icon(attack ? "sword" : "shield") +
    "<b>" +
    esc(value) +
    "</b></span>"
  );
}
function portraitHp(hp, max = hp) {
  const label = t("生命 ", "HP ") + hp + " / " + max;
  return (
    '<span class="portrait-hp" title="' +
    esc(label) +
    '" aria-label="' +
    esc(label) +
    '">' +
    icon("heart") +
    "<b>" +
    esc(hp) +
    "</b></span>"
  );
}

export function portraitCard(id, mode = "summary") {
  const card = cardFor(id);
  if (!card) return "";
  const theme = cardTheme(id);
  const monster = theme.startsWith("monster-");
  const inspect = mode === "detail";
  const wrapper = inspect ? "article" : "span";
  const name = esc(card.name);
  const label = monster
    ? ""
    : '<small class="portrait-kind">' + esc(card.kind) + "</small>";
  const title = inspect
    ? '<h2 class="card-name">' + name + "</h2>"
    : '<strong class="card-name">' + name + "</strong>";
  const stats = card.hp
    ? id === "final"
      ? portraitStat(
          "attack",
          "×4",
          t("对手防御 × 4", "opponent's Defense × 4"),
        ) +
        portraitStat(
          "defense",
          "×4",
          t("对手攻击 × 4", "opponent's Attack × 4"),
        )
      : portraitStat("attack", card.atk) + portraitStat("defense", card.def)
    : "";
  const effects = mode === "gallery" ? "" : cardEffects(card);
  const quote = inspect && card.quote;
  const rules =
    effects || quote
      ? '<span class="portrait-rules">' +
        (theme === "item"
          ? '<small class="portrait-effect">' +
            t("使用效果", "Effect") +
            "</small>"
          : "") +
        '<span class="card-effects">' +
        effects +
        "</span>" +
        (quote ? '<span class="quote">' + textLines(quote) + "</span>" : "") +
        "</span>"
      : "";
  return (
    "<" +
    wrapper +
    ' class="card-face" data-card-theme="' +
    theme +
    '">' +
    (inspect
      ? '<header class="portrait-title">'
      : '<span class="portrait-title">') +
    label +
    title +
    (inspect ? "</header>" : "</span>") +
    '<span class="portrait-art">' +
    art(id) +
    stats +
    "</span>" +
    (card.hp ? portraitHp(card.hp) : "") +
    rules +
    "</" +
    wrapper +
    ">"
  );
}
export function formatElapsed(ms) {
  const seconds = Math.max(0, Math.floor((ms || 0) / 1000));
  return [
    Math.floor(seconds / 3600),
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
}
export const palette = [
  "#348f98",
  "#4f83cc",
  "#d36755",
  "#8880b4",
  "#cb932d",
  "#648b51",
];
export const regions = [
  ["plain", "晨曦平原", "leaf", "#c9e3a4", "Plains"],
  ["desert", "流金沙漠", "desert", "#f3d79b", "Desert"],
  ["rainforest", "翡翠雨林", "forest", "#9fd3ae", "Rainforest"],
  ["volcano", "余烬火山", "fire", "#e9b1a4", "Volcano"],
];
export const tiles = {
  start: ["起点", "flag", "#379566", "Start"],
  finish: ["终点", "crown", "#a74832", "Finish"],
  normal: ["普通怪物", "skull", "#64774a", "Normal Monster"],
  elite: ["精英怪物", "skull", "#895c9b", "Elite Monster"],
  boss: ["七宗罪头目", "crown", "#ad4c44", "Seven Sins Boss"],
  chest: ["普通宝箱", "chest", "#997122", "Common Treasure"],
  legendaryChest: ["传说宝箱", "chest", "#8d388c", "Legendary Treasure"],
  item: ["道具", "item", "#397e99", "Item"],
  portal: ["传送门", "portal", "#7259a8", "Portal"],
  rest: ["休息", "rest", "#ac7837", "Rest"],
  duel: ["决斗", "duel", "#a54755", "Battle"],
  trap: ["陷阱 · 永久升级 −1", "skull", "#9b381e", "Trap · Permanent stat −1"],
};
export function regionLabel(id) {
  const region = regions.find(([key]) => key === id);
  return region ? t(region[1], region[4]) : "";
}
export function tileLabel(id) {
  const tile = tiles[id];
  return tile ? t(tile[0], tile[3]) : "";
}
export const hearts = (hp, max = 10) =>
  '<span class="hearts" aria-label="' +
  t("生命", "HP") +
  " " +
  esc(hp) +
  " / " +
  esc(max) +
  '">' +
  Array.from(
    { length: Math.min(30, max) },
    (_, i) => '<span class="' + (i < hp ? "" : "grayheart") + '">♥</span>',
  ).join("") +
  "</span>";
export const colorsafe = (c) => (/^#[0-9a-f]{6}$/i.test(c) ? c : palette[0]);
export const button = (cmd, label, ic = "", classes = "soft", extra = "") =>
  '<button type="button" class="' +
  classes +
  '" data-do="' +
  cmd +
  '" ' +
  extra +
  ">" +
  (ic ? icon(ic) : "") +
  label +
  "</button>";
function knightShowcard() {
  return (
    '<button type="button" class="showcard" data-detail="knight" aria-label="' +
    t("查看初始骑士", "Inspect the starting knight") +
    '">' +
    portraitCard("knight", "gallery") +
    "</button>"
  );
}
export function menu(profile, resume) {
  return (
    '<section class="menu"><div class="hero-title"><h1>' +
    t('<span class="pretitle">重生之</span>', "") +
    '<span class="title-main">' +
    t("我靠回城变强", "Reborn, Reroll, Regrow") +
    '</span></h1><div class="subtitle"><em></em>' +
    t("区域网卡牌桌游 · 1–5 人", "LAN card game · 1–5 players") +
    '<em></em></div></div><div class="camp">' +
    '<section class="setup paper"><div class="setup-title"><h2>' +
    icon("knight") +
    t("冒险者营地", "Adventurers' Camp") +
    '</h2><span class="lan-dot">LAN</span></div><label class="field-label" for="pname">' +
    t("骑士名字", "Knight name") +
    '</label><div class="name-field"><input id="pname" maxlength="16" autocomplete="off" value="' +
    esc(profile.name) +
    '" placeholder="' +
    t("输入你的名字", "Enter your name") +
    '">' +
    icon("pen") +
    '</div><div class="colors-row"><span class="field-label">' +
    t("角色颜色", "Knight color") +
    '</span><div class="swatches">' +
    palette
      .map(
        (c, i) =>
          '<button aria-label="' +
          t(
            ["青绿", "蓝", "珊瑚红", "紫", "金", "草绿"][i],
            ["Teal", "Blue", "Coral", "Purple", "Gold", "Green"][i],
          ) +
          '" aria-pressed="' +
          (profile.color === c) +
          '" class="swatch ' +
          (profile.color === c ? "selected" : "") +
          '" data-color="' +
          c +
          '" style="--color:' +
          c +
          '"></button>',
      )
      .join("") +
    "</div></div>" +
    button("create", t("创建房间", "Create Room"), "plus", "cta primary") +
    button("join", t("加入房间", "Join Room"), "door", "cta join") +
    button(
      "solo",
      resume
        ? t("继续单人冒险", "Resume Solo Adventure")
        : t("单人试炼", "Solo Adventure"),
      "",
      "sub-action",
    ) +
    "</section>" +
    knightShowcard() +
    '</div><footer class="trail"><div class="trail-label">' +
    icon("map") +
    t("冒险路线", "Adventure Route") +
    "</div>" +
    regions
      .map(
        (r, i) =>
          (i ? '<i class="route-line"></i>' : "") +
          '<div class="region"><i style="--region:' +
          r[3] +
          '">' +
          icon(r[2]) +
          "</i><div><strong>" +
          regionLabel(r[0]) +
          "</strong><small>" +
          String(i * 25 + 1).padStart(2, "0") +
          " — " +
          (i + 1) * 25 +
          "</small></div></div>",
      )
      .join("") +
    "</footer></section>"
  );
}
export function chat(room, showHeading = true) {
  return (
    '<section class="chat">' +
    (showHeading
      ? "<h3>" + icon("chat") + t("房间聊天", "Room Chat") + "</h3>"
      : "") +
    '<div class="chat-msg" aria-live="polite">' +
    chatMessages(room.chat) +
    '</div><form id="chat"><input maxlength="240" aria-label="' +
    t("聊天内容", "Chat message") +
    '" placeholder="' +
    t("说点什么…", "Write a message…") +
    '" autocomplete="off"><button class="soft" aria-label="' +
    t("发送", "Send") +
    '">' +
    icon("send") +
    "</button></form></section>"
  );
}
export function chatMessages(messages) {
  return messages.length
    ? messages
        .map(
          (m) =>
            "<p><b>" +
            esc(m.name) +
            "</b>" +
            t("　", " ") +
            esc(m.text) +
            "</p>",
        )
        .join("")
    : '<small class="muted">' +
        t("消息仅房内可见", "Messages stay in this room.") +
        "</small>";
}
export function lobby(r) {
  const host = r.hostId === r.you;
  return (
    '<section class="lobby paper"><div class="panel-heading"><h2>' +
    icon("users") +
    t("冒险准备室", "Adventure Lobby") +
    "</h2>" +
    button("leave", t("离开房间", "Leave Room"), "door") +
    '</div><div class="lobby-content"><div><b>' +
    t("骑士席位　", "Knight slots ") +
    r.players.length +
    ' / 5</b><div class="seats">' +
    r.players
      .map(
        (p) =>
          '<div class="seat ' +
          (p.online ? "" : "offline") +
          '" style="--pc:' +
          colorsafe(p.color) +
          '">' +
          art("knight") +
          "<b>" +
          esc(p.name) +
          "</b><small>" +
          (p.id === r.hostId ? t("房主", "Host") : t("骑士", "Knight")) +
          (p.online ? "" : t(" · 离线", " · Offline")) +
          "</small></div>",
      )
      .join("") +
    '</div><label class="field-label" for="address">' +
    t("邀请地址 · LAN / VPN", "Invite address · LAN / VPN") +
    '</label><div class="share"><select id="address" ' +
    (host ? "" : "disabled") +
    ">" +
    r.addresses.map(
      (a) =>
        '<option value="' +
        esc(a.address) +
        '" ' +
        (a.address === r.address ? "selected" : "") +
        ">" +
        esc(
          (a.name === "本机" ? t("本机", "This computer") : a.name) +
            " · " +
            new URL(a.url).host,
        ) +
        "</option>",
    ) +
    "</select>" +
    button("copy", t("复制", "Copy"), "copy") +
    "</div>" +
    (host
      ? button("start", t("开始游戏", "Start Game"), "dice", "cta primary")
      : "<p>" +
        t("等待房主开始游戏。", "Waiting for the host to start the game.") +
        "</p>") +
    (host
      ? button("destroy", t("解散房间", "Close Room"), "", "sub-action")
      : "") +
    '</div><div class="lobby-chat">' +
    chat(r) +
    "</div></div></section>"
  );
}
function slot(id, replacement, locked) {
  const name = esc(cardFor(id)?.name);
  return id
    ? '<button type="button" class="slot' +
        (locked ? " gear-locked" : "") +
        (replacement
          ? ' is-replaceable" data-card-choice="' + esc(replacement.id)
          : '" data-detail="' + esc(id)) +
        '" title="' +
        name +
        '"' +
        (replacement
          ? ' aria-label="' + t("可替换 ", "Replace ") + name + '"'
          : locked
            ? ' aria-label="' + t("已封锁 ", "Locked: ") + name + '"'
            : "") +
        ' data-gear-slot="' +
        esc(id) +
        '"' +
        ">" +
        art(id) +
        (locked ? '<i class="gear-lock-badge">' + icon("lock") + "</i>" : "") +
        "</button>"
    : '<span class="slot empty">·</span>';
}
function hud(p, me, b, active, replacements) {
  const stats = b?.actors?.includes(p.id)
    ? b.combatants?.[p.id] || p
    : p.effectiveStats || p;
  const sealed = b?.statusEntries?.[p.id]?.some(
    (entry) => entry.id === "gearSeal",
  );
  const gear =
    '<div class="gearline" aria-label="' +
    t("装备", "Equipment") +
    '">' +
    Array.from({ length: Math.max(3, p.gear.length) }, (_, i) =>
      slot(
        p.gear[i],
        replacements?.get(p.gear[i]),
        sealed || p.locked?.includes(p.gear[i]),
      ),
    ).join("") +
    "</div>";
  const stat = (symbol, value, label) =>
    '<span title="' +
    label +
    '" aria-label="' +
    label +
    " " +
    esc(value) +
    '">' +
    icon(symbol) +
    esc(value) +
    "</span>";
  return (
    '<section class="hud-card ' +
    (me ? "self " : "") +
    (b?.actors?.includes(p.id) && !b.monster ? "dueling " : "") +
    (active ? "seat-active " : "") +
    (!p.online ? "offline" : "") +
    '" data-player="' +
    esc(p.id) +
    '" style="--pc:' +
    colorsafe(p.color) +
    '"><div class="hud-body">' +
    knight(p, "avatar") +
    '<div class="hud-identity"><b>' +
    esc(p.name) +
    "</b>" +
    (p.online
      ? ""
      : '<small class="seat-offline">' + t("离线", "Offline") + "</small>") +
    hearts(p.hp) +
    '</div></div><div class="hud-stats">' +
    stat("sword", stats.atk, t("攻击", "Attack")) +
    stat("shield", stats.def, t("防御", "Defense")) +
    stat("step", stats.act, t("行动", "Action")) +
    (me ? "" : stat("item", p.itemCount, t("道具", "Items"))) +
    "</div>" +
    gear +
    "</section>"
  );
}
const hueByColor = [0, 40, 170, 98, 225, -55];
function knight(p, cls) {
  const angle = hueByColor[palette.indexOf(p.color)] ?? 0;
  return (
    '<img class="' +
    cls +
    '" src="./assets/cards/knight.jpg' +
    cardArtVersion +
    '" alt="' +
    t("骑士", "Knight") +
    '" style="--hue:' +
    angle +
    'deg">'
  );
}
export function snareLabel(p) {
  const penalty = "−" + Math.abs(p.movePenalty);
  return (
    cardFor("i17").name +
    " · " +
    t("下次移动判定 ", "Next movement check ") +
    penalty
  );
}
export function pawns(players) {
  return (
    '<div class="pawns" data-count="' +
    players.length +
    '">' +
    players
      .map((p) => {
        const snared = p.movePenalty < 0;
        const label = snared ? esc(p.name + " · " + snareLabel(p)) : "";
        return (
          '<span class="pawn"' +
          (snared ? ' data-snared title="' + label + '"' : "") +
          ' style="--pc:' +
          colorsafe(p.color) +
          '"><b>' +
          esc(p.name) +
          "</b>" +
          knight(p, "token-knight") +
          (snared
            ? '<span class="snare-badge" aria-hidden="true">−' +
              esc(Math.abs(p.movePenalty)) +
              "</span>"
            : "") +
          "</span>"
        );
      })
      .join("") +
    "</div>"
  );
}
const tilePictures = {
  start: "start",
  finish: "citadel",
  normal: "den",
  elite: "elite",
  boss: "crown",
  chest: "chest",
  legendaryChest: "chest",
  item: "item",
  portal: "gate",
  rest: "camp",
  duel: "duel",
};
export function board(g) {
  const preview = g.movementPreview;
  const route = new Set(preview?.path);
  return (
    '<div class="board"' +
    (preview ? " data-movement-preview" : "") +
    ">" +
    g.board
      .map((tile, i) => {
        const region = regions.find((r) => r[0] === tile.biome) || regions[0];
        const kind = tiles[tile.type];
        const residents = g.players.filter((p) => p.pos === i + 1);
        const reverse = Math.floor(i / 10) % 2;
        const pos = i + 1;
        const previewState =
          pos === preview?.final && pos !== preview?.to
            ? "final"
            : pos === preview?.to
              ? "destination"
              : pos === preview?.from
                ? "from"
                : route.has(pos)
                  ? "path"
                  : "";
        const label =
          pos +
          " · " +
          regionLabel(region[0]) +
          " · " +
          tileLabel(tile.type) +
          (tile.banana ? t(" · 有香蕉皮", " · Banana peel") : "") +
          (tile.boss ? " · " + cardFor(tile.boss)?.name : "") +
          ({
            from: t(" · 预计起点", " · Starting space"),
            path: t(" · 预计经过", " · On the preview route"),
            destination: t(" · 预计停止位置", " · Expected stop"),
            final: t(" · 预计结算落点", " · Expected landing space"),
          }[previewState] || "") +
          residents
            .filter((p) => p.movePenalty < 0)
            .map((p) => " · " + p.name + " · " + snareLabel(p))
            .join("");
        const pic = tilePictures[tile.type] || tile.biome;
        const style =
          "--zone:" +
          region[3] +
          ";--mark:" +
          kind[2] +
          ";grid-row:" +
          Math.floor(i / 10 + 1) +
          ";grid-column:" +
          (reverse ? 10 - (i % 10) : (i % 10) + 1);
        return (
          '<button class="tile site' +
          (residents.length ? " occupied" : "") +
          (tile.type === "legendaryChest" ? " legendary-chest" : "") +
          (tile.type === "trap" ? " trap-space" : "") +
          '" data-tile="' +
          pos +
          '"' +
          (previewState ? ' data-preview="' + previewState + '"' : "") +
          ' style="' +
          style +
          '" aria-label="' +
          esc(label) +
          '" title="' +
          esc(label) +
          '"><small class="tile-num">' +
          pos +
          '</small><img class="terrain-art" alt="" src="./assets/tiles/' +
          pic +
          '.jpg"><i class="type-dot"></i>' +
          (tile.type === "legendaryChest"
            ? '<span class="terrain-dot" aria-hidden="true">✦</span>'
            : "") +
          (tile.type === "trap"
            ? '<span class="trap-marker">' + icon("skull") + " −1</span>"
            : "") +
          (tile.banana
            ? '<img class="banana-marker" src="./assets/cards/i10.jpg' +
              cardArtVersion +
              '" alt="' +
              t("香蕉皮", "Banana peel") +
              '">'
            : "") +
          pawns(residents) +
          "</button>"
        );
      })
      .join("") +
    "</div>"
  );
}
export function parityLabel(parity) {
  if (parity === "even") return t("（视为偶数）", " (counts as even)");
  if (parity === "odd") return t("（视为奇数）", " (counts as odd)");
  return "";
}

export function diceLayout(count, width, height) {
  const minimum = Math.min(18, width, height);
  const maxColumns = Math.floor(width / minimum);
  const pageSize = Math.min(count, maxColumns * Math.floor(height / minimum));
  const idealRatio = Math.max(1, Math.min(2, width / height));
  let best = { columns: 1, size: minimum, balance: Infinity };
  for (let columns = 1; columns <= Math.min(pageSize, maxColumns); columns++) {
    const rows = Math.ceil(pageSize / columns);
    const size = Math.floor(Math.min(56, width / columns, height / rows));
    const balance = Math.abs(columns / rows - idealRatio);
    if (size > best.size || (size === best.size && balance < best.balance))
      best = { columns, size, balance };
  }
  return { columns: best.columns, size: best.size, pageSize };
}

export const dieCube =
  '<div class="dice-cell" data-face="1"><div class="dice-cube">' +
  Array.from(
    { length: 6 },
    (_, i) => '<i class="dice-face face-' + (i + 1) + '"></i>',
  ).join("") +
  "</div></div>";

function rollLine(r, label, result = "") {
  return r
    ? "<span><b>" +
        label +
        "</b> " +
        (r.dice?.length
          ? (r.dice.length > 6
              ? r.dice.length + t(" 枚", " dice")
              : r.dice.join(" + ")) + " → "
          : "") +
        "<strong>" +
        esc(r.total) +
        "</strong>" +
        parityLabel(r.parity) +
        (result ? '<em class="roll-outcome">' + esc(result) + "</em>" : "") +
        "</span>"
    : "";
}
const monsterFighter = "$monster";
function monsterName(b) {
  return b.slimes
    ? t("分裂史莱姆", "Split Slimes")
    : cardFor(b.form || b.monster)?.name || t("怪物", "Monster");
}
function laneLabel(index) {
  return index ? t("右侧", "Right") : t("左侧", "Left");
}
function combatantDefeated(g, id) {
  return (
    (id === monsterFighter
      ? g.battle.hp
      : g.players.find((p) => p.id === id)?.hp) <= 0
  );
}

function combatCard(id, p, b, active, role = "", enemy = null) {
  const monster = id === monsterFighter || !!enemy;
  const form = monster ? enemy?.form || b.form || b.monster : "knight";
  const split = monster && !enemy && b.slimes;
  const name = monster
    ? cardFor(enemy?.form)?.name || monsterName(b)
    : p?.name || t("骑士", "Knight");
  const stats = monster ? enemy || b : b.combatants?.[id] || p;
  const hp = monster ? stats.hp : (p?.hp ?? 10);
  const maxHp = monster ? stats.maxHp : 10;
  return (
    '<article class="combat-card' +
    (active ? " combat-current" : "") +
    (monster ? " combat-monster" : "") +
    (enemy?.targeted ? " combat-target" : "") +
    (enemy?.attacking ? " combat-enemy-attacking" : "") +
    '" data-combatant="' +
    esc(id) +
    '"' +
    (active ? ' aria-current="true"' : "") +
    ' data-card-theme="' +
    cardTheme(form) +
    '"><header class="combat-name portrait-title"><h3>' +
    esc(name) +
    "</h3>" +
    (active || role
      ? '<div class="combat-role">' +
        (role ? "<small>" + role + "</small>" : "") +
        (active
          ? '<small class="combat-turn">' + t("当前行动", "Active") + "</small>"
          : "") +
        "</div>"
      : "") +
    '</header><div class="combat-portrait portrait-art">' +
    (split
      ? '<div class="slime-pair">' +
        [0, 1]
          .map((index) => {
            const target = index === 2 - b.slimes;
            if (index === 0 && b.slimes === 1)
              return '<div class="split-slime empty-combat-seat" aria-hidden="true"></div>';
            const hp = target ? b.hp : b.maxHp;
            return (
              '<div class="split-slime' +
              (target ? ' target" data-combat-focus' : '"') +
              ">" +
              art("n01", "battle-art") +
              hearts(hp, b.maxHp) +
              "<b>" +
              laneLabel(index) +
              (target
                ? t(" · 当前目标", " · Target")
                : t(" · 等待出战", " · Waiting")) +
              "</b></div>"
            );
          })
          .join("") +
        "</div>"
      : monster
        ? art(form, "battle-art")
        : knight(p || {}, "battle-art token-knight")) +
    portraitStat("attack", stats?.atk ?? "—") +
    portraitStat("defense", stats?.def ?? "—") +
    "</div>" +
    (split
      ? ""
      : '<div class="combat-vitals">' +
        portraitHp(hp, maxHp) +
        hearts(hp, maxHp) +
        "</div>") +
    (monster &&
    !enemy &&
    b.rageBonus !== undefined &&
    (b.rageBonus || b.atk !== b.baseAtk)
      ? '<small class="attack-breakdown">' +
        t("基础 ", "Base ") +
        esc(b.baseAtk) +
        (b.rageBonus ? t(" · 蓄力 +", " · Rage +") + esc(b.rageBonus) : "") +
        "</small>"
      : "") +
    (monster && !enemy && b.shieldMax
      ? '<div class="boss-shield">' +
        icon("shield") +
        t(" 额外护盾 ", " Extra shield ") +
        '<meter min="0" max="' +
        esc(b.shieldMax) +
        '" value="' +
        esc(b.shield) +
        '" aria-label="' +
        t("剩余护盾", "Shield remaining") +
        '"></meter><b>' +
        esc(b.shield) +
        " / " +
        esc(b.shieldMax) +
        "</b></div>"
      : "") +
    "</article>"
  );
}

function combatRolls(b, id) {
  const rollOwner = (roll, lane) =>
    roll?.id === monsterFighter && lane != null
      ? b.enemies?.[lane]?.id || roll.id
      : roll?.id;
  const result =
    b.strikeResultKind ??
    { 成功攻击: "attack", 成功防御: "defense" }[b.strikeResult];
  const resultLabel =
    result && b.strikeResultKind
      ? b.strikeResult
      : result === "attack"
        ? t("成功攻击", "Attack succeeded")
        : t("成功防御", "Defense succeeded");
  return (
    '<div class="battle-rolls" data-roll-for="' +
    esc(id) +
    '">' +
    (rollOwner(b.attackRoll, b.attackingEnemy) === id
      ? rollLine(
          b.attackRoll,
          t("攻击判定", "Attack check"),
          result === "attack" ? resultLabel : "",
        )
      : "") +
    (rollOwner(b.defenseRoll, b.targetIndex) === id
      ? rollLine(
          b.defenseRoll,
          t("防御判定", "Defense check"),
          result === "defense" ? resultLabel : "",
        )
      : "") +
    "</div>"
  );
}

function effectTarget(option, content, type = "") {
  return option
    ? '<button type="button" class="effect-target' +
        (type ? " effect-group-target" : "") +
        '" data-action="' +
        esc(option.id) +
        '"' +
        (type ? ' data-effect-type="' + type + '"' : "") +
        ">" +
        content +
        "</button>"
    : "<p>" + content + "</p>";
}

function battleTargets(g) {
  const menu = g.battle?.itemMenu || g.itemMenu;
  return ["i12", "i13", "i14", "i15"].includes(menu?.card)
    ? (g.actions || []).filter((a) => a.source && a.targetId != null)
    : [];
}

function battleEffects(g, seats, options) {
  const b = g.battle,
    c = cardFor(b.form || b.monster);
  const monsterStanding =
    b.monster &&
    (b.enemies?.length
      ? b.enemies.some((enemy) => enemy.hp > 0)
      : !combatantDefeated(g, monsterFighter));
  const abilities =
    b.effectEntries || (b.effects || []).map((label) => ({ label }));
  const body = monsterStanding
    ? '<section class="monster-effects"><h4>' +
      t("怪物能力", "Monster Abilities") +
      "</h4>" +
      (abilities.length
        ? abilities
            .map((ability) =>
              effectTarget(
                options.find(
                  (a) => a.source === "monster" && a.effectKey === ability.id,
                ),
                textLines(ability.label),
              ),
            )
            .join("")
        : '<small class="effect-empty">' + t("无", "None") + "</small>") +
      "</section>"
    : "";
  const names = new Map(
    seats
      .filter(([id]) => id !== monsterFighter || !b.enemies?.length)
      .filter(([id]) => !combatantDefeated(g, id))
      .map(([id]) => [
        id,
        g.players.find((p) => p.id === id)?.name || monsterName(b),
      ]),
  );
  for (const [index, enemy] of (b.enemies || []).entries()) {
    if (enemy.hp > 0)
      names.set(
        enemy.id,
        laneLabel(index) +
          " · " +
          (cardFor(enemy.form)?.name || monsterName(b)),
      );
  }
  const sections = [];
  for (const id of names.keys()) {
    const statuses =
      b.statusEntries?.[id] ||
      (b.statuses?.[id] || []).map((label) => ({
        label,
        type: "debuff",
      }));
    const statusChoices = options.filter(
      (a) => a.source === "status" && a.targetId === id,
    );
    const groups = ["buff", "debuff"]
      .map((type) => {
        const entries = statuses.filter((status) => status.type === type);
        const heading =
          type === "buff" ? t("增益", "Buffs") : t("减益", "Debuffs");
        const groupChoice = statusChoices.find(
          (a) => a.effectType === type && !a.effectKey,
        );
        const groupLabels =
          groupChoice?.detail || entries.map((status) => status.label);
        return (
          '<div class="effect-group" data-effect-type="' +
          type +
          '">' +
          (!entries.length
            ? "<small>" +
              heading +
              '</small><span class="effect-empty">' +
              t("无", "None") +
              "</span>"
            : groupChoice
              ? effectTarget(
                  groupChoice,
                  "<b>" +
                    heading +
                    "</b>" +
                    groupLabels
                      .map((label) => "<span>" + textLines(label) + "</span>")
                      .join(""),
                  type,
                ) +
                entries
                  .filter((status) => !groupLabels.includes(status.label))
                  .map((status) => effectTarget(null, textLines(status.label)))
                  .join("")
              : "<small>" +
                heading +
                "</small>" +
                entries
                  .map((status) =>
                    effectTarget(
                      statusChoices.find((a) => a.effectKey === status.id),
                      textLines(status.label),
                    ),
                  )
                  .join("")) +
          "</div>"
        );
      })
      .join("");
    sections.push(
      '<section data-effect-target="' +
        esc(id) +
        '"><h4>' +
        esc(names.get(id)) +
        "</h4>" +
        groups +
        "</section>",
    );
  }
  return (
    '<aside class="passives" aria-label="' +
    t("特殊效果", "Special Effects") +
    '"><h3>' +
    t("特殊效果", "Special Effects") +
    "</h3>" +
    body +
    sections.join("") +
    (monsterStanding && c?.quote
      ? '<p class="quote">' + textLines(c.quote) + "</p>"
      : "") +
    "</aside>"
  );
}

export function battle(g) {
  const b = g.battle,
    c = cardFor(b.form || b.monster),
    first = b.first ?? b.actors[0],
    second = b.second ?? (b.monster ? monsterFighter : b.actors[1]),
    current = [first, second].includes(g.actor) ? g.actor : b.actorId;
  const seats = b.monster
    ? [[first], [second]]
    : [
        [second, t("挑战者", "Challenger")],
        [first, t("擂主", "Defending Champion")],
      ];
  const watchEnemy =
    b.attackingEnemy != null &&
    b.enemyAttackQueue?.length &&
    b.enemyAttackCount;
  const step = watchEnemy
    ? b.enemyAttackCount - b.enemyAttackQueue.length + 1
    : 0;
  const options = battleTargets(g);
  const battleSeat = ([id, role]) => {
    if (id === monsterFighter && b.enemies?.length) {
      return (
        '<div class="enemy-line">' +
        b.enemies
          .map((enemy, index) => {
            if (enemy.hp <= 0)
              return (
                '<div class="combat-seat empty-combat-seat" data-enemy-lane="' +
                index +
                '" aria-hidden="true"></div>'
              );
            const lane = laneLabel(index);
            const attacking = b.attackingEnemy === index;
            const awaitingDefense = b.enemyAttackQueue?.includes(index);
            const active =
              g.actor === enemy.id || (current === monsterFighter && attacking);
            const targeted =
              enemy.hp > 0 &&
              b.targetIndex === index &&
              b.attackingEnemy == null;
            const label =
              lane +
              (attacking
                ? t(" · 正在攻击", " · Attacking")
                : awaitingDefense
                  ? t(" · 待防御", " · Pending attack")
                  : targeted
                    ? t(" · 当前目标", " · Target")
                    : "");
            return (
              '<div class="combat-seat" data-enemy-lane="' +
              index +
              '">' +
              combatCard(enemy.id, null, b, active, label, {
                ...enemy,
                targeted,
                attacking,
              }) +
              combatRolls(b, enemy.id) +
              "</div>"
            );
          })
          .join("") +
        "</div>"
      );
    }
    if (combatantDefeated(g, id))
      return '<div class="combat-seat empty-combat-seat" aria-hidden="true"></div>';
    return (
      '<div class="combat-seat">' +
      combatCard(
        id,
        g.players.find((p) => p.id === id),
        b,
        id === current,
        role,
      ) +
      combatRolls(b, id) +
      "</div>"
    );
  };
  return (
    '<section class="battle"><h2 class="kicker">' +
    esc(
      b.monster
        ? cardFor(b.monster)?.kind || c?.kind
        : t("骑士决斗", "Knight Duel"),
    ) +
    " · " +
    t("第 " + esc(b.round) + " 轮", "Round " + esc(b.round)) +
    (watchEnemy
      ? t(" · 防御第 ", " · Defense ") +
        esc(step) +
        " / " +
        esc(b.enemyAttackCount) +
        t(" 次（", " (") +
        laneLabel(b.attackingEnemy) +
        t("）", ")")
      : "") +
    '</h2><div class="battle-layout"><div class="battle-field"><div class="combat-line' +
    (b.enemies?.length ? " combat-paired" : "") +
    '">' +
    seats
      .map(battleSeat)
      .join('<span class="combat-divider">' + icon("duel") + "</span>") +
    "</div></div>" +
    battleEffects(g, seats, options) +
    '</div><div class="combat-effects" aria-live="polite"></div></section>'
  );
}
export function actionItem(action) {
  return /^use:(i\d{2})(?::|$)/.exec(action.id)?.[1];
}

function detailsText(detail) {
  return Array.isArray(detail) ? detail.join(t("、", ", ")) : detail;
}

const commandIcons = {
  attack: "sword",
  defend: "shield",
  skip: "sword",
  roll: "dice",
  clash: "duel",
  heal: "heart",
  rest: "dice",
  end: "flag",
  return: "step",
  resolve: "map",
  confirm: "key",
  quickBattle: "dice",
  confirmQuick: "dice",
  acceptQuick: "flag",
  rejectQuick: "close",
  cancelQuick: "close",
  quickSurrender: "flag",
  finishQuickDraw: "flag",
  execute: "sword",
  confirmAttack: "key",
  confirmEquipment: "key",
  "check:accept": "key",
};
function renderAction(a) {
  const glyph = commandIcons[a.id];
  const style =
    a.id === "attack"
      ? " attack-command"
      : a.id === "defend"
        ? " defense-command"
        : "";
  const details = detailsText(a.detail);
  return (
    '<button type="button" class="choice-action' +
    style +
    (a.id === "decline" && a.card
      ? '" data-card-choice="'
      : '" data-action="') +
    esc(a.id) +
    '">' +
    (glyph
      ? '<span class="command-sigil">' + icon(glyph) + "</span>"
      : a.card
        ? art(a.card)
        : "") +
    '<span class="choice-label">' +
    textLines(a.label) +
    (details && !a.label.includes(details)
      ? "<small>" + textLines(details) + "</small>"
      : "") +
    "</span></button>"
  );
}

function handCards(me, items, menu, selected, replacements) {
  return (
    '<div class="item-hand' +
    (me.items.length > 8 ? " many-cards" : "") +
    '" aria-label="' +
    t("道具手牌", "Item hand") +
    '"' +
    (me.items.length ? "" : " hidden") +
    ">" +
    me.items
      .map((card, index) => {
        const replacement = replacements.get(card);
        const usable =
          replacement ||
          (menu
            ? menu.card === card
            : items.some((option) => actionItem(option) === card));
        const active = menu
          ? card === menu.card && me.items.indexOf(card) === index
          : selected?.index === index;
        const center = (me.items.length - 1) / 2;
        const offset = center ? (index - center) / center : 0;
        const maxTilt = Math.min(17, 6 + me.items.length * 2);
        const name = esc(cardFor(card)?.name);
        const label =
          name +
          (replacement
            ? t(" · 可替换", " · Can be replaced")
            : usable
              ? ""
              : t(" · 当前只可查看", " · View only"));
        return (
          '<button type="button" class="hand-card ' +
          (usable ? "is-usable" : "is-unavailable") +
          (replacement ? " is-replaceable" : "") +
          '" data-hand-item="' +
          esc(card) +
          '" data-item-index="' +
          index +
          '" aria-pressed="' +
          active +
          '" aria-label="' +
          label +
          (replacement ? '" data-card-choice="' + esc(replacement.id) : "") +
          '" title="' +
          name +
          '" style="--fan-index:' +
          index +
          ";--fan-angle:" +
          offset * maxTilt +
          "deg;--fan-drop:" +
          offset * offset * 20 +
          'px">' +
          portraitCard(card) +
          "</button>"
        );
      })
      .join("") +
    "</div>"
  );
}

function choiceControls(g, actions, menu, selected) {
  const card = menu?.card || selected?.card;
  const details = detailsText(menu?.detail);
  const heading = menu?.summary || menu?.target;
  const surrender = g.battle?.phase === "surrenderConfirm";
  if (!actions.length && !card) return "";
  return (
    '<div class="actions' +
    (card || surrender ? " options-open" : "") +
    '">' +
    (card
      ? '<div class="choice-header"><b>' +
        esc(cardFor(card)?.name) +
        "</b>" +
        (heading ? "<span>" + textLines(heading) + "</span>" : "") +
        (details
          ? '<small class="choice-summary">' + textLines(details) + "</small>"
          : "") +
        button(
          "inspectHand",
          t("道具说明", "Item Details"),
          "book",
          "dock-small",
          'data-card="' + esc(card) + '"',
        ) +
        "</div>"
      : surrender
        ? '<div class="choice-header"><b>' +
          (g.battle.monster
            ? t(
                "放弃战斗将按死亡结算，返回起点。",
                "Surrendering counts as a defeat. You will return to Start.",
              )
            : t(
                "确认放弃后，将由对手斩杀并结算决斗。",
                "If you surrender, your opponent must choose Execute to resolve the duel.",
              )) +
          "</b></div>"
        : "") +
    '<div class="action-row">' +
    actions.map(renderAction).join("") +
    (selected
      ? button(
          "cancelHand",
          t("取消", "Cancel"),
          "close",
          "choice-action choice-cancel",
        )
      : "") +
    "</div></div>"
  );
}

const quickBattlePhases = new Set([
  "quickConfirm",
  "quickOffer",
  "quickResult",
  "pvpExecute",
]);
const quickPanelActions = new Set([
  "confirmQuick",
  "cancelQuick",
  "acceptQuick",
  "rejectQuick",
  "quickSurrender",
  "finishQuickDraw",
  "execute",
]);

function quickBattleReport(result, fighterName) {
  const { rounds, strikes, draw, winnerId, fighters, history, reason } = result;
  const header = (labels) =>
    "<thead><tr>" +
    labels.map((label) => '<th scope="col">' + label + "</th>").join("") +
    "</tr></thead>";
  const statHeaders = header([
    t("骑士", "Knight"),
    t("生命", "HP"),
    t("攻击", "Attacks"),
    t("命中", "Hits"),
    t("伤害", "Damage"),
  ]);
  const hasReflection = history?.some((row) => row.thornDamage > 0);
  const checkHeaders = header([
    t("轮次", "Round"),
    t("交锋", "Exchange"),
    t("攻击值", "Attack"),
    t("防御值", "Defense"),
    t("实伤", "Damage"),
    ...(hasReflection ? [t("反伤", "Reflected")] : []),
  ]);
  const cells = (...values) =>
    values.map((value) => "<td>" + esc(value) + "</td>").join("");
  return (
    '<p class="quick-battle-result"><strong>' +
    (draw
      ? t("平局", "Draw")
      : esc(fighterName(winnerId)) + t(" 获胜", " wins")) +
    "</strong> · " +
    t(
      esc(rounds) + " 轮",
      esc(rounds) + (rounds === 1 ? " round" : " rounds"),
    ) +
    " · " +
    t(
      esc(strikes) + " 次攻击",
      esc(strikes) + (strikes === 1 ? " strike" : " strikes"),
    ) +
    "</p>" +
    (reason === "quiet"
      ? '<p class="quick-battle-reason">' +
        t(
          "连续 5 轮无人受到实际伤害，按剩余生命判定结果。",
          "Five consecutive rounds passed without damage. Remaining HP decided the result.",
        ) +
        "</p>"
      : "") +
    '<table class="quick-battle-fighters">' +
    statHeaders +
    "<tbody>" +
    fighters
      .map(
        (fighter) =>
          '<tr data-quick-fighter="' +
          esc(fighter.id) +
          '"><th scope="row">' +
          esc(fighterName(fighter.id)) +
          "</th>" +
          cells(
            fighter.startHp + " → " + fighter.endHp,
            fighter.strikes,
            fighter.hits,
            fighter.damage,
          ) +
          "</tr>",
      )
      .join("") +
    "</tbody></table>" +
    (history?.length
      ? '<section class="quick-battle-checks"><h3 id="quick-checks-heading">' +
        (history.length < strikes
          ? t("近期判定", "Recent Checks")
          : t("判定记录", "Combat Checks")) +
        '</h3><div class="quick-battle-history" aria-labelledby="quick-checks-heading" tabindex="0"><table>' +
        checkHeaders +
        "<tbody>" +
        history
          .map(
            (row) =>
              "<tr>" +
              cells(
                row.round,
                fighterName(row.attackerId) +
                  " → " +
                  fighterName(row.defenderId),
                row.attack,
                row.defense,
                row.damage +
                  (row.hit
                    ? t(" · 命中", " · Hit")
                    : t(" · 未命中", " · Miss")),
                ...(hasReflection ? [row.thornDamage || 0] : []),
              ) +
              "</tr>",
          )
          .join("") +
        "</tbody></table></div></section>"
      : "")
  );
}

function quickBattlePanel(g, actions) {
  const { battle: b } = g;
  if (!quickBattlePhases.has(b?.phase)) return "";
  const fighterName = (id) =>
    g.players.find((player) => player.id === id)?.name || t("骑士", "Knight");
  const requester = esc(fighterName(b.duelDecision?.requesterId));
  const opponent = esc(fighterName(b.duelDecision?.opponentId));
  const winner = esc(fighterName(b.execution?.winnerId));
  const loser = esc(
    fighterName(b.execution?.loserId || b.quickResult?.loserId),
  );
  const result = b.quickResult;
  const heading = result
    ? t("快速战斗结果", "Quick Battle Results")
    : b.phase === "pvpExecute"
      ? t("决斗结果", "Duel Result")
      : t("快速战斗", "Quick Battle");
  let message;
  if (b.phase === "quickConfirm") {
    message = t(
      `邀请 ${opponent} 进行快速战斗。双方同意后才会模拟决斗。`,
      `Invite ${opponent} to Quick Battle. Simulation begins only if both players agree.`,
    );
  } else if (b.phase === "quickOffer") {
    message = t(
      `${requester} 邀请 ${opponent} 进行快速战斗。`,
      `${requester} invited ${opponent} to Quick Battle.`,
    );
  } else if (b.phase === "pvpExecute") {
    message = t(
      `等待 ${winner} 斩杀 ${loser}，然后结算决斗。`,
      `Waiting for ${winner} to choose Execute and defeat ${loser}.`,
    );
  } else if (!result?.draw) {
    message = t(
      `等待 ${loser} 确认放弃。随后由胜方斩杀。`,
      `Waiting for ${loser} to surrender. The winner then selects Execute.`,
    );
  } else {
    message = t(
      "确认平局后继续游戏。",
      "Confirm the draw to continue the game.",
    );
  }
  return (
    '<section class="quick-battle-panel" aria-labelledby="quick-battle-heading">' +
    '<h2 id="quick-battle-heading">' +
    heading +
    "</h2>" +
    '<div class="quick-battle-body"><p class="quick-battle-message">' +
    message +
    "</p>" +
    (result ? quickBattleReport(result, fighterName) : "") +
    '</div><div class="quick-battle-actions">' +
    actions.map(renderAction).join("") +
    "</div></section>"
  );
}

function rewardPanel(offers, pending) {
  const heading = pending
    ? t("选择要替换的卡牌", "Choose a Card to Replace")
    : t("选择一张奖励牌", "Choose a Reward Card");
  const showCard = (action) =>
    '<button type="button" class="reward-card" data-card-choice="' +
    esc(action.id) +
    '">' +
    portraitCard(action.card) +
    "</button>";
  return (
    '<section class="reward-panel" aria-labelledby="reward-heading"><h2 id="reward-heading">' +
    heading +
    '</h2><div class="reward-cards">' +
    (pending
      ? '<article class="reward-card pending-card">' +
        portraitCard(pending.card) +
        "</article>"
      : offers.map(showCard).join("")) +
    "</div></section>"
  );
}

function equipmentTargetPanel(menu, choices) {
  if (menu?.card !== "i13") return "";
  const gear =
    menu.stage === "confirm" && cards[menu.effectKey] ? menu.effectKey : null;
  if (!gear && !choices.length) return "";
  return (
    '<section class="reward-panel equipment-targets" aria-labelledby="equipment-heading">' +
    '<h2 id="equipment-heading">' +
    (gear
      ? t("确认封锁装备", "Confirm Equipment Lock")
      : t("选择要封锁的装备", "Choose Equipment to Lock")) +
    '</h2><div class="reward-cards">' +
    (gear
      ? '<article class="reward-card pending-card">' +
        portraitCard(gear) +
        "</article>"
      : choices
          .map(
            (option) =>
              '<button type="button" class="reward-card" data-action="' +
              esc(option.id) +
              '">' +
              portraitCard(option.effectKey) +
              "</button>",
          )
          .join("")) +
    "</div></section>"
  );
}

const milestoneLabels = {
  items: ["获得道具", "Items claimed"],
  normalGear: ["获得普通装备", "Common equipment"],
  legendaryGear: ["获得传说装备", "Legendary equipment"],
  normalKills: ["击败普通怪物", "Normal kills"],
  eliteKills: ["击败精英怪物", "Elite kills"],
  bossKills: ["击败头目", "Boss kills"],
};

function milestones(players) {
  return (
    '<details id="player-milestones" class="field-panel"><summary>' +
    icon("crown") +
    t("里程碑", "Milestones") +
    '</summary><div class="field-panel-body milestones-body">' +
    players
      .map(
        (p) =>
          '<section data-milestone-player="' +
          esc(p.id) +
          '"><h3 style="--pc:' +
          colorsafe(p.color) +
          '">' +
          esc(p.name) +
          "</h3><dl>" +
          Object.entries(milestoneLabels)
            .map(
              ([key, label]) =>
                "<div><dt>" +
                t(...label) +
                "</dt><dd>" +
                esc(p.milestones?.[key] ?? 0) +
                "</dd></div>",
            )
            .join("") +
          "</dl></section>",
      )
      .join("") +
    "</div></details>"
  );
}

function monsterLevels(level, breakdown = []) {
  const bonus = esc(level ?? 0);
  const rows = regions.map(([biome]) => {
    const { players = 0, points = 0 } =
      breakdown.find((row) => row.biome === biome) || {};
    const count = esc(players);
    const playersLabel = t(
      count + " 名玩家",
      count + (players === 1 ? " player" : " players"),
    );
    return (
      '<div data-monster-region="' +
      biome +
      '"><dt>' +
      regionLabel(biome) +
      "</dt><dd>+" +
      esc(points) +
      "<small>" +
      playersLabel +
      "</small></dd></div>"
    );
  });
  return (
    '<details id="monster-levels" class="field-panel"><summary>' +
    icon("skull") +
    t("怪物等级", "Monster Level") +
    ' <b class="monster-level-value">' +
    bonus +
    "</b>" +
    '</summary><dl class="field-panel-body monster-level-list">' +
    '<div class="monster-level-total"><dt>' +
    t("攻防判定", "Attack and defense checks") +
    "</dt><dd>+" +
    bonus +
    "</dd></div>" +
    rows.join("") +
    "</dl></details>"
  );
}

export function offlineVotePrompt(g, actionable = true) {
  if (!g?.offlineVote || g.winner) return "";
  const { playerId, confirmed, required } = g.offlineVote;
  const name =
    g.players.find((p) => p.id === playerId)?.name || t("骑士", "Knight");
  const vote =
    actionable && g.actions?.find((action) => action.id === "skipOffline");
  return (
    '<span class="offline-vote-progress" role="status">' +
    esc(name) +
    t(" 已离线 · 跳过回合投票 ", " is offline · Skip-turn vote ") +
    esc(confirmed) +
    " / " +
    esc(required) +
    "</span>" +
    (vote ? renderAction(vote) : "")
  );
}

export function game(r, solo, combatResolving = false, handSelection = null) {
  const g = r.game,
    me = g.players.find((p) => p.id === r.you),
    current = g.players.find((p) => p.id === (g.actor || g.turn)),
    win = g.players.find((p) => p.id === g.winner);
  const actions = combatResolving ? [] : g.actions || [];
  const surrender = actions.find((a) => a.id === "surrender");
  const hasQuickPanel =
    !combatResolving && quickBattlePhases.has(g.battle?.phase);
  const quickActions = hasQuickPanel
    ? actions.filter((a) => quickPanelActions.has(a.id))
    : [];
  const menu = combatResolving ? null : g.itemMenu || g.battle?.itemMenu;
  const inlineChoices = g.battle && !combatResolving ? battleTargets(g) : [];
  const items = actions.filter((a) => actionItem(a));
  const offers =
    g.phase === "offer" ? actions.filter((a) => a.id.startsWith("take:")) : [];
  const pending =
    g.phase === "replace" ? actions.find((a) => a.id === "decline") : null;
  const replacements = new Map(
    actions.filter((a) => a.id.startsWith("replace:")).map((a) => [a.card, a]),
  );
  const selected =
    handSelection &&
    !menu &&
    me.items[handSelection.index] === handSelection.card &&
    items.some((a) => actionItem(a) === handSelection.card)
      ? handSelection
      : null;
  const visibleActions = actions.filter(
    (a) =>
      a !== surrender &&
      a.id !== "skipOffline" &&
      !quickActions.includes(a) &&
      !offers.includes(a) &&
      !inlineChoices.includes(a) &&
      !a.id.startsWith("replace:") &&
      (menu || (selected ? actionItem(a) === selected.card : !actionItem(a))),
  );
  const rewards = offers.length || pending ? rewardPanel(offers, pending) : "";
  const opponents = g.players.filter((p) => p.id !== r.you);
  const side = (right) =>
    opponents
      .filter((_, index) => index % 2 === Number(right))
      .map((p) => hud(p, false, g.battle, p.id === g.actor))
      .join("");
  const currentName =
    current?.name ||
    (g.actor === monsterFighter && g.battle
      ? monsterName(g.battle)
      : t("骑士", "Knight"));
  const prompt = win
    ? win.name + t(" 胜利！", " wins!")
    : combatResolving
      ? currentName + t(" · 战斗结算中…", " · Resolving combat…")
      : g.prompt || currentName + t(" · 选择行动", " · Choose an action");
  const round = "<strong>" + esc(g.round ?? 1) + "</strong>";
  const otherKnights = t("其他骑士", "Other knights");
  return (
    '<section class="game"><div class="game-top"><div class="round-and-time"><span class="round-indicator">' +
    icon("flag") +
    t(" 第 " + round + " 轮", " Round " + round) +
    '</span><time class="elapsed-timer" title="' +
    t("对局用时", "Elapsed time") +
    '" datetime="PT' +
    Math.max(0, Math.floor((g.elapsedMs || 0) / 1000)) +
    'S">' +
    formatElapsed(g.elapsedMs) +
    '</time></div><p class="game-prompt" aria-live="polite">' +
    esc(prompt) +
    '</p><div class="game-nav">' +
    button("roomOptions", t("房间", "Room"), "users", "dock-small") +
    button("legend", t("地图图例", "Map Legend"), "map", "dock-small") +
    '</div><div class="offline-vote-region">' +
    offlineVotePrompt(g, !combatResolving) +
    '</div></div><div class="arena"><aside class="seat-rail seat-left" aria-label="' +
    otherKnights +
    '">' +
    side(false) +
    '</aside><div class="stage">' +
    (win
      ? '<div class="victory">' +
        art("knight") +
        "<h2>" +
        esc(win.name) +
        t(" 胜利！", " wins!") +
        "</h2><p>" +
        t("已击败原初之王", "Defeated the Primordial King") +
        "</p>" +
        g.players
          .filter((p) => p.id !== g.winner)
          .map(
            (p) => "<p>" + esc(p.name) + t(" · 失败", " · Defeated") + "</p>",
          )
          .join("") +
        (r.you === r.hostId
          ? '<div class="toolbar">' +
            button("restart", t("重新开始", "Restart Game"), "dice") +
            button("destroy", t("解散房间", "Close Room"), "close") +
            "</div>"
          : "") +
        "</div>"
      : g.battle
        ? battle(combatResolving ? { ...g, actions: [] } : g) +
          equipmentTargetPanel(
            menu,
            inlineChoices.filter((a) => a.source === "gear"),
          ) +
          (hasQuickPanel ? quickBattlePanel(g, quickActions) : "")
        : rewards
          ? '<div class="reward-board" aria-hidden="true" inert>' +
            board(g) +
            "</div>" +
            rewards
          : board(g)) +
    '</div><aside class="seat-rail seat-right" aria-label="' +
    otherKnights +
    '">' +
    side(true) +
    '</aside></div><footer class="game-dock">' +
    '<div class="field-tools"><details id="adventure-log" class="field-panel"><summary>' +
    icon("log") +
    t("冒险记录", "Adventure Log") +
    '</summary><div class="field-panel-body logbox">' +
    (g.log || [])
      .slice(-28)
      .reverse()
      .map((l) => "<p>" + esc(l) + "</p>")
      .join("") +
    "</div></details>" +
    (solo
      ? ""
      : '<details id="room-chat" class="field-panel"><summary>' +
        icon("chat") +
        t("房间聊天", "Room Chat") +
        '</summary><div class="field-panel-body">' +
        chat(r, false) +
        "</div></details>") +
    '</div><div class="hand-dock">' +
    (!win ? choiceControls(g, visibleActions, menu, selected) : "") +
    handCards(me, items, menu, selected, replacements) +
    '<div class="own-hud">' +
    hud(me, true, g.battle, me.id === g.actor, replacements) +
    "</div></div>" +
    '<div class="exit-dock">' +
    milestones(g.players) +
    monsterLevels(g.monsterLevel, g.monsterLevelBreakdown) +
    (g.battle && !win && (g.battle.monster || g.battle.actors?.includes(r.you))
      ? '<button type="button" class="surrender-button"' +
        (surrender ? ' data-action="surrender"' : " disabled") +
        ' aria-label="' +
        t("放弃战斗", "Surrender battle") +
        '">' +
        icon("flag") +
        t("放弃", "Surrender") +
        "</button>"
      : "") +
    "</div></footer></section>"
  );
}
