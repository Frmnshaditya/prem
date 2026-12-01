import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ExternalLink, Layers } from 'lucide-react';

interface EventMapProps {
  venue: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  mapsUrl: string;
}

type MapLayerMode = 'street' | 'satellite';

export const EventMap: React.FC<EventMapProps> = ({
  venue,
  address,
  coordinates,
  mapsUrl,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const streetLayerRef = useRef<L.TileLayer | null>(null);
  const satelliteLayerRef = useRef<L.TileLayer | null>(null);

  const [layerMode, setLayerMode] = useState<MapLayerMode>('street');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const map = L.map(el, {
      center: [coordinates.lat, coordinates.lng],
      zoom: 16,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    const streetLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap',
    });

    const satelliteLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 19,
        attribution: '&copy; Esri',
      }
    );

    streetLayer.addTo(map);

    const pinIcon = L.divIcon({
      className: 'leaflet-custom-wedding-pin',
      html: `<svg width="32" height="42" viewBox="0 0 32 42" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;filter:drop-shadow(0 3px 5px rgba(0,0,0,0.38));">
        <path d="M16 1C7.716 1 1 7.716 1 16C1 26.8 16 40.5 16 40.5C16 40.5 31 26.8 31 16C31 7.716 24.284 1 16 1Z" fill="#EA4335" stroke="#B31412" stroke-width="1.6"/>
        <circle cx="16" cy="15.5" r="5.5" fill="#7A0B09"/>
      </svg>`,
      iconSize: [32, 42],
      iconAnchor: [16, 41],
      popupAnchor: [0, -38],
    });

    const marker = L.marker([coordinates.lat, coordinates.lng], { icon: pinIcon }).addTo(map);
    marker.bindPopup(
      `<div style="font-family:Poppins,sans-serif;font-size:12px;line-height:1.4;max-width:210px;">
        <strong style="color:#472A1C;display:block;margin-bottom:2px;">${venue}</strong>
        <span style="color:#3C322C;">${address}</span>
      </div>`
    );

    mapRef.current = map;
    streetLayerRef.current = streetLayer;
    satelliteLayerRef.current = satelliteLayer;

    const resizeTimer = window.setTimeout(() => {
      map.invalidateSize();
    }, 300);

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            map.invalidateSize();
          })
        : null;
    observer?.observe(el);

    return () => {
      window.clearTimeout(resizeTimer);
      observer?.disconnect();
      map.remove();
      mapRef.current = null;
      streetLayerRef.current = null;
      satelliteLayerRef.current = null;
    };
  }, [coordinates.lat, coordinates.lng, venue, address]);

  useEffect(() => {
    const map = mapRef.current;
    const street = streetLayerRef.current;
    const satellite = satelliteLayerRef.current;
    if (!map || !street || !satellite) return;

    if (layerMode === 'street') {
      if (map.hasLayer(satellite)) map.removeLayer(satellite);
      if (!map.hasLayer(street)) street.addTo(map);
    } else {
      if (map.hasLayer(street)) map.removeLayer(street);
      if (!map.hasLayer(satellite)) satellite.addTo(map);
    }
  }, [layerMode]);

  return (
    <div className="relative w-full h-[270px] sm:h-[290px] bg-[#E8E2D4] border border-[#D7BB83]/50 overflow-hidden shadow-inner">
      <div ref={containerRef} className="w-full h-full z-0" />

      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-2.5 left-2.5 z-[400] inline-flex items-center gap-1.5 bg-[#FFFFFF] hover:bg-[#F8F9FA] text-[#1A73E8] font-poppins text-[12px] font-medium px-3 py-1.5 rounded-[3px] shadow-[0_1px_4px_rgba(0,0,0,0.28)] transition-colors"
      >
        <span>Buka di Maps</span>
        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
      </a>

      <button
        type="button"
        onClick={() => setLayerMode((prev) => (prev === 'street' ? 'satellite' : 'street'))}
        aria-label={layerMode === 'street' ? 'Ubah ke tampilan satelit' : 'Ubah ke tampilan peta jalan'}
        className="absolute bottom-2.5 left-2.5 z-[400] inline-flex items-center gap-1.5 bg-[#FFFFFF] hover:bg-[#F8F9FA] text-[#1F1A17] font-poppins text-[11px] font-medium px-2.5 py-1.5 rounded-[3px] shadow-[0_1px_4px_rgba(0,0,0,0.28)] transition-colors cursor-pointer"
      >
        <Layers className="w-3.5 h-3.5 text-[#5C4324] shrink-0" />
        <span>{layerMode === 'street' ? 'Satelit' : 'Peta'}</span>
      </button>
    </div>
  );
};
