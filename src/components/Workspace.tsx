"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { register, valid, stats, tiers, status } from "@/features/progress";
import { missions, path, terms } from "@/content/lab";
import { useLab } from "./store";
import { Brief, Catalog } from "./Learning";
import { Page, Divisions, Entry, Scan } from "./UI";
function Identity() {
	const { p, save } = useLab(),
		[name, set] = useState(p?.name || ""),
		router = useRouter();
	return (
		<form
			onSubmit={(e) => {
				e.preventDefault();
				if (!valid(name)) return;
				if (p) {
					save({ ...p, name });
					return;
				}
				save(register(name));
				const m = missions.find(
					(x) => x.slug === new URLSearchParams(location.search).get("mission"),
				);
				router.replace(m ? `/missions/${m.slug}` : "/dashboard");
			}}
		>
			<label>
				CODENAME · 코드네임
				<input
					placeholder="예시 NOVA"
					maxLength={16}
					value={name}
					onChange={(e) => set(e.target.value)}
				/>
			</label>
			<p>
				한글 완성형, 영문, 숫자, - 또는 _ 로 2~16자. 공백과 개인정보는
				제외하세요.
			</p>
			<button
				disabled={!valid(name) || name === p?.name}
				className="btn"
				type="submit"
			>
				{p ? "코드네임 변경" : "요원 등록 →"}
			</button>
		</form>
	);
}
export function Workspace({ route }: { route: string }) {
	const { p, save, ready } = useLab(),
		router = useRouter();
	const [accept, set] = useState(false),
		[q, search] = useState(""),
		[filter, select] = useState("");
	if (route === "about")
		return (
			<Page title="SHARD LAB" code="ABOUT / LEARN → BUILD → TEACH">
				<p>
					기술의 내부를 이해하고, 실험을 만들고, 배운 것을 설명하는 개인 개발
					프로젝트입니다. 입문자도 직접 조건을 바꾸며 네트워크를 연구할 수
					있습니다.
				</p>
				<p>
					초대와 연구 조직은 허구입니다. 추적이나 실제 보안 권한 부여는
					없습니다. 코드네임과 기록은 이 브라우저의 해당 주소에만 저장됩니다.
					브라우저 데이터를 지우면 사라집니다.
				</p>
				<Link href="/explore">연구 분야 →</Link>
			</Page>
		);
	if (route === "design-system")
		return (
			<Page title="Design System" code="GRAPHITE / SIGNAL CYAN">
				<div className="controls">
					{[
						"#0B0E11",
						"#101419",
						"#67E3E8",
						"#62D6A0",
						"#E6B566",
						"#F07882",
					].map((c) => (
						<div key={c}>
							<div style={{ height: 60, background: c }} />
							{c}
						</div>
					))}
				</div>
				<h2>Explore Beyond the Surface.</h2>
				<p>연구 문서 · Pretendard Variable</p>
				<Entry />
				<Scan />
				{tiers.map((t) => (
					<div key={t} className="row">
						{t}
					</div>
				))}
				<Catalog />
			</Page>
		);
	if (route === "explore")
		return (
			<Page title="연구 분야" code="DIVISIONS / 07">
				<Divisions />
			</Page>
		);
	if (route === "explore/network")
		return (
			<Page title={path.name} code="NETWORK / 권장 학습 순서">
				<p>
					원하는 단계부터 시작하세요. 준비 중인 주제는 입문 과정 기준 예상
					시간입니다.
				</p>
				{path.topics.map(([t, d, g, s], i) => {
					const m = missions.find((x) => x.slug === s);
					return (
						<div className="row" key={t}>
							<h3>
								0{i + 1}　{t} · {d}
							</h3>
							{g}
							<br />
							<small>입문 / {m?.minutes || 10}분　</small>
							{m ? (
								<Link href={`/missions/${s}`}>
									{m.id} · {status(m, p)} ↗
								</Link>
							) : (
								"연구 준비 중"
							)}
						</div>
					);
				})}
				<Link href="/shards/journey">통합 연구 →</Link>
			</Page>
		);
	if (route === "missions")
		return (
			<Page title="연구 미션" code="MISSION INDEX / NETWORK">
				<Catalog />
			</Page>
		);
	if (route === "archive") {
		const found = terms.filter(
			([t, d, s]) =>
				(!filter || filter === (s || "tcp")) &&
				(t + d).toLowerCase().includes(q.trim().toLowerCase()),
		);
		return (
			<Page title="기술 아카이브" code="CLASSIFIED ARCHIVE / NETWORK">
				<div className="controls">
					<input
						aria-label="용어 검색"
						placeholder="용어 또는 설명 검색"
						value={q}
						onChange={(e) => search(e.target.value)}
					/>
					<select
						aria-label="관련 연구"
						onChange={(e) => select(e.target.value)}
					>
						<option value="">전체 주제</option>
						{[...missions.map((m) => m.slug), "journey"].map((s) => (
							<option key={s} value={s}>
								{s.toUpperCase()}
							</option>
						))}
					</select>
				</div>
				{!found.length && "검색 결과 없음"}
				{found.map(([t, d, s]) => (
					<div className="row" key={t}>
						<h3>{t}</h3>
						{d}　<Link href={`/shards/${s || "tcp"}`}>관련 연구 ↗</Link>
					</div>
				))}
			</Page>
		);
	}
	if (!ready) return <main className="page wrap">기록 확인 중…</main>;
	if (route === "onboarding" && !p)
		return (
			<Page
				code="INCOMING TRANSMISSION / RESTRICTED"
				title={accept ? "요원 등록" : "비공개 초대장"}
			>
				<div className="panel">
					{accept ? (
						<Identity />
					) : (
						<>
							<b>SOURCE / SHARD LAB</b>
							<h2>An invitation has been issued.</h2>
							<p>
								디지털 세계의 표면 아래, 매 순간 수많은 신호가 오갑니다. 우리는
								그 신호를 추적하고 원리를 밝혀낼 연구원을 찾고 있습니다.
							</p>
							<p>당신을 네트워크 연구 프로그램에 초대합니다.</p>
							<div className="actions">
								<button type="button" className="btn" onClick={() => set(true)}>
									초대 수락 →
								</button>
								<button type="button" onClick={() => set(true)}>
									소개 건너뛰기
								</button>
							</div>
						</>
					)}
					<small>
						가상 연구 조직 · C01 후보자 · 기록은 이 브라우저에만 저장됩니다.
					</small>
				</div>
			</Page>
		);
	if (!p)
		return (
			<Page title="요원 등록이 필요합니다" code="PERSONNEL">
				<Entry />
			</Page>
		);
	const personal = route === "personnel",
		s = stats(p),
		active = missions.filter((m) => status(m, p) === "IN_PROGRESS"),
		next = missions.find((m) => status(m, p) === "AVAILABLE");
	return (
		<Page
			title={personal ? "개인 연구 기록" : `${p.name}의 연구실`}
			code={personal ? "PERSONNEL RECORD" : "RESEARCH DASHBOARD"}
		>
			<div className="panel">
				<div className="split">
					<b>
						{p.name} / {p.id}
					</b>
					<b>{tiers[s.rank]}</b>
				</div>
				<p>
					NETWORK · 등록 {new Date(p.date).toLocaleDateString("ko-KR")}
					<br />
					미션 {s.done.length} / 4　실험 과제 {s.experiments}개 완료
				</p>
				LV. {s.level}　{s.xp} XP · 다음 레벨까지 {100 - (s.xp % 100)} XP
				<progress aria-label="레벨 경험치" max="100" value={s.xp % 100} />
				{!personal && <Link href="/personnel">개인 기록 및 업적 →</Link>}
			</div>
			{personal ? (
				<>
					<Identity />
					<h2>평가 최고점</h2>
					{missions.map((m) => (
						<div className="row" key={m.slug}>
							{m.id} · {status(m, p)}　
							{p.items[m.slug]?.best >= 0
								? `${p.items[m.slug].best}점`
								: "미응시"}
						</div>
					))}
					<h2>접근 등급</h2>
					{tiers.map((t, i) => (
						<div key={t}>
							{i <= s.rank ? "✓" : "○"} {t} /{" "}
							{["등록", "TCP 통과", "기초 4개 미션 완료"][i] ||
								"고급 과정 준비 중"}
						</div>
					))}
					<h2>업적</h2>
					{s.achievements.map(([t, d, ok]) => (
						<div className="row" key={t}>
							{ok ? "✓ 획득" : "○ 미획득"}　{t} · {d}
						</div>
					))}
				</>
			) : (
				<>
					<h2>
						{active.length
							? "진행 중인 미션"
							: next
								? "추천 미션"
								: "기초 연구 완료"}
					</h2>
					{active.map((m) => (
						<Brief key={m.slug} m={m} />
					))}
					{next ? (
						active.length ? (
							<Link href={`/missions/${next.slug}`}>
								추천 연구 · {next.ko} →
							</Link>
						) : (
							<Brief m={next} />
						)
					) : (
						<Link href="/shards/journey">통합 연구 보기 →</Link>
					)}
					<h2>연구 분야</h2>
					<Divisions />
				</>
			)}
			<h2>활동 기록</h2>
			{!p.log.length && "기록이 없습니다."}
			{p.log.slice(0, personal ? 300 : 6).map(([date, t]) => (
				<div className="row" key={date + t}>
					<small>{new Date(date).toLocaleString("ko-KR")}</small>　{t}
				</div>
			))}
			{personal && (
				<button
					type="button"
					className="danger"
					onClick={() => {
						if (
							confirm(
								"코드네임, 모든 미션과 XP 기록을 삭제합니다. 복구할 수 없습니다. 초기화할까요?",
							)
						) {
							save(null);
							router.replace("/");
						}
					}}
				>
					학습 기록 초기화
				</button>
			)}
		</Page>
	);
}
