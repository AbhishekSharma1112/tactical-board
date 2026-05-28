import { useEffect, useMemo, useRef } from "react";
import usePlayer from "../context/usePlayer";
import { drawField } from "../utils/drawField";
import { drawPlayers } from "../utils/drawPlayer";
import { getMousePos } from "../utils/getMousePosition";
import { hitTestPlayer } from "../utils/hitTestPlayer";
import { RADIUS, type Side } from "../types";

export default function Board({
  canvasRef,
}: {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}) {
  const draggingRef = useRef<{
    id: number;
    side: Side;
  } | null>(null);

  const { teams, updatePosition } = usePlayer();

  const players = useMemo(() => [...teams.home, ...teams.away], [teams]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    drawField(ctx, w, h);
    drawPlayers(ctx, players, canvas, RADIUS);
  }, [players, canvasRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const down = (e: MouseEvent) => {
      const { x, y } = getMousePos(e, canvas);

      const hit = hitTestPlayer(x, y, players, canvas, RADIUS);

      if (!hit) return;

      const side: Side = teams.home.some((p) => p.id === hit.id)
        ? "home"
        : "away";

      draggingRef.current = {
        id: hit.id,
        side,
      };
    };

    const move = (e: MouseEvent) => {
      if (!draggingRef.current) return;

      const { x, y } = getMousePos(e, canvas);

      updatePosition(
        draggingRef.current.side,
        draggingRef.current.id,
        x / canvas.width,
        y / canvas.height,
      );
    };

    const up = () => {
      draggingRef.current = null;
    };

    canvas.addEventListener("mousedown", down);
    canvas.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);

    return () => {
      canvas.removeEventListener("mousedown", down);
      canvas.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };
  }, [players, teams, updatePosition, canvasRef]);

  return <canvas ref={canvasRef} width={800} height={533} />;
}
