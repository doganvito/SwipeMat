import { SwipeInterface } from "@/components/SwipeInterface";
import { CategorySelector } from "@/components/CategorySelector";
import { Navigation } from "@/components/Navigation";
import { MatchesInterface } from "@/components/MatchesInterface";
import { DocumentUpload } from "@/components/DocumentUpload";
import { SubscriptionManager } from "@/components/SubscriptionManager";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            SwipeMarket
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Entdecke Immobilien, Fahrzeuge und Wertgegenstände durch einfaches Swipen.
            Like was dir gefällt, matche mit Verkäufern und chatte direkt.
          </p>
          <div className="flex justify-center space-x-4 mt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">1.2K+</div>
              <div className="text-sm text-gray-600">Aktive Angebote</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">450+</div>
              <div className="text-sm text-gray-600">Verifizierte Verkäufer</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">89%</div>
              <div className="text-sm text-gray-600">Erfolgreiche Matches</div>
            </div>
          </div>
        </div>

        <CategorySelector />
        <SwipeInterface />

        {/* Feature Highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              📄
            </div>
            <h3 className="text-lg font-semibold mb-2">Vollständige Dokumentation</h3>
            <p className="text-gray-600 text-sm">
              Verkäufer können Mietverträge, Fahrzeugscheine und Gutachten hochladen für maximale Transparenz.
            </p>
          </div>

          <div className="text-center p-6 bg-white rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              💬
            </div>
            <h3 className="text-lg font-semibold mb-2">Direkter Chat</h3>
            <p className="text-gray-600 text-sm">
              Nach einem Match könnt ihr direkt miteinander chatten und Besichtigungstermine vereinbaren.
            </p>
          </div>

          <div className="text-center p-6 bg-white rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              👑
            </div>
            <h3 className="text-lg font-semibold mb-2">Premium Features</h3>
            <p className="text-gray-600 text-sm">
              Erweitere deine Reichweite mit unbegrenzten Inseraten und bevorzugter Anzeige.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
