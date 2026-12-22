import test from "node:test";
import assert from "node:assert/strict";
import { clockTime, dailyBlocks, sessionMinutes } from "../lib/session-times.ts";

test("Each room has six sessions with the planned mix", () => {
  assert.deepEqual(sessionMinutes, { "Tech talk": 30, Panel: 30, Workshop: 45, Roundtable: 45 });
  for (const [room, special] of [[1, "Panel"], [2, "Roundtable"]]) {
    const formats = dailyBlocks.map(block => block[room]);
    assert.deepEqual(formats.sort(), ["Tech talk", "Workshop", special].flatMap(format => [format, format]).sort());
  }
});

test("Both rooms leave time for lunch, coffee, transitions and speaker networking", () => {
  assert.equal(clockTime(dailyBlocks[0][0]), "10:30 AM");
  assert.equal(clockTime(720), "12:00 PM");
  for (const [i, [start, featured, community]] of dailyBlocks.entries()) {
    const end = start + Math.max(sessionMinutes[featured], sessionMinutes[community]);
    if (dailyBlocks[i + 1]) assert.ok(end + 15 <= dailyBlocks[i + 1][0]);
    assert.ok(end <= 720 || start >= 780);
    assert.ok(end <= 885 || start >= 900);
    assert.ok(end <= 990);
  }
});
