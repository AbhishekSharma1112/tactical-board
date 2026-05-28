import type { Player } from "../types";

export function drawPlayers(
  ctx: CanvasRenderingContext2D,
  players: Player[],
  canvas: HTMLCanvasElement,
  radius = 18,
) {
  players.forEach((player) => {
    const x = player.x * canvas.width;
    const y = player.y * canvas.height;

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);

    ctx.fillStyle = player.color;
    ctx.fill();

    ctx.strokeStyle = "white";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "white";
    ctx.font = "bold 11px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.fillText(String(player.role), x, y);
  });
}
