const sharp = require('sharp');
const toIco = require('to-ico');
const fs = require('fs');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
  <rect width="256" height="256" rx="36" fill="#1a1a2e"/>
  <line x1="88" y1="16" x2="88" y2="240" stroke="#0f3460" stroke-width="10"/>
  <line x1="168" y1="16" x2="168" y2="240" stroke="#0f3460" stroke-width="10"/>
  <line x1="16" y1="88" x2="240" y2="88" stroke="#0f3460" stroke-width="10"/>
  <line x1="16" y1="168" x2="240" y2="168" stroke="#0f3460" stroke-width="10"/>
  <line x1="26" y1="26" x2="72" y2="72" stroke="#e94560" stroke-width="12" stroke-linecap="round"/>
  <line x1="72" y1="26" x2="26" y2="72" stroke="#e94560" stroke-width="12" stroke-linecap="round"/>
  <circle cx="128" cy="128" r="26" fill="none" stroke="#a8dadc" stroke-width="12"/>
  <line x1="184" y1="184" x2="230" y2="230" stroke="#e94560" stroke-width="12" stroke-linecap="round"/>
  <line x1="230" y1="184" x2="184" y2="230" stroke="#e94560" stroke-width="12" stroke-linecap="round"/>
</svg>`;

async function generate() {
  const sizes = [16, 32, 48, 64, 128, 256];
  const pngs = await Promise.all(
    sizes.map(s => sharp(Buffer.from(svg)).resize(s, s).png().toBuffer())
  );
  const ico = await toIco(pngs);
  fs.writeFileSync('icon.ico', ico);
  console.log('icon.ico created successfully!');
}

generate().catch(console.error);
