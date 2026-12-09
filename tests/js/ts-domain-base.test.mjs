import test from "node:test";
import assert from "node:assert/strict";
import { BaseClientService } from "../../src/domain-base.ts";

test("BaseClientService manages keyed records and active summaries", () => {
  const svc = new BaseClientService([{ field_0: "a", isActive: true }]);
  svc.add({ field_0: "b", isActive: false });
  assert.equal(svc.findByKey("a")?.isActive, true);
  assert.deepEqual(svc.summary(), { total: 2, active: 1, inactive: 1 });
  assert.equal(svc.removeByKey("a"), true);
  assert.equal(svc.removeByKey("a"), false);
});
