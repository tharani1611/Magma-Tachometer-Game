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

  updatePeak(rpm, dt = 0) {
    if (rpm >= this.peakRpm) {
      this.peakRpm = rpm;
      this.peakHoldTimer = 1.6;
    } else if (dt > 0) {
      const used = Math.min(dt, this.peakHoldTimer);
      this.peakHoldTimer = Math.max(0, this.peakHoldTimer - used);
      const decayDt = dt - used;
      if (decayDt > 0) {
        this.peakRpm = Math.max(rpm, this.peakRpm - 180 * decayDt);
      }
    }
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
    const zone = rpmController.getZone();
    const zoneColor = this.getZoneColor(zone);
    const isHotZone = zone === 'REDLINE' || zone === 'CRITICAL';

    ctx.save();

    // Outer bronze bezel & obsidian face
    ctx.fillStyle = '#120a07';
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = isHotZone ? '#ff5f56' : '#c88749';
    ctx.lineWidth = isHotZone ? 3 : 2.5;
    ctx.stroke();

    if (isHotZone) {
      ctx.strokeStyle = 'rgba(255, 77, 77, 0.35)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 9, 0, Math.PI * 2);
      ctx.stroke();
    }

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

    // Target RPM marker & Redline marker
    const targetAngle = this.rpmToAngle(rpmController.targetRpm, maxRpm);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(targetAngle) * (radius - 13), cy + Math.sin(targetAngle) * (radius - 13));
    ctx.lineTo(cx + Math.cos(targetAngle) * (radius + 1), cy + Math.sin(targetAngle) * (radius + 1));
    ctx.stroke();

    const redlineAngle = this.rpmToAngle(rpmController.redlineRpm, maxRpm);
    ctx.strokeStyle = '#ff4d4d';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(redlineAngle) * (radius - 13), cy + Math.sin(redlineAngle) * (radius - 13));
    ctx.lineTo(cx + Math.cos(redlineAngle) * (radius + 1), cy + Math.sin(redlineAngle) * (radius + 1));
    ctx.stroke();

    // Peak-RPM hold indicator tick
    if (this.peakRpm > 20) {
      const peakAngle = this.rpmToAngle(this.peakRpm, maxRpm);
      ctx.strokeStyle = 'rgba(255, 216, 158, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(peakAngle) * (radius - 9), cy + Math.sin(peakAngle) * (radius - 9));
      ctx.lineTo(cx + Math.cos(peakAngle) * (radius - 2), cy + Math.sin(peakAngle) * (radius - 2));
      ctx.stroke();
    }

    // Tapered tachometer needle with counterweight tail
    const needleAngle = this.rpmToAngle(displayRpm, maxRpm);
    const tipX = cx + Math.cos(needleAngle) * (radius - 9);
    const tipY = cy + Math.sin(needleAngle) * (radius - 9);
    const tailX = cx - Math.cos(needleAngle) * 8;
    const tailY = cy - Math.sin(needleAngle) * 8;
    const perpX = -Math.sin(needleAngle) * 2.5;
    const perpY = Math.cos(needleAngle) * 2.5;

    ctx.fillStyle = zoneColor;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(cx + perpX, cy + perpY);
    ctx.lineTo(tailX, tailY);
    ctx.lineTo(cx - perpX, cy - perpY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#f0b66d';
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Digital RPM & zone badge in lower dial opening
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff2e2';
    ctx.font = '700 12px Consolas, "Courier New", monospace';
    ctx.fillText(`${Math.round(displayRpm)}`, cx, cy + radius * 0.56);

    ctx.fillStyle = zoneColor;
    ctx.font = '700 9px Consolas, "Courier New", monospace';
    ctx.fillText(zone, cx, cy + radius * 0.82);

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
