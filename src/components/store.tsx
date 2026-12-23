"use client";
import {
	createContext,
	useContext,
	useState,
	useEffect,
	useRef,
	type ReactNode,
} from "react";
import { restore, type Progress } from "@/features/progress";
const key = "shard-lab:profile:v1";
type Store = {
	p: Progress | null;
	ready: boolean;
	save: (v: Progress | null) => void;
};
const Context = createContext<Store>({ p: null, ready: false, save: () => {} });
export const useLab = () => useContext(Context);
export function Provider({ children }: { children: ReactNode }) {
	const [p, set] = useState<Progress | null>(null),
		[ready, start] = useState(false),
		[error, warn] = useState(""),
		[note, show] = useState<string[]>([]);
	const timer = useRef<number>(0);
	useEffect(() => {
		function load() {
			try {
				const raw = localStorage.getItem(key),
					v = restore(raw);
				set(v);
				warn(
					raw && !v
						? "저장 기록을 읽을 수 없습니다. 새 등록 시 기존 기록을 덮어씁니다."
						: "",
				);
			} catch {
				warn("저장소를 사용할 수 없습니다. 현재 탭에서만 기록합니다.");
			}
			start(true);
		}
		load();
		window.addEventListener("storage", load);
		return () => {
			clearTimeout(timer.current);
			window.removeEventListener("storage", load);
		};
	}, []);
	function save(v: Progress | null) {
		if (v === p) return;
		set(v);
		try {
			if (v) localStorage.setItem(key, JSON.stringify(v));
			else localStorage.removeItem(key);
			warn("");
		} catch {
			warn("변경을 저장하지 못했습니다. 새로고침 시 유실될 수 있습니다.");
		}
		show(
			!v
				? []
				: !p
					? [`ACCESS GRANTED · ${v.id} · C01`]
					: v.name !== p.name
						? ["코드네임 변경 완료"]
						: v.log
								.slice(0, p.log.length ? v.log.indexOf(p.log[0]) : v.log.length)
								.map((l) => l[1])
								.reverse(),
		);
		clearTimeout(timer.current);
		timer.current = window.setTimeout(() => show([]), 5500);
	}
	return (
		<Context.Provider value={{ p, ready, save }}>
			{error && <p role="alert">{error}</p>}
			{children}
			{note.length > 0 && (
				<aside role="status" className="toast">
					<button type="button" onClick={() => show([])} aria-label="알림 닫기">
						×
					</button>
					{note.map((n) => (
						<div key={n}>{n}</div>
					))}
				</aside>
			)}
		</Context.Provider>
	);
}
