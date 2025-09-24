'use client';

import { useState, useCallback } from "react";
import { SwipeCard } from "@/components/SwipeCard";
import { ActionButtons } from "@/components/ActionButtons";
import { type Category } from "@/components/CategorySelector";

// Mock-Daten für Demo
const mockProducts = [
  {
    id: "1",
    title: "Moderne Villa in München",
    price: 1250000,
    location: "München, Bayern",
    category: "immobilien" as Category,
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Luxuriöse Villa mit 5 Zimmern, Garten und Pool. Top-Lage in München.",
    features: ["5 Zimmer", "250m²", "Garten", "Pool", "Garage"]
  },
  {
    id: "2",
    title: "BMW X5 M50i",
    price: 75000,
    location: "Berlin, Deutschland",
    category: "fahrzeuge" as Category,
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Gepflegter BMW X5 mit Vollausstattung und geringer Laufleistung.",
    features: ["2019", "25.000 km", "Automatik", "Leder", "Navi"]
  },
  {
    id: "3",
    title: "Rolex Submariner",
    price: 8500,
    location: "Hamburg, Deutschland",
    category: "wertgegenstaende" as Category,
    images: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Authentische Rolex Submariner in Top-Zustand mit Originalbox und Papieren.",
    features: ["Originalbox", "Papiere", "2018", "Stahl", "Automatik"]
  }
];

export function SwipeInterface() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentProduct = mockProducts[currentIndex];

  const handleSwipe = useCallback((direction: 'left' | 'right') => {
    if (isAnimating) return;

    setIsAnimating(true);

    // Hier würde die Swipe-Logik für Backend/Database kommen
    console.log(`Swiped ${direction} on product:`, currentProduct?.title);

    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % mockProducts.length);
      setIsAnimating(false);
    }, 300);
  }, [currentProduct, isAnimating]);

  const handleLike = () => handleSwipe('right');
  const handlePass = () => handleSwipe('left');

  if (!currentProduct) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Keine weiteren Produkte
          </h3>
          <p className="text-gray-600">
            Du hast alle verfügbaren Produkte angesehen!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="relative h-[600px] mb-6">
        <SwipeCard
          product={currentProduct}
          onSwipe={handleSwipe}
          isAnimating={isAnimating}
        />
      </div>

      <ActionButtons
        onLike={handleLike}
        onPass={handlePass}
        disabled={isAnimating}
      />

      <div className="text-center mt-4 text-sm text-gray-500">
        {currentIndex + 1} von {mockProducts.length}
      </div>
    </div>
  );
}
