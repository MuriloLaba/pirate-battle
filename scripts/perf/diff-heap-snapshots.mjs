// P8.2 (PF-03): compares two heap snapshots saved by measure-memory.mjs and lists the object kinds
// whose count or size grew the most between them, which is where a leak would show.
//
// node scripts/perf/diff-heap-snapshots.mjs test-results/heap/after-cycle-1.heapsnapshot \
//   test-results/heap/after-cycle-10.heapsnapshot [name filter, a regular expression]
import { readFileSync } from 'node:fs';

const TOP = 15;

function summarise(path) {
  const { snapshot, nodes, strings } = JSON.parse(readFileSync(path, 'utf8'));
  const fields = snapshot.meta.node_fields;
  const types = snapshot.meta.node_types[0];
  const width = fields.length;
  const at = {
    type: fields.indexOf('type'),
    name: fields.indexOf('name'),
    size: fields.indexOf('self_size'),
  };
  const groups = new Map();
  for (let index = 0; index < nodes.length; index += width) {
    const type = types[nodes[index + at.type]];
    const name =
      type === 'object' || type === 'native' ? strings[nodes[index + at.name]] : `(${type})`;
    const group = groups.get(name) ?? { count: 0, size: 0 };
    group.count += 1;
    group.size += nodes[index + at.size];
    groups.set(name, group);
  }
  return groups;
}

const [beforePath, afterPath, filter] = process.argv.slice(2);
if (!beforePath || !afterPath) {
  console.error('usage: diff-heap-snapshots.mjs <before.heapsnapshot> <after.heapsnapshot>');
  process.exit(1);
}
const before = summarise(beforePath);
const after = summarise(afterPath);
const rows = [...after].map(([name, group]) => {
  const old = before.get(name) ?? { count: 0, size: 0 };
  return {
    name,
    count: group.count - old.count,
    kb: Number(((group.size - old.size) / 1024).toFixed(1)),
  };
});
if (filter) {
  const pattern = new RegExp(filter);
  console.table(
    rows
      .filter((row) => pattern.test(row.name))
      .map((row) => ({ ...row, now: after.get(row.name)?.count ?? 0 })),
  );
  process.exit(0);
}
const total = (groups) => [...groups.values()].reduce((sum, group) => sum + group.size, 0);

console.log(`total: ${((total(after) - total(before)) / 1024).toFixed(1)} KB`);
console.table(rows.sort((a, b) => b.kb - a.kb).slice(0, TOP));
console.table(rows.sort((a, b) => b.count - a.count).slice(0, TOP));
