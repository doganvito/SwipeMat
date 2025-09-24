'use client';

import { Button } from "@/components/ui/button";
import { Heart, X } from "lucide-react";

interface ActionButtonsProps {
  onLike: () => void;
  onPass: () => void;
  disabled?: boolean;
}

export function ActionButtons({ onLike, onPass, disabled }: ActionButtonsProps) {
  return (
    <div className="flex justify-center items-center space-x-8">
      <Button
        size="lg"
        variant="outline"
        className="w-16 h-16 rounded-full border-red-200 hover:border-red-300 hover:bg-red-50"
        onClick={onPass}
        disabled={disabled}
      >
        <X className="w-7 h-7 text-red-500" />
      </Button>

      <Button
        size="lg"
        className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600"
        onClick={onLike}
        disabled={disabled}
      >
        <Heart className="w-7 h-7 text-white" />
      </Button>
    </div>
  );
}
