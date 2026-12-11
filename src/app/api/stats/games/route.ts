import { NextRequest, NextResponse } from "next/server";
import { resolveBackendApiUrl } from "@/lib/server/http/backendApi";

const SEASON = /^\d{4}-\d{4}$/;
const GAME_TYPES = new Set(["01", "03", "04"]);

/**
 * 경기별 기록 공개 조회 프록시.
 * GET /api/stats/games?season=2026-2027            정규리그(01) 한 시즌
 * GET /api/stats/games?gameType=03                 플레이오프 전 시즌 (04 = 챔피언결정전)
 * GET /api/stats/games?season=2024-2025&gameType=04
 */
export async function GET(req: NextRequest) {
	const season = req.nextUrl.searchParams.get("season");
	const gameType = req.nextUrl.searchParams.get("gameType") ?? "01";
	if (season !== null && !SEASON.test(season)) {
		return NextResponse.json({ message: "season 형식이 올바르지 않습니다." }, { status: 400 });
	}
	if (!GAME_TYPES.has(gameType)) {
		return NextResponse.json({ message: "gameType은 01, 03, 04 중 하나여야 합니다." }, { status: 400 });
	}
	if (season === null && gameType === "01") {
		return NextResponse.json({ message: "정규리그는 season이 필요합니다." }, { status: 400 });
	}
	const params = new URLSearchParams({ gameType });
	if (season !== null) params.set("season", season);
	try {
		const response = await fetch(`${resolveBackendApiUrl()}/api/playerstat/games?${params}`, {
			cache: "no-store",
		});
		if (!response.ok) {
			return NextResponse.json({ message: "경기별 기록을 불러오지 못했습니다." }, { status: response.status });
		}
		return NextResponse.json(await response.json(), { status: 200 });
	} catch (error) {
		console.error("Error fetching season games:", error);
		return NextResponse.json({ message: "경기별 기록을 불러오지 못했습니다." }, { status: 500 });
	}
}
