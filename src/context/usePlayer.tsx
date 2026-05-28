import { useContext } from "react";
import type { PlayerContextType } from "../types";
import { PlayerContext } from "./PlayerContext";

export default function usePlayer(): PlayerContextType {
  const context = useContext(PlayerContext);

  if (!context) {
    throw new Error("usePlayer must be used inside PlayerProvider");
  }

  return context;
}
