import { missions, type Mission } from "../content/lab.ts";
export type Progress = {
	v: 1;
	id: string;
	name: string;
	date: string;
	items: Record<string, { tasks: number[]; best: number }>;
	log: [string, string][];
};
export const tiers = [
	"C01 · CANDIDATE",
	"C02 · PROBATIONER",
	"C03 · OPERATIVE",
	"C04 · SPECIALIST",
	"C05 · SENIOR ANALYST",
	"C06 · ARCHITECT",
];
export const valid = (s: string) =>
	typeof s === "string" && /^[가-힣A-Za-z0-9_-]{2,16}$/.test(s);
export function register(name: string): Progress {
	if (!valid(name)) throw Error("Invalid name");
	const date = new Date().toISOString();
	return {
		v: 1,
		name,
		date,
		id: `SH-${crypto.randomUUID().slice(0, 6).toUpperCase()}`,
		items: {},
		log: [[date, "요원 등록 완료"]],
	};
}
export function restore(raw: string | null): Progress | null {
	try {
		if (!raw) return null;
		const p: Progress = JSON.parse(raw);
		if (
			p.v !== 1 ||
			!valid(p.name) ||
			typeof p.id !== "string" ||
			!/^SH-[0-9A-F]{6}$/.test(p.id) ||
			typeof p.date !== "string" ||
			!Number.isFinite(Date.parse(p.date)) ||
			!Array.isArray(p.log) ||
			!p.log.every(
				(a) =>
					Array.isArray(a) &&
					typeof a[0] === "string" &&
					Number.isFinite(Date.parse(a[0])) &&
					typeof a[1] === "string",
			) ||
			typeof p.items !== "object" ||
			Array.isArray(p.items)
		)
			return null;
		for (const [k, r] of Object.entries(p.items)) {
			const m = missions.find((x) => x.slug === k);
			if (
				!m ||
				!Array.isArray(r.tasks) ||
				new Set(r.tasks).size !== r.tasks.length ||
				!r.tasks.every(
					(i) => Number.isInteger(i) && i >= 0 && i < m.experiment.tasks.length,
				) ||
				!Number.isInteger(r.best) ||
				(r.best >= 0 && r.tasks.length !== m.experiment.tasks.length) ||
				r.best < -1 ||
				r.best > 100
			)
				return null;
		}
		return p;
	} catch {
		return null;
	}
}
export function complete(m: Mission, p?: Progress | null) {
	const r = p?.items[m.slug];
	return !!(
		m.ready &&
		r &&
		r.best >= m.assessment.pass &&
		m.experiment.tasks.every((_, i) => r.tasks.includes(i))
	);
}
export function status(m: Mission, p?: Progress | null) {
	if (!m.ready) return "IN_DEVELOPMENT";
	if (
		m.requires.some(
			(id) => !missions.some((x) => x.id === id && complete(x, p)),
		)
	)
		return "LOCKED";
	return complete(m, p)
		? "COMPLETED"
		: p?.items[m.slug]
			? "IN_PROGRESS"
			: "AVAILABLE";
}
export function stats(p: Progress) {
	const done = missions.filter((m) => status(m, p) === "COMPLETED");
	const xp = done.reduce((a, m) => a + m.xp, 0);
	const has = (s: string) => done.some((m) => m.slug === s);
	const rank = ["tcp", "dns", "arp", "http"].every(has)
		? 2
		: has("tcp")
			? 1
			: 0;
	const achievements: [string, string, boolean][] = [
		["FIRST CONTACT", "첫 미션 완료", !!done.length],
		[
			"CONNECTION ESTABLISHED",
			"TCP 정상 연결",
			!!p.items.tcp?.tasks.includes(0),
		],
		["PACKET INVESTIGATOR", "유실 실험 완료", !!p.items.tcp?.tasks.includes(1)],
		["NAME RESOLVER", "DNS 완료", has("dns")],
		["ADDRESS DISCOVERED", "ARP 완료", has("arp")],
		["WEB EXPLORER", "HTTP 완료", has("http")],
		["CLEARANCE GRANTED", "첫 승급", rank > 0],
		["NETWORK INITIATE", "기초 미션 전체 완료", rank === 2],
		[
			"PERFECT ANALYSIS",
			"평가 만점",
			Object.values(p.items).some((r) => r.best === 100),
		],
	];
	return {
		done,
		xp,
		rank,
		level: 1 + Math.floor(xp / 100),
		achievements,
		experiments: Object.values(p.items).reduce((n, r) => n + r.tasks.length, 0),
	};
}
export type Action =
	| { kind: "accept" }
	| { kind: "task"; index: number }
	| { kind: "grade"; answers: number[] };
export function score(m: Mission, a: number[]) {
	return Math.round(
		(100 * m.assessment.questions.filter((q, i) => a[i] === q[3]).length) /
			m.assessment.questions.length,
	);
}
export function update(p: Progress, m: Mission, a: Action) {
	const st = status(m, p);
	if (
		st === "LOCKED" ||
		st === "IN_DEVELOPMENT" ||
		(st === "AVAILABLE") !== (a.kind === "accept")
	)
		return p;
	const r = p.items[m.slug] ?? { tasks: [], best: -1 };
	let msg = "미션 수락";
	if (a.kind === "task") {
		if (!m.experiment.tasks[a.index] || r.tasks.includes(a.index)) return p;
		msg = `${m.experiment.tasks[a.index]} 완료`;
	}
	if (a.kind === "grade") {
		if (
			r.tasks.length !== m.experiment.tasks.length ||
			a.answers.length !== m.assessment.questions.length ||
			!a.answers.every((v) => v === 0 || v === 1)
		)
			return p;
		msg = `평가 ${score(m, a.answers)}점`;
	}
	const next = {
		...p,
		items: {
			...p.items,
			[m.slug]: {
				tasks: a.kind === "task" ? [...r.tasks, a.index] : r.tasks,
				best:
					a.kind === "grade" ? Math.max(r.best, score(m, a.answers)) : r.best,
			},
		},
	};
	const before = stats(p),
		after = stats(next);
	const events = [`${m.id} · ${msg}`];
	if (after.xp > before.xp)
		events.push(
			`MISSION COMPLETED · +${m.xp} XP · LEVEL UP ${before.level} → ${after.level}`,
		);
	if (after.rank > before.rank)
		events.push(
			`CLEARANCE UPGRADED · ${tiers[before.rank]} → ${tiers[after.rank]}${after.rank === 1 ? " · 기초 연구 능력 확인" : " · 네트워크 기초 분석 자격 획득"}`,
		);
	after.achievements.forEach(([title, , ok], i) => {
		if (ok && !before.achievements[i][2]) events.push(`업적 · ${title}`);
	});
	next.log = [
		...events
			.reverse()
			.map((e): [string, string] => [new Date().toISOString(), e]),
		...p.log,
	].slice(0, 300);
	return next;
}
