import { drawBronzeButton, drawBronzePanel, hitTestRect } from './uiComponents.js';

/**
 * Reusable Level Results Overlay.
 * Displays completion status, elapsed time, best record, and Next Level / Replay / Main Menu actions.
 */
export class ResultsScreen {
  constructor() {
    this.buttons = [];
  }

  handleClick(px, py, callbacks) {
    for (const btn of this.buttons) {
      if (hitTestRect(px, py, btn.rect)) {
        callbacks?.[btn.action]?.();
        return true;
      }
    }
    return true;
  }

  render(ctx, pointer, logicalWidth, logicalHeight, {
    won,
    levelId,
    levelName,
    reason,
    elapsedSec,
    bestRecord = null,
    tutorialMastery = null,
    cinematicTime = 0,
  }) {
    this.buttons = [];

    ctx.save();
    ctx.fillStyle = 'rgba(6, 3, 2, 0.74)';
    ctx.fillRect(0, 0, logicalWidth, logicalHeight);

    if (won && levelId === 5) {
      const cx = logicalWidth / 2;
      const cy = logicalHeight / 2;
      for (let i = 0; i < 4; i += 1) {
        const r = ((cinematicTime * 90 + i * 75) % 300) + 40;
        const alpha = Math.max(0, 1 - r / 340) * 0.55;
        ctx.strokeStyle = `rgba(255, 198, 108, ${alpha.toFixed(2)})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 1.4, r * 0.72, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    const w = 540;
    const h = 296;
    const x = (logicalWidth - w) / 2;
    const y = (logicalHeight - h) / 2;

    drawBronzePanel(ctx, { x, y, w, h }, won ? '#7ee787' : '#ff5f56');

    ctx.textAlign = 'center';
    ctx.fillStyle = won ? '#7ee787' : '#ff8c7a';
    ctx.font = '800 25px "Segoe UI", system-ui, sans-serif';
    const heading = won
      ? levelId === 5
        ? 'FINAL VICTORY — CALDERA MASTERED'
        : `LEVEL ${levelId} COMPLETE`
      : `LEVEL ${levelId} FAILED`;
    ctx.fillText(heading, logicalWidth / 2, y + 48);

    ctx.fillStyle = '#f0b66d';
    ctx.font = '600 15px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(levelName, logicalWidth / 2, y + 76);

    ctx.fillStyle = '#fff2e2';
    ctx.font = '400 14px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(reason || '', logicalWidth / 2, y + 106);

    ctx.fillStyle = '#d8bfa6';
    ctx.font = '600 13px Consolas, "Courier New", monospace';
    const timeStr = typeof elapsedSec === 'number' ? `Time: ${elapsedSec.toFixed(1)}s` : '';
    const bestStr = bestRecord ? ` | Best: ${bestRecord.bestTimeSec.toFixed(1)}s` : '';
    ctx.fillText(`${timeStr}${bestStr}`, logicalWidth / 2, y + 138);

    if (tutorialMastery) {
      ctx.fillStyle = '#ffbe73';
      ctx.fillText(
        `Tutorial Mastery: ${tutorialMastery.mastered}/${tutorialMastery.total} | Skipped: ${tutorialMastery.skipped}`,
        logicalWidth / 2,
        y + 164
      );
    }

    const btnY = y + 202;
    if (won && levelId < 5) {
      this._addBtn(ctx, pointer, { x: x + 28, y: btnY, w: 152, h: 42 }, `Next: Level ${levelId + 1}`, 'onNext', true);
      this._addBtn(ctx, pointer, { x: x + 194, y: btnY, w: 152, h: 42 }, 'Replay Level', 'onRestart', false);
      this._addBtn(ctx, pointer, { x: x + 360, y: btnY, w: 152, h: 42 }, 'Main Menu', 'onMenu', false);
    } else {
      this._addBtn(ctx, pointer, { x: x + 68, y: btnY, w: 186, h: 42 }, won ? 'Replay Level' : 'Retry Level', 'onRestart', true);
      this._addBtn(ctx, pointer, { x: x + 286, y: btnY, w: 186, h: 42 }, 'Main Menu', 'onMenu', false);
    }

    ctx.fillStyle = '#9f8774';
    ctx.font = '500 11px "Segoe UI", system-ui, sans-serif';
    ctx.fillText(
      won && levelId < 5
        ? 'Enter: Next Level  •  R: Replay  •  Esc: Main Menu'
        : 'Enter / R: Retry Level  •  Esc: Main Menu',
      logicalWidth / 2,
      y + 272
    );

    ctx.restore();
  }

  _addBtn(ctx, pointer, rect, label, action, accent) {
    drawBronzeButton(ctx, rect, label, pointer, { enabled: true, accent, fontSize: 13 });
    this.buttons.push({ rect, action });
  }
}
