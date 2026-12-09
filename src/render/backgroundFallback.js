const LEVEL_PALETTES = Object.freeze({
  1: { top: '#170c09', mid: '#26130d', glow: 'rgba(255, 110, 42, 0.24)', vein: '#ff6e2a' },
  2: { top: '#130b0d', mid: '#241215', glow: 'rgba(255, 88, 52, 0.24)', vein: '#ff5834' },
  3: { top: '#110c10', mid: '#1d141c', glow: 'rgba(240, 168, 72, 0.20)', vein: '#f0a848' },
  4: { top: '#160b0a', mid: '#2a120f', glow: 'rgba(255, 92, 48, 0.26)', vein: '#ff5c30' },
  5: { top: '#1a0a07', mid: '#32120a', glow: 'rgba(255, 165, 64, 0.30)', vein: '#ffa540' },
});

/**
 * Renders a deterministic procedural volcanic cavern backdrop when a bitmap
 * background image is unavailable or still loading.
 */
export function renderProceduralVolcanicBackdrop(ctx, width, height, levelId = 1) {
  const palette = LEVEL_PALETTES[levelId] || LEVEL_PALETTES[1];

  ctx.save();

  const baseGrad = ctx.createLinearGradient(0, 0, 0, height);
  baseGrad.addColorStop(0, palette.top);
  baseGrad.addColorStop(0.55, palette.mid);
  baseGrad.addColorStop(1, '#090504');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // Molten crater radial glow
  const craterGlow = ctx.createRadialGradient(
    width * 0.56,
    height * 0.62,
    40,
    width * 0.56,
    height * 0.62,
    width * 0.52
  );
  craterGlow.addColorStop(0, palette.glow);
  craterGlow.addColorStop(1, 'rgba(10, 5, 4, 0)');
  ctx.fillStyle = craterGlow;
  ctx.fillRect(0, 0, width, height);

  // Subtle magma fissures in lower cavern floor
  ctx.strokeStyle = palette.vein;
  ctx.globalAlpha = 0.22;
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    const startX = width * (0.1 + i * 0.18);
    ctx.beginPath();
    ctx.moveTo(startX, height);
    ctx.quadraticCurveTo(startX + 42, height - 110, startX - 26, height - 210);
    ctx.stroke();
  }

  // Framing bronze structural arches
  ctx.globalAlpha = 0.16;
  ctx.strokeStyle = '#c88749';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(width * 0.5, height * 0.92, width * 0.44, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();

  ctx.restore();
}
