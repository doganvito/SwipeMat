'use client';

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MessageCircle, Heart, Clock, User } from "lucide-react";
import Image from "next/image";

interface Match {
  id: string;
  productId: string;
  productTitle: string;
  productImage: string;
  productPrice: number;
  sellerName: string;
  sellerAvatar?: string;
  matchedAt: string;
  lastMessage?: string;
  unreadCount: number;
  status: 'active' | 'archived';
}

// Mock-Daten für Matches
const mockMatches: Match[] = [
  {
    id: "1",
    productId: "1",
    productTitle: "Moderne Villa in München",
    productImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80",
    productPrice: 1250000,
    sellerName: "Max Mustermann",
    matchedAt: "2024-01-15T10:30:00Z",
    lastMessage: "Guten Tag! Ich würde gerne einen Besichtigungstermin vereinbaren.",
    unreadCount: 2,
    status: 'active'
  },
  {
    id: "2",
    productId: "2",
    productTitle: "BMW X5 M50i",
    productImage: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=400&q=80",
    productPrice: 75000,
    sellerName: "Anna Schmidt",
    matchedAt: "2024-01-14T14:20:00Z",
    lastMessage: "Das Fahrzeug ist noch verfügbar. Wann könnten Sie vorbeikommen?",
    unreadCount: 0,
    status: 'active'
  },
  {
    id: "3",
    productId: "3",
    productTitle: "Rolex Submariner",
    productImage: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80",
    productPrice: 8500,
    sellerName: "Thomas Weber",
    matchedAt: "2024-01-13T09:15:00Z",
    lastMessage: "Alle Papiere sind vorhanden. Box und Garantie auch.",
    unreadCount: 1,
    status: 'active'
  }
];

interface MatchesInterfaceProps {
  onOpenChat: (match: Match) => void;
}

export function MatchesInterface({ onOpenChat }: MatchesInterfaceProps) {
  const [matches] = useState<Match[]>(mockMatches);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filteredMatches = matches.filter(match => {
    if (filter === 'unread') return match.unreadCount > 0;
    return true;
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
    } else if (diffInHours < 168) { // 7 Tage
      return date.toLocaleDateString('de-DE', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' });
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center">
          <Heart className="w-6 h-6 mr-2 text-red-500" />
          Deine Matches
        </h1>

        <div className="flex space-x-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            Alle ({matches.length})
          </Button>
          <Button
            variant={filter === 'unread' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('unread')}
          >
            Ungelesen ({matches.filter(m => m.unreadCount > 0).length})
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredMatches.length === 0 ? (
          <Card className="p-8 text-center">
            <div className="text-gray-500">
              <Heart className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <h3 className="text-lg font-semibold mb-2">Noch keine Matches</h3>
              <p>Swipe weiter, um interessante Angebote zu finden!</p>
            </div>
          </Card>
        ) : (
          filteredMatches.map((match) => (
            <Card key={match.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  {/* Produktbild */}
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={match.productImage}
                      alt={match.productTitle}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Produktinfo */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 truncate">
                        {match.productTitle}
                      </h3>
                      <div className="flex items-center space-x-2 ml-4">
                        {match.unreadCount > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {match.unreadCount}
                          </Badge>
                        )}
                        <span className="text-sm text-gray-500 flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {formatDate(match.matchedAt)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <span className="text-lg font-bold text-green-600">
                        {formatPrice(match.productPrice)}
                      </span>
                      <div className="flex items-center text-gray-600">
                        <User className="w-4 h-4 mr-1" />
                        <span className="text-sm">{match.sellerName}</span>
                      </div>
                    </div>

                    {match.lastMessage && (
                      <p className="text-sm text-gray-600 truncate mb-3">
                        {match.lastMessage}
                      </p>
                    )}
                  </div>

                  {/* Chat Button */}
                  <Button
                    onClick={() => onOpenChat(match)}
                    className="flex items-center space-x-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
