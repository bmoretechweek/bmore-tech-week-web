import test from "node:test";
import assert from "node:assert/strict";
import { hostedSessions, programDays, programEnd } from "../lib/session-times.ts";

test("Each day fits two panels and ten hosted sessions with transition time", () => {
  assert.equal(programEnd, 17 * 60);
  for (const { blocks } of programDays) {
    assert.equal(blocks[0][0], 540);
    assert.deepEqual(blocks.filter(b => b[3] === "panel").map(b => b[0]), [630, 885]);
    assert.equal(blocks.filter(b => b[1].startsWith("Signature Host") || b[1] === "Presenting Host").length, 4);
    assert.equal(blocks.filter(b => b[2]?.startsWith("Community Host")).length, 6);
    let lastEnd = 0;
    for (const [index, [start, , community, kind]] of blocks.entries()) {
      const end = blocks[index + 1]?.[0] ?? programEnd;
      assert.ok(end > start);
      if (kind === "lunch") assert.deepEqual([start, end], [720, 780]);
      if (community?.startsWith("Community Host")) {
        assert.equal(end - start, 30);
        assert.ok(start >= lastEnd + 15);
        lastEnd = end;
      }
    }
  }
});

test("Each assigned slot appears once in the timetable", () => {
  const blocks = programDays.flatMap(day => day.blocks);
  for (const slot of Object.keys(hostedSessions)) {
    const room = slot.startsWith("Community Host") ? 2 : 1;
    assert.equal(blocks.filter(block => block[room] === slot).length, 1, slot);
  }
});
