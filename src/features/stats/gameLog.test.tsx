import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GameLogTable } from "./components/seasonGameLog";
import StatsTable from "./components/statsTable";
import type { GameLog, SeasonStats } from "./types";
import { buildSeasonStatsFromGames } from "./career";

// 2026-12-02 하나은행 67-73 BNK (WKBL 박스스코어)
const hanaAway: GameLog = {
	id: "2026-2027-01-27", season: "2026-2027", gameType: "01", gameNo: 27,
	gameDate: "2026-12-02", opponent: "하나은행", home: false,
	teamScore: 73, opponentScore: 67, result: "W", minutes: "39:11",
	twoPointMade: 4, twoPointAttempted: 11, threePointMade: 4, threePointAttempted: 9,
	freeThrowMade: 3, freeThrowAttempted: 4, offensiveRebounds: 4, defensiveRebounds: 0,
	totalRebounds: 4, assists: 4, steals: 2, blocks: 0, turnovers: 0, fouls: 4, points: 23,
};

function season(name: string): SeasonStats {
	return {
		season: name,
		average: { G: 9, MPG: "34:52", "2P%": 25.8, "3P%": 41, FT: 88.9, OFF: 1.4, DEF: 4.8, TOT: 6.2, APG: 3.1, SPG: 1.6, BPG: 0.2, TO: 1.3, PF: 2.7, PPG: 14.8 },
		total: { MIN: "313:49", "FGM-A": "42-127", "3PM-A": "25-61", "FTM-A": "24-27", OFF: 13, DEF: 43, TOT: 56, AST: 28, STL: 14, BLK: 2, TO: 12, PF: 24, PTS: 133 },
	};
}

beforeEach(() => vi.stubGlobal("React", React));
afterEach(() => vi.unstubAllGlobals());

describe("game log", () => {
	it("shows date, home/away, result, minutes and shooting splits", () => {
		const html = renderToStaticMarkup(
			React.createElement(GameLogTable, { season: "2026-2027", games: [hanaAway] })
		);
		expect(html).toContain("12.2");
		expect(html).toContain("@ 하나은행");
		expect(html).toContain("승 73-67");
		expect(html).toContain("39:11");
		expect(html).toContain("4-9");
		expect(html).toContain(">23<");
	});

	it("says so when a season has no game logs yet", () => {
		const html = renderToStaticMarkup(
			React.createElement(GameLogTable, { season: "2018-2019", games: [] })
		);
		expect(html).toContain("2018-2019 시즌 경기별 기록이 아직 없습니다.");
	});

	it("makes season rows expandable but not the career row", () => {
		const html = renderToStaticMarkup(
			React.createElement(StatsTable, { stats: [season("2026-2027")], mode: "average" })
		);
		expect(html).toContain('aria-expanded="false"');
		expect(html.match(/<button/g)).toHaveLength(1);
		expect(html).toContain("통산");
	});

	it("groups postseason game logs into season rows, newest first", () => {
		// 2024-2025 챔피언결정전 1·2차전 (WKBL 박스스코어)
		const finals: GameLog[] = [
			{ ...hanaAway, id: "2024-2025-04-1", season: "2024-2025", gameType: "04", gameNo: 1, gameDate: "2025-03-16",
				opponent: "우리은행", teamScore: 53, opponentScore: 47, minutes: "33:57",
				twoPointMade: 2, twoPointAttempted: 6, threePointMade: 0, threePointAttempted: 4,
				freeThrowMade: 0, freeThrowAttempted: 0, offensiveRebounds: 0, defensiveRebounds: 4, totalRebounds: 4,
				assists: 1, steals: 0, blocks: 0, turnovers: 0, fouls: 3, points: 4 },
			{ ...hanaAway, id: "2024-2025-04-2", season: "2024-2025", gameType: "04", gameNo: 2, gameDate: "2025-03-18",
				opponent: "우리은행", teamScore: 55, opponentScore: 49, minutes: "34:54",
				twoPointMade: 2, twoPointAttempted: 6, threePointMade: 2, threePointAttempted: 3,
				freeThrowMade: 1, freeThrowAttempted: 1, offensiveRebounds: 1, defensiveRebounds: 3, totalRebounds: 4,
				assists: 1, steals: 1, blocks: 0, turnovers: 0, fouls: 4, points: 11 },
			{ ...hanaAway, id: "2022-2023-04-1", season: "2022-2023", gameType: "04", gameNo: 1 },
		];
		const rows = buildSeasonStatsFromGames(finals);
		expect(rows.map((row) => row.season)).toEqual(["2024-2025", "2022-2023"]);
		expect(rows[0].average.G).toBe(2);
		expect(rows[0].average.MPG).toBe("34:26");
		expect(rows[0].average.PPG).toBe(7.5);
		expect(rows[0].total.MIN).toBe("68:51");
		expect(rows[0].total["FGM-A"]).toBe("6-19");
		expect(rows[0].total["3PM-A"]).toBe("2-7");
		expect(rows[0].total.PTS).toBe(15);
		expect(rows[0].average["3P%"]).toBe(28.6);
	});
});
