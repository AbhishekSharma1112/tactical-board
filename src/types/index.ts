import type { FORMATIONS, Role } from "./formations";

export type Side = "home" | "away";

export type TeamConfig = {
  formation: keyof typeof FORMATIONS;
  color: string;
  side: Side;
};

export type TeamPlayers = Record<Side, Player[]>;

export interface Player {
  id: number;
  role: Role;
  color: string;
  x: number;
  y: number;
}

export const RADIUS = 16;

export const COLORS = [
  "#ef4444",
  "#3b82f6",
  "#22c55e",
  "#facc15",
  "#a855f7",
  "#f97316",
  "#06b6d4",
];

export type PlayerContextType = {
  teams: TeamPlayers;
  addTeam: (
    side: Side,
    formation: keyof typeof FORMATIONS,
    color: string,
  ) => void;
  updatePosition: (side: Side, id: number, x: number, y: number) => void;
  resetPlayers: () => void;
};
