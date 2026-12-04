import { NextRequest, NextResponse } from "next/server";
import { resolveBackendApiUrl } from "@/lib/server/http/backendApi";

const SEASON = /^\d{4}-\d{4}$/;

/** 시즌 경기별 기록 공개 조회 프록시: GET /api/stats/games?season=2026-2027 */
export async function GET(req: NextRequest) {
	const season = req.nextUrl.searchParams.get("season") ?? "";
	if (!SEASON.test(season)) {
		return NextResponse.json({ message: "season 형식이 올바르지 않습니다." }, { status: 400 });
	}
	try {
		const response = await fetch(
			`${resolveBackendApiUrl()}/api/playerstat/games?season=${encodeURIComponent(season)}`,
			{ cache: "no-store" }
		);
		if (!response.ok) {
			return NextResponse.json({ message: "경기별 기록을 불러오지 못했습니다." }, { status: response.status });
		}
		return NextResponse.json(await response.json(), { status: 200 });
	} catch (error) {
		console.error("Error fetching season games:", error);
		return NextResponse.json({ message: "경기별 기록을 불러오지 못했습니다." }, { status: 500 });
	}
}
