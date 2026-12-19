import test from "node:test";
import assert from "node:assert/strict";
import { options, parseProposal, fields } from "../lib/hosting.ts";

test("Both days use Baltimore business hours", () => {
  const short = options(0, [], 0);
  assert.equal(short.length, 16);
  assert.equal(short[0].starts, "2027-04-27T13:00:00.000Z");
  assert.equal(short.at(-1).ends, "2027-04-28T21:00:00.000Z");
  assert.equal(options(2, [], 0).length, 14);
  assert.equal(options(2, [], Date.UTC(2027,4,1)).length, 0);
});
test("Shared room prevents overlap but allows adjacent times and other rooms", () => {
  const busy = [options(1, [], 0)[1]];
  assert.equal(options(2,busy,0).length,12);
  assert.equal(options(0,busy,0).length,16);
  assert.equal(options(1,[options(2,[],0)[0]],0).length,14);
  assert.deepEqual(options(-1,[],0),[]);
});
test("Require contact and program details, allow empty equipment", () => {
  const proposal = Object.fromEntries(Object.keys(fields).map(k=>[k,"Example"]));
  proposal.format="Workshop";
  proposal.email="test@example.com";
  proposal.equipment="";
  assert.deepEqual(parseProposal(proposal,0),proposal);
  assert.equal(parseProposal({...proposal,outcome:" "},0),null);
  assert.equal(parseProposal({...proposal,email:"invalid"},0),null);
});
test("Networking requires an introduction plan and the right room", () => {
  const data = Object.fromEntries(Object.keys(fields).map(k => [k, "Example"]));
  data.email = "host@example.com";
  for (const format of ["Networking mixer", "Industry meetup", "Structured networking"]) {
    const proposal = {...data, format, connections:"Founders", introductions:"Small groups"};
    assert.deepEqual(parseProposal(proposal,1), proposal);
    assert.deepEqual(parseProposal(proposal,2), proposal);
    assert.equal(parseProposal(proposal,0), null);
    for (const key of ["audience","outcome","connections","introductions"]) {
      assert.equal(parseProposal({...proposal,[key]:" "},1), null);
    }
  }
  assert.equal(parseProposal({...data, format:""},1), null);
  assert.ok(parseProposal({...data, format:"Panel"},1));
});
