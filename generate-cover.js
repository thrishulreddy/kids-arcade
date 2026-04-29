const sharp = require('sharp');
const fs = require('fs');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="630" height="500" viewBox="0 0 630 500">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#1a1a2e"/>
      <stop offset="100%" style="stop-color:#0f3460"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="630" height="500" fill="url(#bg)"/>

  <!-- Decorative grid lines -->
  <line x1="0" y1="125" x2="630" y2="125" stroke="#0f3460" stroke-width="1" opacity="0.6"/>
  <line x1="0" y1="250" x2="630" y2="250" stroke="#0f3460" stroke-width="1" opacity="0.6"/>
  <line x1="0" y1="375" x2="630" y2="375" stroke="#0f3460" stroke-width="1" opacity="0.6"/>
  <line x1="157" y1="0" x2="157" y2="500" stroke="#0f3460" stroke-width="1" opacity="0.6"/>
  <line x1="315" y1="0" x2="315" y2="500" stroke="#0f3460" stroke-width="1" opacity="0.6"/>
  <line x1="473" y1="0" x2="473" y2="500" stroke="#0f3460" stroke-width="1" opacity="0.6"/>

  <!-- Title -->
  <text x="315" y="120" font-family="Arial Black, Arial" font-weight="900" font-size="72" fill="#e94560" text-anchor="middle" letter-spacing="6">KIDS</text>
  <text x="315" y="200" font-family="Arial Black, Arial" font-weight="900" font-size="72" fill="#ffffff" text-anchor="middle" letter-spacing="6">ARCADE</text>

  <!-- Subtitle -->
  <text x="315" y="245" font-family="Arial, sans-serif" font-size="22" fill="#a8dadc" text-anchor="middle" letter-spacing="3">11 FUN GAMES</text>

  <!-- Divider -->
  <line x1="115" y1="265" x2="515" y2="265" stroke="#e94560" stroke-width="2"/>

  <!-- Game icons row -->
  <text x="65"  y="340" font-size="52" text-anchor="middle">🐍</text>
  <text x="145" y="340" font-size="52" text-anchor="middle">❌</text>
  <text x="225" y="340" font-size="52" text-anchor="middle">🃏</text>
  <text x="315" y="340" font-size="52" text-anchor="middle">🐭</text>
  <text x="405" y="340" font-size="52" text-anchor="middle">🧱</text>
  <text x="485" y="340" font-size="52" text-anchor="middle">🐦</text>
  <text x="565" y="340" font-size="52" text-anchor="middle">🏓</text>

  <!-- Second row -->
  <text x="105" y="420" font-size="52" text-anchor="middle">📝</text>
  <text x="215" y="420" font-size="52" text-anchor="middle">🔢</text>
  <text x="315" y="420" font-size="52" text-anchor="middle">🟩</text>
  <text x="415" y="420" font-size="52" text-anchor="middle">🔴</text>
  <text x="525" y="420" font-size="52" text-anchor="middle">⭕</text>

  <!-- Bottom tag -->
  <rect x="185" y="452" width="260" height="34" rx="17" fill="#e94560" opacity="0.15"/>
  <text x="315" y="474" font-family="Arial, sans-serif" font-size="16" fill="#e94560" text-anchor="middle" letter-spacing="2">FREE TO PLAY</text>
</svg>`;

sharp(Buffer.from(svg))
  .resize(630, 500)
  .png()
  .toFile('cover.png')
  .then(() => console.log('cover.png created!'))
  .catch(console.error);
