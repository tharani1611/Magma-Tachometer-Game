/**
 * 2.5D Isometric Machinery Renderer.
 * Renders coupled shafts, toothed gears, flywheels, animated control levers,
 * and mechanical warning indicators driven strictly by actual machine/physics state.
 */
export class MachineryRenderer {
  renderShafts(ctx, camera, machineManager) {
    if (!machineManager) {
      return;
    }
    const shafts = machineManager.shaftSystem.getAllShafts();
    const z = camera.zoom;

    ctx.save();
    for (const s of shafts) {
      const mA = machineManager.getMachine(s.flywheelAId);
      const mB = machineManager.getMachine(s.flywheelBId);
      if (!mA || !mB) {
        continue;
      }
      const pA = camera.worldToScreen(mA.wx, mA.wy, 12);
      const pB = camera.worldToScreen(mB.wx, mB.wy, 12);

      if (!s.connected) {
        ctx.setLineDash([6 * z, 6 * z]);
        ctx.strokeStyle = 'rgba(150, 100, 80, 0.45)';
        ctx.lineWidth = 3 * z;
      } else {
        ctx.setLineDash([]);
        ctx.strokeStyle = s.rpm > 0 ? '#e09b58' : '#7a5a49';
        ctx.lineWidth = 4.5 * z;
      }

      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pB.x, pB.y);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Render external gear pair mesh links and tooth ratio badges
    const gears = machineManager.gearSystem.getAllConnections();
    for (const g of gears) {
      const mDriver = machineManager.getMachine(g.driverGear);
      const mDriven = machineManager.getMachine(g.drivenGear);
      if (!mDriver || !mDriven) {
        continue;
      }
      const pA = camera.worldToScreen(mDriver.wx, mDriver.wy, 16);
      const pB = camera.worldToScreen(mDriven.wx, mDriven.wy, 16);
      const fwDriver = machineManager.flywheelSystem.getFlywheel(g.driverGear);
      const activeFlow = g.connected && fwDriver && fwDriver.currentRpm > 0;

      if (!g.connected) {
        ctx.setLineDash([4 * z, 5 * z]);
        ctx.strokeStyle = 'rgba(166, 84, 78, 0.45)';
        ctx.lineWidth = 2 * z;
      } else {
        ctx.setLineDash([]);
        ctx.strokeStyle = activeFlow ? '#7ee787' : 'rgba(240, 182, 109, 0.72)';
        ctx.lineWidth = 2.5 * z;
      }

      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pB.x, pB.y);
      ctx.stroke();

      // Tooth ratio midpoint pill
      const mx = (pA.x + pB.x) * 0.5;
      const my = (pA.y + pB.y) * 0.5;
      const label = g.connected ? `${g.driverTeeth}T:${g.drivenTeeth}T` : 'GEAR OFF';
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(18, 10, 8, 0.85)';
      ctx.fillRect(mx - 26 * z, my - 8 * z, 52 * z, 14 * z);
      ctx.textAlign = 'center';
      ctx.fillStyle = g.connected ? (activeFlow ? '#7ee787' : '#ffbe73') : '#ff8c7a';
      ctx.font = `700 ${Math.max(9, Math.round(9 * z))}px Consolas, "Courier New", monospace`;
      ctx.fillText(label, mx, my + 2.5 * z);
    }

    ctx.restore();
  }

  renderMachine(ctx, camera, m, { flywheel = null, isSelected = false, leverAngle = 0, animTime = 0 }) {
    const pos = camera.worldToScreen(m.wx, m.wy, 0);
    const z = camera.zoom;
    const w = 38 * z;
    const h = (m.kind === 'flywheel' ? 42 : 28) * z;

    const rpm = flywheel ? flywheel.currentRpm : 0;
    const angle = flywheel ? flywheel.angle : m.flywheelAngle || 0;
    const isWarning = flywheel && (rpm >= flywheel.redline || flywheel.heat >= 70);

    ctx.save();

    // Ground shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.beginPath();
    ctx.ellipse(pos.x, pos.y + 2 * z, w * 0.65, w * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Housing pillar
    ctx.fillStyle = m.kind === 'vent' ? '#3d2219' : m.active || rpm > 0 ? '#7a4926' : '#4a2c19';
    ctx.fillRect(pos.x - w * 0.5, pos.y - h, w, h);
    ctx.strokeStyle = m.locked ? '#a6544e' : isSelected ? '#fff0d4' : '#e09b58';
    ctx.lineWidth = isSelected ? 2.5 : 1.5;
    ctx.strokeRect(pos.x - w * 0.5, pos.y - h, w, h);

    if (m.kind === 'flywheel') {
      const cx = pos.x;
      const cy = pos.y - h * 0.55;
      const rad = 14 * z;

      // Toothed gear / flywheel rim rotating at exact fw.angle and fw.direction
      ctx.strokeStyle = rpm > 0 || m.active ? '#ffbe73' : '#8a6244';
      ctx.lineWidth = 2 * z;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.stroke();

      // 6 gear teeth around rim
      for (let i = 0; i < 6; i += 1) {
        const ta = angle + (i * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ta) * (rad - 2 * z), cy + Math.sin(ta) * (rad - 2 * z));
        ctx.lineTo(cx + Math.cos(ta) * (rad + 3.5 * z), cy + Math.sin(ta) * (rad + 3.5 * z));
        ctx.stroke();
      }

      // Cross spokes
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * rad, cy + Math.sin(angle) * rad);
      ctx.lineTo(cx - Math.cos(angle) * rad, cy - Math.sin(angle) * rad);
      ctx.stroke();

      // Animated Control Lever on side of housing
      const lx = pos.x + w * 0.5;
      const ly = pos.y - h * 0.45;
      const leverLen = 14 * z;
      ctx.strokeStyle = '#ffd17a';
      ctx.lineWidth = 2.5 * z;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + Math.cos(leverAngle) * leverLen, ly + Math.sin(leverAngle) * leverLen);
      ctx.stroke();
    } else {
      ctx.fillStyle = m.locked
        ? 'rgba(166, 84, 78, 0.5)'
        : m.active
          ? 'rgba(255, 110, 40, 0.85)'
          : 'rgba(120, 60, 35, 0.55)';
      ctx.beginPath();
      ctx.ellipse(pos.x, pos.y - h, w * 0.42, w * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mechanical warning beacon when near/above redline or overheating
    if (isWarning) {
      const blink = Math.sin(animTime * 14) > 0;
      ctx.fillStyle = blink ? '#ff4d4d' : '#ff9838';
      ctx.beginPath();
      ctx.arc(pos.x, pos.y - h - 8 * z, 4.5 * z, 0, Math.PI * 2);
      ctx.fill();
    }

    // Live RPM & rotational direction badge for active/spinning flywheels
    if (flywheel && rpm >= 1) {
      const dirSym = flywheel.direction >= 0 ? 'CW' : 'CCW';
      const badgeText = `${Math.round(rpm)} ${dirSym}`;
      const by = pos.y - h - (isWarning ? 18 : 10) * z;
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.max(9, Math.round(10 * z))}px Consolas, "Courier New", monospace`;
      ctx.fillStyle = 'rgba(14, 8, 6, 0.84)';
      ctx.fillRect(pos.x - 28 * z, by - 10 * z, 56 * z, 13 * z);
      ctx.fillStyle =
        rpm >= flywheel.redline
          ? '#ff7b72'
          : rpm >= 400 && rpm <= 800
            ? '#7ee787'
            : '#ffbe73';
      ctx.fillText(badgeText, pos.x, by);
    }

    ctx.restore();
  }
}
