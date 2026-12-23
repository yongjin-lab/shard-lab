import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
	const page = await browser.newPage({
		baseURL: "http://localhost:3000",
		viewport: { width: 1440, height: 900 },
	});
	page.setDefaultTimeout(6000);
	const errors = [];
	page.on("response", (r) => {
		if (r.status() >= 400) console.log(r.status(), r.url());
	});
	page.on("pageerror", (e) => errors.push(e.message));
	page.on("console", (m) => {
		if (m.type() === "error")
			console.log(m.location().url, m.text().slice(0, 150));
	});
	const click = async (name) =>
		page.getByRole("button", { name, exact: true }).click();
	const see = async (s) =>
		page.getByText(s, { exact: false }).first().waitFor();
	async function fit() {
		const w = await page.evaluate(
			() => document.documentElement.scrollWidth - innerWidth,
		);
		assert(w <= 0, page.url() + " overflow " + w);
	}
	await page.goto("/");
	await see("연구 프로그램 참여");
	await page.evaluate(() => document.fonts.ready);
	await page.screenshot({ path: "/tmp/shard-home.png" });
	for (const width of [1024, 768, 390, 320]) {
		await page.setViewportSize({ width, height: 844 });
		await fit();
		if (width === 390) await page.screenshot({ path: "/tmp/shard-mobile.png" });
	}
	await page.goto("/onboarding");
	await click("소개 건너뛰기");
	await page.locator("input").fill("  ");
	assert(await page.getByRole("button", { name: "요원 등록" }).isDisabled());
	await page.locator("input").fill("NOVA");
	await click("요원 등록 →");
	await see("NOVA의 연구실");
	await fit();
	await click("미션 수락 →");
	await see("최초의 연결");
	await fit();
	await click("자동 재생");
	await click("일시 정지");
	await click("시작");
	await click("다음 단계");
	await click("다음 단계");
	await see("연결 성공");
	await click("초기화");
	await page.locator("select").first().selectOption("ACK");
	await page.locator("select").last().selectOption("4");
	await click("자동 재생");
	await see("평가 제출");
	async function quiz(a) {
		for (let i = 0; i < a.length; i++)
			await page
				.locator("input[type=radio]")
				.nth(i * 2 + a[i])
				.check();
		await click("평가 제출");
	}
	await quiz([1, 0, 0, 1, 0]);
	await see("다시 도전하세요");
	await click("재응시");
	await quiz([0, 1, 1, 0, 1]);
	await see("통과 · 미션 완료");
	await page.goto("/dashboard");
	await see("150 XP");
	await see("PROBATIONER");
	await page.reload();
	await see("150 XP");
	for (const [slug, value, answers] of [
		["dns", "missing.test", [0, 1, 0]],
		["arp", "198.51.100.5", [1, 0, 1]],
		["http", "/private", [0, 1, 0]],
	]) {
		await page.goto("/missions/" + slug);
		await click("미션 수락 →");
		await click("실험 실행");
		await page.locator("select").nth(1).selectOption("1");
		await click("실험 실행");
		await page.locator("select").first().selectOption(value);
		await click("실험 실행");
		await quiz(answers);
		await see("통과 · 미션 완료");
		await fit();
	}
	await page.goto("/personnel");
	await see("550 XP");
	await see("C03 · OPERATIVE");
	await see("NOVA");
	page.once("dialog", (d) => d.accept());
	await click("학습 기록 초기화");
	await page.waitForURL("http://localhost:3000/");
	await see("연구 프로그램 참여");
	for (const path of [
		"archive",
		"explore/network",
		"missions",
		"shards/journey",
		"shards/dns",
		"shards/arp",
		"shards/http",
		"design-system",
		"about",
	]) {
		const res = await page.goto("/" + path);
		assert.equal(res.status(), 200);
		if (["dns", "arp", "http"].includes(path.split("/")[1]))
			await click("실험 실행");
		await fit();
	}
	assert.deepEqual(errors, []);
	console.log("browser passed");
} finally {
	await browser.close();
}
