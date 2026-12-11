"use client";
import { Skeleton } from "@/shared/ui/primitives/skeleton";
import { useSeasonGamesQuery } from "../queries";
import type { GameLog, GameType } from "../types";

const COLUMNS = [
	"DATE", "OPP", "RESULT", "MIN", "PTS", "2PM-A", "3PM-A", "FTM-A",
	"OFF", "DEF", "TOT", "AST", "STL", "BLK", "TO", "PF",
] as const;

function formatDate(isoDate: string): string {
	const [, month, day] = isoDate.split("-");
	return `${Number(month)}.${Number(day)}`;
}

function cells(game: GameLog): (string | number)[] {
	const result = game.result === "W" ? "승" : game.result === "L" ? "패" : "무";
	return [
		formatDate(game.gameDate),
		`${game.home ? "vs" : "@"} ${game.opponent}`,
		`${result} ${game.teamScore}-${game.opponentScore}`,
		game.minutes,
		game.points,
		`${game.twoPointMade}-${game.twoPointAttempted}`,
		`${game.threePointMade}-${game.threePointAttempted}`,
		`${game.freeThrowMade}-${game.freeThrowAttempted}`,
		game.offensiveRebounds,
		game.defensiveRebounds,
		game.totalRebounds,
		game.assists,
		game.steals,
		game.blocks,
		game.turnovers,
		game.fouls,
	];
}

/** 시즌 경기별 기록 표(순수 표시용). vs는 홈, @는 원정 경기다. */
export function GameLogTable({ season, games }: { season: string; games: GameLog[] }) {
	if (games.length === 0) {
		return (
			<p className="px-3 py-4 text-center text-[13px] text-ink-500">
				{season} 시즌 경기별 기록이 아직 없습니다.
			</p>
		);
	}
	return (
		<table className="min-w-full border-collapse text-[12px]">
			<caption className="sr-only">{season} 시즌 경기별 기록</caption>
			<thead>
				<tr>
					{COLUMNS.map((column) => (
						<th
							key={column}
							scope="col"
							className="whitespace-nowrap px-2.5 py-2 text-center text-stat-label text-ink-500"
						>
							{column}
						</th>
					))}
				</tr>
			</thead>
			<tbody>
				{games.map((game) => (
					<tr key={game.id} className="border-t border-ink-100">
						{cells(game).map((value, index) => (
							<td
								key={COLUMNS[index]}
								className={
									index === 2
										? `whitespace-nowrap px-2.5 py-2 text-center font-bold ${
												game.result === "W" ? "text-brand-700" : "text-ink-500"
											}`
										: index === 4
											? "whitespace-nowrap px-2.5 py-2 text-center font-bold text-ink-900"
											: "whitespace-nowrap px-2.5 py-2 text-center text-ink-700"
								}
							>
								{value}
							</td>
						))}
					</tr>
				))}
			</tbody>
		</table>
	);
}

/** 시즌 행을 펼쳤을 때 그 시즌의 경기별 기록을 불러와 보여준다. */
export default function SeasonGameLog({
	season,
	gameType = "01",
}: {
	season: string;
	gameType?: GameType;
}) {
	const { data, isLoading, isError, refetch } = useSeasonGamesQuery(season, gameType);

	if (isLoading) {
		return (
			<div className="space-y-2 p-3">
				<Skeleton className="h-5 w-full rounded" />
				<Skeleton className="h-5 w-full rounded" />
				<Skeleton className="h-5 w-2/3 rounded" />
			</div>
		);
	}

	if (isError) {
		return (
			<p className="px-3 py-4 text-center text-[13px] text-ink-500">
				경기별 기록을 불러오지 못했어요.{" "}
				<button
					type="button"
					onClick={() => refetch()}
					className="font-bold text-brand-700 underline"
				>
					다시 시도
				</button>
			</p>
		);
	}

	return <GameLogTable season={season} games={data ?? []} />;
}
