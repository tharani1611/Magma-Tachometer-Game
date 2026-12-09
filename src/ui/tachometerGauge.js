/**
 * Calibrated Analog Magma Tachometer Gauge.
 * Maps live RPM (0..maxRpm) onto a 234-degree bronze-rimmed dial with
 * distinct IDLE/LOW, NORMAL (400-800), WARNING (850+), and REDLINE/CRITICAL (1000+) zones.
 */
export class MagmaTachometerGauge {
  constructor() {
    this.startAngle = Math.PI * 0.85;
    this.sweepAngle = Math.PI * 1.3;
    this.peakRpm = 0;
    this.peakHoldTimer = 0;
  }

  reset() {
    this.peakRpm = 0;
    this.peakHoldTimer = 0;
  }

  rpmToAngle(rpm, maxRpm = 1300) {
    const safeMax = Math.max(1, maxRpm);
    const ratio = Math.max(0, Math.min(1, rpm / safeMax));
    return this.startAngle + ratio * this.sweepAngle;
  }

  getZoneColor(zone) {
    switch (zone) {
      case 'CRITICAL':
        return '#ff4d4d';
      case 'REDLINE':
        return '#ff8c42';
      case 'WARNING':
        return '#f5c451';
      case 'NORMAL':
        return '#7ee787';
      default:
        return '#bfa188';
    }
  }

  render(ctx, { cx, cy, radius, rpmController, smoothedRpm = null }) {
    if (!rpmController) {
      return;
    }

    const maxRpm = rpmController.maxRpm || 1300;
    const displayRpm = typeof smoothedRpm === 'number' ? smoothedRpm : rpmController.currentRpm;

    ctx.save();

    // Outer bronze bezel & obsidian face
    ctx.fillStyle = '#120a07';
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c88749';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Background track arc
    ctx.strokeStyle = '#2d1c15';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 4, this.startAngle, this.startAngle + this.sweepAngle);
    ctx.stroke();

    // Normal operating zone arc (400-800 RPM)
    this._drawZoneArc(
      ctx,
      cx,
      cy,
      radius - 4,
      rpmController.normalMinRpm,
      rpmController.normalMaxRpm,
      maxRpm,
      'rgba(126, 231, 135, 0.72)'
    );

    // Warning zone arc (850-1000 RPM)
    this._drawZoneArc(
      ctx,
      cx,
      cy,
      radius - 4,
      rpmController.warningRpm,
      rpmController.redlineRpm,
      maxRpm,
      'rgba(245, 196, 81, 0.8)'
    );

    // Redline & critical zone arc (1000-1300 RPM)
    this._drawZoneArc(
      ctx,
      cx,
      cy,
      radius - 4,
      rpmController.redlineRpm,
      maxRpm,
      maxRpm,
      'rgba(255, 77, 77, 0.88)'
    );

    // Major scale tick marks every 200 RPM
    ctx.strokeStyle = 'rgba(244, 230, 216, 0.5)';
    ctx.lineWidth = 1.25;
    for (let v = 0; v <= maxRpm; v += 200) {
      const a = this.rpmToAngle(v, maxRpm);
      const inner = radius - 11;
      const outer = radius - 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
      ctx.lineTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
      ctx.stroke();
    }

    // Simple needle baseline (will be enhanced with target/redline ticks & peak hold)
    const needleAngle = this.rpmToAngle(displayRpm, maxRpm);
    const zoneColor = this.getZoneColor(rpmController.getZone());
    ctx.strokeStyle = zoneColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(
      cx + Math.cos(needleAngle) * (radius - 10),
      cy + Math.sin(needleAngle) * (radius - 10)
    );
    ctx.stroke();

    ctx.fillStyle = '#f0b66d';
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  _drawZoneArc(ctx, cx, cy, r, startRpm, endRpm, maxRpm, color) {
    const a0 = this.rpmToAngle(startRpm, maxRpm);
    const a1 = this.rpmToAngle(endRpm, maxRpm);
    if (a1 <= a0) {
      return;
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, r, a0, a1);
    ctx.stroke();
  }
}
