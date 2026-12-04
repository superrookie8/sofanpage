import { useQuery } from "@tanstack/react-query";
import { fetchSeasonGames, fetchSeasonStats } from "./api";

export const useSeasonStatsQuery = () =>
	useQuery({
		queryKey: ["stats", "season"],
		queryFn: fetchSeasonStats,
		staleTime: 1000 * 60 * 5,
	});

export const useSeasonGamesQuery = (season: string) =>
	useQuery({
		queryKey: ["stats", "games", season],
		queryFn: () => fetchSeasonGames(season),
		staleTime: 1000 * 60 * 5,
	});
