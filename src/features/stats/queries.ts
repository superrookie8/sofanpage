import { useQuery } from "@tanstack/react-query";
import { fetchPostseasonGames, fetchSeasonGames, fetchSeasonStats } from "./api";
import type { GameType } from "./types";

export const useSeasonStatsQuery = () =>
	useQuery({
		queryKey: ["stats", "season"],
		queryFn: fetchSeasonStats,
		staleTime: 1000 * 60 * 5,
	});

export const useSeasonGamesQuery = (season: string, gameType: GameType = "01") =>
	useQuery({
		queryKey: ["stats", "games", gameType, season],
		queryFn: () => fetchSeasonGames(season, gameType),
		staleTime: 1000 * 60 * 5,
	});

export const usePostseasonGamesQuery = (gameType: Exclude<GameType, "01">, enabled = true) =>
	useQuery({
		queryKey: ["stats", "games", gameType, "all"],
		queryFn: () => fetchPostseasonGames(gameType),
		staleTime: 1000 * 60 * 5,
		enabled,
	});
