import test from "node:test";
import assert from "node:assert/strict";
import { packages, parseProposal } from "../lib/hosting.ts";

const proposal = {
  organization: "Example", name: "Pat", email: "pat@example.com",
  title: "Meetup", description: "Networking for founders", registration: "Yes",
};

test("Both packages accept either registration plan without reserving time", () => {
  assert.deepEqual(packages.map(p => [p.price, p.seats]), [[250,20],[500,75]]);
  for (const tier of [0,1]) {
    for (const registration of ["Yes","No"]) {
      const data = {...proposal, registration};
      assert.deepEqual(parseProposal({...data, starts:"ignored"},tier), data);
    }
  }
});

test("Reject invalid packages, incomplete proposals and invalid answers", () => {
  for (const tier of [-1,2,3,"0",null]) assert.equal(parseProposal(proposal,tier), null);
  for (const key of Object.keys(proposal)) assert.equal(parseProposal({...proposal,[key]:" "},0), null);
  for (const change of [{email:"bad"}, {registration:"maybe"}, {description:"x".repeat(1201)}]) {
    assert.equal(parseProposal({...proposal,...change},1), null);
  }
});
