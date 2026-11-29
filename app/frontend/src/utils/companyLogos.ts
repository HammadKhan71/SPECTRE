import * as THREE from 'three';

type ThemeMode = 'light' | 'dark';

interface DiscStyle {
  fill: string;
  fg: string;
  rim: string;
}

/**
 * Draws crisp, high-resolution (512x512) company logo medallions that are both
 * immediately recognizable at graph scale and harmonized with SPECTRE's editorial themes.
 */
function getDiscStyle(companyId: string, theme: ThemeMode, highlighted: boolean): DiscStyle {
  const isDark = theme === 'dark';
  const defaultCard: DiscStyle = {
    fill: isDark ? '#24221e' : '#f8f5ee',
    fg: isDark ? '#ece7de' : '#181715',
    rim: highlighted ? (isDark ? '#ec5b3f' : '#c22e19') : isDark ? 'rgba(236, 231, 222, 0.78)' : 'rgba(24, 23, 21, 0.72)',
  };

  const solidBadges: Record<string, DiscStyle> = {
    'co:NVDA': { fill: isDark ? '#4d8814' : '#3a6e11', fg: '#ffffff', rim: defaultCard.rim },
    'co:TSMC': { fill: '#9f231a', fg: '#ffffff', rim: defaultCard.rim },
    'co:INTC': { fill: '#1259a6', fg: '#ffffff', rim: defaultCard.rim },
    'co:SAMSUNG': { fill: '#16358f', fg: '#ffffff', rim: defaultCard.rim },
    'co:WMT': { fill: '#0b539b', fg: '#f6b922', rim: defaultCard.rim },
    'co:GE': { fill: '#104e8e', fg: '#ffffff', rim: defaultCard.rim },
    'co:JNJ': { fill: '#be1e24', fg: '#ffffff', rim: defaultCard.rim },
    'co:PFE': { fill: '#0d5bb8', fg: '#ffffff', rim: defaultCard.rim },
    'co:XOM': { fill: '#b82025', fg: '#ffffff', rim: defaultCard.rim },
    'co:YOUTUBE': { fill: '#c8201a', fg: '#ffffff', rim: defaultCard.rim },
    'co:LINKEDIN': { fill: '#0e61b5', fg: '#ffffff', rim: defaultCard.rim },
    'co:INSTAGRAM': { fill: '#b32863', fg: '#ffffff', rim: defaultCard.rim },
    'co:MOBILEYE': { fill: '#14667d', fg: '#ffffff', rim: defaultCard.rim },
    'co:WHOLE_FOODS': { fill: '#1f5e39', fg: '#f2ede3', rim: defaultCard.rim },
  };

  return solidBadges[companyId] ?? defaultCard;
}

function drawApple(ctx: CanvasRenderingContext2D, fg: string, bg: string) {
  ctx.fillStyle = fg;
  // Smooth symmetric apple silhouette
  ctx.beginPath();
  ctx.moveTo(128, 92);
  ctx.bezierCurveTo(106, 80, 74, 96, 76, 134);
  ctx.bezierCurveTo(78, 168, 102, 192, 118, 190);
  ctx.bezierCurveTo(124, 189, 126, 185, 128, 185);
  ctx.bezierCurveTo(130, 185, 133, 189, 139, 190);
  ctx.bezierCurveTo(155, 192, 178, 168, 180, 136);
  ctx.bezierCurveTo(182, 98, 152, 80, 128, 92);
  ctx.closePath();
  ctx.fill();

  // Iconic right-side bite cutout
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(178, 128, 22, 0, Math.PI * 2);
  ctx.fill();

  // Angled top leaf
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.ellipse(139, 71, 16, 7.5, -Math.PI / 4, 0, Math.PI * 2);
  ctx.fill();
}

function drawNvidia(ctx: CanvasRenderingContext2D, fg: string, bg: string) {
  // Bold white eye + spiral pupil on solid green medallion
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.moveTo(58, 128);
  ctx.quadraticCurveTo(128, 66, 198, 128);
  ctx.quadraticCurveTo(128, 190, 58, 128);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(128, 128, 30, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = fg;
  ctx.lineWidth = 8.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(128, 128, 17, 0.2, Math.PI * 1.55);
  ctx.stroke();

  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.arc(128, 128, 7, 0, Math.PI * 2);
  ctx.fill();
}

function drawMicrosoft(ctx: CanvasRenderingContext2D, theme: ThemeMode) {
  const isDark = theme === 'dark';
  const colors = isDark
    ? ['#f25022', '#7fba00', '#00a4ef', '#ffb900']
    : ['#d93e18', '#5c9c14', '#0e78c8', '#e29909'];
  const s = 44;
  const g = 8;
  const x0 = 128 - s - g / 2;
  const y0 = 128 - s - g / 2;
  ctx.fillStyle = colors[0];
  ctx.fillRect(x0, y0, s, s);
  ctx.fillStyle = colors[1];
  ctx.fillRect(x0 + s + g, y0, s, s);
  ctx.fillStyle = colors[2];
  ctx.fillRect(x0, y0 + s + g, s, s);
  ctx.fillStyle = colors[3];
  ctx.fillRect(x0 + s + g, y0 + s + g, s, s);
}

function drawGoogle(ctx: CanvasRenderingContext2D, theme: ThemeMode) {
  const isDark = theme === 'dark';
  const blue = isDark ? '#4285f4' : '#2563d8';
  const red = isDark ? '#ea4335' : '#c93224';
  const yellow = isDark ? '#fbbc05' : '#dba006';
  const green = isDark ? '#34a853' : '#228740';

  const r = 46;
  ctx.lineWidth = 22;
  ctx.lineCap = 'butt';

  // Google 4-color circular arcs (clockwise: anticlockwise=false)
  ctx.strokeStyle = blue;
  ctx.beginPath();
  ctx.arc(128, 128, r, -0.1, 0.85);
  ctx.stroke();

  ctx.strokeStyle = green;
  ctx.beginPath();
  ctx.arc(128, 128, r, 0.82, 2.38);
  ctx.stroke();

  ctx.strokeStyle = yellow;
  ctx.beginPath();
  ctx.arc(128, 128, r, 2.35, 3.85);
  ctx.stroke();

  ctx.strokeStyle = red;
  ctx.beginPath();
  ctx.arc(128, 128, r, 3.82, 5.52);
  ctx.stroke();

  // Horizontal blue crossbar of G
  ctx.fillStyle = blue;
  ctx.fillRect(128, 117, 56, 22);
}

function drawMeta(ctx: CanvasRenderingContext2D, theme: ThemeMode) {
  ctx.strokeStyle = theme === 'dark' ? '#4fa3ff' : '#0866ff';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(128, 128);
  ctx.bezierCurveTo(104, 80, 56, 94, 56, 136);
  ctx.bezierCurveTo(56, 174, 92, 176, 120, 134);
  ctx.bezierCurveTo(150, 88, 200, 88, 200, 136);
  ctx.bezierCurveTo(200, 176, 158, 174, 128, 128);
  ctx.stroke();
}

function drawAmazon(ctx: CanvasRenderingContext2D, fg: string, theme: ThemeMode) {
  ctx.fillStyle = fg;
  ctx.font = '700 84px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('a', 128, 108);

  const orange = theme === 'dark' ? '#ff9900' : '#d97706';
  ctx.strokeStyle = orange;
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(74, 158);
  ctx.quadraticCurveTo(128, 190, 180, 154);
  ctx.stroke();

  ctx.fillStyle = orange;
  ctx.beginPath();
  ctx.moveTo(164, 149);
  ctx.lineTo(186, 152);
  ctx.lineTo(176, 172);
  ctx.closePath();
  ctx.fill();
}

function drawTesla(ctx: CanvasRenderingContext2D, theme: ThemeMode) {
  ctx.fillStyle = theme === 'dark' ? '#ef4444' : '#c2231c';
  // Top sleek bar
  ctx.beginPath();
  ctx.moveTo(64, 84);
  ctx.quadraticCurveTo(128, 66, 192, 84);
  ctx.lineTo(184, 96);
  ctx.quadraticCurveTo(128, 82, 72, 96);
  ctx.closePath();
  ctx.fill();

  // Secondary notch bar + vertical spire
  ctx.beginPath();
  ctx.moveTo(82, 101);
  ctx.quadraticCurveTo(128, 91, 174, 101);
  ctx.lineTo(160, 111);
  ctx.quadraticCurveTo(128, 103, 96, 111);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(114, 106);
  ctx.lineTo(142, 106);
  ctx.lineTo(128, 198);
  ctx.closePath();
  ctx.fill();
}

function drawTsmc(ctx: CanvasRenderingContext2D, fg: string, bg: string) {
  // Die grid across full medallion + bold center crossbar badge
  ctx.strokeStyle = 'rgba(255,255,255,0.36)';
  ctx.lineWidth = 3;
  [-48, -24, 0, 24, 48].forEach((off) => {
    ctx.beginPath();
    ctx.moveTo(62, 128 + off);
    ctx.lineTo(194, 128 + off);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(128 + off, 62);
    ctx.lineTo(128 + off, 194);
    ctx.stroke();
  });

  ctx.fillStyle = bg;
  ctx.fillRect(58, 103, 140, 50);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 4;
  ctx.strokeRect(58, 103, 140, 50);

  ctx.fillStyle = fg;
  ctx.font = '800 40px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('tsmc', 128, 129);
}

function drawAmd(ctx: CanvasRenderingContext2D, theme: ThemeMode) {
  ctx.fillStyle = theme === 'dark' ? '#38d39f' : '#125c47';
  // Classic AMD corner arrow + square wedge
  ctx.beginPath();
  ctx.moveTo(76, 76);
  ctx.lineTo(180, 76);
  ctx.lineTo(180, 180);
  ctx.lineTo(150, 150);
  ctx.lineTo(150, 106);
  ctx.lineTo(106, 106);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(76, 120);
  ctx.lineTo(106, 120);
  ctx.lineTo(106, 150);
  ctx.lineTo(136, 150);
  ctx.lineTo(136, 180);
  ctx.lineTo(76, 180);
  ctx.closePath();
  ctx.fill();
}

function drawIntel(ctx: CanvasRenderingContext2D, fg: string) {
  ctx.strokeStyle = fg;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.ellipse(128, 128, 72, 44, -0.18, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = fg;
  ctx.font = '800 42px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('intel', 128, 130);
}

function drawSamsung(ctx: CanvasRenderingContext2D, fg: string, bg: string) {
  ctx.save();
  ctx.translate(128, 128);
  ctx.rotate(-0.18);
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.ellipse(0, 0, 78, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = bg;
  ctx.font = '800 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SAMSUNG', 0, 1);
  ctx.restore();
}

function drawJpm(ctx: CanvasRenderingContext2D, theme: ThemeMode, fg: string) {
  // Iconic 4-wedge octagonal pinwheel (Chase / JPM)
  const blue = theme === 'dark' ? '#4d9ef0' : '#1256a0';
  ctx.fillStyle = blue;
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.translate(128, 128);
    ctx.rotate((i * Math.PI) / 2);
    ctx.beginPath();
    ctx.moveTo(-26, -54);
    ctx.lineTo(26, -54);
    ctx.lineTo(44, -30);
    ctx.lineTo(-14, -30);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = fg;
  ctx.font = '800 22px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('JPM', 128, 129);
}

function drawBac(ctx: CanvasRenderingContext2D, theme: ThemeMode) {
  const red = theme === 'dark' ? '#ef4444' : '#c41e22';
  const blue = theme === 'dark' ? '#5ea1f2' : '#0f4c92';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  // Left descending flag stripes (blue) & right rising stripes (red)
  ctx.strokeStyle = blue;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(64 + i * 16, 152 - i * 18);
    ctx.lineTo(114 + i * 10, 126 - i * 18);
    ctx.stroke();
  }
  ctx.strokeStyle = red;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(122 + i * 8, 168 - i * 18);
    ctx.lineTo(188 - i * 8, 134 - i * 18);
    ctx.stroke();
  }
}

function drawBoeing(ctx: CanvasRenderingContext2D, theme: ThemeMode) {
  const blue = theme === 'dark' ? '#5ca2f5' : '#154b94';
  ctx.strokeStyle = blue;
  ctx.lineWidth = 8.5;
  ctx.beginPath();
  ctx.arc(128, 128, 52, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = blue;
  ctx.beginPath();
  ctx.moveTo(58, 168);
  ctx.lineTo(196, 76);
  ctx.lineTo(142, 136);
  ctx.lineTo(176, 160);
  ctx.lineTo(118, 146);
  ctx.closePath();
  ctx.fill();
}

function drawChevron(ctx: CanvasRenderingContext2D, theme: ThemeMode) {
  const blue = theme === 'dark' ? '#4d9ae6' : '#0e529a';
  const red = theme === 'dark' ? '#ef4e45' : '#c2241c';
  ctx.fillStyle = blue;
  ctx.beginPath();
  ctx.moveTo(74, 76);
  ctx.lineTo(128, 104);
  ctx.lineTo(182, 76);
  ctx.lineTo(182, 112);
  ctx.lineTo(128, 140);
  ctx.lineTo(74, 112);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = red;
  ctx.beginPath();
  ctx.moveTo(74, 122);
  ctx.lineTo(128, 150);
  ctx.lineTo(182, 122);
  ctx.lineTo(182, 158);
  ctx.lineTo(128, 186);
  ctx.lineTo(74, 158);
  ctx.closePath();
  ctx.fill();
}

function drawExxon(ctx: CanvasRenderingContext2D, fg: string) {
  ctx.strokeStyle = fg;
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(76, 86);
  ctx.lineTo(132, 170);
  ctx.moveTo(132, 86);
  ctx.lineTo(76, 170);
  ctx.moveTo(124, 86);
  ctx.lineTo(180, 170);
  ctx.moveTo(180, 86);
  ctx.lineTo(124, 170);
  ctx.stroke();
}

function drawWalmart(ctx: CanvasRenderingContext2D, fg: string) {
  ctx.strokeStyle = fg;
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ctx.beginPath();
    ctx.moveTo(128 + Math.cos(a) * 26, 128 + Math.sin(a) * 26);
    ctx.lineTo(128 + Math.cos(a) * 62, 128 + Math.sin(a) * 62);
    ctx.stroke();
  }
}

function drawGitHub(ctx: CanvasRenderingContext2D, fg: string, bg: string) {
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.arc(128, 130, 58, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.ellipse(128, 126, 31, 25, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(100, 114);
  ctx.lineTo(97, 86);
  ctx.lineTo(118, 102);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(156, 114);
  ctx.lineTo(159, 86);
  ctx.lineTo(138, 102);
  ctx.closePath();
  ctx.fill();
  // Neck/shoulders
  ctx.fillRect(114, 146, 28, 42);

  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.arc(116, 126, 4.8, 0, Math.PI * 2);
  ctx.arc(140, 126, 4.8, 0, Math.PI * 2);
  ctx.fill();
}

function drawYouTube(ctx: CanvasRenderingContext2D, fg: string) {
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.moveTo(104, 86);
  ctx.lineTo(172, 128);
  ctx.lineTo(104, 170);
  ctx.closePath();
  ctx.fill();
}

function drawInstagram(ctx: CanvasRenderingContext2D, fg: string) {
  ctx.strokeStyle = fg;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.roundRect(74, 74, 108, 108, 28);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(128, 128, 26, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.arc(161, 95, 7, 0, Math.PI * 2);
  ctx.fill();
}

function drawLinkedIn(ctx: CanvasRenderingContext2D, fg: string) {
  ctx.fillStyle = fg;
  ctx.font = '800 94px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('in', 128, 132);
}

function drawBoldMonogram(ctx: CanvasRenderingContext2D, fg: string, main: string, sub?: string) {
  ctx.fillStyle = fg;
  ctx.font = main.length <= 2 ? '800 72px Georgia, serif' : main.length <= 3 ? '800 54px monospace' : '800 40px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(main, 128, sub ? 116 : 130);
  if (sub) {
    ctx.globalAlpha = 0.85;
    ctx.font = '700 20px monospace';
    ctx.fillText(sub, 128, 162);
    ctx.globalAlpha = 1;
  }
}

/**
 * Generates an offline, high-resolution (512x512) prominent company logo medallion texture
 * that blends cleanly with both Paper File (Light) and Night Desk (Dark) themes.
 */
export function createCompanyLogoTexture(
  companyId: string,
  ticker: string,
  theme: ThemeMode,
  highlighted = false,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(2, 2);

  const style = getDiscStyle(companyId, theme, highlighted);

  // Subtle ambient contact shadow so medallion blends cleanly onto paper / dark desk
  const halo = ctx.createRadialGradient(128, 128, 92, 128, 128, 126);
  halo.addColorStop(0, highlighted ? 'rgba(194, 46, 25, 0.45)' : 'rgba(17, 17, 16, 0.22)');
  halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(128, 128, 126, 0, Math.PI * 2);
  ctx.fill();

  // Solid crisp disc
  ctx.fillStyle = style.fill;
  ctx.beginPath();
  ctx.arc(128, 128, 102, 0, Math.PI * 2);
  ctx.fill();

  // Prominent outer archival ring
  ctx.strokeStyle = style.rim;
  ctx.lineWidth = highlighted ? 8 : 4.5;
  ctx.beginPath();
  ctx.arc(128, 128, 102, 0, Math.PI * 2);
  ctx.stroke();

  // Draw bold brand mark centered at (128, 128)
  switch (companyId) {
    case 'co:AAPL':
      drawApple(ctx, style.fg, style.fill);
      break;
    case 'co:NVDA':
      drawNvidia(ctx, style.fg, style.fill);
      break;
    case 'co:MSFT':
      drawMicrosoft(ctx, theme);
      break;
    case 'co:GOOGL':
      drawGoogle(ctx, theme);
      break;
    case 'co:META':
      drawMeta(ctx, theme);
      break;
    case 'co:AMZN':
      drawAmazon(ctx, style.fg, theme);
      break;
    case 'co:TSLA':
      drawTesla(ctx, theme);
      break;
    case 'co:TSMC':
      drawTsmc(ctx, style.fg, style.fill);
      break;
    case 'co:AMD':
      drawAmd(ctx, theme);
      break;
    case 'co:INTC':
      drawIntel(ctx, style.fg);
      break;
    case 'co:SAMSUNG':
      drawSamsung(ctx, style.fg, style.fill);
      break;
    case 'co:JPM':
      drawJpm(ctx, theme, style.fg);
      break;
    case 'co:BAC':
      drawBac(ctx, theme);
      break;
    case 'co:BA':
      drawBoeing(ctx, theme);
      break;
    case 'co:CVX':
      drawChevron(ctx, theme);
      break;
    case 'co:XOM':
      drawExxon(ctx, style.fg);
      break;
    case 'co:WMT':
      drawWalmart(ctx, style.fg);
      break;
    case 'co:GITHUB':
      drawGitHub(ctx, style.fg, style.fill);
      break;
    case 'co:YOUTUBE':
      drawYouTube(ctx, style.fg);
      break;
    case 'co:INSTAGRAM':
      drawInstagram(ctx, style.fg);
      break;
    case 'co:LINKEDIN':
      drawLinkedIn(ctx, style.fg);
      break;
    case 'co:GE':
      drawBoldMonogram(ctx, style.fg, 'GE', 'AERO');
      break;
    case 'co:JNJ':
      drawBoldMonogram(ctx, style.fg, 'J&J');
      break;
    case 'co:PFE':
      drawBoldMonogram(ctx, style.fg, 'PFE', 'BIO');
      break;
    case 'co:MOBILEYE':
      drawNvidia(ctx, style.fg, style.fill);
      break;
    case 'co:WHOLE_FOODS':
      drawBoldMonogram(ctx, style.fg, 'WFM', 'MARKET');
      break;
    default: {
      const code = (ticker || companyId.replace(/^co:/, '')).slice(0, 5);
      drawBoldMonogram(ctx, style.fg, code);
      break;
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
