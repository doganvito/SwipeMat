#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

// Icon Größen aus unserem TypeScript config
const iconSizes = [
  // PWA Icons
  { width: 48, height: 48, name: 'icon-48x48.png', platform: 'PWA' },
  { width: 72, height: 72, name: 'icon-72x72.png', platform: 'PWA' },
  { width: 96, height: 96, name: 'icon-96x96.png', platform: 'PWA' },
  { width: 128, height: 128, name: 'icon-128x128.png', platform: 'PWA' },
  { width: 144, height: 144, name: 'icon-144x144.png', platform: 'PWA' },
  { width: 152, height: 152, name: 'icon-152x152.png', platform: 'PWA' },
  { width: 192, height: 192, name: 'icon-192x192.png', platform: 'PWA' },
  { width: 384, height: 384, name: 'icon-384x384.png', platform: 'PWA' },
  { width: 512, height: 512, name: 'icon-512x512.png', platform: 'PWA' },

  // iOS Icons
  { width: 57, height: 57, name: 'apple-touch-icon-57x57.png', platform: 'iOS' },
  { width: 60, height: 60, name: 'apple-touch-icon-60x60.png', platform: 'iOS' },
  { width: 72, height: 72, name: 'apple-touch-icon-72x72.png', platform: 'iOS' },
  { width: 76, height: 76, name: 'apple-touch-icon-76x76.png', platform: 'iOS' },
  { width: 114, height: 114, name: 'apple-touch-icon-114x114.png', platform: 'iOS' },
  { width: 120, height: 120, name: 'apple-touch-icon-120x120.png', platform: 'iOS' },
  { width: 144, height: 144, name: 'apple-touch-icon-144x144.png', platform: 'iOS' },
  { width: 152, height: 152, name: 'apple-touch-icon-152x152.png', platform: 'iOS' },
  { width: 167, height: 167, name: 'apple-touch-icon-167x167.png', platform: 'iOS' },
  { width: 180, height: 180, name: 'apple-touch-icon-180x180.png', platform: 'iOS' },
  { width: 1024, height: 1024, name: 'apple-touch-icon-1024x1024.png', platform: 'iOS' },

  // Android Icons
  { width: 36, height: 36, name: 'android-36x36.png', platform: 'Android' },
  { width: 48, height: 48, name: 'android-48x48.png', platform: 'Android' },
  { width: 72, height: 72, name: 'android-72x72.png', platform: 'Android' },
  { width: 96, height: 96, name: 'android-96x96.png', platform: 'Android' },
  { width: 144, height: 144, name: 'android-144x144.png', platform: 'Android' },
  { width: 192, height: 192, name: 'android-192x192.png', platform: 'Android' },
  { width: 512, height: 512, name: 'android-512x512.png', platform: 'Android' },

  // Favicon
  { width: 16, height: 16, name: 'favicon-16x16.png', platform: 'Web' },
  { width: 32, height: 32, name: 'favicon-32x32.png', platform: 'Web' },
  { width: 96, height: 96, name: 'favicon-96x96.png', platform: 'Web' },

  // Windows
  { width: 70, height: 70, name: 'ms-tile-70x70.png', platform: 'Windows' },
  { width: 150, height: 150, name: 'ms-tile-150x150.png', platform: 'Windows' },
  { width: 310, height: 310, name: 'ms-tile-310x310.png', platform: 'Windows' },
];

// Design Spezifikationen
const designConfig = {
  colors: {
    primary: '#2563eb',
    secondary: '#16a34a',
    accent: '#9333ea',
    background: '#ffffff',
    text: '#ffffff'
  },
  cornerRadius: 0.22, // 22% iOS-style
  padding: 0.1, // 10% safe area
};

function drawIcon(canvas, ctx, size) {
  const { width, height } = size;
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 2 - 20;

  // Clear canvas
  ctx.clearRect(0, 0, width, height);

  // Background Circle mit Gradient
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, designConfig.colors.primary);
  gradient.addColorStop(1, designConfig.colors.secondary);

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
  ctx.fill();

  // Icon Elemente zeichnen
  ctx.fillStyle = designConfig.colors.background;

  // House Icon (vereinfacht)
  const houseSize = radius * 0.4;
  const houseX = centerX - houseSize * 0.7;
  const houseY = centerY - houseSize * 0.5;

  // House base
  ctx.fillRect(houseX, houseY, houseSize, houseSize * 0.7);

  // House roof
  ctx.beginPath();
  ctx.moveTo(houseX - houseSize * 0.2, houseY);
  ctx.lineTo(houseX + houseSize * 0.5, houseY - houseSize * 0.3);
  ctx.lineTo(houseX + houseSize * 1.2, houseY);
  ctx.fill();

  // Heart Icon
  const heartSize = radius * 0.3;
  const heartX = centerX + heartSize * 0.5;
  const heartY = centerY + heartSize * 0.3;

  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(heartX - heartSize * 0.3, heartY, heartSize * 0.3, 0, 2 * Math.PI);
  ctx.arc(heartX + heartSize * 0.3, heartY, heartSize * 0.3, 0, 2 * Math.PI);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(heartX, heartY + heartSize * 0.5);
  ctx.lineTo(heartX - heartSize * 0.5, heartY);
  ctx.lineTo(heartX + heartSize * 0.5, heartY);
  ctx.fill();

  // Car Icon (vereinfacht)
  const carSize = radius * 0.25;
  const carX = centerX + carSize * 0.2;
  const carY = centerY - carSize * 0.8;

  ctx.fillStyle = designConfig.colors.background;
  ctx.fillRect(carX - carSize, carY, carSize * 2, carSize * 0.6);

  // Car wheels
  ctx.fillStyle = designConfig.colors.primary;
  ctx.beginPath();
  ctx.arc(carX - carSize * 0.5, carY + carSize * 0.7, carSize * 0.2, 0, 2 * Math.PI);
  ctx.arc(carX + carSize * 0.5, carY + carSize * 0.7, carSize * 0.2, 0, 2 * Math.PI);
  ctx.fill();

  // Text für größere Icons
  if (width >= 96) {
    ctx.fillStyle = designConfig.colors.background;
    ctx.font = `bold ${Math.max(12, width * 0.08)}px SF Pro Display, -apple-system, system-ui`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SM', centerX, centerY + radius + 30);
  }

  // Border für iOS-Style
  if (size.platform === 'iOS' || size.platform === 'PWA') {
    ctx.strokeStyle = 'rgba(0,0,0,0.1)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.stroke();
  }
}

async function generateIcons() {
  console.log('🎨 Generating SwipeMarket App Icons...');

  const outputDir = path.join(__dirname, '../public/icons');

  // Create output directory
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  let generatedCount = 0;

  for (const size of iconSizes) {
    try {
      const canvas = createCanvas(size.width, size.height);
      const ctx = canvas.getContext('2d');

      drawIcon(canvas, ctx, size);

      const buffer = canvas.toBuffer('image/png');
      const filePath = path.join(outputDir, size.name);

      fs.writeFileSync(filePath, buffer);

      console.log(`✅ Generated ${size.name} (${size.width}x${size.height}) for ${size.platform}`);
      generatedCount++;

    } catch (error) {
      console.error(`❌ Failed to generate ${size.name}:`, error.message);
    }
  }

  // Generate favicon.ico (simplified)
  try {
    const canvas = createCanvas(32, 32);
    const ctx = canvas.getContext('2d');
    drawIcon(canvas, ctx, { width: 32, height: 32, platform: 'Web' });

    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(path.join(outputDir, 'favicon.png'), buffer);

    console.log('✅ Generated favicon.png');
    generatedCount++;

  } catch (error) {
    console.error('❌ Failed to generate favicon:', error.message);
  }

  console.log(`\n🎉 Successfully generated ${generatedCount} icons!`);
  console.log(`📁 Icons saved to: ${outputDir}`);

  // Generate manifest update
  generateManifestUpdate(outputDir);
}

function generateManifestUpdate(outputDir) {
  const manifestIcons = iconSizes
    .filter(size => size.platform === 'PWA')
    .map(size => ({
      src: `/icons/${size.name}`,
      sizes: `${size.width}x${size.height}`,
      type: 'image/png',
      purpose: 'maskable any'
    }));

  const manifestUpdate = {
    icons: manifestIcons
  };

  const manifestPath = path.join(outputDir, 'manifest-icons.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifestUpdate, null, 2));

  console.log('📝 Generated manifest-icons.json for PWA');

  // Generate HTML meta tags
  const htmlMeta = generateHTMLMeta();
  const htmlPath = path.join(outputDir, 'meta-tags.html');
  fs.writeFileSync(htmlPath, htmlMeta);

  console.log('📝 Generated meta-tags.html');
}

function generateHTMLMeta() {
  const iosSizes = iconSizes.filter(size => size.platform === 'iOS');

  const metaTags = `<!-- SwipeMarket App Icons -->
<!-- Standard favicons -->
<link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/icons/favicon-16x16.png">

<!-- Apple Touch Icons -->
${iosSizes.map(size =>
  `<link rel="apple-touch-icon" sizes="${size.width}x${size.height}" href="/icons/${size.name}">`
).join('\n')}

<!-- PWA Manifest -->
<link rel="manifest" href="/manifest.json">

<!-- iOS meta tags -->
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="SwipeMarket">

<!-- Windows tiles -->
<meta name="msapplication-TileColor" content="#2563eb">
<meta name="msapplication-TileImage" content="/icons/ms-tile-150x150.png">

<!-- Theme colors -->
<meta name="theme-color" content="#2563eb">
`;

  return metaTags;
}

// Install Anweisungen wenn Canvas nicht verfügbar
function checkDependencies() {
  try {
    require('canvas');
    return true;
  } catch (error) {
    console.log('❌ Canvas dependency not found.');
    console.log('📦 Please install canvas first:');
    console.log('   npm install canvas');
    console.log('   # or');
    console.log('   bun add canvas');
    console.log('');
    console.log('🍎 On macOS: brew install pkg-config cairo pango libpng jpeg giflib librsvg');
    console.log('🐧 On Ubuntu: sudo apt-get install build-essential libcairo2-dev libpango1.0-dev libjpeg-dev libgif-dev librsvg2-dev');
    return false;
  }
}

// Main execution
if (require.main === module) {
  if (checkDependencies()) {
    generateIcons().catch(console.error);
  }
}

module.exports = { generateIcons, iconSizes, designConfig };
