import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  // Create SVG-based three-panel collage
  const width = 1080;
  const height = 1920;
  const panelHeight = height / 3;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <!-- Film grain texture -->
    <filter id="filmGrain">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" result="noise"/>
      <feColorMatrix in="noise" type="saturate" values="0"/>
      <feBlend in="SourceGraphic" in2="noise" mode="multiply" result="blend"/>
      <feComponentTransfer>
        <feFuncA type="linear" slope="1"/>
      </feComponentTransfer>
    </filter>

    <!-- Vignette effect -->
    <radialGradient id="vignette">
      <stop offset="50%" style="stop-color:rgb(255,255,255);stop-opacity:0"/>
      <stop offset="100%" style="stop-color:rgb(0,0,0);stop-opacity:0.4"/>
    </radialGradient>

    <!-- Warm golden gradient for backgrounds -->
    <linearGradient id="warmGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#d4af37;stop-opacity:0.3"/>
      <stop offset="100%" style="stop-color:#8b7355;stop-opacity:0.5"/>
    </linearGradient>

    <linearGradient id="warmGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#daa520;stop-opacity:0.4"/>
      <stop offset="100%" style="stop-color:#cd853f;stop-opacity:0.6"/>
    </linearGradient>

    <linearGradient id="warmGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#c9a86e;stop-opacity:0.3"/>
      <stop offset="100%" style="stop-color:#a0826d;stop-opacity:0.5"/>
    </linearGradient>

    <!-- Skin tone gradients -->
    <linearGradient id="skinTone" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#f5e6d3;stop-opacity:1"/>
      <stop offset="100%" style="stop-color:#e8d4bc;stop-opacity:1"/>
    </linearGradient>

    <!-- Nude beige for dress -->
    <linearGradient id="nudeBeige" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#e8dcc4;stop-opacity:0.8"/>
      <stop offset="100%" style="stop-color:#d4c5a9;stop-opacity:0.7"/>
    </linearGradient>
  </defs>

  <!-- Panel 1: Close-up upper shot -->
  <g id="panel1">
    <rect width="${width}" height="${panelHeight}" fill="#c9b59a"/>
    <rect width="${width}" height="${panelHeight}" fill="url(#warmGradient1)"/>

    <!-- Greek temple columns (blurred background) -->
    <g opacity="0.3">
      <rect x="100" y="50" width="80" height="${panelHeight - 100}" fill="#9d8b7a" rx="5"/>
      <rect x="300" y="50" width="80" height="${panelHeight - 100}" fill="#9d8b7a" rx="5"/>
      <rect x="500" y="50" width="80" height="${panelHeight - 100}" fill="#9d8b7a" rx="5"/>
      <rect x="700" y="50" width="80" height="${panelHeight - 100}" fill="#9d8b7a" rx="5"/>
      <rect x="900" y="50" width="80" height="${panelHeight - 100}" fill="#9d8b7a" rx="5"/>
    </g>

    <!-- Woman's silhouette - upper body -->
    <ellipse cx="540" cy="${panelHeight - 150}" rx="200" ry="280" fill="url(#skinTone)"/>

    <!-- Neck and shoulders -->
    <rect x="460" y="${panelHeight - 180}" width="160" height="100" fill="url(#skinTone)" rx="20"/>

    <!-- Face -->
    <ellipse cx="540" cy="${panelHeight - 350}" rx="120" ry="150" fill="url(#skinTone)"/>

    <!-- Hair (dark) -->
    <ellipse cx="540" cy="${panelHeight - 400}" rx="150" ry="180" fill="#2c1810"/>
    <path d="M 390 ${panelHeight - 380} Q 380 ${panelHeight - 200} 420 ${panelHeight - 100}" stroke="#2c1810" stroke-width="40" fill="none"/>
    <path d="M 690 ${panelHeight - 380} Q 700 ${panelHeight - 200} 660 ${panelHeight - 100}" stroke="#2c1810" stroke-width="40" fill="none"/>

    <!-- Dress (nude beige with sheer effect) -->
    <path d="M 340 ${panelHeight - 150} Q 340 ${panelHeight} 300 ${panelHeight} L 780 ${panelHeight} Q 740 ${panelHeight} 740 ${panelHeight - 150}" fill="url(#nudeBeige)"/>

    <!-- Veil flowing -->
    <path d="M 540 ${panelHeight - 420} Q 350 ${panelHeight - 350} 250 ${panelHeight - 200} Q 200 ${panelHeight - 100} 150 ${panelHeight}"
          fill="url(#nudeBeige)" opacity="0.5"/>
    <path d="M 540 ${panelHeight - 420} Q 730 ${panelHeight - 350} 830 ${panelHeight - 200} Q 880 ${panelHeight - 100} 930 ${panelHeight}"
          fill="url(#nudeBeige)" opacity="0.5"/>

    <!-- Soft shadows for depth -->
    <ellipse cx="540" cy="${panelHeight - 300}" rx="100" ry="30" fill="#000" opacity="0.1"/>

    <!-- Film grain -->
    <rect width="${width}" height="${panelHeight}" fill="url(#filmGrain)" opacity="0.3"/>

    <!-- Vignette -->
    <rect width="${width}" height="${panelHeight}" fill="url(#vignette)"/>
  </g>

  <!-- Divider line -->
  <line x1="0" y1="${panelHeight}" x2="${width}" y2="${panelHeight}" stroke="#8b7355" stroke-width="2" opacity="0.3"/>

  <!-- Panel 2: Medium full-body shot from behind -->
  <g id="panel2" transform="translate(0, ${panelHeight})">
    <rect width="${width}" height="${panelHeight}" fill="#daa969"/>
    <rect width="${width}" height="${panelHeight}" fill="url(#warmGradient2)"/>

    <!-- Luxor temple background -->
    <!-- Obelisk -->
    <polygon points="520,50 560,50 550,300 530,300" fill="#b8956a" opacity="0.4"/>
    <polygon points="530,30 550,30 540,50" fill="#a67c52" opacity="0.4"/>

    <!-- Temple columns -->
    <g opacity="0.3">
      <rect x="150" y="80" width="100" height="${panelHeight - 160}" fill="#b8956a" rx="5"/>
      <rect x="300" y="80" width="100" height="${panelHeight - 160}" fill="#b8956a" rx="5"/>
      <rect x="680" y="80" width="100" height="${panelHeight - 160}" fill="#b8956a" rx="5"/>
      <rect x="830" y="80" width="100" height="${panelHeight - 160}" fill="#b8956a" rx="5"/>
    </g>

    <!-- Desert ground -->
    <ellipse cx="540" cy="${panelHeight}" rx="500" ry="100" fill="#c19a6b" opacity="0.4"/>

    <!-- Woman's full body from behind -->
    <!-- Back and bare skin -->
    <ellipse cx="540" cy="350" rx="110" ry="160" fill="url(#skinTone)"/>

    <!-- Hair (long, dark) -->
    <path d="M 440 280 Q 430 350 440 450" stroke="#2c1810" stroke-width="50" fill="none"/>
    <path d="M 640 280 Q 650 350 640 450" stroke="#2c1810" stroke-width="50" fill="none"/>
    <ellipse cx="540" cy="270" rx="100" ry="120" fill="#2c1810"/>

    <!-- Dress flowing (full length) -->
    <path d="M 430 400 Q 420 ${panelHeight - 50} 380 ${panelHeight} L 700 ${panelHeight} Q 660 ${panelHeight - 50} 650 400"
          fill="url(#nudeBeige)"/>

    <!-- Veil flowing dramatically toward camera -->
    <path d="M 540 260 Q 540 350 540 500 Q 530 ${panelHeight - 100} 200 ${panelHeight}"
          fill="url(#nudeBeige)" opacity="0.4" stroke="#e8dcc4" stroke-width="2"/>
    <path d="M 540 260 Q 550 350 560 500 Q 570 ${panelHeight - 100} 880 ${panelHeight}"
          fill="url(#nudeBeige)" opacity="0.4" stroke="#e8dcc4" stroke-width="2"/>

    <!-- Large flowing veil pieces -->
    <ellipse cx="300" cy="${panelHeight - 100}" rx="150" ry="100" fill="url(#nudeBeige)" opacity="0.3"/>
    <ellipse cx="780" cy="${panelHeight - 100}" rx="150" ry="100" fill="url(#nudeBeige)" opacity="0.3"/>

    <!-- Film grain -->
    <rect width="${width}" height="${panelHeight}" fill="url(#filmGrain)" opacity="0.3"/>

    <!-- Vignette -->
    <rect width="${width}" height="${panelHeight}" fill="url(#vignette)"/>
  </g>

  <!-- Divider line -->
  <line x1="0" y1="${panelHeight * 2}" x2="${width}" y2="${panelHeight * 2}" stroke="#8b7355" stroke-width="2" opacity="0.3"/>

  <!-- Panel 3: Close facial shot -->
  <g id="panel3" transform="translate(0, ${panelHeight * 2})">
    <rect width="${width}" height="${panelHeight}" fill="#b8a68e"/>
    <rect width="${width}" height="${panelHeight}" fill="url(#warmGradient3)"/>

    <!-- Stone wall background (blurred) -->
    <g opacity="0.2">
      <rect x="0" y="0" width="${width}" height="150" fill="#9d8b7a"/>
      <rect x="0" y="150" width="${width}" height="150" fill="#8b7968"/>
      <rect x="0" y="300" width="${width}" height="150" fill="#a08876"/>
      <rect x="0" y="450" width="${width}" height="150" fill="#8d7a68"/>
      <!-- Stone texture lines -->
      <line x1="0" y1="150" x2="${width}" y2="150" stroke="#7a6855" stroke-width="3"/>
      <line x1="0" y1="300" x2="${width}" y2="300" stroke="#7a6855" stroke-width="3"/>
      <line x1="0" y1="450" x2="${width}" y2="450" stroke="#7a6855" stroke-width="3"/>
    </g>

    <!-- Face close-up (side view, looking down) -->
    <g transform="translate(200, 150)">
      <!-- Face profile -->
      <ellipse cx="340" cy="200" rx="180" ry="220" fill="url(#skinTone)"/>

      <!-- Forehead and nose -->
      <path d="M 340 50 Q 380 120 360 200" fill="url(#skinTone)"/>

      <!-- Cheek highlight -->
      <ellipse cx="320" cy="220" rx="60" ry="80" fill="#fff" opacity="0.2"/>

      <!-- Hair strands -->
      <path d="M 280 100 Q 250 150 240 220" stroke="#2c1810" stroke-width="25" fill="none"/>
      <path d="M 250 80 Q 220 140 200 230" stroke="#2c1810" stroke-width="20" fill="none"/>
      <path d="M 300 90 Q 270 150 250 240" stroke="#2c1810" stroke-width="22" fill="none"/>

      <!-- Hair blown across face -->
      <path d="M 340 120 Q 360 180 340 230" stroke="#2c1810" stroke-width="8" fill="none" opacity="0.7"/>
      <path d="M 350 130 Q 370 190 355 240" stroke="#2c1810" stroke-width="6" fill="none" opacity="0.7"/>

      <!-- Main hair mass -->
      <ellipse cx="280" cy="120" rx="120" ry="140" fill="#2c1810"/>
    </g>

    <!-- Soft lighting glow -->
    <ellipse cx="600" cy="250" rx="200" ry="250" fill="#fff" opacity="0.1"/>

    <!-- Film grain -->
    <rect width="${width}" height="${panelHeight}" fill="url(#filmGrain)" opacity="0.3"/>

    <!-- Vignette -->
    <rect width="${width}" height="${panelHeight}" fill="url(#vignette)"/>
  </g>

  <!-- Overall subtle overlay for cohesion -->
  <rect width="${width}" height="${height}" fill="#d4a574" opacity="0.05"/>
</svg>`;

  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
