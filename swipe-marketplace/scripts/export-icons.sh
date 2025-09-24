#!/bin/bash

echo "🎨 SwipeMarket Icon Export"
SOURCE="public/icons/icon-192x192.svg"
OUTPUT="dist/icons"

mkdir -p "$OUTPUT"

# Check ImageMagick
if ! command -v convert &> /dev/null; then
    echo "❌ ImageMagick required: brew install imagemagick"
    exit 1
fi

# Generate key icons
convert "$SOURCE" -resize 512x512 "$OUTPUT/icon-512x512.png"
convert "$SOURCE" -resize 192x192 "$OUTPUT/icon-192x192.png"
convert "$SOURCE" -resize 180x180 "$OUTPUT/apple-touch-icon.png"
convert "$SOURCE" -resize 32x32 "$OUTPUT/favicon-32x32.png"
convert "$SOURCE" -resize 16x16 "$OUTPUT/favicon-16x16.png"

echo "✅ Key icons generated in $OUTPUT"
