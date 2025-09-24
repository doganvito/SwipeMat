'use client';

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Euro,
  FileText,
  Image as ImageIcon,
  Verified,
  User,
  Calendar,
  Award,
  Star,
  MessageCircle,
  Heart,
  X,
  Camera,
  Download
} from "lucide-react";
import Image from "next/image";

interface DocumentFile {
  id: string;
  name: string;
  type: 'mietvertrag' | 'fahrzeugschein' | 'grundriss' | 'gutachten' | 'foto';
  url: string;
  verified: boolean;
}

interface Seller {
  id: string;
  name: string;
  avatar?: string;
  verified: boolean;
  rating: number;
  reviewCount: number;
  memberSince: string;
}

interface EnhancedProduct {
  id: string;
  title: string;
  price: number;
  location: string;
  category: string;
  images: string[];
  description: string;
  features: string[];
  documents: DocumentFile[];
  seller: Seller;
  createdAt: string;
  isPremium?: boolean;
}

interface EnhancedSwipeCardProps {
  product: EnhancedProduct;
  onSwipe: (direction: 'left' | 'right') => void;
  isAnimating: boolean;
  onMatch: (productId: string) => void;
}

export function EnhancedSwipeCard({ product, onSwipe, isAnimating, onMatch }: EnhancedSwipeCardProps) {
  const [dragState, setDragState] = useState({
    isDragging: false,
    startX: 0,
    currentX: 0,
    rotation: 0,
  });

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showDocuments, setShowDocuments] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Touch/Mouse handlers (same as before)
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
    const rotation = deltaX * 0.1;

    setDragState(prev => ({
      ...prev,
      currentX: touch.clientX,
      rotation: Math.max(-15, Math.min(15, rotation)),
    }));
  };

  const handleTouchEnd = () => {
    if (!dragState.isDragging || isAnimating) return;
    const deltaX = dragState.currentX - dragState.startX;
    const threshold = 100;

    if (Math.abs(deltaX) > threshold) {
      const direction = deltaX > 0 ? 'right' : 'left';
      onSwipe(direction);

      // Trigger match for right swipe
      if (direction === 'right') {
        setTimeout(() => onMatch(product.id), 300);
      }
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

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case 'foto': return <ImageIcon className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getDocumentTypeLabel = (type: string) => {
    const labels = {
      'mietvertrag': 'Mietvertrag',
      'fahrzeugschein': 'Fahrzeugschein',
      'grundriss': 'Grundriss',
      'gutachten': 'Gutachten',
      'foto': 'Zusatzfotos'
    };
    return labels[type as keyof typeof labels] || type;
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const deltaX = dragState.isDragging ? dragState.currentX - dragState.startX : 0;
  const opacity = Math.max(0.7, 1 - Math.abs(deltaX) / 300);

  return (
    <Card
      ref={cardRef}
      className={`absolute inset-0 cursor-grab active:cursor-grabbing select-none transition-transform duration-300 ${
        isAnimating ? 'animate-pulse' : ''
      } ${product.isPremium ? 'ring-2 ring-yellow-400' : ''}`}
      style={{
        transform: `translateX(${deltaX}px) rotate(${dragState.rotation}deg)`,
        opacity: opacity,
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <CardContent className="p-0 h-full">
        <div className="relative h-full flex flex-col">
          {/* Premium Badge */}
          {product.isPremium && (
            <div className="absolute top-2 left-2 z-10">
              <Badge className="bg-yellow-500 text-yellow-900">
                <Award className="w-3 h-3 mr-1" />
                Premium
              </Badge>
            </div>
          )}

          {/* Produktbilder mit Navigation */}
          <div className="relative h-1/2 overflow-hidden rounded-t-lg">
            <Image
              src={product.images[currentImageIndex]}
              alt={product.title}
              fill
              className="object-cover"
              draggable={false}
            />

            {/* Image Navigation */}
            {product.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
                >
                  ←
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
                >
                  →
                </button>

                {/* Image Dots */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
                  {product.images.map((_, index) => (
                    <div
                      key={index}
                      className={`w-2 h-2 rounded-full ${
                        index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}

            {/* Price and Category */}
            <div className="absolute top-4 right-4 flex flex-col space-y-2">
              <Badge variant="secondary" className="bg-white/90 text-gray-900">
                {product.category}
              </Badge>
              <Badge className="bg-green-600 text-white">
                <Euro className="w-3 h-3 mr-1" />
                {formatPrice(product.price)}
              </Badge>
            </div>
          </div>

          {/* Produktinfo */}
          <div className="flex-1 p-4 flex flex-col overflow-y-auto">
            <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
              {product.title}
            </h3>

            <div className="flex items-center text-gray-600 mb-3">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="text-sm">{product.location}</span>
            </div>

            {/* Seller Info */}
            <div className="flex items-center space-x-3 mb-3 p-2 bg-gray-50 rounded-lg">
              <div className="relative w-8 h-8 rounded-full overflow-hidden">
                {product.seller.avatar ? (
                  <Image
                    src={product.seller.avatar}
                    alt={product.seller.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                    <User className="w-4 h-4 text-gray-600" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-1">
                  <span className="text-sm font-medium">{product.seller.name}</span>
                  {product.seller.verified && (
                    <Verified className="w-3 h-3 text-blue-500" />
                  )}
                </div>
                <div className="flex items-center space-x-2 text-xs text-gray-500">
                  <div className="flex items-center">
                    <Star className="w-3 h-3 mr-1 text-yellow-500" />
                    {product.seller.rating} ({product.seller.reviewCount})
                  </div>
                  <span>•</span>
                  <div className="flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    Seit {product.seller.memberSince}
                  </div>
                </div>
              </div>
            </div>

            <p className="text-gray-700 text-sm mb-3 line-clamp-3 flex-1">
              {product.description}
            </p>

            {/* Features */}
            <div className="flex flex-wrap gap-2 mb-3">
              {product.features.slice(0, 4).map((feature, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {feature}
                </Badge>
              ))}
              {product.features.length > 4 && (
                <Badge variant="outline" className="text-xs">
                  +{product.features.length - 4}
                </Badge>
              )}
            </div>

            {/* Documents Section */}
            {product.documents.length > 0 && (
              <div className="mt-auto">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowDocuments(!showDocuments)}
                  className="w-full mb-2"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Dokumente ({product.documents.length})
                </Button>

                {showDocuments && (
                  <div className="space-y-2 max-h-24 overflow-y-auto">
                    {product.documents.map((doc) => (
                      <div key={doc.id} className="flex items-center justify-between p-2 bg-gray-50 rounded text-xs">
                        <div className="flex items-center space-x-2">
                          {getDocumentIcon(doc.type)}
                          <span>{getDocumentTypeLabel(doc.type)}</span>
                          {doc.verified && (
                            <Verified className="w-3 h-3 text-green-500" />
                          )}
                        </div>
                        <Button variant="ghost" size="sm">
                          <Download className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
