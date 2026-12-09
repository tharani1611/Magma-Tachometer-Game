import { worldToScreen, screenToWorld } from '../math/IsoProjection.js';

/**
 * 2D Isometric Camera:
 * Manages world-space position, smooth panning, zoom, bounds clamping,
 * and responsive viewport scaling.
 */
export class Camera2D {
  constructor(config) {
    this.isoConfig = config.ISOMETRIC;
    this.camConfig = config.CAMERA;

    this.viewportWidth = config.DISPLAY.LOGICAL_WIDTH;
    this.viewportHeight = config.DISPLAY.LOGICAL_HEIGHT;

    this.x = 2.0;
    this.y = 2.0;
    this.targetX = 2.0;
    this.targetY = 2.0;

    this.zoom = this.camConfig.DEFAULT_ZOOM;
    this.targetZoom = this.camConfig.DEFAULT_ZOOM;
    this.responsiveScale = 1;
    this.shakeIntensity = 0;
    this.shakeTime = 0;
    this.shakeOffsetX = 0;
    this.shakeOffsetY = 0;
  }

  setPosition(wx, wy, immediate = false) {
    this.targetX = this._clampX(wx);
    this.targetY = this._clampY(wy);
    if (immediate) {
      this.x = this.targetX;
      this.y = this.targetY;
    }
  }

  panWorld(dwx, dwy) {
    this.targetX = this._clampX(this.targetX + dwx);
    this.targetY = this._clampY(this.targetY + dwy);
  }

  /**
   * Pans the camera based on screen-space drag delta (in 1280x720 logical pixels).
   */
  panScreen(dsx, dsy) {
    const before = this.screenToWorld(this.viewportWidth * 0.5, this.viewportHeight * 0.5);
    const after = this.screenToWorld(
      this.viewportWidth * 0.5 - dsx,
      this.viewportHeight * 0.5 - dsy
    );
    this.panWorld(after.wx - before.wx, after.wy - before.wy);
  }

  setZoom(nextZoom, immediate = false) {
    this.targetZoom = Math.max(
      this.camConfig.MIN_ZOOM,
      Math.min(this.camConfig.MAX_ZOOM, nextZoom)
    );
    if (immediate) {
      this.zoom = this.targetZoom;
    }
  }

  adjustZoom(delta) {
    this.setZoom(this.targetZoom + delta);
  }

  triggerShake(intensity = 6) {
    this.shakeIntensity = Math.max(this.shakeIntensity, Math.min(18, intensity));
  }

  reset() {
    this.setPosition(2.0, 2.0, false);
    this.setZoom(this.camConfig.DEFAULT_ZOOM, false);
    this.shakeIntensity = 0;
    this.shakeOffsetX = 0;
    this.shakeOffsetY = 0;
  }

  update(dt, displayMetrics = null) {
    if (displayMetrics) {
      this.responsiveScale = displayMetrics.displayScale || 1;
    }

    const alpha = 1 - Math.exp(-this.camConfig.SMOOTHING * dt);
    this.x += (this.targetX - this.x) * alpha;
    this.y += (this.targetY - this.y) * alpha;
    this.zoom += (this.targetZoom - this.zoom) * alpha;

    if (this.shakeIntensity > 0.05 && dt > 0) {
      this.shakeTime += dt * 42;
      this.shakeOffsetX = Math.sin(this.shakeTime * 1.7) * this.shakeIntensity;
      this.shakeOffsetY = Math.cos(this.shakeTime * 2.3) * this.shakeIntensity * 0.7;
      this.shakeIntensity *= Math.exp(-7 * dt);
    } else {
      this.shakeIntensity = 0;
      this.shakeOffsetX = 0;
      this.shakeOffsetY = 0;
    }
  }

  worldToScreen(wx, wy, elevation = 0) {
    return worldToScreen(wx, wy, elevation, this, this.isoConfig);
  }

  screenToWorld(sx, sy) {
    return screenToWorld(sx, sy, this, this.isoConfig);
  }

  _clampX(wx) {
    return Math.max(this.camConfig.WORLD_MIN_X, Math.min(this.camConfig.WORLD_MAX_X, wx));
  }

  _clampY(wy) {
    return Math.max(this.camConfig.WORLD_MIN_Y, Math.min(this.camConfig.WORLD_MAX_Y, wy));
  }
}
