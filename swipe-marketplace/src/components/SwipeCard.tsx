'use client';

import { useState, useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Euro } from "lucide-react";
import Image from "next/image";

interface Product {
  id: string;
  title: string;
  price: number;
  location: string;
  category: string;
  images: string[];
  description: string;
  features: string[];
}

interface SwipeCardProps {
  product: Product;
  onSwipe: (direction: 'left' | 'right') => void;
  isAnimating: boolean;
}

export function SwipeCard({ product, onSwipe, isAnimating }: SwipeCardProps) {
  const [dragState, setDragState] = useState({
    isDragging: false,
    startX: 0,
    currentX: 0,
    rotation: 0,
  });

  const cardRef = useRef<HTMLDivElement>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isAnimating) return;

    const touch = e.touches[0];
    setDragState({
      isDragging: true,
      startX: touch.clientX,
      currentX: touch.clientX,
      rotation: 0,
    });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!dragState.isDragging || isAnimating) return;

    const touch = e.touches[0];
    const deltaX = touch.clientX - dragState.startX;
    const rotation = deltaX * 0.1; // Leichte Rotation beim Swipen

    setDragState(prev => ({
      ...prev,
      currentX: touch.clientX,
      rotation: Math.max(-15, Math.min(15, rotation)),
    }));
  };

  const handleTouchEnd = () => {
    if (!dragState.isDragging || isAnimating) return;

    const deltaX = dragState.currentX - dragState.startX;
    const threshold = 100; // Mindestdistanz für Swipe

    if (Math.abs(deltaX) > threshold) {
      onSwipe(deltaX > 0 ? 'right' : 'left');
    }

    setDragState({
      isDragging: false,
      startX: 0,
      currentX: 0,
      rotation: 0,
    });
  };

  // Mouse Events für Desktop
  const handleMouseDown = (e: React.MouseEvent) => {
    if (isAnimating) return;

    setDragState({
      isDragging: true,
      startX: e.clientX,
      currentX: e.clientX,
      rotation: 0,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragState.isDragging || isAnimating) return;

    const deltaX = e.clientX - dragState.startX;
    const rotation = deltaX * 0.1;

    setDragState(prev => ({
      ...prev,
      currentX: e.clientX,
      rotation: Math.max(-15, Math.min(15, rotation)),
    }));
  };

  const handleMouseUp = () => {
    if (!dragState.isDragging || isAnimating) return;

    const deltaX = dragState.currentX - dragState.startX;
    const threshold = 100;

    if (Math.abs(deltaX) > threshold) {
      onSwipe(deltaX > 0 ? 'right' : 'left');
    }

    setDragState({
      isDragging: false,
      startX: 0,
      currentX: 0,
      rotation: 0,
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const deltaX = dragState.isDragging ? dragState.currentX - dragState.startX : 0;
  const opacity = Math.max(0.7, 1 - Math.abs(deltaX) / 300);

  return (
    <Card
      ref={cardRef}
      className={`absolute inset-0 cursor-grab active:cursor-grabbing select-none transition-transform duration-300 ${
        isAnimating ? 'animate-pulse' : ''
      }`}
      style={{
        transform: `translateX(${deltaX}px) rotate(${dragState.rotation}deg)`,
        opacity: opacity,
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <CardContent className="p-0 h-full">
        <div className="relative h-full flex flex-col">
          {/* Produktbild */}
          <div className="relative h-2/3 overflow-hidden rounded-t-lg">
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover"
              draggable={false}
            />
            <div className="absolute top-4 left-4">
              <Badge variant="secondary" className="bg-white/90 text-gray-900">
                {product.category}
              </Badge>
            </div>
            <div className="absolute top-4 right-4">
              <Badge className="bg-green-600 text-white">
                <Euro className="w-3 h-3 mr-1" />
                {formatPrice(product.price)}
              </Badge>
            </div>
          </div>

          {/* Produktinfo */}
          <div className="flex-1 p-4 flex flex-col">
            <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
              {product.title}
            </h3>

            <div className="flex items-center text-gray-600 mb-3">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="text-sm">{product.location}</span>
            </div>

            <p className="text-gray-700 text-sm mb-3 line-clamp-2 flex-1">
              {product.description}
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-2">
              {product.features.slice(0, 3).map((feature, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {feature}
                </Badge>
              ))}
              {product.features.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{product.features.length - 3}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
