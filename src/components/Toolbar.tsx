import { useState } from "react";
import usePlayer from "../context/usePlayer";
import TeamModal from "./TeamModel";
import "./Toolbar.css";

type ToolbarProps = {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
};

export default function Toolbar({ canvasRef }: ToolbarProps) {
  const { resetPlayers } = usePlayer();

  const [modalSide, setModalSide] = useState<"home" | "away" | null>(null);

  const saveImage = () => {
    if (!canvasRef.current) return;

    const link = document.createElement("a");
    link.download = "tactics.png";
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  return (
    <>
      <div className="toolbar">
        <button className="btn" onClick={() => setModalSide("home")}>
          Add Home Team
        </button>

        <button className="btn" onClick={() => setModalSide("away")}>
          Add Away Team
        </button>

        <button className="btn" onClick={saveImage}>
          Save
        </button>

        <button className="btn danger" onClick={resetPlayers}>
          Reset
        </button>
      </div>

      <TeamModal
        isOpen={modalSide !== null}
        side={modalSide ?? "home"}
        onClose={() => setModalSide(null)}
      />
    </>
  );
}
