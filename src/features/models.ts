export function dns(domain: string, cache: boolean) {
	const ip =
		domain === "lab.test"
			? "192.0.2.10"
			: domain === "api.test"
				? "192.0.2.20"
				: null;
	return {
		task: !ip ? 2 : cache ? 1 : 0,
		lines: [
			`Client → Resolver · ${domain} A 레코드 재귀 요청`,
			...(cache && ip
				? ["CACHE HIT · TTL 60초 남음"]
				: [
						"CACHE MISS",
						"Resolver → Root · .test 위임 안내",
						"Resolver → .test TLD · 권한 서버 안내",
						`Resolver → Authoritative · ${ip ? `A ${ip} · TTL 300초` : "NXDOMAIN"}`,
					]),
			`Resolver → Client · ${ip || "NXDOMAIN · 없는 이름"}`,
		],
	};
}
const mac = (n: string) => `02:00:00:00:00:${n.padStart(2, "0")}`;
export const devices = ["192.0.2.20", "192.0.2.30", "198.51.100.5"];
export function arp(dest: string, cache: boolean) {
	const remote = dest === devices[2],
		hop = remote ? "192.0.2.1" : dest,
		address = mac(hop.split(".")[3]);
	return {
		task: cache ? 1 : remote ? 2 : 0,
		hop,
		lines: [
			remote ? `다른 네트워크 → Gateway ${hop}` : `같은 /24 링크 → ${hop}`,
			...(cache
				? [`CACHE HIT · ${address}`]
				: [
						`Request → FF:FF:FF:FF:FF:FF · ${hop}의 MAC은?`,
						`Reply → 192.0.2.10 · ${address}`,
						`Cache 갱신 · ${hop} → ${address}`,
					]),
			`프레임 → ${address} / IP → ${dest}`,
		],
	};
}
export const routes = ["/notes", "/private", "/missing", "/error"];
export function http(path: string, post: boolean, body: boolean) {
	const [code, text] = (
		{
			"/private": [403, "접근 거부"],
			"/missing": [404, "경로 없음"],
			"/error": [500, "서버 내부 오류"],
			"/notes": !post
				? [200, "연구 기록 목록"]
				: body
					? [201, "연구 기록 생성"]
					: [400, "본문 누락"],
		} as Record<string, [number, string]>
	)[path];
	return {
		task: code === 200 ? 0 : code === 201 ? 1 : 2,
		lines: [
			`${post ? "POST" : "GET"} ${path} HTTP/1.1`,
			`Host: lab.test${post ? " · Content-Type: application/json" : ""}`,
			`Body: ${post && body ? '{"title":"TCP"}' : "없음"}`,
			`HTTP/1.1 ${code}`,
			"Content-Type: text/plain; charset=utf-8",
			`Body: ${text}`,
		],
	};
}
