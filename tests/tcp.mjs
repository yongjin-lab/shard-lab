import assert from "node:assert/strict";
import { advance, initial, defaults, flags } from "../src/features/tcp.ts";
for (const target of [defaults.target, ...flags, "TIMEOUT"]) {
	let s = initial();
	assert.equal(s.packets.length, 0);
	for (let i = 0; i < 12; i++) {
		s = advance(s, { ...defaults, target });
		if (!i) assert.equal(s.client, "SYN-SENT");
		if (s.waiting && target === "ACK") {
			assert.equal(s.client, "ESTABLISHED");
			assert.equal(s.server, "SYN-RECEIVED");
		}
	}
	assert.equal(s.result, target === "TIMEOUT" ? "시간 초과" : "연결 성공");
	assert.equal(
		s.retries,
		target === "TIMEOUT" ? 2 : target === defaults.target ? 0 : 1,
	);
	if (target === defaults.target)
		assert.deepEqual(
			s.packets.map((p) => [p.seq, p.ack]),
			[
				[1000, null],
				[5000, 1001],
				[1001, 5001],
			],
		);
	if (target === "ACK")
		assert.deepEqual(
			s.packets.map((p) => p.flag),
			[...flags, "SYN-ACK", "ACK"],
		);
}
