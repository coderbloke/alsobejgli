import Phaser from 'phaser';
import type { LocationDefinition } from '../types/game';

function hexToInt(hex: string): number {
  return parseInt(hex.replace('#', ''), 16);
}

/**
 * Draws a rich, cozy illustrated Hungarian winter backdrop directly onto a Phaser Graphics layer.
 */
export function drawLocationBackdrop(
  g: Phaser.GameObjects.Graphics,
  loc: LocationDefinition,
  w: number,
  h: number,
): void {
  g.clear();

  const skyTop = hexToInt(loc.palette.skyTop);
  const skyBottom = hexToInt(loc.palette.skyBottom);
  const accent = hexToInt(loc.palette.accent);
  const ground = hexToInt(loc.palette.ground);
  const building = hexToInt(loc.palette.building);

  // Sky / wall gradient
  g.fillGradientStyle(skyTop, skyTop, skyBottom, skyBottom, 1);
  g.fillRect(0, 0, w, h * 0.72);

  // Ground / floor
  g.fillStyle(ground, 1);
  g.fillRect(0, h * 0.68, w, h * 0.32);

  // Horizon trim
  g.fillStyle(0x000000, 0.18);
  g.fillRect(0, h * 0.68, w, 4);

  switch (loc.backdrop) {
    case 'panel_staircase':
    case 'panel_elevator':
    case 'panel_laundry': {
      // Cozy retro Hungarian panel hallway wainscoting & tiles
      g.fillStyle(building, 0.85);
      g.fillRect(0, h * 0.44, w, h * 0.25);
      // Warm radiator under left window
      g.fillStyle(0xd9d2c5, 1);
      g.fillRoundedRect(w * 0.08, h * 0.56, w * 0.28, h * 0.14, 6);
      g.lineStyle(2, 0x8f8578, 0.9);
      for (let i = 0; i < 6; i += 1) {
        const rx = w * 0.1 + i * (w * 0.042);
        g.lineBetween(rx, h * 0.57, rx, h * 0.69);
      }
      // Staircase banister in background
      g.lineStyle(4, 0x453a30, 0.9);
      g.lineBetween(w * 0.36, h * 0.15, w * 0.7, h * 0.48);
      g.lineBetween(w * 0.36, h * 0.23, w * 0.7, h * 0.56);
      // Festive garland across ceiling
      drawFairyGarland(g, w * 0.05, h * 0.12, w * 0.95, h * 0.12, accent);
      // Noticeboard
      g.fillStyle(0x9e6b3f, 1);
      g.fillRoundedRect(w * 0.42, h * 0.18, w * 0.2, h * 0.18, 6);
      g.fillStyle(0xfaf2df, 1);
      g.fillRect(w * 0.44, h * 0.21, w * 0.07, h * 0.09);
      g.fillRect(w * 0.53, h * 0.22, w * 0.07, h * 0.08);
      // Front door frame on right
      g.fillStyle(0x52392b, 1);
      g.fillRoundedRect(w * 0.76, h * 0.34, w * 0.2, h * 0.36, 4);
      g.fillStyle(0xa8d5e5, 0.65);
      g.fillRect(w * 0.79, h * 0.39, w * 0.14, h * 0.14);
      break;
    }

    case 'tree_market':
    case 'big_market': {
      // Stars in winter sky
      drawStars(g, w, h * 0.45);
      // Distant panel & town silhouettes
      g.fillStyle(building, 0.55);
      g.fillRect(w * 0.02, h * 0.34, w * 0.18, h * 0.34);
      g.fillRect(w * 0.8, h * 0.3, w * 0.18, h * 0.38);
      // Warm glowing windows
      g.fillStyle(0xffe184, 0.8);
      for (let r = 0; r < 4; r += 1) {
        g.fillRect(w * 0.05, h * (0.38 + r * 0.065), w * 0.04, h * 0.035);
        g.fillRect(w * 0.12, h * (0.38 + r * 0.065), w * 0.04, h * 0.035);
      }

      // Pine tree grove
      drawPineTree(g, w * 0.15, h * 0.68, w * 0.14, h * 0.32, 0x1d4d38);
      if (loc.backdrop === 'big_market') {
        // Suspicious 60cm wooden booster crate under Felsőbejgli's giant rival tree!
        g.fillStyle(0x8c5a32, 1);
        g.fillRect(w * 0.43, h * 0.63, w * 0.14, h * 0.07);
        drawPineTree(g, w * 0.5, h * 0.64, w * 0.24, h * 0.48, 0x165e40);
        // Star topper
        g.fillStyle(0xffd449, 1);
        g.fillCircle(w * 0.5, h * 0.15, 9);
      } else {
        drawPineTree(g, w * 0.42, h * 0.68, w * 0.15, h * 0.34, 0x225c42);
        drawPineTree(g, w * 0.64, h * 0.68, w * 0.16, h * 0.36, 0x1b4f39);
      }

      // Market wooden stall
      g.fillStyle(0x6e4128, 1);
      g.fillRect(w * 0.72, h * 0.46, w * 0.24, h * 0.24);
      g.fillStyle(0xb9382c, 1);
      g.fillTriangle(w * 0.7, h * 0.48, w * 0.84, h * 0.36, w * 0.98, h * 0.48);
      drawFairyGarland(g, w * 0.05, h * 0.2, w * 0.95, h * 0.24, accent);
      break;
    }

    case 'village_house': {
      // Warm cozy grandparents' interior
      g.fillStyle(0xd9b896, 0.85);
      g.fillRect(0, h * 0.1, w, h * 0.6);
      // Wooden ceiling beams
      g.fillStyle(0x5e3c24, 1);
      g.fillRect(0, 0, w, h * 0.1);
      // Snowy window looking outside
      g.fillStyle(0x1b2d4f, 1);
      g.fillRoundedRect(w * 0.36, h * 0.16, w * 0.26, h * 0.26, 6);
      g.lineStyle(4, 0xfff3de, 1);
      g.strokeRoundedRect(w * 0.36, h * 0.16, w * 0.26, h * 0.26, 6);
      g.lineBetween(w * 0.49, h * 0.16, w * 0.49, h * 0.42);
      g.lineBetween(w * 0.36, h * 0.29, w * 0.62, h * 0.29);
      // Retro TV cabinet on left glowing blue (Home Alone!)
      g.fillStyle(0x473326, 1);
      g.fillRoundedRect(w * 0.08, h * 0.42, w * 0.22, h * 0.24, 8);
      g.fillStyle(0x74c0fc, 0.85);
      g.fillRoundedRect(w * 0.1, h * 0.45, w * 0.16, h * 0.14, 4);
      // Traditional tiled stove / kitchen corner on right
      g.fillStyle(0x3a6e59, 1);
      g.fillRoundedRect(w * 0.74, h * 0.24, w * 0.22, h * 0.46, 8);
      g.fillStyle(0xff8c42, 0.9);
      g.fillRoundedRect(w * 0.8, h * 0.52, w * 0.1, h * 0.1, 4);
      // Festive table with embroidered red runner
      g.fillStyle(0xfff4e0, 1);
      g.fillRoundedRect(w * 0.52, h * 0.62, w * 0.28, h * 0.14, 6);
      g.fillStyle(0xb9382c, 0.85);
      g.fillRect(w * 0.54, h * 0.66, w * 0.24, h * 0.04);
      break;
    }

    case 'tram': {
      drawStars(g, w, h * 0.42);
      // Iconic Hungarian yellow tram!
      g.fillStyle(0xf7c931, 1);
      g.fillRoundedRect(w * 0.14, h * 0.34, w * 0.72, h * 0.34, 12);
      g.fillStyle(0x273647, 0.85);
      for (let i = 0; i < 4; i += 1) {
        g.fillRoundedRect(w * (0.19 + i * 0.16), h * 0.4, w * 0.12, h * 0.14, 4);
      }
      // Pantograph & overhead wire
      g.lineStyle(2, 0xbecad6, 0.8);
      g.lineBetween(0, h * 0.2, w, h * 0.2);
      g.lineBetween(w * 0.44, h * 0.34, w * 0.5, h * 0.2);
      g.lineBetween(w * 0.56, h * 0.34, w * 0.5, h * 0.2);
      break;
    }

    case 'supermarket':
    case 'mall': {
      // Bright retail aisles & shelving
      g.fillStyle(building, 0.75);
      g.fillRect(w * 0.06, h * 0.22, w * 0.88, h * 0.46);
      g.fillStyle(0xfff7e6, 0.9);
      for (let i = 0; i < 3; i += 1) {
        g.fillRect(w * 0.1, h * (0.3 + i * 0.12), w * 0.48, h * 0.03);
      }
      // Checkout counter on right
      g.fillStyle(0x2a4559, 1);
      g.fillRoundedRect(w * 0.64, h * 0.52, w * 0.28, h * 0.18, 6);
      drawFairyGarland(g, w * 0.06, h * 0.14, w * 0.94, h * 0.14, accent);
      break;
    }

    default: {
      // Snowy Hungarian winter street / town square
      drawStars(g, w, h * 0.45);
      g.fillStyle(building, 0.9);
      g.fillRect(w * 0.1, h * 0.3, w * 0.32, h * 0.38);
      g.fillRect(w * 0.56, h * 0.26, w * 0.34, h * 0.42);
      g.fillStyle(0xffe184, 0.85);
      g.fillRect(w * 0.16, h * 0.4, w * 0.08, h * 0.1);
      g.fillRect(w * 0.28, h * 0.4, w * 0.08, h * 0.1);
      g.fillRect(w * 0.64, h * 0.36, w * 0.08, h * 0.1);
      g.fillRect(w * 0.76, h * 0.36, w * 0.08, h * 0.1);
      drawFairyGarland(g, w * 0.08, h * 0.22, w * 0.92, h * 0.22, accent);
      break;
    }
  }
}

function drawPineTree(
  g: Phaser.GameObjects.Graphics,
  cx: number,
  baseY: number,
  width: number,
  height: number,
  color: number,
): void {
  g.fillStyle(0x5c3d28, 1);
  g.fillRect(cx - width * 0.08, baseY - height * 0.14, width * 0.16, height * 0.14);

  g.fillStyle(color, 1);
  for (let tier = 0; tier < 3; tier += 1) {
    const ty = baseY - height * (0.12 + tier * 0.26);
    const tw = width * (1 - tier * 0.22);
    const th = height * 0.38;
    g.fillTriangle(cx - tw / 2, ty, cx, ty - th, cx + tw / 2, ty);
  }
}

function drawStars(g: Phaser.GameObjects.Graphics, w: number, maxH: number): void {
  g.fillStyle(0xfff6d6, 0.75);
  for (let i = 0; i < 20; i += 1) {
    const sx = ((i * 73 + 19) % 96) * 0.01 * w;
    const sy = ((i * 41 + 7) % 85) * 0.01 * maxH;
    g.fillCircle(sx, sy, (i % 2) + 1.2);
  }
}

function drawFairyGarland(
  g: Phaser.GameObjects.Graphics,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  accentColor: number,
): void {
  g.lineStyle(2, 0x2a4536, 0.9);
  g.lineBetween(x1, y1, x2, y2);
  const bulbs = 11;
  const colors = [accentColor, 0xe85d4a, 0x64d2a3, 0xffd166];
  for (let i = 0; i <= bulbs; i += 1) {
    const t = i / bulbs;
    const bx = x1 + (x2 - x1) * t;
    const sag = Math.sin(t * Math.PI) * 16;
    const by = y1 + (y2 - y1) * t + sag;
    g.fillStyle(colors[i % colors.length], 0.95);
    g.fillCircle(bx, by, 4);
  }
}
