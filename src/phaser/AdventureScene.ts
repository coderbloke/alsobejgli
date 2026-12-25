import Phaser from 'phaser';
import type { HotspotDef, Language, LocationDefinition } from '../types/game';
import { tb } from '../engine/i18n';
import { drawHeroSprite, drawLocationBackdrop } from './proceduralArt';

export interface SceneRenderState {
  heroId: string;
  location: LocationDefinition;
  hotspots: HotspotDef[];
  language: Language;
  highlightHotspots: boolean;
  reducedMotion: boolean;
  treePlaced: boolean;
  beigliPlated: boolean;
}

export interface SceneCallbacks {
  onHotspotTap: (hotspot: HotspotDef, screenX: number, screenY: number) => void;
  onHotspotLongPress: (hotspot: HotspotDef) => void;
}

interface Snowflake {
  x: number;
  y: number;
  speed: number;
  radius: number;
}

export class AdventureScene extends Phaser.Scene {
  private backdropGfx!: Phaser.GameObjects.Graphics;
  private snowGfx!: Phaser.GameObjects.Graphics;
  private decorGfx!: Phaser.GameObjects.Graphics;
  private heroGfx!: Phaser.GameObjects.Graphics;
  private hotspotLayer!: Phaser.GameObjects.Container;
  private snowflakes: Snowflake[] = [];
  private renderState: SceneRenderState | null = null;
  private callbacks: SceneCallbacks | null = null;
  private pulsePhase = 0;
  private pulseRings: Phaser.GameObjects.Graphics[] = [];
  private heroX = 120;
  private heroTargetX = 120;
  private lastLocationId: string | null = null;

  constructor() {
    super({ key: 'AdventureScene' });
  }

  setCallbacks(callbacks: SceneCallbacks): void {
    this.callbacks = callbacks;
  }

  create(): void {
    this.input.mouse?.disableContextMenu();
    this.backdropGfx = this.add.graphics();
    this.decorGfx = this.add.graphics();
    this.hotspotLayer = this.add.container(0, 0);
    this.heroGfx = this.add.graphics();
    this.snowGfx = this.add.graphics();

    this.initSnow();

    this.scale.on('resize', () => {
      this.initSnow();
      this.redraw();
    });

    this.redraw();
  }

  private initSnow(): void {
    const w = this.scale.width || 640;
    const h = this.scale.height || 400;
    this.snowflakes = Array.from({ length: 34 }, (_, i) => ({
      x: (i * 89) % Math.max(100, w),
      y: (i * 53) % Math.max(100, h),
      speed: 18 + (i % 5) * 8,
      radius: 1.5 + (i % 3) * 0.9,
    }));
  }

  syncState(state: SceneRenderState): void {
    const locationChanged = this.lastLocationId !== state.location.id;
    this.lastLocationId = state.location.id;
    this.renderState = state;
    if (locationChanged) {
      const startX = (this.scale.width || 640) * 0.16;
      this.heroX = startX;
      this.heroTargetX = startX;
    }
    if (this.scene.isActive()) {
      this.redraw();
    }
  }

  findHotspotAtNormalized(nx: number, ny: number): HotspotDef | null {
    if (!this.renderState) return null;
    for (const hs of this.renderState.hotspots) {
      if (
        nx >= hs.bounds.x &&
        nx <= hs.bounds.x + hs.bounds.w &&
        ny >= hs.bounds.y &&
        ny <= hs.bounds.y + hs.bounds.h
      ) {
        return hs;
      }
    }
    return null;
  }

  private redraw(): void {
    if (!this.renderState || !this.backdropGfx) return;
    const w = this.scale.width;
    const h = this.scale.height;

    drawLocationBackdrop(this.backdropGfx, this.renderState.location, w, h);

    // Dynamic story decorations
    this.decorGfx.clear();
    if (this.renderState.location.id === 'cs_village_house') {
      if (this.renderState.treePlaced) {
        const cx = w * 0.45;
        const baseY = h * 0.72;
        this.decorGfx.fillStyle(0x1f6e49, 1);
        this.decorGfx.fillTriangle(cx - 46, baseY, cx, baseY - 120, cx + 46, baseY);
        this.decorGfx.fillStyle(0xffd449, 1);
        this.decorGfx.fillCircle(cx, baseY - 124, 7);
        this.decorGfx.fillStyle(0xe63946, 1);
        this.decorGfx.fillCircle(cx - 14, baseY - 40, 5);
        this.decorGfx.fillCircle(cx + 16, baseY - 62, 5);
        this.decorGfx.fillStyle(0xffd166, 1);
        this.decorGfx.fillCircle(cx + 4, baseY - 88, 5);
      }
      if (this.renderState.beigliPlated) {
        this.decorGfx.fillStyle(0xc98a4b, 1);
        this.decorGfx.fillRoundedRect(w * 0.62, h * 0.61, 36, 16, 7);
      }
    }

    this.hotspotLayer.removeAll(true);
    this.pulseRings = [];

    for (const hs of this.renderState.hotspots) {
      const rx = hs.bounds.x * w;
      const ry = hs.bounds.y * h;
      const rw = Math.max(68, hs.bounds.w * w);
      const rh = Math.max(58, hs.bounds.h * h);
      const cx = rx + rw / 2;
      const cy = ry + rh / 2;

      const card = this.add.container(cx, cy);

      const bg = this.add.graphics();
      // Subtle storybook drop shadow
      bg.fillStyle(0x09120e, 0.42);
      bg.fillRoundedRect(-rw / 2 + 3, -rh / 2 + 4, rw, rh, 14);
      bg.fillStyle(0x152820, 0.72);
      bg.fillRoundedRect(-rw / 2, -rh / 2, rw, rh, 14);
      bg.lineStyle(
        this.renderState.highlightHotspots ? 3 : 1.5,
        this.renderState.highlightHotspots ? 0xffd166 : 0xf4dca8,
        this.renderState.highlightHotspots ? 0.98 : 0.52,
      );
      bg.strokeRoundedRect(-rw / 2, -rh / 2, rw, rh, 14);
      card.add(bg);

      if (this.renderState.highlightHotspots) {
        const ring = this.add.graphics();
        ring.lineStyle(2, 0xffd166, 0.78);
        ring.strokeRoundedRect(-rw / 2 - 4, -rh / 2 - 4, rw + 8, rh + 8, 16);
        card.add(ring);
        this.pulseRings.push(ring);
      }

      const iconText = this.add
        .text(0, -10, hs.icon, {
          fontSize: `${Math.max(24, Math.min(36, Math.round(rh * 0.36)))}px`,
        })
        .setOrigin(0.5);
      card.add(iconText);

      const labelText = this.add
        .text(0, rh * 0.24, tb(hs.label, this.renderState.language), {
          fontFamily: 'system-ui, -apple-system, sans-serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#fff6e5',
          backgroundColor: 'rgba(14, 24, 20, 0.84)',
          padding: { x: 6, y: 2 },
          align: 'center',
          wordWrap: { width: Math.max(96, rw + 18) },
        })
        .setOrigin(0.5);
      card.add(labelText);

      card.setSize(rw, rh);
      card.setInteractive(
        new Phaser.Geom.Rectangle(-rw / 2, -rh / 2, rw, rh),
        Phaser.Geom.Rectangle.Contains,
      );

      if (card.input) {
        card.input.cursor = 'pointer';
      }

      let pressTimer: number | null = null;
      let longPressTriggered = false;

      card.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
        longPressTriggered = false;
        this.heroTargetX = Math.max(44, Math.min(w - 44, cx));
        if (this.renderState?.reducedMotion) {
          this.heroX = this.heroTargetX;
        }
        if (pointer.rightButtonDown()) {
          longPressTriggered = true;
          this.callbacks?.onHotspotLongPress(hs);
          return;
        }
        pressTimer = window.setTimeout(() => {
          longPressTriggered = true;
          this.callbacks?.onHotspotLongPress(hs);
        }, 450);
      });

      const cancelPress = (): void => {
        if (pressTimer !== null) {
          window.clearTimeout(pressTimer);
          pressTimer = null;
        }
      };

      card.on('pointerout', cancelPress);
      card.on('pointerup', (pointer: Phaser.Input.Pointer) => {
        cancelPress();
        if (!longPressTriggered && !pointer.rightButtonReleased()) {
          this.callbacks?.onHotspotTap(hs, pointer.x, pointer.y);
        }
      });

      this.hotspotLayer.add(card);
    }

    this.drawActiveHero();
  }

  private drawActiveHero(): void {
    if (!this.renderState || !this.heroGfx) return;
    const h = this.scale.height;
    const bob = this.renderState.reducedMotion ? 0 : Math.sin(this.pulsePhase * 1.1) * 2.2;
    this.heroGfx.setPosition(this.heroX, h * 0.91);
    drawHeroSprite(this.heroGfx, this.renderState.heroId, bob);
  }

  update(_time: number, delta: number): void {
    if (!this.renderState || !this.snowGfx) return;
    const dt = delta / 1000;
    const w = this.scale.width;
    const h = this.scale.height;

    this.pulsePhase += dt * 4;

    // Smooth hero walk toward tapped hotspot
    if (!this.renderState.reducedMotion && Math.abs(this.heroTargetX - this.heroX) > 2) {
      this.heroX += (this.heroTargetX - this.heroX) * Math.min(1, dt * 6);
    }
    this.drawActiveHero();

    this.snowGfx.clear();

    const isOutdoor =
      this.renderState.location.backdrop !== 'panel_staircase' &&
      this.renderState.location.backdrop !== 'panel_elevator' &&
      this.renderState.location.backdrop !== 'panel_laundry' &&
      this.renderState.location.backdrop !== 'village_house' &&
      this.renderState.location.backdrop !== 'post_office' &&
      this.renderState.location.backdrop !== 'pub' &&
      this.renderState.location.backdrop !== 'office' &&
      this.renderState.location.backdrop !== 'supermarket';

    if (isOutdoor) {
      this.snowGfx.fillStyle(0xffffff, 0.75);
      for (const flake of this.snowflakes) {
        if (!this.renderState.reducedMotion) {
          flake.y += flake.speed * dt;
          flake.x += Math.sin(flake.y * 0.03) * 10 * dt;
          if (flake.y > h) {
            flake.y = -4;
            flake.x = (flake.x + 71) % Math.max(100, w);
          }
        }
        this.snowGfx.fillCircle(flake.x, flake.y, flake.radius);
      }
    }

    if (this.renderState.highlightHotspots && !this.renderState.reducedMotion) {
      const alpha = 0.45 + Math.sin(this.pulsePhase) * 0.45;
      for (const ring of this.pulseRings) {
        ring.setAlpha(alpha);
      }
    }
  }
}
