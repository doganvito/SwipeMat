'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Home, Car, Gem } from "lucide-react";

export type Category = 'immobilien' | 'fahrzeuge' | 'wertgegenstaende';

const categories = [
  {
    id: 'immobilien' as Category,
    name: 'Immobilien',
    icon: Home,
    description: 'Häuser, Wohnungen & Grundstücke',
    color: 'bg-blue-500',
  },
  {
    id: 'fahrzeuge' as Category,
    name: 'Fahrzeuge',
    icon: Car,
    description: 'Autos, Motorräder & mehr',
    color: 'bg-green-500',
  },
  {
    id: 'wertgegenstaende' as Category,
    name: 'Wertgegenstände',
    icon: Gem,
    description: 'Schmuck, Kunst & Sammlerobjekte',
    color: 'bg-purple-500',
  },
];

interface CategorySelectorProps {
  onCategoryChange?: (category: Category) => void;
}

export function CategorySelector({ onCategoryChange }: CategorySelectorProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category>('immobilien');

  const handleCategorySelect = (category: Category) => {
    setSelectedCategory(category);
    onCategoryChange?.(category);
  };

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold text-gray-900 mb-4 text-center">
        Wähle eine Kategorie
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;

          return (
            <Card
              key={category.id}
              className={`p-6 cursor-pointer transition-all duration-200 hover:shadow-lg ${
                isSelected
                  ? 'ring-2 ring-offset-2 ring-blue-500 shadow-lg'
                  : 'hover:shadow-md'
              }`}
              onClick={() => handleCategorySelect(category.id)}
            >
              <div className="text-center">
                <div
                  className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600">
                  {category.description}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
