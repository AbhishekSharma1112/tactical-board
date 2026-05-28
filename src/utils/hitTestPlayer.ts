import type { Player } from "../types";

export function hitTestPlayer(
  x: number,
  y: number,
  players: Player[],
  canvas: HTMLCanvasElement,
  radius: number
) {
  return players.find((p) => {
    const px = p.x * canvas.width;
    const py = p.y * canvas.height;

    const dist = Math.hypot(x - px, y - py);

    return dist <= radius;
  });
}