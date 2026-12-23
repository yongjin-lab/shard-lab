"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { useLab } from "./store";
import { divisions } from "@/content/lab";
export function Entry({ small = false }: { small?: boolean }) {
	const { p, ready } = useLab();
	return (
		<Link
			className={small ? "outlineBtn" : "btn"}
			href={p ? "/dashboard" : "/onboarding"}
		>
			{!ready
				? "···"
				: p
					? "연구실 접속"
					: small
						? "초대 수락"
						: "연구 프로그램 참여"}{" "}
			<span>↗</span>
		</Link>
	);
}
export function Header() {
	const [open, set] = useState(false),
		path = usePathname(),
		{ p } = useLab();
	return (
		<header>
			<div className="wrap split">
				<Link href="/" className="brand" onClick={() => set(false)}>
					<svg aria-hidden viewBox="0 0 32 36" width="31">
						<path
							fill="currentColor"
							d="M21 0 1 15l8 19 3-17zm3 2-9 16 7-4L31 9zM12 36l17-23-14 9z"
						/>
					</svg>
					SHARD LAB
				</Link>
				<nav className={open ? "opened" : ""}>
					{[
						["연구 분야", "/explore"],
						["미션", "/missions"],
						["아카이브", "/archive"],
						["연구소 소개", "/about"],
						...(p ? [["개인 기록", "/personnel"]] : []),
					].map(([label, url]) => (
						<Link
							key={label}
							aria-current={url === path ? "page" : undefined}
							href={url}
							onClick={() => set(false)}
						>
							{label}
						</Link>
					))}
				</nav>
				<div className="actions">
					<Entry small />
					<button
						type="button"
						className="menu"
						aria-expanded={open}
						aria-label="메뉴"
						onClick={() => set(!open)}
					>
						{open ? "×" : "☰"}
					</button>
				</div>
			</div>
		</header>
	);
}
export function Page({
	code,
	title,
	children,
}: {
	code: string;
	title: string;
	children: ReactNode;
}) {
	return (
		<main className="page wrap">
			<div className="tag">{code}</div>
			<h1>{title}</h1>
			{children}
		</main>
	);
}
export function Divisions() {
	return (
		<>
			{divisions.map((d) => (
				<details key={d.id} open={d.available}>
					<summary>
						{d.icon}　{d.name.toUpperCase()}　{d.ko}{" "}
						<small>{d.available ? "04 MISSIONS" : "연구 준비 중"}</small>
					</summary>
					<p>{d.description}</p>
					{d.available && (
						<Link href="/explore/network">Network Fundamentals →</Link>
					)}
				</details>
			))}
		</>
	);
}
export function Scan() {
	return (
		<div className="scope">
			<div className="split">
				CLIENT <span>SERVER</span>
			</div>
			{["SYN →", "← SYN-ACK", "ACK →"].map((f, i) => (
				<div className={`packet ${i === 1 ? "back" : ""}`} key={f}>
					<i
						style={{
							animationDelay: `${i * 1.5}s`,
							animationIterationCount: "infinite",
							animationName: "preview",
						}}
					/>
					{f}
				</div>
			))}
		</div>
	);
}
