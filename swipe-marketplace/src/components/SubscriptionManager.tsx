'use client';

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Crown,
  Check,
  Star,
  TrendingUp,
  MessageCircle,
  Image as ImageIcon,
  Shield,
  Zap,
  Users,
  BarChart3,
  X
} from "lucide-react";

interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  popular?: boolean;
  features: string[];
  limits: {
    listings: number | 'unlimited';
    images: number;
    documents: number;
    premium_placement: boolean;
    analytics: boolean;
    priority_support: boolean;
    verification_badge: boolean;
  };
}

const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 0,
    interval: 'month',
    features: [
      '5 Inserate pro Monat',
      '3 Bilder pro Inserat',
      'Basis-Support',
      'Standard-Sichtbarkeit'
    ],
    limits: {
      listings: 5,
      images: 3,
      documents: 2,
      premium_placement: false,
      analytics: false,
      priority_support: false,
      verification_badge: false
    }
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 19.99,
    interval: 'month',
    popular: true,
    features: [
      'Unbegrenzte Inserate',
      '10 Bilder pro Inserat',
      'Bevorzugte Anzeige',
      'Basis-Analytics',
      'Priority-Support',
      'Verifizierter Badge'
    ],
    limits: {
      listings: 'unlimited',
      images: 10,
      documents: 10,
      premium_placement: true,
      analytics: true,
      priority_support: true,
      verification_badge: true
    }
  },
  {
    id: 'business',
    name: 'Business',
    price: 49.99,
    interval: 'month',
    features: [
      'Alles aus Premium',
      'Unbegrenzte Bilder',
      'Erweiterte Analytics',
      'API-Zugang',
      'Dedicated Support',
      'Bulk-Upload',
      'Custom Branding'
    ],
    limits: {
      listings: 'unlimited',
      images: 50,
      documents: 50,
      premium_placement: true,
      analytics: true,
      priority_support: true,
      verification_badge: true
    }
  }
];

interface CurrentSubscription {
  planId: string;
  status: 'active' | 'cancelled' | 'expired';
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
}

interface SubscriptionManagerProps {
  currentSubscription?: CurrentSubscription;
  onSubscribe: (planId: string) => void;
  onCancel: () => void;
}

export function SubscriptionManager({
  currentSubscription,
  onSubscribe,
  onCancel
}: SubscriptionManagerProps) {
  const [selectedInterval, setSelectedInterval] = useState<'month' | 'year'>('month');

  const currentPlan = currentSubscription
    ? subscriptionPlans.find(plan => plan.id === currentSubscription.planId)
    : subscriptionPlans[0]; // Default to basic

  const formatPrice = (price: number, interval: string) => {
    if (price === 0) return 'Kostenlos';
    return `€${price.toFixed(2)}/${interval === 'month' ? 'Monat' : 'Jahr'}`;
  };

  const getFeatureIcon = (feature: string) => {
    if (feature.includes('Inserat')) return <TrendingUp className="w-4 h-4" />;
    if (feature.includes('Bild')) return <ImageIcon className="w-4 h-4" />;
    if (feature.includes('Support')) return <MessageCircle className="w-4 h-4" />;
    if (feature.includes('Analytics')) return <BarChart3 className="w-4 h-4" />;
    if (feature.includes('Badge')) return <Shield className="w-4 h-4" />;
    if (feature.includes('Anzeige')) return <Star className="w-4 h-4" />;
    return <Check className="w-4 h-4" />;
  };

  const isCurrentPlan = (planId: string) => {
    return currentSubscription?.planId === planId && currentSubscription?.status === 'active';
  };

  const canUpgrade = (planId: string) => {
    if (!currentSubscription) return planId !== 'basic';
    const currentIndex = subscriptionPlans.findIndex(p => p.id === currentSubscription.planId);
    const targetIndex = subscriptionPlans.findIndex(p => p.id === planId);
    return targetIndex > currentIndex;
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Current Plan Status */}
      {currentSubscription && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Crown className="w-5 h-5 mr-2 text-yellow-500" />
              Aktuelle Mitgliedschaft
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">{currentPlan?.name}</h3>
                <p className="text-gray-600">
                  {currentSubscription.status === 'active'
                    ? `Aktiv bis ${new Date(currentSubscription.currentPeriodEnd).toLocaleDateString('de-DE')}`
                    : 'Abgelaufen'
                  }
                </p>
                {currentSubscription.cancelAtPeriodEnd && (
                  <Badge variant="destructive" className="mt-2">
                    Läuft am Periodenende aus
                  </Badge>
                )}
              </div>

              {currentSubscription.status === 'active' && !currentSubscription.cancelAtPeriodEnd && (
                <Button variant="outline" onClick={onCancel}>
                  Kündigen
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Plan Selection */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Wähle deinen Plan
        </h1>
        <p className="text-gray-600 mb-6">
          Erweitere deine Reichweite mit Premium-Features
        </p>

        {/* Interval Toggle */}
        <div className="inline-flex rounded-lg border p-1 bg-gray-50">
          <button
            onClick={() => setSelectedInterval('month')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              selectedInterval === 'month'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Monatlich
          </button>
          <button
            onClick={() => setSelectedInterval('year')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              selectedInterval === 'year'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Jährlich
            <Badge className="ml-2 bg-green-100 text-green-800">-20%</Badge>
          </button>
        </div>
      </div>

      {/* Pricing Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {subscriptionPlans.map((plan) => {
          const yearlyPrice = plan.price * 12 * 0.8; // 20% discount for yearly
          const displayPrice = selectedInterval === 'year' ? yearlyPrice : plan.price;

          return (
            <Card
              key={plan.id}
              className={`relative ${
                plan.popular ? 'ring-2 ring-blue-500 scale-105' : ''
              } ${isCurrentPlan(plan.id) ? 'ring-2 ring-green-500' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-blue-500 text-white">
                    <Star className="w-3 h-3 mr-1" />
                    Beliebt
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-3xl font-bold">
                    {displayPrice === 0 ? 'Kostenlos' : `€${displayPrice.toFixed(2)}`}
                  </span>
                  {displayPrice > 0 && (
                    <span className="text-gray-600">
                      /{selectedInterval === 'month' ? 'Monat' : 'Jahr'}
                    </span>
                  )}
                </div>
                {selectedInterval === 'year' && plan.price > 0 && (
                  <p className="text-sm text-green-600">
                    Spare €{(plan.price * 12 * 0.2).toFixed(2)} pro Jahr
                  </p>
                )}
              </CardHeader>

              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <div className="flex-shrink-0 text-green-500">
                        {getFeatureIcon(feature)}
                      </div>
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className="w-full"
                  variant={isCurrentPlan(plan.id) ? "outline" : plan.popular ? "default" : "outline"}
                  disabled={isCurrentPlan(plan.id)}
                  onClick={() => onSubscribe(plan.id)}
                >
                  {isCurrentPlan(plan.id)
                    ? 'Aktueller Plan'
                    : canUpgrade(plan.id)
                      ? 'Upgraden'
                      : 'Auswählen'
                  }
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Features Comparison */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-center mb-8">Feature-Vergleich</h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-4 px-6">Features</th>
                {subscriptionPlans.map(plan => (
                  <th key={plan.id} className="text-center py-4 px-6">
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-4 px-6 font-medium">Inserate pro Monat</td>
                {subscriptionPlans.map(plan => (
                  <td key={plan.id} className="text-center py-4 px-6">
                    {plan.limits.listings === 'unlimited' ? '∞' : plan.limits.listings}
                  </td>
                ))}
              </tr>
              <tr className="border-b">
                <td className="py-4 px-6 font-medium">Bilder pro Inserat</td>
                {subscriptionPlans.map(plan => (
                  <td key={plan.id} className="text-center py-4 px-6">
                    {plan.limits.images}
                  </td>
                ))}
              </tr>
              <tr className="border-b">
                <td className="py-4 px-6 font-medium">Bevorzugte Anzeige</td>
                {subscriptionPlans.map(plan => (
                  <td key={plan.id} className="text-center py-4 px-6">
                    {plan.limits.premium_placement ? (
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-gray-300 mx-auto" />
                    )}
                  </td>
                ))}
              </tr>
              <tr className="border-b">
                <td className="py-4 px-6 font-medium">Analytics</td>
                {subscriptionPlans.map(plan => (
                  <td key={plan.id} className="text-center py-4 px-6">
                    {plan.limits.analytics ? (
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-gray-300 mx-auto" />
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-4 px-6 font-medium">Verifizierter Badge</td>
                {subscriptionPlans.map(plan => (
                  <td key={plan.id} className="text-center py-4 px-6">
                    {plan.limits.verification_badge ? (
                      <Check className="w-5 h-5 text-green-500 mx-auto" />
                    ) : (
                      <X className="w-5 h-5 text-gray-300 mx-auto" />
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
