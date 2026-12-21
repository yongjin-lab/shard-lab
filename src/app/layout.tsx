import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "pretendard/dist/web/variable/pretendardvariable.css";
import "./globals.css";
import { Provider } from "@/components/store";
import { Header } from "@/components/UI";
export const metadata = {
	title: "SHARD LAB",
	description:
		"Explore Beyond the Surface. 기술의 작동 원리를 직접 실험하세요.",
};
export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="ko">
			<body id="top">
				<Provider>
					<Header />
					{children}
					<footer className="wrap split">
						<span>© SHARD LAB · 학습을 위한 가상의 연구 조직입니다.</span>
						<a href="#top">TOP ↑</a>
					</footer>
				</Provider>
			</body>
		</html>
	);
}
