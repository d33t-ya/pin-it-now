
import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Clock, ExternalLink } from "lucide-react";
import { format, parseISO, differenceInHours } from "date-fns";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

const categoryColors = {
  pet_friendly: "#10b981",
  music: "#8b5cf6",
  food: "#f59e0b",
  garage_sale: "#ec4899",
  religious: "#3b82f6",
  sports: "#ef4444",
  arts: "#6366f1",
  community: "#14b8a6",
  other: "#6b7280"
};

const categoryEmojis = {
  pet_friendly: "🐾",
  music: "🎶",
  food: "🍔",
  garage_sale: "🛍️",
  religious: "🙏",
  sports: "⚽",
  arts: "🎨",
  community: "🤝",
  other: "📌"
};

function formatTime(time24) {
  if (!time24) return "";
  const [hours, minutes] = time24.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${hour12}:${minutes} ${ampm}`;
}

function createCustomIcon(category, isCloseSoon) {
  const color = categoryColors[category] || "#6b7280";
  const emoji = categoryEmojis[category] || "📌";
  
  const opacity = isCloseSoon ? 1 : 0.7;
  
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        position: relative;
        width: 40px;
        height: 40px;
        transform: translate(-50%, -100%);
      ">
        <div style="
          position: absolute;
          width: 40px;
          height: 40px;
          background: ${color};
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          border: 3px solid white;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
          opacity: ${opacity};
          animation: ${isCloseSoon ? 'pulse 2s infinite' : 'none'};
        "></div>
        <div style="
          position: absolute;
          top: 8px;
          left: 8px;
          font-size: 18px;
          z-index: 10;
        ">${emoji}</div>
      </div>
      <style>
        @keyframes pulse {
          0%, 100% { transform: rotate(-45deg) scale(1); }
          50% { transform: rotate(-45deg) scale(1.1); }
        }
      </style>
    `,
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40]
  });
}

function MapUpdater({ events }) {
  const map = useMap();
  
  useEffect(() => {
    if (events.length > 0) {
      const bounds = events
        .filter(e => e.latitude && e.longitude)
        .map(e => [e.latitude, e.longitude]);
      
      if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    }
  }, [events, map]);
  
  return null;
}

export default function InteractiveMap({ events }) {
  const [selectedEvent, setSelectedEvent] = useState(null);
  
  const getTimeUntil = (date, time) => {
    try {
      const eventDate = new Date(`${date}T${time}`);
      const now = new Date();
      const hours = differenceInHours(eventDate, now);
      
      if (hours < 0) return { text: "Started", isClose: false };
      if (hours < 2) return { text: "Starting soon!", isClose: true };
      if (hours < 24) return { text: `In ${hours}h`, isClose: true };
      return { text: `In ${Math.floor(hours / 24)}d`, isClose: false };
    } catch {
      return { text: "Soon", isClose: false };
    }
  };

  const defaultCenter = [47.8, -122.2];

  return (
    <div className="relative w-full h-[600px] rounded-3xl overflow-hidden clay-card">
      <MapContainer
        center={defaultCenter}
        zoom={11}
        style={{ height: '100%', width: '100%', borderRadius: '24px' }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapUpdater events={events} />
        
        {events.map((event) => {
          if (!event.latitude || !event.longitude) return null;
          
          const timeInfo = getTimeUntil(event.date, event.time);
          
          return (
            <Marker
              key={event.id}
              position={[event.latitude, event.longitude]}
              icon={createCustomIcon(event.category, timeInfo.isClose)}
              eventHandlers={{
                click: () => setSelectedEvent(event)
              }}
            >
              <Popup className="custom-popup" maxWidth={300}>
                <div className="p-2">
                  {event.image_url && (
                    <img 
                      src={event.image_url} 
                      alt={event.title}
                      className="w-full h-32 object-cover rounded-lg mb-2"
                    />
                  )}
                  
                  <h3 className="font-bold text-lg mb-2">{event.title}</h3>
                  
                  <div className="space-y-1 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{format(parseISO(event.date), "MMM d, yyyy")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{formatTime(event.time)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location_name}</span>
                    </div>
                  </div>
                  
                  <Badge className={`bg-gradient-to-r from-purple-400 to-pink-400 text-white border-none mb-2`}>
                    {categoryEmojis[event.category]} {event.category.replace(/_/g, ' ')}
                  </Badge>
                  
                  <div className="flex gap-2 text-xs text-gray-500 mb-2">
                    <span>👍 {event.interested_count || 0}</span>
                    <span>🔥 {event.cool_count || 0}</span>
                  </div>
                  
                  {event.description && (
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {event.description}
                    </p>
                  )}
                  
                  <Button 
                    className="w-full clay-button text-white rounded-2xl text-sm"
                    size="sm"
                  >
                    View Details
                    <ExternalLink className="w-3 h-3 ml-2" />
                  </Button>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
      
      <style jsx global>{`
        .leaflet-popup-content-wrapper {
          border-radius: 16px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        }
        .leaflet-popup-content {
          margin: 0;
          padding: 0;
        }
        .custom-marker {
          background: none;
          border: none;
        }
      `}</style>
    </div>
  );
}
