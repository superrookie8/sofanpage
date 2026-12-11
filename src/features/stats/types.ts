/** 백엔드 /api/stats 의 PlayerStat 응답 */
export interface PlayerStat {
	id: string;
	playerId: string;
	season: string;
	team: string;
	gamesPlayed: number;
	minutesPerGame: string;
	twoPointPercent: number;
	threePointPercent: number;
	freeThrowPercent: number;
	offensiveRebounds: number;
	defensiveRebounds: number;
	totalRebounds: number;
	ppg: number;
	apg: number;
	spg: number;
	bpg: number;
	turnovers: number;
	fouls: number;
	totalMinutes: string;
	twoPointMade: number;
	twoPointAttempted: number;
	threePointMade: number;
	threePointAttempted: number;
	freeThrowMade: number;
	freeThrowAttempted: number;
	totalOffensiveRebounds: number;
	totalDefensiveRebounds: number;
	totalTotalRebounds: number;
	totalAssists: number;
	totalSteals: number;
	totalBlocks: number;
	totalTurnovers: number;
	totalFouls: number;
	totalPoints: number;
}

export interface AverageStats {
	G: number;
	MPG: string;
	"2P%": number;
	"3P%": number;
	FT: number;
	OFF: number;
	DEF: number;
	TOT: number;
	APG: number;
	SPG: number;
	BPG: number;
	TO: number;
	PF: number;
	PPG: number;
}

export interface TotalStats {
	MIN: string;
	"FGM-A": string;
	"3PM-A": string;
	"FTM-A": string;
	OFF: number;
	DEF: number;
	TOT: number;
	AST: number;
	STL: number;
	BLK: number;
	TO: number;
	PF: number;
	PTS: number;
}

export interface SeasonStats {
	season: string;
	average: AverageStats;
	total: TotalStats;
}

export type DisplayAverageStats = {
	[K in keyof AverageStats]: AverageStats[K] | null;
};

export type DisplayTotalStats = {
	[K in keyof TotalStats]: TotalStats[K] | null;
};

export interface StatsTableRow {
	season: string;
	average: DisplayAverageStats;
	total: DisplayTotalStats;
}

/** 홈 상단 StatCard 4장에 쓰는 요약 */
export interface StatHighlight {
	label: string;
	value: string;
	suffix?: string;
	delta: number | null;
}

export const AVERAGE_KEYS: (keyof AverageStats)[] = [
	"G", "MPG", "2P%", "3P%", "FT", "OFF", "DEF", "TOT",
	"APG", "SPG", "BPG", "TO", "PF", "PPG",
];

export const TOTAL_KEYS: (keyof TotalStats)[] = [
	"MIN", "FGM-A", "3PM-A", "FTM-A", "OFF", "DEF", "TOT",
	"AST", "STL", "BLK", "TO", "PF", "PTS",
];

/** WKBL game_type: 01 정규리그, 03 플레이오프, 04 챔피언결정전 */
export type GameType = "01" | "03" | "04";

export const GAME_TYPE_OPTIONS: ReadonlyArray<{ value: GameType; label: string }> = [
	{ value: "01", label: "정규리그" },
	{ value: "03", label: "플레이오프" },
	{ value: "04", label: "챔피언결정전" },
];

/** 백엔드 /api/playerstat/games 의 경기별 기록 (WKBL 박스스코어 한 줄) */
export interface GameLog {
	id: string;
	season: string;
	gameType: string;
	gameNo: number;
	gameDate: string;
	opponent: string;
	home: boolean;
	teamScore: number;
	opponentScore: number;
	result: "W" | "L" | "D" | null;
	minutes: string;
	twoPointMade: number;
	twoPointAttempted: number;
	threePointMade: number;
	threePointAttempted: number;
	freeThrowMade: number;
	freeThrowAttempted: number;
	offensiveRebounds: number;
	defensiveRebounds: number;
	totalRebounds: number;
	assists: number;
	steals: number;
	blocks: number;
	turnovers: number;
	fouls: number;
	points: number;
}
