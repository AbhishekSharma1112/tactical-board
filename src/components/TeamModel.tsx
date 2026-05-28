import { useState } from "react";
import usePlayer from "../context/usePlayer";
import "./TeamModel.css";
import { FORMATIONS } from "../types/formations";
import { COLORS } from "../types";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  side: "home" | "away";
};

const FORMATION_OPTIONS = Object.keys(FORMATIONS);

export default function TeamModal({ isOpen, onClose, side }: Props) {
  const { addTeam } = usePlayer();

  const defaultFormation =
    FORMATION_OPTIONS.find((f) => f.includes("4-4-2")) ?? FORMATION_OPTIONS[0];

  const [formation, setFormation] = useState(defaultFormation);

  const [color, setColor] = useState(COLORS[0]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    addTeam(side, formation as any, color);
    onClose();
  };

  return (
    <div className="modalOverlay">
      <div className="modal">
        <h2>Add {side === "home" ? "Home" : "Away"} Team</h2>

        <label>Formation</label>
        <select
          value={formation}
          onChange={(e) => setFormation(e.target.value)}
        >
          {FORMATION_OPTIONS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>

        <label>Color</label>
        <div className="colorGrid">
          {COLORS.map((c) => (
            <div
              key={c}
              className={`colorDot ${color === c ? "active" : ""}`}
              style={{ background: c }}
              onClick={() => setColor(c)}
            />
          ))}
        </div>

        <div className="actions">
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleSubmit}>Create Team</button>
        </div>
      </div>
    </div>
  );
}
