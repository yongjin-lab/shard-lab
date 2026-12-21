"use client";
import { useState, useEffect, useEffectEvent } from "react";
import { advance, defaults, flags, initial, type Target } from "@/features/tcp";
import { arp, dns, http, devices, routes } from "@/features/models";
type Task = { finish: (index: number) => void };
export function TCP({ finish }: Task) {
	const [s, set] = useState(initial),
		[o, config] = useState(defaults),
		[auto, play] = useState(false),
		[speed, rate] = useState(1);
	const end = s.result === "연결 성공" || s.result === "시간 초과";
	function step() {
		const next = advance(s, o);
		set(next);
		if (next.result === "연결 성공" || next.result === "시간 초과") {
			play(false);
			finish(next.lost ? 1 : 0);
		}
	}
	const tick = useEffectEvent(step);
	useEffect(() => {
		if (auto) {
			const id = setInterval(tick, 1600 / speed);
			return () => clearInterval(id);
		}
	}, [auto, speed]);
	const last = s.packets.at(-1);
	return (
		<>
			<fieldset className="controls" disabled={!!last || auto}>
				<label>
					유실 대상
					<select
						value={o.target}
						onChange={(e) => config({ ...o, target: e.target.value as Target })}
					>
						{[defaults.target, ...flags, "TIMEOUT"].map((f) => (
							<option key={f} value={f}>
								{f}
								{flags.some((x) => x === f) ? " 유실" : ""}
							</option>
						))}
					</select>
				</label>
				{(["count", "max", "x", "y"] as const).map((k, i) => (
					<label key={k}>
						{["유실 횟수", "최대 재시도", "Client ISN", "Server ISN"][i]}
						<input
							type="number"
							min={i === 0 ? 1 : 0}
							max={i < 2 ? 5 : 999999}
							value={o[k]}
							disabled={
								!i && (o.target === "TIMEOUT" || o.target === defaults.target)
							}
							onChange={(e) =>
								config({
									...o,
									[k]: Math.min(
										i < 2 ? 5 : 999999,
										Math.max(i === 0 ? 1 : 0, Math.floor(+e.target.value)),
									),
								})
							}
						/>
					</label>
				))}
			</fieldset>
			<div className="scope">
				<div className="split">
					<b>
						CLIENT
						<br />
						{s.client}
					</b>
					<b>
						SERVER
						<br />
						{s.server}
					</b>
				</div>
				{s.packets.map((p) => (
					<div
						className={`packet ${p.flag === "SYN-ACK" ? "back " : ""}${p.lost ? "lost" : ""}`}
						key={p.id}
					>
						<i style={{ animationDuration: `${800 / speed}ms` }} />
						{p.flag === "SYN-ACK" ? "◀ " : ""}
						{p.flag}
						{p.lost ? " × 유실" : p.flag === "SYN-ACK" ? "" : " ▶"}
					</div>
				))}
				{!last && <p>서버가 연결 요청을 기다립니다.</p>}
			</div>
			<div aria-live="polite">
				<b>
					{s.result} · STEP {s.packets.length} · 전송 {s.packets.length} / 유실{" "}
					{s.lost} / 재시도 {s.retries}
				</b>
				{last && (
					<p>
						{last.flag === "SYN-ACK" ? "Server → Client" : "Client → Server"} ·{" "}
						{last.flag} · SEQ {last.seq} · ACK {last.ack ?? "—"} ·{" "}
						{last.lost ? "유실" : "수신"}
						<br />
						{last.note}{" "}
						{s.waiting && !end && "타이머 만료 후 재시도 여부를 확인합니다."}
					</p>
				)}
			</div>
			<div className="controls">
				<button type="button" disabled={auto || end} onClick={step}>
					{last ? "다음 단계" : "시작"}
				</button>
				<button type="button" disabled={end} onClick={() => play(!auto)}>
					{auto ? "일시 정지" : "자동 재생"}
				</button>
				<button
					type="button"
					onClick={() => {
						play(false);
						set(initial());
					}}
				>
					초기화
				</button>
				<select
					aria-label="재생 속도"
					value={speed}
					onChange={(e) => rate(+e.target.value)}
				>
					{[0.5, 1, 2, 4].map((v) => (
						<option key={v} value={v}>
							{v}×
						</option>
					))}
				</select>
			</div>
			<small>
				조건 변경은 초기화 후 가능합니다. 가상 타이머와 공통 재시도 한도를
				사용하며 SYN-ACK 유실 시 서버가 먼저 재전송한다고 가정합니다. TIMEOUT은
				SYN을 계속 버립니다. 마지막 ACK을 계속 잃으면 서버가 포기해도
				클라이언트는 연결 상태로 남을 수 있습니다. 실제 대기 시간과 종료 정책은
				구현마다 다릅니다.
			</small>
			<details open>
				<summary>EVENT LOG · 이벤트 기록</summary>00 · 서버 수신 대기
				{s.packets.map((p, i) => (
					<div key={p.id}>
						{i + 1} · {s.packets[i - 1]?.lost ? "타이머 만료 → 재시도 · " : ""}
						{p.flag} {p.lost ? "유실" : "도착"} · {p.note}
					</div>
				))}
				{end && s.result}
			</details>
		</>
	);
}
export function Other({ slug, finish }: Task & { slug: string }) {
	const web = slug === "http",
		local = slug === "arp";
	const list = web
		? routes
		: local
			? devices
			: ["lab.test", "api.test", "missing.test"];
	const [value, pick] = useState(list[0]),
		[flag, toggle] = useState(false),
		[body, setBody] = useState(true),
		[lines, set] = useState<string[]>([]),
		[cache, add] = useState<string[]>([]);
	const hop = local ? arp(value, false).hop : "";
	return (
		<>
			{local && (
				<p>
					192.0.2.10 /24 (나) ─ 스위치 ┬ .20 PC ┬ .30 프린터 ┬ .1 Gateway → 외부
				</p>
			)}
			<div className="controls">
				<label>
					{web ? "경로" : local ? "목적지 IP" : "도메인"}
					<select
						value={value}
						onChange={(e) => {
							pick(e.target.value);
							set([]);
							toggle(local && cache.includes(arp(e.target.value, false).hop));
						}}
					>
						{list.map((v) => (
							<option key={v}>{v}</option>
						))}
					</select>
				</label>
				<label>
					{web ? "요청 방식" : "캐시 조건"}
					<select
						value={Number(flag)}
						onChange={(e) => {
							toggle(!!+e.target.value);
							set([]);
						}}
					>
						<option value="0">{web ? "GET" : "캐시 없음"}</option>
						<option value="1">{web ? "POST" : "캐시 있음"}</option>
					</select>
				</label>
				{web && flag && (
					<label>
						<input
							type="checkbox"
							checked={body}
							onChange={() => {
								setBody(!body);
								set([]);
							}}
						/>{" "}
						본문 포함
					</label>
				)}
				<button
					type="button"
					onClick={() => {
						const r = web
							? http(value, flag, body)
							: local
								? arp(value, flag)
								: dns(value, flag);
						set(r.lines);
						finish(r.task);
						if (local) {
							add([...new Set([...cache, hop])]);
							toggle(true);
						}
					}}
				>
					실험 실행
				</button>
			</div>
			{local && (
				<small>
					조회 후 다음 요청에는 갱신한 캐시를 적용합니다. 캐시 조건으로 직접
					변경할 수 있습니다.
				</small>
			)}
			<div className="scope" aria-live="polite">
				{!lines.length
					? "조건을 선택하고 실행하세요."
					: lines.map((l, i) => (
							<p key={l}>
								{i + 1} · {l}
							</p>
						))}
			</div>
		</>
	);
}
