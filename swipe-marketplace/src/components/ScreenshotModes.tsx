'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Heart,
  MessageCircle,
  Camera,
  Download,
  Star,
  Verified
} from 'lucide-react';
import Image from 'next/image';

// Screenshot-optimierte Versionen der App-Screens
export function SwipeScreenshotMode() {
  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Clean Header für Screenshots */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4">
        <h1 className="text-xl font-bold text-center">SwipeMarket</h1>
        <p className="text-center text-blue-100 text-sm">
          Immobilien • Fahrzeuge • Wertgegenstände
        </p>
      </div>

      {/* Hero Card für Screenshots */}
      <div className="p-4">
        <Card className="relative overflow-hidden shadow-2xl">
          <div className="relative h-96">
            <Image
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
              alt="Luxuriöse Villa"
              fill
              className="object-cover"
            />

            {/* Overlay mit Produktinfo */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            {/* Price Badge */}
            <div className="absolute top-4 right-4">
              <Badge className="bg-green-500 text-white text-lg px-3 py-2">
                €1.250.000
              </Badge>
            </div>

            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <Badge variant="secondary" className="bg-white/90 text-gray-900">
                🏠 Immobilien
              </Badge>
            </div>

            {/* Product Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h2 className="text-2xl font-bold mb-2">
                Moderne Villa in München
              </h2>
              <p className="text-white/90 mb-3">
                📍 München, Bayern
              </p>
              <div className="flex space-x-2 mb-4">
                <Badge variant="outline" className="border-white text-white">
                  5 Zimmer
                </Badge>
                <Badge variant="outline" className="border-white text-white">
                  250m²
                </Badge>
                <Badge variant="outline" className="border-white text-white">
                  Garten
                </Badge>
              </div>

              {/* Seller Info */}
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">M</span>
                </div>
                <div>
                  <div className="flex items-center space-x-1">
                    <span className="font-medium">Max Mustermann</span>
                    <Verified className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-white/80">
                    <Star className="w-3 h-3 text-yellow-400" />
                    <span>4.9 (127 Bewertungen)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons für Screenshot */}
        <div className="flex justify-center items-center space-x-8 mt-8">
          <div className="text-center">
            <Button
              size="lg"
              variant="outline"
              className="w-16 h-16 rounded-full border-red-200 hover:border-red-300"
            >
              <span className="text-red-500 text-2xl">✕</span>
            </Button>
            <p className="text-xs text-gray-600 mt-2">Überspringen</p>
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600"
            >
              <Heart className="w-8 h-8 text-white" />
            </Button>
            <p className="text-xs text-gray-600 mt-2">Gefällt mir</p>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="text-center mt-6">
          <p className="text-gray-500 text-sm">1 von 247 Angeboten</p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div className="bg-blue-600 h-2 rounded-full w-1/4"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChatScreenshotMode() {
  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Chat Header */}
      <div className="bg-white border-b p-4 flex items-center space-x-3">
        <div className="relative w-10 h-10 rounded-full overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=100&q=80"
            alt="Property"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold">Max Mustermann</h3>
          <p className="text-sm text-gray-600">Moderne Villa in München</p>
        </div>
        <Badge className="bg-green-600">€1.250.000</Badge>
      </div>

      {/* Chat Messages */}
      <div className="p-4 space-y-4 bg-gray-50 min-h-96">
        {/* Seller Message */}
        <div className="flex justify-start">
          <div className="bg-white rounded-lg p-3 max-w-xs shadow-sm">
            <p className="text-sm">
              Hallo! Schön, dass Sie sich für meine Villa interessieren.
              Haben Sie Fragen zur Immobilie?
            </p>
            <p className="text-xs text-gray-500 mt-1">10:30</p>
          </div>
        </div>

        {/* User Message */}
        <div className="flex justify-end">
          <div className="bg-blue-500 text-white rounded-lg p-3 max-w-xs">
            <p className="text-sm">
              Guten Tag! Ja, ich würde gerne einen Besichtigungstermin
              vereinbaren. Wann wäre das möglich?
            </p>
            <p className="text-xs text-blue-100 mt-1">10:35</p>
          </div>
        </div>

        {/* Seller Message with Document */}
        <div className="flex justify-start">
          <div className="bg-white rounded-lg p-3 max-w-xs shadow-sm">
            <p className="text-sm mb-2">
              Gerne! Samstag um 14:00 Uhr? Hier sind zusätzliche Dokumente:
            </p>
            <div className="bg-gray-50 rounded p-2 flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                <span className="text-blue-600 text-xs">📄</span>
              </div>
              <div>
                <p className="text-xs font-medium">Energieausweis.pdf</p>
                <p className="text-xs text-gray-500">245 KB</p>
              </div>
              <Button variant="ghost" size="sm">
                <Download className="w-3 h-3" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-1">10:41</p>
          </div>
        </div>

        {/* User Response */}
        <div className="flex justify-end">
          <div className="bg-blue-500 text-white rounded-lg p-3 max-w-xs">
            <p className="text-sm">
              Perfect! Samstag 14:00 Uhr passt mir. Vielen Dank für die Dokumente!
            </p>
            <p className="text-xs text-blue-100 mt-1">10:45</p>
          </div>
        </div>

        {/* Typing Indicator */}
        <div className="flex justify-start">
          <div className="bg-white rounded-lg p-3 shadow-sm">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Input */}
      <div className="p-4 bg-white border-t">
        <div className="flex items-center space-x-3">
          <div className="flex-1 bg-gray-100 rounded-full px-4 py-2">
            <p className="text-gray-500 text-sm">Nachricht schreiben...</p>
          </div>
          <Button className="rounded-full w-10 h-10">
            <span className="text-white">➤</span>
          </Button>
        </div>
      </div>
    </div>
  );
}

export function MatchesScreenshotMode() {
  const matches = [
    {
      id: 1,
      title: "Moderne Villa in München",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=200&q=80",
      price: "€1.250.000",
      seller: "Max Mustermann",
      lastMessage: "Samstag 14:00 Uhr passt perfekt!",
      unread: 2,
      time: "10:45"
    },
    {
      id: 2,
      title: "BMW X5 M50i",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=200&q=80",
      price: "€75.000",
      seller: "Anna Schmidt",
      lastMessage: "Das Fahrzeug ist noch verfügbar",
      unread: 0,
      time: "Gestern"
    },
    {
      id: 3,
      title: "Rolex Submariner",
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=200&q=80",
      price: "€8.500",
      seller: "Thomas Weber",
      lastMessage: "Alle Papiere sind vorhanden",
      unread: 1,
      time: "Mo"
    }
  ];

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 to-red-500 text-white p-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold flex items-center">
            <Heart className="w-6 h-6 mr-2" />
            Deine Matches
          </h1>
          <Badge className="bg-white/20 text-white">
            {matches.length} aktiv
          </Badge>
        </div>
        <p className="text-pink-100 text-sm mt-1">
          Chatte mit interessierten Käufern
        </p>
      </div>

      {/* Stats */}
      <div className="bg-white p-4 border-b">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">127</div>
            <div className="text-xs text-gray-600">Likes erhalten</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">23</div>
            <div className="text-xs text-gray-600">Matches</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">89%</div>
            <div className="text-xs text-gray-600">Antwortrate</div>
          </div>
        </div>
      </div>

      {/* Matches List */}
      <div className="p-4 space-y-4">
        {matches.map((match) => (
          <Card key={match.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                  <Image
                    src={match.image}
                    alt={match.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-semibold text-gray-900 truncate">
                      {match.title}
                    </h3>
                    <div className="flex items-center space-x-2 ml-2">
                      {match.unread > 0 && (
                        <Badge variant="destructive" className="text-xs">
                          {match.unread}
                        </Badge>
                      )}
                      <span className="text-xs text-gray-500">{match.time}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-green-600">{match.price}</span>
                    <span className="text-sm text-gray-600">{match.seller}</span>
                  </div>

                  <p className="text-sm text-gray-600 truncate">
                    {match.lastMessage}
                  </p>
                </div>

                <Button size="sm">
                  <MessageCircle className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* CTA Button */}
      <div className="p-4">
        <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-500">
          Mehr Matches finden
        </Button>
      </div>
    </div>
  );
}

// Utility für Screenshot-Modus
export function useScreenshotMode() {
  const [screenshotMode, setScreenshotMode] = useState(false);

  const toggleScreenshotMode = () => {
    setScreenshotMode(!screenshotMode);
    // Hide/show dev tools, clean up UI for screenshots
    if (!screenshotMode) {
      document.body.classList.add('screenshot-mode');
    } else {
      document.body.classList.remove('screenshot-mode');
    }
  };

  return { screenshotMode, toggleScreenshotMode };
}
