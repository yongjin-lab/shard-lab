import Link from "next/link";
import Crystal from "@/components/Crystal";
import { Entry, Divisions, Scan } from "@/components/UI";
export default function Home() {
	return (
		<main>
			<section className="hero">
				<div className="wrap stage">
					<div className="copy">
						<div className="tag">PRIVATE RESEARCH PROGRAM</div>
						<h1>
							SHARD
							<br />
							LAB<span>.</span>
						</h1>
						<h2>Explore Beyond the Surface.</h2>
						<p>
							비공개 기술 연구 프로그램에 초대되었습니다.
							<br />
							IT 기술의 내부 구조를 탐색하고 직접 실험하며
							<br className="phone" /> 작동 원리를 이해하세요.
						</p>
						<div className="actions">
							<Entry />
							<a className="more" href="#overview">
								연구소 알아보기　↓
							</a>
						</div>
					</div>
					<Crystal />
					<div className="herofoot split">
						<a href="#overview">↓　 SCROLL TO EXPLORE</a>
						<span>FIG. 01　/　SHARD STRUCTURE</span>
					</div>
				</div>
			</section>
			<div className="wrap">
				<section id="overview" className="block duo">
					<div>
						<div className="tag">02 / INTEL BRIEFING</div>
						<h2>
							기술의 표면 아래에는
							<br />
							무엇이 존재할까요?
						</h2>
						<p>
							웹 주소를 입력하는 순간, 컴퓨터는 어디로 데이터를 보내야 하는지
							어떻게 알까요? SHARD LAB에서 눈에 보이지 않는 통신 과정을 한
							단계씩 따라가 보세요.
						</p>
					</div>
					<div>
						{[
							"EXPLORE · 기술의 구조와 개념을 탐색합니다.",
							"SIMULATE · 조건을 바꿔 결과를 관찰합니다.",
							"INVESTIGATE · 오류 분석 과정 준비 중",
							"BUILD · 시스템 구축 과정 준비 중",
						].map((v) => (
							<p className="row" key={v}>
								{v}
							</p>
						))}
					</div>
				</section>
				<section className="block">
					<div className="tag">03 / RESEARCH DIVISIONS</div>
					<h2>연구 분야</h2>
					<Divisions />
				</section>
				<section className="block duo">
					<div>
						<div className="tag">04 / EXPERIMENT PREVIEW</div>
						<h2>The First Connection</h2>
						<p>
							TCP 연결이 시작되는 세 단계를 관찰하고 패킷을 유실시켜 보세요.
						</p>
						<Link href="/missions/tcp">최초의 연결 미션 →</Link>
					</div>
					<Scan />
				</section>
				<section className="block center">
					<div className="tag">05 / ACCESS INVITATION</div>
					<h2>You were not supposed to find this place.</h2>
					<Entry />
				</section>
			</div>
		</main>
	);
}
