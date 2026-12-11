# NanoBTree — Zero-Dependency Node.js B-Tree Storage Index

A self-balancing B-Tree key-value index engine in pure Node.js supporting configurable branching factor, preemptive node splitting, $O(\log N)$ point lookups, and ordered range scans.

## Architecture & Modules
- **B-Tree Index Engine (`btree.js`)**: `BTreeNode` and `NanoBTree` with preemptive child splitting (`2t - 1` capacity), upsert semantics, and in-order range traversal.
- **Automated Regression Suite (`btree.test.js`)**: `node:test` verification inserting reverse-ordered keys across multiple tree levels and asserting sorted range slices.
