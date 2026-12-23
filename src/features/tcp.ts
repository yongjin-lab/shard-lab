export const flags = ["SYN", "SYN-ACK", "ACK"] as const;
export type Target = "정상 연결" | (typeof flags)[number] | "TIMEOUT";
export const defaults = {
	target: "정상 연결" as Target,
	count: 1,
	max: 2,
	x: 1000,
	y: 5000,
};
type State = "CLOSED" | "LISTEN" | "SYN-SENT" | "SYN-RECEIVED" | "ESTABLISHED";
export type Packet = {
	id: number;
	flag: (typeof flags)[number];
	seq: number;
	ack: number | null;
	lost: boolean;
	note: string;
};
export function initial() {
	return {
		client: "CLOSED" as State,
		server: "LISTEN" as State,
		index: 0,
		retries: 0,
		lost: 0,
		packets: [] as Packet[],
		result: "대기" as "대기" | "진행" | "연결 성공" | "시간 초과",
		waiting: false,
	};
}
export type Sim = ReturnType<typeof initial>;
export function advance(s: Sim, o: typeof defaults): Sim {
	if (s.result === "시간 초과" || s.result === "연결 성공") return s;
	const t = { ...s, result: "진행" as Sim["result"] };
	if (s.waiting) {
		if (s.retries >= o.max)
			return {
				...t,
				waiting: false,
				result: "시간 초과",
				client: s.client === "ESTABLISHED" ? s.client : "CLOSED",
				server: "LISTEN",
			};
		t.retries++;
		t.waiting = false;
	}
	const i = s.index,
		flag = flags[i];
	const lost =
		o.target === "TIMEOUT" || (flag === o.target && s.lost < o.count);
	const packet = {
		id: s.packets.length + 1,
		flag,
		seq: [o.x, o.y, o.x + 1][i],
		ack: [null, o.x + 1, o.y + 1][i],
		lost,
		note: [
			"클라이언트가 시작 번호를 알리고 연결을 요청합니다.",
			"서버가 요청을 확인하고 자신의 시작 번호를 알립니다.",
			"클라이언트가 서버의 시작 번호를 확인합니다.",
		][i],
	};
	t.packets = [...s.packets, packet];
	if (i === 0) t.client = "SYN-SENT";
	if (lost) {
		t.lost++;
		t.waiting = true;
		if (i === 2) t.index = 1;
	} else if (i === 0) {
		t.server = "SYN-RECEIVED";
		t.index = 1;
	} else if (i === 1) {
		t.client = "ESTABLISHED";
		t.index = 2;
	} else {
		t.server = "ESTABLISHED";
		t.result = "연결 성공";
	}
	return t;
}
