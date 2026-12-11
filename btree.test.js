const test = require("node:test");
const assert = require("node:assert/strict");
const { NanoBTree } = require("./btree");

test("NanoBTree balances splits, updates existing keys, and executes ordered range scans", () => {
  const tree = new NanoBTree(2);
  for (let i = 50; i >= 1; i--) {
    tree.set(i, `val-${i}`);
  }
  tree.set(25, "updated-25");

  assert.equal(tree.get(1), "val-1");
  assert.equal(tree.get(25), "updated-25");
  assert.equal(tree.get(999), undefined);
  assert.ok(tree.height() >= 3);

  const slice = tree.range(10, 14);
  assert.deepEqual(
    slice.map((e) => e.key),
    [10, 11, 12, 13, 14]
  );
});
