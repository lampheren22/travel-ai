"use client";
import {
  APIProvider,
  Map,
  AdvancedMarker,
  InfoWindow,
  Pin,
} from "@vis.gl/react-google-maps";
import { useState } from "react";

interface MapActivity {
  id: string;
  title: string;
  type: string;
  icon: string;
  lat: number;
  lng: number;
  day: number;
  time: string;
  cost: number;
}

interface ItineraryMapProps {
  activities: MapActivity[];
  center?: { lat: number; lng: number };
}

const typeColors: Record<string, string> = {
  accommodation: "#3b82f6",
  food: "#f97316",
  attraction: "#8b5cf6",
  transportation: "#6b7280",
  experience: "#ec4899",
  shopping: "#10b981",
};

const dayColors = [
  "#0f4c81", "#1a7fd4", "#f5a623", "#10b981", "#8b5cf6",
  "#ec4899", "#f97316", "#06b6d4", "#84cc16", "#e11d48",
];

export function ItineraryMap({ activities, center }: ItineraryMapProps) {
  const [selectedPin, setSelectedPin] = useState<MapActivity | null>(null);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey) {
    return (
      <div className="w-full h-64 rounded-2xl bg-[var(--muted)] flex flex-col items-center justify-center gap-2">
        <div className="text-3xl">🗺️</div>
        <p className="text-sm text-[var(--muted-foreground)] text-center px-4">
          Add <code className="text-xs bg-[var(--card)] px-1 py-0.5 rounded">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> to enable interactive maps
        </p>
      </div>
    );
  }

  const mapCenter = center ?? (activities[0]
    ? { lat: activities[0].lat, lng: activities[0].lng }
    : { lat: 35.6762, lng: 139.6503 }
  );

  return (
    <APIProvider apiKey={apiKey}>
      <div className="w-full h-64 rounded-2xl overflow-hidden border border-[var(--border)]">
        <Map
          defaultCenter={mapCenter}
          defaultZoom={12}
          mapId="travelai-itinerary"
          disableDefaultUI={false}
          gestureHandling="greedy"
        >
          {activities.map((activity) => (
            <AdvancedMarker
              key={activity.id}
              position={{ lat: activity.lat, lng: activity.lng }}
              onClick={() => setSelectedPin(activity)}
            >
              <Pin
                background={dayColors[(activity.day - 1) % dayColors.length]}
                borderColor="white"
                glyphColor="white"
                scale={0.9}
              />
            </AdvancedMarker>
          ))}

          {selectedPin && (
            <InfoWindow
              position={{ lat: selectedPin.lat, lng: selectedPin.lng }}
              onCloseClick={() => setSelectedPin(null)}
            >
              <div className="p-1 min-w-[160px]">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-base">{selectedPin.icon}</span>
                  <span className="font-semibold text-sm">{selectedPin.title}</span>
                </div>
                <p className="text-xs text-gray-500">Day {selectedPin.day} · {selectedPin.time}</p>
                <p className="text-xs font-medium mt-1">
                  {selectedPin.cost === 0 ? "Free" : `$${selectedPin.cost}`}
                </p>
              </div>
            </InfoWindow>
          )}
        </Map>
      </div>
    </APIProvider>
  );
}
