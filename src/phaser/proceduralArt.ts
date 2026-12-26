import Phaser from 'phaser';
import type { LocationDefinition } from '../types/game';
import { getHeroSpritePalette, LOCKED_STYLE_PALETTE } from './styleGuide';

function hexToInt(hex: string): number {
  return parseInt(hex.replace('#', ''), 16);
}

/**
 * Draws a rich, locked-style "Cozy Storybook Hungarian Winter" backdrop onto Phaser Graphics.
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

  // Ground / floor with soft highlight band
  g.fillStyle(ground, 1);
  g.fillRect(0, h * 0.68, w, h * 0.32);
  g.fillStyle(0xffffff, 0.08);
  g.fillRect(0, h * 0.68, w, h * 0.05);

  // Horizon line
  g.fillStyle(0x000000, 0.22);
  g.fillRect(0, h * 0.68, w, 4);

  switch (loc.backdrop) {
    case 'panel_staircase': {
      // Cozy retro Hungarian panel hallway wainscoting & tiles
      g.fillStyle(building, 0.88);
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

    case 'panel_elevator': {
      // Vintage 1982 Hungarian panel elevator wood paneling & brass accordion gate
      g.fillStyle(0x63442e, 1);
      g.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.58);
      g.lineStyle(3, 0x3b2617, 0.9);
      g.strokeRect(w * 0.08, h * 0.12, w * 0.84, h * 0.58);
      // Brass cage bars on left
      g.lineStyle(3, LOCKED_STYLE_PALETTE.brassGold, 0.85);
      for (let i = 0; i < 6; i += 1) {
        const bx = w * (0.14 + i * 0.055);
        g.lineBetween(bx, h * 0.14, bx, h * 0.68);
      }
      // Glowing retro floor display above center
      g.fillStyle(0x1f1914, 1);
      g.fillRoundedRect(w * 0.41, h * 0.16, w * 0.18, h * 0.11, 6);
      g.fillStyle(0xff9f1c, 0.95);
      g.fillCircle(w * 0.46, h * 0.215, 6);
      g.fillCircle(w * 0.5, h * 0.215, 6);
      g.fillCircle(w * 0.54, h * 0.215, 6);
      // Button panel on right
      g.fillStyle(0x8c877c, 1);
      g.fillRoundedRect(w * 0.72, h * 0.3, w * 0.12, h * 0.28, 6);
      for (let r = 0; r < 4; r += 1) {
        g.fillStyle(r === 1 ? 0xffd166 : 0xede6d8, 1);
        g.fillCircle(w * 0.76, h * (0.35 + r * 0.055), 5);
        g.fillCircle(w * 0.8, h * (0.35 + r * 0.055), 5);
      }
      break;
    }

    case 'panel_laundry': {
      // Steamy basement shared laundry room with retro washers & clotheslines
      g.fillStyle(0x465c63, 0.9);
      g.fillRect(0, h * 0.35, w, h * 0.34);
      // Two round-door washing machines
      for (const wx of [w * 0.16, w * 0.38]) {
        g.fillStyle(0xe8ecee, 1);
        g.fillRoundedRect(wx, h * 0.44, w * 0.17, h * 0.24, 6);
        g.fillStyle(0x3a6a78, 0.9);
        g.fillCircle(wx + w * 0.085, h * 0.58, Math.min(w, h) * 0.065);
        g.lineStyle(3, 0xa2b0b5, 1);
        g.strokeCircle(wx + w * 0.085, h * 0.58, Math.min(w, h) * 0.065);
      }
      // Drying line with cozy socks
      g.lineStyle(2, 0xdbe6eb, 0.8);
      g.lineBetween(w * 0.06, h * 0.22, w * 0.94, h * 0.24);
      const sockColors = [0xc94130, 0x2f7d58, 0xf0c259, 0x5c85b8];
      sockColors.forEach((c, idx) => {
        g.fillStyle(c, 1);
        g.fillRoundedRect(w * (0.18 + idx * 0.18), h * 0.23, 18, 28, 4);
      });
      // Storage shelf on right (where Grandma hides spare paper!)
      g.fillStyle(0x6e4f35, 1);
      g.fillRect(w * 0.66, h * 0.34, w * 0.26, h * 0.34);
      g.fillStyle(0x4a3423, 1);
      g.fillRect(w * 0.68, h * 0.44, w * 0.22, 6);
      g.fillRect(w * 0.68, h * 0.56, w * 0.22, 6);
      break;
    }

    case 'street_houses': {
      drawStars(g, w, h * 0.42);
      // Left cozy Kádár-cube family house
      g.fillStyle(0xb56e57, 1);
      g.fillRect(w * 0.07, h * 0.36, w * 0.32, h * 0.32);
      g.fillStyle(0x6e3124, 1);
      g.fillTriangle(w * 0.04, h * 0.36, w * 0.23, h * 0.2, w * 0.42, h * 0.36);
      g.fillStyle(LOCKED_STYLE_PALETTE.windowGlow, 0.9);
      g.fillRect(w * 0.12, h * 0.44, w * 0.08, h * 0.1);
      g.fillRect(w * 0.26, h * 0.44, w * 0.08, h * 0.1);
      // Right house: LED-Fanatic Neighbor's blinding 40,000-LED monument!
      g.fillStyle(0x7c685a, 1);
      g.fillRect(w * 0.56, h * 0.34, w * 0.36, h * 0.34);
      g.fillStyle(0x3f2d24, 1);
      g.fillTriangle(w * 0.53, h * 0.34, w * 0.74, h * 0.18, w * 0.95, h * 0.34);
      // Blinding neon aura & mega-LED pine
      g.fillStyle(0x60efff, 0.16);
      g.fillCircle(w * 0.74, h * 0.46, Math.min(w, h) * 0.28);
      drawPineTree(g, w * 0.74, h * 0.68, w * 0.16, h * 0.34, 0x1a5c44);
      drawFairyGarland(g, w * 0.54, h * 0.34, w * 0.94, h * 0.34, 0x00f5d4);
      drawFairyGarland(g, w * 0.56, h * 0.46, w * 0.92, h * 0.46, 0xff595e);
      break;
    }

    case 'church': {
      drawStars(g, w, h * 0.45);
      // Warm stone Hungarian village/town church with steeple
      g.fillStyle(0xd9cbb8, 1);
      g.fillRect(w * 0.28, h * 0.32, w * 0.44, h * 0.36);
      g.fillRect(w * 0.42, h * 0.16, w * 0.16, h * 0.2);
      g.fillStyle(0x6e3a2d, 1);
      g.fillTriangle(w * 0.4, h * 0.16, w * 0.5, h * 0.04, w * 0.6, h * 0.16);
      // Warm stained-glass rose window
      g.fillStyle(0xffcf56, 0.9);
      g.fillCircle(w * 0.5, h * 0.43, Math.min(w, h) * 0.065);
      g.lineStyle(3, 0x5c3c24, 0.9);
      g.strokeCircle(w * 0.5, h * 0.43, Math.min(w, h) * 0.065);
      // Arched wooden doorway
      g.fillStyle(0x523420, 1);
      g.fillRoundedRect(w * 0.45, h * 0.54, w * 0.1, h * 0.14, 12);
      // Giant Advent wreath in square with 4 candles
      g.fillStyle(0x1f5c3e, 1);
      g.fillEllipse(w * 0.2, h * 0.68, w * 0.16, h * 0.06);
      for (let c = 0; c < 4; c += 1) {
        const cx = w * (0.15 + c * 0.032);
        g.fillStyle(c === 2 ? 0xe07a9f : 0x6a3c85, 1);
        g.fillRect(cx - 3, h * 0.58, 6, 18);
        g.fillStyle(0xffe066, 1);
        g.fillCircle(cx, h * 0.57, 3.5);
      }
      break;
    }

    case 'post_office': {
      // Classic green-and-yellow Hungarian Post Office interior
      g.fillStyle(0x3b6e52, 1);
      g.fillRect(0, h * 0.42, w, h * 0.27);
      // Yellow service stripe
      g.fillStyle(0xf0c430, 1);
      g.fillRect(0, h * 0.4, w, h * 0.04);
      // Counter windows
      g.fillStyle(0xd9e8e3, 0.75);
      g.fillRoundedRect(w * 0.12, h * 0.24, w * 0.32, h * 0.24, 6);
      g.fillRoundedRect(w * 0.56, h * 0.24, w * 0.32, h * 0.24, 6);
      // Red digital queue board ("Now Serving: 012")
      g.fillStyle(0x171c19, 1);
      g.fillRoundedRect(w * 0.38, h * 0.1, w * 0.24, h * 0.1, 6);
      g.fillStyle(0xff4d4d, 1);
      g.fillRect(w * 0.42, h * 0.135, w * 0.05, h * 0.03);
      g.fillRect(w * 0.5, h * 0.135, w * 0.08, h * 0.03);
      // Stacked holiday parcels on counter
      g.fillStyle(0xc49562, 1);
      g.fillRect(w * 0.62, h * 0.5, w * 0.1, h * 0.12);
      g.fillStyle(0xc94130, 1);
      g.fillRect(w * 0.665, h * 0.5, 4, h * 0.12);
      break;
    }

    case 'pub': {
      // Golden Beigli Pub (Arany Bejgli Kocsma) — warm amber wood, bar & lanterns
      g.fillStyle(0x52311f, 1);
      g.fillRect(0, h * 0.36, w, h * 0.34);
      // Bottle shelf & glowing warm mirrors
      g.fillStyle(0x3a2013, 1);
      g.fillRoundedRect(w * 0.16, h * 0.14, w * 0.68, h * 0.26, 8);
      for (let b = 0; b < 8; b += 1) {
        g.fillStyle(b % 2 === 0 ? 0xf0a830 : 0x52b788, 0.85);
        g.fillRect(w * (0.21 + b * 0.075), h * 0.24, 10, 24);
      }
      // Wooden bar counter
      g.fillStyle(0x7d4d34, 1);
      g.fillRoundedRect(w * 0.1, h * 0.54, w * 0.8, h * 0.16, 6);
      // Hanging amber lanterns
      for (const lx of [w * 0.24, w * 0.5, w * 0.76]) {
        g.fillStyle(0xffc857, 0.22);
        g.fillCircle(lx, h * 0.16, 26);
        g.fillStyle(0xffe08a, 0.95);
        g.fillCircle(lx, h * 0.16, 9);
      }
      break;
    }

    case 'office': {
      // Corporate Felsőbejgli glass office tower
      g.fillStyle(0x344a66, 0.85);
      g.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.44);
      // City lights outside glass windows
      g.fillStyle(0x90caf9, 0.25);
      g.fillRect(w * 0.1, h * 0.16, w * 0.38, h * 0.38);
      g.fillRect(w * 0.52, h * 0.16, w * 0.38, h * 0.38);
      // Whiteboard with KPI upward arrow
      g.fillStyle(0xf5f7fa, 0.95);
      g.fillRoundedRect(w * 0.14, h * 0.24, w * 0.26, h * 0.22, 4);
      g.lineStyle(3, 0x2f7d58, 1);
      g.lineBetween(w * 0.17, h * 0.42, w * 0.24, h * 0.34);
      g.lineBetween(w * 0.24, h * 0.34, w * 0.35, h * 0.28);
      // Tiny corporate Christmas tree on desk
      drawPineTree(g, w * 0.78, h * 0.66, w * 0.1, h * 0.22, 0x1e6b4a);
      break;
    }

    case 'tree_market':
    case 'big_market': {
      drawStars(g, w, h * 0.45);
      g.fillStyle(building, 0.55);
      g.fillRect(w * 0.02, h * 0.34, w * 0.18, h * 0.34);
      g.fillRect(w * 0.8, h * 0.3, w * 0.18, h * 0.38);
      g.fillStyle(LOCKED_STYLE_PALETTE.windowGlow, 0.85);
      for (let r = 0; r < 4; r += 1) {
        g.fillRect(w * 0.05, h * (0.38 + r * 0.065), w * 0.04, h * 0.035);
        g.fillRect(w * 0.12, h * (0.38 + r * 0.065), w * 0.04, h * 0.035);
      }

      drawPineTree(g, w * 0.15, h * 0.68, w * 0.14, h * 0.32, 0x1d4d38);
      if (loc.backdrop === 'big_market') {
        // Suspicious 60cm wooden booster crate under Felsőbejgli's giant rival tree!
        g.fillStyle(0x8c5a32, 1);
        g.fillRect(w * 0.43, h * 0.63, w * 0.14, h * 0.07);
        drawPineTree(g, w * 0.5, h * 0.64, w * 0.24, h * 0.48, 0x165e40);
        g.fillStyle(0xffd449, 1);
        g.fillCircle(w * 0.5, h * 0.15, 9);
      } else {
        drawPineTree(g, w * 0.42, h * 0.68, w * 0.15, h * 0.34, 0x225c42);
        drawPineTree(g, w * 0.64, h * 0.68, w * 0.16, h * 0.36, 0x1b4f39);
      }

      g.fillStyle(0x6e4128, 1);
      g.fillRect(w * 0.72, h * 0.46, w * 0.24, h * 0.24);
      g.fillStyle(0xb9382c, 1);
      g.fillTriangle(w * 0.7, h * 0.48, w * 0.84, h * 0.36, w * 0.98, h * 0.48);
      drawFairyGarland(g, w * 0.05, h * 0.2, w * 0.95, h * 0.24, accent);
      break;
    }

    case 'village_house': {
      g.fillStyle(0xd9b896, 0.88);
      g.fillRect(0, h * 0.1, w, h * 0.6);
      g.fillStyle(0x5e3c24, 1);
      g.fillRect(0, 0, w, h * 0.1);
      g.fillStyle(0x1b2d4f, 1);
      g.fillRoundedRect(w * 0.36, h * 0.16, w * 0.26, h * 0.26, 6);
      g.lineStyle(4, 0xfff3de, 1);
      g.strokeRoundedRect(w * 0.36, h * 0.16, w * 0.26, h * 0.26, 6);
      g.lineBetween(w * 0.49, h * 0.16, w * 0.49, h * 0.42);
      g.lineBetween(w * 0.36, h * 0.29, w * 0.62, h * 0.29);
      // Retro TV cabinet glowing blue (Home Alone!)
      g.fillStyle(0x473326, 1);
      g.fillRoundedRect(w * 0.08, h * 0.42, w * 0.22, h * 0.24, 8);
      g.fillStyle(0x74c0fc, 0.85);
      g.fillRoundedRect(w * 0.1, h * 0.45, w * 0.16, h * 0.14, 4);
      // Traditional green tiled stove (cserépkályha)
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
      g.fillStyle(0xf7c931, 1);
      g.fillRoundedRect(w * 0.14, h * 0.34, w * 0.72, h * 0.34, 12);
      g.fillStyle(0x273647, 0.85);
      for (let i = 0; i < 4; i += 1) {
        g.fillRoundedRect(w * (0.19 + i * 0.16), h * 0.4, w * 0.12, h * 0.14, 4);
      }
      g.lineStyle(2, 0xbecad6, 0.8);
      g.lineBetween(0, h * 0.2, w, h * 0.2);
      g.lineBetween(w * 0.44, h * 0.34, w * 0.5, h * 0.2);
      g.lineBetween(w * 0.56, h * 0.34, w * 0.5, h * 0.2);
      break;
    }

    case 'supermarket':
    case 'mall': {
      g.fillStyle(building, 0.78);
      g.fillRect(w * 0.06, h * 0.22, w * 0.88, h * 0.46);
      if (loc.backdrop === 'mall') {
        // Posh glass atrium skylight & parked cars silhouette
        g.fillStyle(0xff8fab, 0.25);
        g.fillRect(w * 0.12, h * 0.26, w * 0.76, h * 0.16);
        g.fillStyle(0x2d3250, 0.9);
        g.fillRoundedRect(w * 0.14, h * 0.56, w * 0.2, h * 0.12, 8);
        g.fillRoundedRect(w * 0.4, h * 0.56, w * 0.2, h * 0.12, 8);
        g.fillStyle(0xffe066, 0.95);
        g.fillCircle(w * 0.33, h * 0.62, 4);
        g.fillCircle(w * 0.59, h * 0.62, 4);
      } else {
        g.fillStyle(0xfff7e6, 0.9);
        for (let i = 0; i < 3; i += 1) {
          g.fillRect(w * 0.1, h * (0.3 + i * 0.12), w * 0.48, h * 0.03);
        }
        g.fillStyle(0x2a4559, 1);
        g.fillRoundedRect(w * 0.64, h * 0.52, w * 0.28, h * 0.18, 6);
      }
      drawFairyGarland(g, w * 0.06, h * 0.14, w * 0.94, h * 0.14, accent);
      break;
    }

    default: {
      drawStars(g, w, h * 0.45);
      g.fillStyle(building, 0.9);
      g.fillRect(w * 0.1, h * 0.3, w * 0.32, h * 0.38);
      g.fillRect(w * 0.56, h * 0.26, w * 0.34, h * 0.42);
      g.fillStyle(LOCKED_STYLE_PALETTE.windowGlow, 0.85);
      g.fillRect(w * 0.16, h * 0.4, w * 0.08, h * 0.1);
      g.fillRect(w * 0.28, h * 0.4, w * 0.08, h * 0.1);
      g.fillRect(w * 0.64, h * 0.36, w * 0.08, h * 0.1);
      g.fillRect(w * 0.76, h * 0.36, w * 0.08, h * 0.1);
      drawFairyGarland(g, w * 0.08, h * 0.22, w * 0.92, h * 0.22, accent);
      break;
    }
  }
}

/**
 * Draws the active hero's storybook chibi sprite anchored at (0, 0) feet position.
 */
export function drawHeroSprite(
  g: Phaser.GameObjects.Graphics,
  heroId: string,
  bobOffset = 0,
): void {
  g.clear();
  const pal = getHeroSpritePalette(heroId);

  // Ground contact shadow
  g.fillStyle(0x000000, 0.32);
  g.fillEllipse(0, 2, 42, 12);

  if (pal.isCat) {
    // Cirmi the Family Cat — cozy ginger tabby with swishing tail & festive red bow
    g.lineStyle(5, pal.coat, 1);
    const tailWag = Math.sin(bobOffset * 2) * 5;
    g.lineBetween(12, -12, 24, -24 + tailWag);
    g.fillStyle(pal.coat, 1);
    g.fillEllipse(0, -14 + bobOffset * 0.5, 34, 22);
    // Cat head + pointed ears
    g.fillCircle(-8, -28 + bobOffset * 0.5, 13);
    g.fillTriangle(-19, -36 + bobOffset * 0.5, -14, -46 + bobOffset * 0.5, -9, -38 + bobOffset * 0.5);
    g.fillTriangle(-7, -38 + bobOffset * 0.5, -1, -46 + bobOffset * 0.5, 3, -36 + bobOffset * 0.5);
    // Festive red ribbon collar
    g.fillStyle(pal.scarf, 1);
    g.fillRoundedRect(-16, -20 + bobOffset * 0.5, 18, 5, 2);
    // Eyes
    g.fillStyle(0x1b1612, 1);
    g.fillCircle(-12, -29 + bobOffset * 0.5, 2);
    g.fillCircle(-4, -29 + bobOffset * 0.5, 2);
    return;
  }

  if (pal.isTree) {
    // Nordmann Feri — adorable potted sentient Christmas tree with expressive eyes & golden star!
    const y = bobOffset * 0.6;
    g.fillStyle(0x7c482b, 1);
    g.fillRoundedRect(-11, -14, 22, 14, 3);
    g.fillStyle(pal.coat, 1);
    g.fillTriangle(-20, -12 + y, 0, -56 + y, 20, -12 + y);
    g.fillTriangle(-15, -30 + y, 0, -68 + y, 15, -30 + y);
    g.fillStyle(pal.accent, 1);
    g.fillCircle(0, -70 + y, 5.5);
    g.fillStyle(0xffffff, 1);
    g.fillCircle(-5, -34 + y, 3);
    g.fillCircle(5, -34 + y, 3);
    g.fillStyle(0x16110e, 1);
    g.fillCircle(-5, -34 + y, 1.5);
    g.fillCircle(5, -34 + y, 1.5);
    return;
  }

  // Human storybook hero sprite
  const y = bobOffset;
  if (pal.hasHalo) {
    // Subtle glowing angel wings & floating golden halo
    g.fillStyle(0xffffff, 0.72);
    g.fillEllipse(-17, -30 + y, 16, 22);
    g.fillEllipse(17, -30 + y, 16, 22);
    g.lineStyle(3, 0xffd449, 0.95);
    g.strokeEllipse(0, -73 + y, 22, 7);
  }
  // Boots
  g.fillStyle(0x2b1e17, 1);
  g.fillRoundedRect(-11, -8, 9, 8, 3);
  g.fillRoundedRect(2, -8, 9, 8, 3);

  // Winter coat torso
  g.fillStyle(pal.coat, 1);
  g.fillRoundedRect(-15, -40 + y, 30, 34, 10);
  g.lineStyle(2, LOCKED_STYLE_PALETTE.outlineDark, 0.65);
  g.strokeRoundedRect(-15, -40 + y, 30, 34, 10);

  // Cozy scarf
  g.fillStyle(pal.scarf, 1);
  g.fillRoundedRect(-14, -42 + y, 28, 9, 4);
  g.fillRoundedRect(4, -36 + y, 7, 16, 3);

  // Head
  g.fillStyle(pal.skin, 1);
  g.fillCircle(0, -52 + y, 13);
  // Warm winter beanie
  g.fillStyle(pal.coat, 1);
  g.fillEllipse(0, -61 + y, 26, 12);
  g.fillStyle(pal.accent, 1);
  g.fillCircle(0, -68 + y, 4.5);

  // Expressive eyes + rosy winter cheeks
  g.fillStyle(0x1f1916, 1);
  g.fillCircle(-4.5, -52 + y, 1.9);
  g.fillCircle(4.5, -52 + y, 1.9);
  g.fillStyle(0xe88b84, 0.55);
  g.fillCircle(-8, -48 + y, 2.5);
  g.fillCircle(8, -48 + y, 2.5);

  // Hero-specific held prop!
  if (heroId === 'hero_01_christmas_manager' || heroId === 'hero_05_angel_intern') {
    g.fillStyle(0xd9a05b, 1);
    g.fillRoundedRect(13, -34 + y, 10, 14, 2);
  } else if (heroId === 'hero_02_exhausted_parent' || heroId === 'hero_10_broke_student') {
    g.fillStyle(0xfff4e0, 1);
    g.fillRoundedRect(13, -32 + y, 9, 10, 2);
  } else if (heroId === 'hero_11_led_neighbor' || heroId === 'true_ending_nye_blackout') {
    g.fillStyle(0xffd449, 0.95);
    g.fillCircle(17, -34 + y, 6);
  } else {
    g.fillStyle(pal.accent, 1);
    g.fillCircle(17, -30 + y, 4.5);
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
  g.fillStyle(0xfff6d6, 0.78);
  for (let i = 0; i < 22; i += 1) {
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
