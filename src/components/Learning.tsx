"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { missions, type Mission } from "@/content/lab";
import { update, status, score, complete } from "@/features/progress";
import { Page, Scan } from "./UI";
import { useLab } from "./store";
import { Other, TCP } from "./Experiments";
export function Brief({ m }: { m: Mission }) {
	const { p, save, ready } = useLab(),
		router = useRouter();
	const state = status(m, p),
		r = p?.items[m.slug],
		tasks = m.experiment.tasks;
	return (
		<article className="panel">
			<div className="tag">
				{m.id} / {m.division} / {state}
			</div>
			<h2>{m.ko}</h2>
			<small>
				{m.title} · {m.difficulty} · {m.minutes}분 · +{m.xp} XP
			</small>
			<p>{m.intel[0]}</p>
			<b>학습 목표 · {m.goal}</b>
			<h3>완료 조건</h3>
			{[...tasks, `평가 ${m.assessment.pass}점 이상`].map((t, i) => (
				<div key={t}>
					{(i === tasks.length ? complete(m, p) : r?.tasks.includes(i))
						? "✓"
						: "○"}
					　{t}
				</div>
			))}
			<progress
				value={(r?.tasks.length || 0) + Number(complete(m, p))}
				max={tasks.length + 1}
				aria-label="미션 진척도"
			/>
			{state === "LOCKED" ? (
				<p>선행 미션 · {m.requires.join(", ")}</p>
			) : !m.ready ? (
				"연구 준비 중"
			) : (
				<div className="actions">
					{ready &&
						(p ? (
							<button
								type="button"
								className="btn"
								onClick={() => {
									if (!r) save(update(p, m, { kind: "accept" }));
									router.push(`/shards/${m.slug}`);
								}}
							>
								{!r
									? "미션 수락"
									: complete(m, p)
										? "다시 학습"
										: "이어서 학습"}{" "}
								→
							</button>
						) : (
							<Link className="btn" href={`/onboarding?mission=${m.slug}`}>
								요원 등록 후 수락 ↗
							</Link>
						))}
					{!r && <Link href={`/shards/${m.slug}`}>학습 미리보기</Link>}
				</div>
			)}
		</article>
	);
}
export function Catalog() {
	const { p } = useLab();
	return (
		<>
			{missions.map((m) => (
				<Link key={m.id} className="row split" href={`/missions/${m.slug}`}>
					<div>
						<small>
							{m.id} · {m.minutes}분 · {m.difficulty} · {m.xp} XP
						</small>
						<h3>
							{m.ko} / {m.title}
						</h3>
						{m.goal}
					</div>
					<b>{status(m, p)} ↗</b>
				</Link>
			))}
			<Link className="row" href="/shards/journey">
				통합 연구 · 웹사이트에 접속하면 일어나는 일 →
			</Link>
		</>
	);
}
function Quiz({ m }: { m: Mission }) {
	const { p, save } = useLab();
	const [a, set] = useState<number[]>(() =>
			m.assessment.questions.map(() => -1),
		),
		[graded, grade] = useState(false);
	const result = score(m, a),
		pass = result >= m.assessment.pass;
	return (
		<section className="panel">
			<div className="tag">ASSESSMENT / 통과 기준 {m.assessment.pass}점</div>
			{m.assessment.questions.map(([q, x, y, right, why], i) => (
				<fieldset className="row" key={q} disabled={graded}>
					<legend>
						{i + 1}. {q}
					</legend>
					{[x, y].map((v, j) => (
						<label className="answer" key={v}>
							<input
								type="radio"
								name={q}
								checked={a[i] === j}
								onChange={() => set(a.map((n, k) => (i === k ? j : n)))}
							/>{" "}
							{v}
						</label>
					))}
					{graded && (
						<p>
							{right === a[i] ? "✓ 정답" : `× 오답 · 정답은 ${[x, y][right]}`} —{" "}
							{why}
						</p>
					)}
				</fieldset>
			))}
			{graded ? (
				<>
					<h3 role="status">
						{result}점 · {pass ? "통과 · 미션 완료" : "다시 도전하세요"}
					</h3>
					<p>DEBRIEFING / {m.summary}</p>
					<div className="actions">
						<button
							type="button"
							onClick={() => {
								grade(false);
								set(a.map(() => -1));
							}}
						>
							재응시
						</button>
						<Link href="/dashboard">다음 연구 확인 →</Link>
					</div>
				</>
			) : (
				<button
					type="button"
					className="btn"
					disabled={a.includes(-1)}
					onClick={() => {
						if (p) {
							save(update(p, m, { kind: "grade", answers: a }));
							grade(true);
						}
					}}
				>
					평가 제출
				</button>
			)}
		</section>
	);
}
export function Lesson({ m }: { m: Mission }) {
	const { p, save } = useLab(),
		r = p?.items[m.slug];
	function finish(index: number) {
		if (p && r) save(update(p, m, { kind: "task", index }));
	}
	return (
		<Page code={`INTEL BRIEFING / ${m.id}`} title={m.ko}>
			<Link href={`/missions/${m.slug}`}>← 미션 문서</Link>
			{m.intel.map((t) => (
				<p key={t}>{t}</p>
			))}
			{m.slug === "tcp" && <Scan />}
			<section className="panel">
				<div className="tag">LAB EXPERIMENT / {m.slug.toUpperCase()}</div>
				<p>교육용 모델 · 외부 통신 없이 브라우저 안에서 실행합니다.</p>
				{!r && (
					<Link href={`/missions/${m.slug}`}>
						미리보기 중 · 기록하려면 미션 수락 →
					</Link>
				)}
				{m.experiment.tasks.map((t, i) => (
					<div key={t}>
						{r?.tasks.includes(i) ? "✓" : "○"}　{t}
					</div>
				))}
				{m.slug === "tcp" ? (
					<TCP finish={finish} />
				) : (
					<Other slug={m.slug} finish={finish} />
				)}
			</section>
			{r?.tasks.length === m.experiment.tasks.length ? (
				<Quiz m={m} />
			) : (
				<p>미션을 수락하고 실험 과제를 모두 완료하면 평가가 열립니다.</p>
			)}
			<Link href="/shards/journey">통합 연구 · 웹 요청의 전체 과정 →</Link>
		</Page>
	);
}
export function Journey() {
	const [step, set] = useState(0);
	const data = [
		[
			"URL",
			"브라우저가 https://lab.test/notes에서 방식, 호스트, 경로를 구분합니다.",
			"",
		],
		["DNS", "이름을 서버의 IP 주소로 해석합니다.", "dns"],
		[
			"IP / ARP",
			"라우팅 표로 다음 홉을 정하고 이더넷에서 ARP로 MAC 주소를 찾습니다. 라우터가 목적지 쪽으로 패킷을 전달합니다.",
			"arp",
		],
		["TCP", "클라이언트와 서버가 세 번의 교환으로 연결합니다.", "tcp"],
		["TLS", "서버 인증서를 검증하고 통신을 보호할 키를 합의합니다.", ""],
		["HTTP", "보호된 연결로 GET /notes를 보내고 문서를 받습니다.", "http"],
		[
			"Rendering",
			"HTML과 CSS를 해석하고 배치와 그리기를 거쳐 화면을 표시합니다.",
			"",
		],
	];
	return (
		<Page
			title="웹사이트에 접속하면 일어나는 일"
			code="THE JOURNEY OF A REQUEST"
		>
			<p>
				새 HTTPS 연결을 TCP 위에서 여는 예시입니다. 캐시와 연결 재사용에 따라
				단계가 생략됩니다. HTTP/3는 TCP 대신 QUIC을 사용합니다.
			</p>
			<div className="controls">
				{data.map(([t], i) => (
					<button
						type="button"
						key={t}
						aria-pressed={i === step}
						onClick={() => set(i)}
					>
						{i + 1} {t}
					</button>
				))}
			</div>
			<article className="scope">
				<h2>{data[step][0]}</h2>
				<p>{data[step][1]}</p>
				{data[step][2] && (
					<Link href={`/shards/${data[step][2]}`}>관련 실험 ↗</Link>
				)}
			</article>
			<button type="button" onClick={() => set((step + 1) % data.length)}>
				{step === 6 ? "처음으로" : "다음 단계 →"}
			</button>
		</Page>
	);
}
