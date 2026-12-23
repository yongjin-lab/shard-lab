import Link from "next/link";
export default function Missing() {
	return (
		<main className="page wrap">
			<h1>404 · 연구 문서를 찾을 수 없습니다</h1>
			<Link href="/">홈으로 →</Link>
		</main>
	);
}
