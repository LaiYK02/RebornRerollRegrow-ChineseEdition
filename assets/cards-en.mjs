const COMMON = "Common Equipment";
const LEGENDARY = "Legendary Equipment";
const ITEM = "Item";
const NORMAL = "Normal Monster";
const ELITE = "Elite Monster";
const BOSS = "Seven Sins Boss";

function card(name, kind, text = "", quote = "", effects = []) {
  return { name, kind, text, effects, quote };
}

function elite(name, effect) {
  return card(name, ELITE, effect, "", [effect]);
}

export const englishCards = {
  c01: card("Linebreaker Blade", COMMON, "Add 2 to your attack results."),
  c02: card("Guard Shield", COMMON, "Add 2 to your defense results."),
  c03: card("Lucky Copper", COMMON, "Add 1 to all your dice check results."),
  c04: card(
    "Reckless Spear",
    COMMON,
    "Add 3 to your attack results and subtract 2 from your defense results.",
  ),
  c05: card(
    "Bastion Shield",
    COMMON,
    "Subtract 2 from your attack results and add 3 to your defense results.",
  ),
  c06: card("Fleetfoot Boots", COMMON, "Move one extra space."),
  c07: card(
    "Charm of Evens",
    COMMON,
    "Treat your check results as even while keeping their numerical values.\nYou cannot equip this charm and the Charm of Odds together.",
  ),
  c08: card(
    "Charm of Odds",
    COMMON,
    "Treat your check results as odd while keeping their numerical values.\nYou cannot equip this charm and the Charm of Evens together.",
  ),
  c09: card(
    "Opening Blades",
    COMMON,
    "After using all your attacks on your first attack turn of each battle, you may make the same number of attacks again or proceed directly to defense.",
  ),
  c10: card(
    "Executioner's Axe",
    COMMON,
    "Your attack can instantly kill an enemy with 2 HP or less.",
  ),
  c11: card(
    "Trespasser's Barricade",
    COMMON,
    "When another player reaches your space, that player moves back two spaces.",
  ),
  c12: card(
    "Gambler's Bracer",
    COMMON,
    "After a successful defense, you may make a check.\nOn a 1–3, lose 1 HP. On a 4–6, recover 1 HP.",
  ),
  c13: card(
    "Training Badge",
    LEGENDARY,
    "Immediately choose Attack, Defense, or Action and add 2 points to that stat.\nIf you lose the badge, remove its bonus.\nChivalry's fixed stats take priority.",
  ),
  c14: card(
    "Armory Key",
    COMMON,
    "Common and Legendary Treasure spaces offer one additional piece of equipment to choose from.",
  ),
  c15: card(
    "Supply Key",
    COMMON,
    "Item spaces offer one additional item to choose from.",
  ),
  c16: card(
    "Sacrificial Effigy",
    COMMON,
    "When you die, discard this card in place of one piece of Legendary Equipment.",
  ),
  c17: card(
    "Blood Pact",
    COMMON,
    "Increase the actual damage you deal and the actual damage you take by 1.",
  ),
  l01: card(
    "Binding Shackles",
    LEGENDARY,
    "Before fighting a monster with special effects, choose one of its effects to disable.",
  ),
  l02: card("Soulcleaver", LEGENDARY, "Deal +1 actual damage."),
  l03: card(
    "Sigil of Certainty",
    LEGENDARY,
    "Your damage checks always succeed.\nThis effect takes priority over Lust's single-die rule.",
  ),
  l04: card(
    "Phoenix's Tear",
    LEGENDARY,
    "Revive once at full HP, then discard this card.",
  ),
  l05: card(
    "Thorn Armor",
    LEGENDARY,
    "Add 3 to your defense result. After a successful defense, deal 1 actual damage back to the attacker.\nDeal 1 more actual damage for every full 10 points by which your defense result exceeds their attack result.",
  ),
  l06: card(
    "Shock Hammer",
    LEGENDARY,
    "If your attack result is even, that attack may Stun the enemy for one turn.\nThe current turn counts as that turn.",
  ),
  l07: card(
    "Adversity Crest",
    LEGENDARY,
    "At 6 HP or more, gain 1 Attack Point.\nAt 5 HP or less, gain 1 Defense Point.",
  ),
  l08: card("Truce Banner", LEGENDARY, "You are immune to player duels (PvP)."),
  l09: card(
    "Duelist's Bloodblade",
    LEGENDARY,
    "During a player duel, subtract 2 from your attack and defense results and deal +2 actual damage.",
  ),
  l10: card(
    "Calamity Cloak",
    LEGENDARY,
    "You are immune to all special terrain effects.\nThis includes the Desert's backward step, the Rainforest movement check, and Volcano damage.",
  ),
  l11: card(
    "Wayfarer's Healing Boots",
    LEGENDARY,
    "Recover 1 HP each time you move.",
  ),
  l12: card(
    "Sanguine Chalice",
    LEGENDARY,
    "After each instance of actual damage you deal, you may make a check. Damage from passive effects can also trigger this check.\nOn a 4–6, recover 1 HP. On a 1–3, the check fails.",
  ),
  l13: card(
    "Homeward Seal",
    LEGENDARY,
    "When you return to Start, permanently gain 1 Attack Point, 1 Defense Point, and 1 Action Point, then discard this card.\nIt triggers whether you return alive or after death.",
  ),
  l14: card(
    "Threefold War Sigil",
    LEGENDARY,
    "For every 5 Action Points you have, gain 1 additional Attack Point and 1 additional Defense Point.",
  ),
  l15: card(
    "Siming, Blade of Fate",
    LEGENDARY,
    "You can prevent one instance of lethal damage.\nThis effect can trigger once per battle.",
  ),
  l16: card(
    "Bottomless Satchel",
    LEGENDARY,
    "You may carry any number of items.\nIf you lose this card, discard all your items.\nGearlock Hex cannot target this equipment.",
  ),
  i01: card(
    "Fate Prism",
    ITEM,
    "Once a check has a result, turn a success into a failure or a failure into a success.\nKeep the original dice and numerical result. (3 copies)",
    "“Change the outcome all you like. They’re still not into you.”",
  ),
  i02: card(
    "Minor Healing Potion",
    ITEM,
    "Recover 2 HP. (5 copies)",
    "“It was a small kindness they barely thought about. You’ll remember it all your life.”",
  ),
  i03: card(
    "Keenblade Oil",
    ITEM,
    "Use this item before rolling your attack dice. That attack deals +1 actual damage.\nYou cannot use this item while defending. (3 copies)",
    "“Some words hurt twice as much once you say them out loud.”",
  ),
  i04: card(
    "Coward",
    ITEM,
    "Escape a monster battle.\nYou gain no rewards from that battle. (3 copies)",
    "“That’s you in love. Even when you’ve lost, you’re too scared to lose for good.”",
  ),
  i05: card(
    "Stepstone Charm",
    ITEM,
    "Move forward one space. You may skip your current space.\nIf you start in the Rainforest, you must pass its movement check first. (5 copies)",
    "“However far I take you, you’re no closer to them.”",
  ),
  i06: card(
    "Reset Card",
    ITEM,
    "Immediately redistribute all assigned stat points, leaving at least 1 point each in Attack, Defense, and Action.\nYou may use this card in combat. (2 copies)",
    "“No amount of starting over will make them fall for you.”",
  ),
  i07: card(
    "Flash of Insight",
    ITEM,
    "Choose a stat and increase it by 1.\nThe bonus lasts for the current battle. (5 copies)",
    "“They only think of you when they’ve got time to kill.”",
  ),
  i08: card(
    "Reroll Token",
    ITEM,
    "Spend this card to repeat a check. (3 copies)",
    "“Play it all again. It still ends the same way.”",
  ),
  i09: card(
    "Borrowed Die",
    ITEM,
    "You may roll one extra die this phase.\nYou may use this item in any phase, including movement. (3 copies)",
    "“Luck has never smiled on anyone holding out for one more chance to see them.”",
  ),
  i10: card(
    "King of Trash",
    ITEM,
    "Place a banana peel on your current space. A player who passes over it uses up the peel, stops, and resolves that space.\nThey may use Cleanse to continue their original move. (5 copies)",
    "“You want them to stop for you. They’ve already made up their mind to leave.”",
  ),
  i11: card(
    "Homesick",
    ITEM,
    "Use during movement to return to Start and recover 3 HP.\nIf you have already passed the Rainforest check this turn, you may use it immediately. (5 copies)",
    "“You go back to the place you met. Only then does it sink in. They’re gone.”",
  ),
  i12: card(
    "Hexbreaker Nail",
    ITEM,
    "Choose one special effect on a monster and remove it.\nYou cannot use this item in a player duel. (3 copies)",
    "“That relationship still has you under its spell.”",
  ),
  i13: card(
    "Gearlock Hex",
    ITEM,
    "Choose one piece of your opponent's equipment and disable it for the current duel.\nUse only in a player duel. This effect can be cleansed and ends when the duel ends. (3 copies)",
    "“Your memories are the only place you can keep them under lock and key.”",
  ),
  i14: card(
    "Cleanse",
    ITEM,
    "Dispel one cleansable buff or debuff from yourself or your opponent.\nYou may also spend this card after slipping on a banana peel to continue moving. (3 copies)",
    "“Can you wash away the ache of missing them?”",
  ),
  i15: card(
    "Greater Cleanse",
    ITEM,
    "Choose yourself or your opponent and dispel either all of that character's cleansable buffs or all of their cleansable debuffs. (2 copies)",
    "“You still miss them. That ache won’t wash away.”",
  ),
  i16: card(
    "Chivalry",
    ITEM,
    "During a player duel, set both players' Action Points to 1 and their Attack and Defense Points to 2.\nThis is a debuff and can be cleansed. (1 copy)",
    "“Even if you stood on the same starting line, they wouldn’t run to you.”",
  ),
  i17: card(
    "Snare Cord",
    ITEM,
    "Choose a player. Subtract 2 from that player's movement result on their next movement turn. (2 copies)",
    "“All you did was slow them down on their way out.”",
  ),
  i18: card(
    "Golden Die",
    ITEM,
    "Choose the number the next die rolled will show. (2 copies)",
    "“You can choose how the die lands. You can’t choose whether they look back.”",
  ),
  i19: card(
    "Fate Weight",
    ITEM,
    "Add 2 to a check result or subtract 2 from it. (5 copies)",
    "“You worry about losing them. They barely give you the time of day.”",
  ),
  n01: card("Slime", NORMAL),
  n02: card("Skeleton", NORMAL),
  n03: card("Ghost", NORMAL),
  n04: card(
    "Goblin",
    NORMAL,
    "Two Goblins enter the battle together. The player attacks them from left to right.\nAll surviving Goblins attack during the same phase. Make a separate defense check against each attack.",
  ),
  n05: card("Zombie", NORMAL),
  e01: elite("Minotaur", "Its Attack and actual damage double at 1 HP."),
  e02: elite("Orc", "The Orc recovers 1 HP after each successful defense."),
  e03: elite(
    "Elite Slime",
    "When it dies, it splits into two normal Slimes. The player attacks them from left to right.\nKeep any attacks you have left this round. All surviving Slimes attack during the same phase. Make a separate defense check against each attack.",
  ),
  e04: elite(
    "Vampire",
    "The Vampire recovers 1 HP each time its attack succeeds.",
  ),
  e05: elite("Werewolf", "The Werewolf gains 5 Attack and 5 HP."),
  b01: card(
    "Jiahao, King of Pride",
    BOSS,
    "",
    "“A king’s fate is to bear this broken world alone. I ask no one to understand.”",
    [
      "Pride deals +1 actual damage.",
      "Each time the player fails a defense check, Pride may immediately attack again.\nThe player may defend against this attack.",
      "The player cannot use items to escape.\nThe player may still surrender and resolve the battle as a death.",
    ],
  ),
  b02: card(
    "Red-Eye, King of Envy",
    BOSS,
    "",
    "“So you got a little lucky. What’s there to brag about?”",
    [
      "At the start of battle, the player takes −2 to attack and defense results until the battle ends.\nThis effect can be dispelled.",
      "While the player has a debuff, Envy gains 2 Attack.",
      "Envy curses the player, disabling their equipment.\nThe curse can be cleansed.",
    ],
  ),
  b03: card(
    "Captain Tilt, King of Wrath",
    BOSS,
    "",
    "“Well, well, well. Who’s tilted now?”",
    [
      "Wrath gains 1 Attack each round.",
      "Each time Wrath is attacked, it gains 2 Attack.\nReset the bonus from this effect after Wrath attacks.",
      "When Wrath dies, it deals 3 actual damage to the player.",
    ],
  ),
  b04: card(
    "The Slacker King, Lord of Sloth",
    BOSS,
    "",
    "“Work hard or slack off? I work hard at slacking off.”",
    [
      "Swap the player's Attack Points and Defense Points.",
      "For each point of damage the player deals to Sloth, that player takes −1 to attack results until the battle ends.\nThis effect can be dispelled.",
      "If all dice the player rolls for a check show the same number, the check fails.\nIgnore this effect when rolling only one die.",
    ],
  ),
  b05: card(
    "The Hamster King, Lord of Greed",
    BOSS,
    "",
    "“Just a hundred million more. Then I’ll quit.”",
    [
      "If the damage check result is even, Greed is immune to that damage.",
      "When attacking, Greed ignores half the player's defense result.\nRound the amount ignored down.",
      "Greed carries a shield with 20 durability.\nEach point of durability spent blocks 1 point of the player's attack result.",
    ],
  ),
  b06: card(
    "Bottomless Belly, King of Gluttony",
    BOSS,
    "",
    "“Hungry! Want num-nums!”",
    [
      "Gluttony loses 2 Defense each round.\nHexbreaker Nail can remove this effect, and Binding Shackles can disable it before combat.",
      "At the end of round 10, Gluttony detonates, dealing 8 actual damage to the player.",
      "For each piece of equipment the player has, Gluttony gains 1 Attack and 1 Defense.",
    ],
  ),
  b07: card(
    "The Dirty Old Man, King of Lust",
    BOSS,
    "",
    "“Nothing special. Just especially thirsty.”",
    [
      "The player rolls a single die for each check. An unmodified 1–3 fails and an unmodified 4–6 succeeds.\nThis overrides roll modifiers and other effects that change success or failure. Sigil of Certainty takes priority. Action Points still determine the number of attacks.",
      "If the player's attack result is odd (including 1), the player is Disarmed on their next turn.",
      "While the player is Disarmed, Lust deals +1 actual damage.",
    ],
  ),
  final: card(
    "The Primordial King",
    "Final Boss",
    "Its base Attack is four times the player's Defense. Its base Defense is four times the player's Attack.\nDraw one effect from each of the seven bosses.",
    "“Born with heaven and earth, one with all things.”",
  ),
};
