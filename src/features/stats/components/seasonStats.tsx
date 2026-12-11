"use client";
import { useMemo, useState } from "react";
import SegmentedTabs from "@/shared/ui/primitives/segmentedTabs";
import StatCard from "@/shared/ui/primitives/statCard";
import Button from "@/shared/ui/primitives/button";
import { Skeleton } from "@/shared/ui/primitives/skeleton";
import { ErrorState } from "@/shared/ui/primitives/states";
import { usePostseasonGamesQuery, useSeasonStatsQuery } from "../queries";
import { buildHighlights, sortSeasonsDesc } from "../highlights";
import { buildSeasonStatsFromGames } from "../career";
import { GAME_TYPE_OPTIONS, type GameType } from "../types";
import StatsTable from "./statsTable";

/** 플레이오프·챔피언결정전 표: 경기별 기록을 시즌별로 묶어 보여준다. */
function PostseasonStatsTable({
	gameType,
	mode,
}: {
	gameType: Exclude<GameType, "01">;
	mode: "average" | "total";
}) {
	const { data, isLoading, isError, refetch } = usePostseasonGamesQuery(gameType);
	const stats = useMemo(() => buildSeasonStatsFromGames(data ?? []), [data]);
	const label = GAME_TYPE_OPTIONS.find((option) => option.value === gameType)?.label;

	if (isLoading) return <Skeleton className="h-[120px] rounded-md" />;
	if (isError) return <ErrorState onRetry={() => refetch()} />;
	if (stats.length === 0) {
		return (
			<p className="rounded-md border border-ink-200 bg-white px-3 py-6 text-center text-[13px] text-ink-500">
				{label} 기록이 아직 없습니다.
			</p>
		);
	}
	return <StatsTable stats={stats} mode={mode} gameType={gameType} />;
}

/**
 * 홈의 "시즌 기록" 블록.
 * 핵심 4지표를 StatCard로 먼저 보여주고, 전체 표는 접어 둔다(disclosure).
 */
export default function SeasonStats() {
	const { data, isLoading, isError, refetch } = useSeasonStatsQuery();
	const [expanded, setExpanded] = useState(false);
	const [mode, setMode] = useState<"average" | "total">("average");
	const [gameType, setGameType] = useState<GameType>("01");

	const summary = useMemo(() => buildHighlights(data ?? []), [data]);
	const sorted = useMemo(() => sortSeasonsDesc(data ?? []), [data]);

	if (isLoading) {
		return (
			<div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
				{Array.from({ length: 4 }, (_, index) => (
					<Skeleton key={index} className="h-[104px] rounded-md" />
				))}
			</div>
		);
	}

	if (isError || !summary) {
		return <ErrorState onRetry={() => refetch()} />;
	}

	return (
		<div>
			<div className="mb-3 flex items-baseline justify-between gap-3">
				<h2 className="text-h2 lg:text-h2-lg">{summary.season} 시즌</h2>
			</div>

			<div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
				{summary.highlights.map((highlight) => (
					<StatCard
						key={highlight.label}
						value={highlight.value}
						suffix={highlight.suffix}
						label={highlight.label}
						delta={highlight.delta}
					/>
				))}
			</div>

			<div className="mt-3">
				<Button
					variant="secondary"
					fullWidth
					aria-expanded={expanded}
					onClick={() => setExpanded((open) => !open)}
				>
					전체 기록 {expanded ? "접기 ▴" : "보기 ▾"}
				</Button>
			</div>

			{expanded && (
				<div className="mt-4">
					<div className="mb-3 flex flex-wrap items-center gap-2">
						<SegmentedTabs
							aria-label="경기 구분"
							value={gameType}
							onChange={setGameType}
							options={GAME_TYPE_OPTIONS}
						/>
						<SegmentedTabs
							aria-label="기록 종류"
							value={mode}
							onChange={setMode}
							options={[
								{ value: "average", label: "Average" },
								{ value: "total", label: "Total" },
							]}
						/>
					</div>
					{gameType === "01" ? (
						<StatsTable stats={sorted} mode={mode} />
					) : (
						<PostseasonStatsTable gameType={gameType} mode={mode} />
					)}
				</div>
			)}
		</div>
	);
}
