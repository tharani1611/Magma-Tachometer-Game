/**
 * Shared Bronze UI Drawing and Hit-Testing Helpers.
 */

export function hitTestRect(px, py, rect) {
  return Boolean(
    rect &&
      px >= rect.x &&
      px <= rect.x + rect.w &&
      py >= rect.y &&
      py <= rect.y + rect.h
  );
}

export function drawBronzePanel(ctx, { x, y, w, h }, borderColor = '#c88749') {
  ctx.fillStyle = 'rgba(18, 11, 9, 0.96)';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(240, 182, 109, 0.22)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 5, y + 5, w - 10, h - 10);
}

export function drawBronzeButton(
  ctx,
  rect,
  label,
  pointer = { x: -1, y: -1 },
  { enabled = true, accent = false, fontSize = 12 } = {}
) {
  const hovered = enabled && hitTestRect(pointer.x, pointer.y, rect);

  ctx.fillStyle = !enabled
    ? 'rgba(28, 18, 14, 0.6)'
    : hovered
      ? 'rgba(156, 88, 38, 0.92)'
      : accent
        ? 'rgba(110, 58, 24, 0.88)'
        : 'rgba(38, 22, 16, 0.9)';
  ctx.fillRect(rect.x, rect.y, rect.w, rect.h);

  ctx.strokeStyle = !enabled
    ? 'rgba(140, 100, 70, 0.3)'
    : hovered || accent
      ? '#ffbe73'
      : '#b8763e';
  ctx.lineWidth = hovered ? 2 : 1.5;
  ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);

  ctx.textAlign = 'center';
  ctx.fillStyle = enabled ? '#fff6e8' : '#7a6252';
  ctx.font = `600 ${fontSize}px "Segoe UI", system-ui, sans-serif`;
  ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 4);
}
