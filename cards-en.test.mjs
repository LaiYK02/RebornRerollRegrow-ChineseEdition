import assert from "node:assert/strict";
import test from "node:test";
import { cards } from "./cards.mjs";
import { englishCards } from "./assets/cards-en.mjs";

test("English cards preserve source card IDs, effects, line breaks, and stock", () => {
  assert.deepEqual(Object.keys(englishCards).sort(), Object.keys(cards).sort());
  for (const [id, source] of Object.entries(cards)) {
    const translated = englishCards[id];
    assert.ok(translated.name && translated.kind, id);
    assert.equal(Boolean(translated.text), Boolean(source.text), id);
    assert.equal(Boolean(translated.quote), Boolean(source.quote), id);
    assert.equal(
      translated.text.split("\n").length,
      source.text.split("\n").length,
      id,
    );
    assert.deepEqual(
      translated.effects.map((effect) => effect.split("\n").length),
      source.effects.map((effect) => effect.split("\n").length),
      id,
    );
    assert.doesNotMatch(JSON.stringify(translated), /\p{Script=Han}/u, id);
    if (id.startsWith("i")) {
      const stock = translated.text.match(/\((\d+) cop(?:y|ies)\)$/);
      assert.equal(Number(stock?.[1]), source.copies, id);
    }
  }
});
