import assert from "node:assert/strict";
import { missions } from "../src/content/lab.ts";
import {
	stats,
	register,
	update,
	restore,
	valid,
	status,
} from "../src/features/progress.ts";
import { dns, arp, http } from "../src/features/models.ts";
for (const bad of ["a", " a", "*********", "Aa".repeat(9)]) assert(!valid(bad));
let p = register("연구원");
assert.match(p.id, /^SH-[A-F0-9]{6}$/);
for (const raw of [
	"{}",
	"{",
	null,
	JSON.stringify({ ...p, v: 2 }),
	JSON.stringify({ ...p, items: { tcp: { tasks: [0, 0], best: 100 } } }),
])
	assert.equal(restore(raw), null);
const first = missions[0];
assert.equal(status({ ...first, requires: ["X"] }, p), "LOCKED");
assert.equal(update(p, { ...first, ready: false }, { kind: "accept" }), p);
for (const m of [...missions.slice(1), first]) {
	const old = stats(p);
	p = update(p, m, { kind: "accept" });
	const correct = {
		kind: "grade",
		answers: m.assessment.questions.map((q) => q[3]),
	};
	assert.equal(update(p, m, correct), p);
	for (let index = 0; index < m.experiment.tasks.length; index++)
		p = update(p, m, { kind: "task", index });
	p = update(p, m, {
		kind: "grade",
		answers: correct.answers.map((n) => 1 - n),
	});
	assert.equal(stats(p).xp, old.xp);
	p = update(p, m, correct);
	const once = stats(p);
	assert.equal(once.xp, old.xp + m.xp);
	assert.equal(once.rank, m === first ? 2 : 0);
	p = update(p, m, correct);
	assert.deepEqual(stats(p), once);
	assert.deepEqual(restore(JSON.stringify(p)), p);
}
assert.equal(stats(p).xp, 550);
assert.equal(stats(p).level, 6);
assert.equal(stats(p).achievements.filter((a) => a[2]).length, 9);
assert.equal(p.log.filter((l) => l[1].startsWith("업적")).length, 9);
assert(
	dns("lab.test", true).lines.length < dns("lab.test", false).lines.length,
);
assert.equal(dns("missing.test", true).task, 2);
assert.equal(arp("198.51.100.5", false).hop, "192.0.2.1");
for (const [path, post, body, status] of [
	["/notes", false, false, 200],
	["/notes", true, true, 201],
	["/notes", true, false, 400],
	["/private", false, false, 403],
	["/missing", false, false, 404],
	["/error", false, false, 500],
])
	assert(http(path, post, body).lines[3].includes(status));
