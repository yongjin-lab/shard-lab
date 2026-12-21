import { notFound } from "next/navigation";
import { missions } from "@/content/lab";
import { Page } from "@/components/UI";
import { Workspace } from "@/components/Workspace";
import { Lesson, Brief, Journey } from "@/components/Learning";
const pages = [
	"onboarding",
	"dashboard",
	"personnel",
	"missions",
	"explore",
	"explore/network",
	"archive",
	"about",
	"design-system",
];
export function generateStaticParams() {
	return [
		...pages,
		"shards/journey",
		...missions.flatMap((m) => [`missions/${m.slug}`, `shards/${m.slug}`]),
	].map((route) => ({ path: route.split("/") }));
}
export default async function Route({
	params,
}: {
	params: Promise<{ path: string[] }>;
}) {
	const { path } = await params,
		route = path.join("/");
	if (pages.includes(route)) return <Workspace route={route} />;
	if (route === "shards/journey") return <Journey />;
	const m = missions.find((x) => x.slug === path[1]);
	if (!m || path.length !== 2 || !["shards", "missions"].includes(path[0]))
		notFound();
	return path[0] === "missions" ? (
		<Page title={m.title} code="MISSION BRIEFING">
			<Brief m={m} />
		</Page>
	) : (
		<Lesson key={m.id} m={m} />
	);
}
