// SwipeMarket Icon Generator - Alle benötigten Größen für App Stores

export interface IconSize {
  width: number;
  height: number;
  name: string;
  platform: string;
  usage: string;
}

export const iconSizes: IconSize[] = [
  // PWA Icons (Critical für Web App Stores)
  { width: 48, height: 48, name: 'icon-48x48.png', platform: 'PWA', usage: 'Smallest PWA icon' },
  { width: 72, height: 72, name: 'icon-72x72.png', platform: 'PWA', usage: 'Small PWA icon' },
  { width: 96, height: 96, name: 'icon-96x96.png', platform: 'PWA', usage: 'Medium PWA icon' },
  { width: 128, height: 128, name: 'icon-128x128.png', platform: 'PWA', usage: 'Large PWA icon' },
  { width: 144, height: 144, name: 'icon-144x144.png', platform: 'PWA', usage: 'Extra large PWA icon' },
  { width: 152, height: 152, name: 'icon-152x152.png', platform: 'PWA', usage: 'iPad PWA icon' },
  { width: 192, height: 192, name: 'icon-192x192.png', platform: 'PWA', usage: 'Standard PWA icon' },
  { width: 384, height: 384, name: 'icon-384x384.png', platform: 'PWA', usage: 'High-res PWA icon' },
  { width: 512, height: 512, name: 'icon-512x512.png', platform: 'PWA', usage: 'Maximum PWA icon' },

  // iOS App Icons (für Apple App Store)
  { width: 20, height: 20, name: 'ios-20x20.png', platform: 'iOS', usage: 'iPhone Notification' },
  { width: 29, height: 29, name: 'ios-29x29.png', platform: 'iOS', usage: 'iPhone Settings' },
  { width: 40, height: 40, name: 'ios-40x40.png', platform: 'iOS', usage: 'iPhone Spotlight' },
  { width: 58, height: 58, name: 'ios-58x58.png', platform: 'iOS', usage: 'iPhone Settings 2x' },
  { width: 60, height: 60, name: 'ios-60x60.png', platform: 'iOS', usage: 'iPhone App Icon' },
  { width: 76, height: 76, name: 'ios-76x76.png', platform: 'iOS', usage: 'iPad App Icon' },
  { width: 80, height: 80, name: 'ios-80x80.png', platform: 'iOS', usage: 'iPhone Spotlight 2x' },
  { width: 87, height: 87, name: 'ios-87x87.png', platform: 'iOS', usage: 'iPhone Settings 3x' },
  { width: 114, height: 114, name: 'ios-114x114.png', platform: 'iOS', usage: 'iPhone App Icon 2x' },
  { width: 120, height: 120, name: 'ios-120x120.png', platform: 'iOS', usage: 'iPhone App Icon 2x/3x' },
  { width: 152, height: 152, name: 'ios-152x152.png', platform: 'iOS', usage: 'iPad App Icon 2x' },
  { width: 167, height: 167, name: 'ios-167x167.png', platform: 'iOS', usage: 'iPad Pro App Icon' },
  { width: 180, height: 180, name: 'ios-180x180.png', platform: 'iOS', usage: 'iPhone App Icon 3x' },
  { width: 1024, height: 1024, name: 'ios-1024x1024.png', platform: 'iOS', usage: 'App Store Marketing' },

  // Apple Touch Icons (für Web)
  { width: 57, height: 57, name: 'apple-touch-icon-57x57.png', platform: 'iOS Web', usage: 'Classic iPhone' },
  { width: 60, height: 60, name: 'apple-touch-icon-60x60.png', platform: 'iOS Web', usage: 'iPhone' },
  { width: 72, height: 72, name: 'apple-touch-icon-72x72.png', platform: 'iOS Web', usage: 'iPad' },
  { width: 76, height: 76, name: 'apple-touch-icon-76x76.png', platform: 'iOS Web', usage: 'iPad' },
  { width: 114, height: 114, name: 'apple-touch-icon-114x114.png', platform: 'iOS Web', usage: 'iPhone Retina' },
  { width: 120, height: 120, name: 'apple-touch-icon-120x120.png', platform: 'iOS Web', usage: 'iPhone Retina' },
  { width: 144, height: 144, name: 'apple-touch-icon-144x144.png', platform: 'iOS Web', usage: 'iPad Retina' },
  { width: 152, height: 152, name: 'apple-touch-icon-152x152.png', platform: 'iOS Web', usage: 'iPad Retina' },
  { width: 167, height: 167, name: 'apple-touch-icon-167x167.png', platform: 'iOS Web', usage: 'iPad Pro' },
  { width: 180, height: 180, name: 'apple-touch-icon-180x180.png', platform: 'iOS Web', usage: 'iPhone 6 Plus' },
  { width: 1024, height: 1024, name: 'apple-touch-icon-1024x1024.png', platform: 'iOS Web', usage: 'High Resolution' },

  // Android Icons (für Google Play Store)
  { width: 36, height: 36, name: 'android-36x36.png', platform: 'Android', usage: 'LDPI' },
  { width: 48, height: 48, name: 'android-48x48.png', platform: 'Android', usage: 'MDPI' },
  { width: 72, height: 72, name: 'android-72x72.png', platform: 'Android', usage: 'HDPI' },
  { width: 96, height: 96, name: 'android-96x96.png', platform: 'Android', usage: 'XHDPI' },
  { width: 144, height: 144, name: 'android-144x144.png', platform: 'Android', usage: 'XXHDPI' },
  { width: 192, height: 192, name: 'android-192x192.png', platform: 'Android', usage: 'XXXHDPI' },
  { width: 512, height: 512, name: 'android-512x512.png', platform: 'Android', usage: 'Play Store' },

  // Android Adaptive Icons (API 26+)
  { width: 108, height: 108, name: 'android-adaptive-108x108.png', platform: 'Android Adaptive', usage: 'MDPI Adaptive' },
  { width: 162, height: 162, name: 'android-adaptive-162x162.png', platform: 'Android Adaptive', usage: 'HDPI Adaptive' },
  { width: 216, height: 216, name: 'android-adaptive-216x216.png', platform: 'Android Adaptive', usage: 'XHDPI Adaptive' },
  { width: 324, height: 324, name: 'android-adaptive-324x324.png', platform: 'Android Adaptive', usage: 'XXHDPI Adaptive' },
  { width: 432, height: 432, name: 'android-adaptive-432x432.png', platform: 'Android Adaptive', usage: 'XXXHDPI Adaptive' },

  // Favicon (für Web)
  { width: 16, height: 16, name: 'favicon-16x16.png', platform: 'Web', usage: 'Browser tab' },
  { width: 32, height: 32, name: 'favicon-32x32.png', platform: 'Web', usage: 'Browser tab retina' },
  { width: 96, height: 96, name: 'favicon-96x96.png', platform: 'Web', usage: 'Browser tab large' },

  // Windows/Microsoft Store
  { width: 70, height: 70, name: 'ms-tile-70x70.png', platform: 'Windows', usage: 'Small tile' },
  { width: 150, height: 150, name: 'ms-tile-150x150.png', platform: 'Windows', usage: 'Medium tile' },
  { width: 310, height: 310, name: 'ms-tile-310x310.png', platform: 'Windows', usage: 'Large tile' },
  { width: 310, height: 150, name: 'ms-tile-310x150.png', platform: 'Windows', usage: 'Wide tile' },

  // Additional sizes für verschiedene Use Cases
  { width: 256, height: 256, name: 'icon-256x256.png', platform: 'General', usage: 'High-res general use' },
];

// Icon Design Spezifikationen
export const iconDesignSpecs = {
  // Brand Colors
  primaryColor: '#2563eb', // Blue
  secondaryColor: '#16a34a', // Green
  accentColor: '#9333ea', // Purple
  backgroundColor: '#ffffff', // White

  // Design Elements
  style: 'Modern, flat design with subtle gradients',
  cornerRadius: '22%', // iOS-style rounded corners
  padding: '10%', // Safe area für icon content

  // Symbol Elements
  mainSymbol: 'House + Heart combination',
  iconElements: [
    'House icon (representing real estate)',
    'Car icon (representing vehicles)',
    'Diamond icon (representing valuables)',
    'Heart icon (representing matching/liking)',
    'Swipe gesture indicator'
  ],

  // Typography (für Text-basierte Icons)
  fontFamily: 'SF Pro Display, Roboto, system-ui',
  fontWeight: 'bold',

  // Shadow & Effects
  shadow: 'subtle drop shadow for depth',
  gradient: 'Linear gradient from primary to secondary color',

  // Platform-specific adaptations
  ios: {
    style: 'More rounded, softer shadows',
    corners: '22% border radius',
    effects: 'Subtle inner shadows'
  },
  android: {
    style: 'Material Design principles',
    corners: '18% border radius',
    effects: 'Elevation shadows'
  },
  windows: {
    style: 'Fluent Design',
    corners: '8% border radius',
    effects: 'Acrylic material effects'
  }
};

// Generator Funktionen
export function generateIconManifest() {
  return {
    icons: iconSizes.map(size => ({
      src: `/icons/${size.name}`,
      sizes: `${size.width}x${size.height}`,
      type: 'image/png',
      purpose: size.platform === 'PWA' ? 'maskable any' : 'any'
    }))
  };
}

export function generateIconScript() {
  return `#!/bin/bash
# SwipeMarket Icon Generator Script
# Requires ImageMagick: brew install imagemagick

INPUT_ICON="master-icon-1024.png"
OUTPUT_DIR="public/icons"

echo "🎨 Generating SwipeMarket App Icons..."
mkdir -p $OUTPUT_DIR

# Check if master icon exists
if [ ! -f "$INPUT_ICON" ]; then
  echo "❌ Master icon not found: $INPUT_ICON"
  echo "Please create a 1024x1024 master icon first"
  exit 1
fi

${iconSizes.map(size =>
`# ${size.platform} - ${size.usage}
convert "$INPUT_ICON" -resize ${size.width}x${size.height} "$OUTPUT_DIR/${size.name}"`
).join('\n')}

# Generate ICO file for browsers
convert "$INPUT_ICON" -resize 16x16 -resize 32x32 -resize 48x48 "$OUTPUT_DIR/favicon.ico"

echo "✅ Generated ${iconSizes.length} icons successfully!"
echo "📁 Icons saved to: $OUTPUT_DIR"
`;
}

export function generateWebpackIconConfig() {
  return {
    // Webpack configuration für Icon processing
    rules: [
      {
        test: /\\.(png|jpg|gif|svg|ico)$/,
        use: [
          {
            loader: 'file-loader',
            options: {
              name: '[name].[ext]',
              outputPath: 'icons/',
            },
          },
          {
            loader: 'image-webpack-loader',
            options: {
              pngquant: {
                quality: [0.8, 0.9],
              },
            },
          },
        ],
      },
    ],
  };
}
