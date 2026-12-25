import type { EndingDef, Language, Meters, SpiceLevel } from '../types/game';
import { getKarmaBand, t, tb } from '../engine/i18n';

export interface ResultCardData {
  heroName: string;
  heroPortrait: string;
  ending: EndingDef;
  meters: Meters;
  karma: number;
  language: Language;
  spice: SpiceLevel;
  cluesFound: number;
  achievementsCount: number;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
): number {
  const words = text.split(' ');
  let line = '';
  let curY = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = word;
      curY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineHeight;
  }
  return curY;
}

/**
 * Generates a high-contrast 1080×1350 shareable holiday result card PNG blob.
 */
export async function renderResultCardBlob(data: ResultCardData): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1120;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Festive deep pine background gradient
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, '#122620');
  grad.addColorStop(0.55, '#1d3a30');
  grad.addColorStop(1, '#2b1b18');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Decorative snow dots
  ctx.fillStyle = 'rgba(255, 250, 240, 0.25)';
  for (let i = 0; i < 42; i += 1) {
    const sx = (i * 197) % 900;
    const sy = (i * 131) % 1120;
    ctx.beginPath();
    ctx.arc(sx, sy, 2 + (i % 4), 0, Math.PI * 2);
    ctx.fill();
  }

  // Gold festive border
  ctx.strokeStyle = '#eab34b';
  ctx.lineWidth = 6;
  ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

  // Header
  ctx.fillStyle = '#f5d27a';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  const title = data.language === 'hu' ? 'Mindenki Karácsonya' : "Everybody's Christmas";
  ctx.fillText(title, canvas.width / 2, 92);

  // Badge + Hero
  ctx.font = '74px sans-serif';
  ctx.fillText(`${data.heroPortrait} ${data.ending.badgeIcon}`, canvas.width / 2, 192);

  ctx.fillStyle = '#fff8ec';
  ctx.font = 'bold 30px system-ui, sans-serif';
  ctx.fillText(data.heroName, canvas.width / 2, 246);

  // Ending title pill
  ctx.fillStyle = '#b9382c';
  ctx.fillRect(72, 278, canvas.width - 144, 68);
  ctx.fillStyle = '#fff9ee';
  ctx.font = 'bold 26px system-ui, sans-serif';
  ctx.fillText(tb(data.ending.title, data.language), canvas.width / 2, 322);

  // Ending summary
  ctx.textAlign = 'left';
  ctx.fillStyle = '#f2eadb';
  ctx.font = '24px Georgia, serif';
  const nextY = wrapText(
    ctx,
    t(data.ending.summary, data.language, data.spice),
    76,
    402,
    canvas.width - 152,
    36,
  );

  // Karma quote
  const karmaBand = getKarmaBand(data.karma);
  ctx.fillStyle = '#f5d27a';
  ctx.font = 'italic 22px Georgia, serif';
  wrapText(
    ctx,
    `“${t(data.ending.karmaFlavor[karmaBand], data.language, data.spice)}”`,
    76,
    Math.max(nextY + 24, 595),
    canvas.width - 152,
    32,
  );

  // Meters panel
  const metersY = 735;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
  ctx.fillRect(72, metersY, canvas.width - 144, 210);

  const meterRows: Array<{ label: string; value: number; color: string }> = [
    {
      label: data.language === 'hu' ? 'Büdzsé' : 'Budget',
      value: data.meters.budget,
      color: '#52c48c',
    },
    {
      label: data.language === 'hu' ? 'Stressz' : 'Stress',
      value: data.meters.stress,
      color: '#e56b55',
    },
    {
      label: data.language === 'hu' ? 'Harmónia' : 'Harmony',
      value: data.meters.harmony,
      color: '#63b3ed',
    },
    {
      label: data.language === 'hu' ? 'Ünnep' : 'Spirit',
      value: data.meters.spirit,
      color: '#f4c553',
    },
  ];

  meterRows.forEach((row, idx) => {
    const ry = metersY + 42 + idx * 44;
    ctx.fillStyle = '#fff5e4';
    ctx.font = 'bold 21px system-ui, sans-serif';
    ctx.fillText(row.label, 98, ry);

    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(250, ry - 18, 460, 22);
    ctx.fillStyle = row.color;
    ctx.fillRect(250, ry - 18, Math.round((row.value / 100) * 460), 22);

    ctx.fillStyle = '#fff5e4';
    ctx.fillText(`${row.value}%`, 730, ry);
  });

  // Footer metadata
  ctx.textAlign = 'center';
  ctx.fillStyle = '#d9cbb3';
  ctx.font = '20px system-ui, sans-serif';
  const spiceLabel = data.spice.toUpperCase();
  const statsLine =
    data.language === 'hu'
      ? `Csípősség: ${spiceLabel} • Titkok: ${data.cluesFound} • Trófeák: ${data.achievementsCount}`
      : `Spice: ${spiceLabel} • Secrets: ${data.cluesFound} • Achievements: ${data.achievementsCount}`;
  ctx.fillText(statsLine, canvas.width / 2, 1008);

  ctx.fillStyle = '#f5d27a';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('Alsóbejgli ↔ Felsőbejgli • Mindenki Karácsonya', canvas.width / 2, 1056);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export async function shareOrDownloadResultCard(data: ResultCardData): Promise<'shared' | 'downloaded' | 'failed'> {
  const blob = await renderResultCardBlob(data);
  if (!blob) return 'failed';

  const file = new File([blob], `alsobejgli-${data.ending.id}.png`, { type: 'image/png' });

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        title: data.language === 'hu' ? 'Mindenki Karácsonya' : "Everybody's Christmas",
        text: tb(data.ending.title, data.language),
        files: [file],
      });
      return 'shared';
    } catch {
      // Fallback to direct download if share dialog was dismissed or blocked
    }
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `alsobejgli-${data.ending.id}.png`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'downloaded';
}
