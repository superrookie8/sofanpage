import { NextRequest } from "next/server";
import { adminBackendFetch } from "@/lib/admin/backend";
import { rejectCrossOriginMutation } from "@/lib/admin/request";

/** 경기별 기록 일괄 등록·수정: 본문 { games: [...] }를 백엔드 관리자 API로 전달한다. */
export async function PUT(request: NextRequest) {
	const rejected = rejectCrossOriginMutation(request);
	if (rejected) return rejected;
	const body = await request.json();
	return adminBackendFetch("/api/admin/playerstat/games", {
		method: "PUT",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body),
	});
}
