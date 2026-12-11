class BTreeNode {
  constructor(t, leaf = true) {
    this.t = t; // Minimum degree
    this.leaf = leaf;
    this.keys = []; // [{ key, val }]
    this.children = [];
  }

  search(key) {
    let i = 0;
    while (i < this.keys.length && key > this.keys[i].key) i++;
    if (i < this.keys.length && this.keys[i].key === key) {
      return this.keys[i].val;
    }
    if (this.leaf) return undefined;
    return this.children[i].search(key);
  }

  range(minKey, maxKey, out = []) {
    let i = 0;
    while (i < this.keys.length) {
      if (!this.leaf && this.keys[i].key >= minKey) {
        this.children[i].range(minKey, maxKey, out);
      }
      if (this.keys[i].key >= minKey && this.keys[i].key <= maxKey) {
        out.push(this.keys[i]);
      }
      if (this.keys[i].key > maxKey) return out;
      i++;
    }
    if (!this.leaf) this.children[i].range(minKey, maxKey, out);
    return out;
  }

  splitChild(i, y) {
    const t = this.t;
    const z = new BTreeNode(t, y.leaf);
    z.keys = y.keys.splice(t);
    const median = y.keys.pop();

    if (!y.leaf) {
      z.children = y.children.splice(t);
    }

    this.children.splice(i + 1, 0, z);
    this.keys.splice(i, 0, median);
  }

  insertNonFull(entry) {
    let i = this.keys.length - 1;
    if (this.leaf) {
      while (i >= 0 && entry.key < this.keys[i].key) i--;
      if (i >= 0 && this.keys[i].key === entry.key) {
        this.keys[i].val = entry.val;
        return;
      }
      this.keys.splice(i + 1, 0, entry);
    } else {
      while (i >= 0 && entry.key < this.keys[i].key) i--;
      if (i >= 0 && this.keys[i].key === entry.key) {
        this.keys[i].val = entry.val;
        return;
      }
      i++;
      if (this.children[i].keys.length === 2 * this.t - 1) {
        this.splitChild(i, this.children[i]);
        if (entry.key > this.keys[i].key) i++;
        else if (entry.key === this.keys[i].key) {
          this.keys[i].val = entry.val;
          return;
        }
      }
      this.children[i].insertNonFull(entry);
    }
  }
}

class NanoBTree {
  constructor(degree = 3) {
    if (degree < 2) throw new Error("Minimum degree t must be >= 2");
    this.t = degree;
    this.root = new BTreeNode(degree, true);
  }

  get(key) {
    return this.root.search(key);
  }

  set(key, val) {
    const r = this.root;
    if (r.keys.length === 2 * this.t - 1) {
      const s = new BTreeNode(this.t, false);
      s.children.push(r);
      s.splitChild(0, r);
      this.root = s;
      s.insertNonFull({ key, val });
    } else {
      r.insertNonFull({ key, val });
    }
    return this;
  }

  range(minKey, maxKey) {
    return this.root.range(minKey, maxKey, []);
  }

  height() {
    let h = 1;
    let curr = this.root;
    while (!curr.leaf) {
      h++;
      curr = curr.children[0];
    }
    return h;
  }
}

if (require.main === module) {
  const tree = new NanoBTree(2);
  const records = [
    [1042, "tx:alpha"],
    [1005, "tx:bravo"],
    [1088, "tx:charlie"],
    [1019, "tx:delta"],
    [1055, "tx:echo"],
    [1001, "tx:foxtrot"],
    [1030, "tx:golf"],
  ];
  for (const [k, v] of records) tree.set(k, v);

  console.log("Tree Height (degree=2, 7 keys):", tree.height());
  console.log("Lookup 1042:", tree.get(1042));
  console.log("Range Scan [1015..1060]:", tree.range(1015, 1060));
}

module.exports = { NanoBTree, BTreeNode };
