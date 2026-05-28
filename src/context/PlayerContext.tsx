import { createContext, useEffect, useState, type ReactNode } from "react";
import {
  type Player,
  type PlayerContextType,
  type Side,
  type TeamPlayers,
} from "../types";
import {
  WIDE_ROLES,
  FORMATIONS,
  ROLE_DEPTH,
  ROLE_WIDTH,
} from "../types/formations";

export const PlayerContext = createContext<PlayerContextType | null>(null);

const STORAGE_KEY = "football-players-state";

export function PlayerProvider({ children }: { children: ReactNode }) {
  const initialTeams: TeamPlayers = {
    home: [],
    away: [],
  };

  const [teams, setTeams] = useState<TeamPlayers>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return initialTeams;

    try {
      return JSON.parse(saved);
    } catch {
      return initialTeams;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(teams));
  }, [teams]);

  const updatePosition = (side: Side, id: number, x: number, y: number) => {
    setTeams((prev) => ({
      ...prev,
      [side]: prev[side].map((player) =>
        player.id === id
          ? {
              ...player,
              x,
              y,
            }
          : player,
      ),
    }));
  };

  const addTeam = (
    side: Side,
    formation: keyof typeof FORMATIONS,
    color: string,
  ) => {
    const layout = FORMATIONS[formation];
    const newPlayers: Player[] = [];

    layout.forEach((line) => {
      const total = line.length;
      line.forEach((role, index) => {
        const baseX = ROLE_DEPTH[role] ?? 0.5;
        const hasWide = line.some((r) => WIDE_ROLES.has(r));
        const min = hasWide ? 0.15 : 0.35;
        const max = hasWide ? 0.85 : 0.65;

        const baseY =
          total === 1
            ? (ROLE_WIDTH[role] ?? 0.5)
            : min + (index / (total - 1)) * (max - min);

        const x = side === "home" ? baseX * 0.5 : 1 - baseX * 0.5;

        newPlayers.push({
          id: Date.now() + Math.random(),
          role,
          color,
          x,
          y: baseY,
        });
      });
    });

    setTeams((prev) => ({ ...prev, [side]: newPlayers }));
  };
  const resetPlayers = () => {
    setTeams(initialTeams);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <PlayerContext.Provider
      value={{
        teams,
        updatePosition,
        resetPlayers,
        addTeam,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}
