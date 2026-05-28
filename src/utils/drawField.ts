export function drawField(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
) {
  ctx.clearRect(0, 0, width, height);

  ctx.fillStyle = "#2e8b57";
  ctx.fillRect(0, 0, width, height);

  const stripes = 10;
  const stripeW = width / stripes;

  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? "#3fa34d" : "#378f43";
    ctx.fillRect(i * stripeW, 0, stripeW, height);
  }

  const padding = Math.min(width, height) * 0.05;

  const fieldX = padding;
  const fieldY = padding;
  const fieldW = width - padding * 2;
  const fieldH = height - padding * 2;

  ctx.strokeStyle = "white";
  ctx.lineWidth = 2;

  // outer boundary
  ctx.strokeRect(fieldX, fieldY, fieldW, fieldH);

  // center line
  ctx.beginPath();
  ctx.moveTo(fieldX + fieldW / 2, fieldY);
  ctx.lineTo(fieldX + fieldW / 2, fieldY + fieldH);
  ctx.stroke();

  // center circle
  ctx.beginPath();
  ctx.arc(
    fieldX + fieldW / 2,
    fieldY + fieldH / 2,
    fieldW * 0.08,
    0,
    Math.PI * 2,
  );
  ctx.stroke();

  const boxW = fieldW * 0.18;
  const boxH = fieldH * 0.5;

  const centerY = fieldY + (fieldH - boxH) / 2;

  // Penalty boxes
  ctx.strokeRect(fieldX, centerY, boxW, boxH);
  ctx.strokeRect(fieldX + fieldW - boxW, centerY, boxW, boxH);

  // 6-yard boxes
  const sixYardW = boxW * 0.4;
  const sixYardH = boxH * 0.35;

  const sixYardY = fieldY + (fieldH - sixYardH) / 2;

  // left 6-yard box
  ctx.strokeRect(fieldX, sixYardY, sixYardW, sixYardH);

  // right 6-yard box
  ctx.strokeRect(fieldX + fieldW - sixYardW, sixYardY, sixYardW, sixYardH);

  // Penalty spots
  const spotOffset = (11 / 16.5) * boxW;
  const spotRadius = 2;

  const leftSpotX = fieldX + spotOffset;
  const rightSpotX = fieldX + fieldW - spotOffset;
  const spotY = fieldY + fieldH / 2;

  ctx.fillStyle = "white";

  ctx.beginPath();
  ctx.arc(leftSpotX, spotY, spotRadius, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(rightSpotX, spotY, spotRadius, 0, Math.PI * 2);
  ctx.fill();

  // Corner arcs
  const cornerRadius = fieldW * 0.02;

  ctx.beginPath();
  ctx.arc(fieldX, fieldY, cornerRadius, 0, Math.PI / 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(fieldX + fieldW, fieldY, cornerRadius, Math.PI / 2, Math.PI);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(fieldX, fieldY + fieldH, cornerRadius, -Math.PI / 2, 0);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(
    fieldX + fieldW,
    fieldY + fieldH,
    cornerRadius,
    Math.PI,
    1.5 * Math.PI,
  );
  ctx.stroke();
}
