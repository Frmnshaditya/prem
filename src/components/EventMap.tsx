import React, { useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  Map as GoogleMap,
  Pin,
  RenderingType,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';

interface EventMapProps {
  mapInstanceId: string;
  venue: string;
  address: string;
  fallbackMapsUrl: string;
}

interface LatLngCoords {
  lat: number;
  lng: number;
}

interface ResolvedPlaceCacheEntry {
  coords: LatLngCoords;
  googleMapsURI?: string;
}

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
const resolvedPlaceCache: Record<string, ResolvedPlaceCacheEntry> = {};

const EventMapInner: React.FC<EventMapProps & { apiKey: string }> = ({
  apiKey,
  mapInstanceId,
  venue,
  address,
  fallbackMapsUrl,
}) => {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');

  const cacheKey = `${venue}|${address}`;
  const cachedEntry = resolvedPlaceCache[cacheKey];

  const [coords, setCoords] = useState<LatLngCoords | null>(
    cachedEntry ? cachedEntry.coords : null
  );
  const [resolvedMapsUri, setResolvedMapsUri] = useState<string>(
    cachedEntry?.googleMapsURI || fallbackMapsUrl
  );
  const [useEmbedFallback, setUseEmbedFallback] = useState<boolean>(false);
  const [isSearching, setIsSearching] = useState<boolean>(!cachedEntry);

  useEffect(() => {
    if (
      apiStatus === APILoadingStatus.FAILED ||
      apiStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      setUseEmbedFallback(true);
      setIsSearching(false);
    }
  }, [apiStatus]);

  useEffect(() => {
    const onQuotaOrAuthFailure = () => {
      setUseEmbedFallback(true);
      setIsSearching(false);
    };
    window.addEventListener('gmp-quota-exceeded', onQuotaOrAuthFailure);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', onQuotaOrAuthFailure);
    };
  }, []);

  useEffect(() => {
    if (resolvedPlaceCache[cacheKey]) {
      setCoords(resolvedPlaceCache[cacheKey].coords);
      if (resolvedPlaceCache[cacheKey].googleMapsURI) {
        setResolvedMapsUri(resolvedPlaceCache[cacheKey].googleMapsURI);
      }
      setIsSearching(false);
      return;
    }

    if (!placesLib?.Place) return;

    let cancelled = false;

    const resolveVenue = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: `${venue}, ${address}`,
          fields: ['displayName', 'location', 'googleMapsURI'],
          maxResultCount: 1,
          language: 'id',
          region: 'id',
        });

        let targetPlace = places?.[0];

        if (!targetPlace?.location) {
          const fallbackSearch = await placesLib.Place.searchByText({
            textQuery: address,
            fields: ['displayName', 'location', 'googleMapsURI'],
            maxResultCount: 1,
            language: 'id',
            region: 'id',
          });
          targetPlace = fallbackSearch.places?.[0];
        }

        if (cancelled) return;

        const loc = targetPlace?.location;
        if (loc) {
          const lat =
            typeof loc.lat === 'function'
              ? loc.lat()
              : Number((loc as unknown as { lat?: number }).lat);
          const lng =
            typeof loc.lng === 'function'
              ? loc.lng()
              : Number((loc as unknown as { lng?: number }).lng);

          if (Number.isFinite(lat) && Number.isFinite(lng)) {
            const nextCoords = { lat, lng };
            const nextUri = targetPlace?.googleMapsURI || undefined;
            resolvedPlaceCache[cacheKey] = {
              coords: nextCoords,
              googleMapsURI: nextUri,
            };
            setCoords(nextCoords);
            if (nextUri) {
              setResolvedMapsUri(nextUri);
            }
            setIsSearching(false);
            return;
          }
        }

        setUseEmbedFallback(true);
        setIsSearching(false);
      } catch (err) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429') ||
          msg.toLowerCase().includes('quota')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setUseEmbedFallback(true);
        setIsSearching(false);
      }
    };

    void resolveVenue();

    return () => {
      cancelled = true;
    };
  }, [placesLib, venue, address, cacheKey]);

  const embedSrc = `https://www.google.com/maps/embed/v1/place?key=${encodeURIComponent(
    apiKey
  )}&q=${encodeURIComponent(`${venue}, ${address}`)}&zoom=16&language=id&region=ID&solution_id=gmp_mcp_codeassist_v1_aistudio`;

  if (useEmbedFallback) {
    return (
      <iframe
        title={`Peta Lokasi ${venue}`}
        src={embedSrc}
        className="w-full h-full border-0"
        style={{ border: 0 }}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    );
  }

  if (coords) {
    return (
      <>
        <GoogleMap
          id={mapInstanceId}
          mapId="DEMO_MAP_ID"
          renderingType={RenderingType.RASTER}
          mapTypeId="roadmap"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          defaultCenter={coords}
          defaultZoom={16}
          gestureHandling="cooperative"
          mapTypeControl={true}
          streetViewControl={false}
          fullscreenControl={false}
          zoomControl={true}
          className="w-full h-full"
          style={{ width: '100%', height: '100%', position: 'relative' }}
        >
          <AdvancedMarker position={coords} title={venue}>
            <Pin
              background="#EA4335"
              borderColor="#B31412"
              glyphColor="#7A0B09"
              scale={1.15}
            />
          </AdvancedMarker>
        </GoogleMap>

        <a
          href={resolvedMapsUri}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1.5 bg-[#FFFFFF] hover:bg-[#F8F9FA] text-[#1A73E8] font-poppins text-[12px] font-medium px-3 py-1.5 rounded-[3px] shadow-[0_1px_4px_rgba(0,0,0,0.28)] transition-colors"
        >
          <span>Buka di Maps</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </a>
      </>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#5C4324]/75">
      {isSearching ? (
        <>
          <span className="w-5 h-5 rounded-full border-2 border-[#C5A467] border-t-transparent animate-spin" />
          <span className="font-poppins text-[11.5px]">Memuat Google Maps...</span>
        </>
      ) : (
        <span className="font-poppins text-[11.5px]">Memuat peta...</span>
      )}
    </div>
  );
};

export const EventMap: React.FC<EventMapProps> = (props) => {
  return (
    <div className="relative w-full h-[270px] sm:h-[290px] bg-[#E8E2D4] border border-[#D7BB83]/50 overflow-hidden shadow-inner">
      {MAPS_API_KEY ? (
        <EventMapInner {...props} apiKey={MAPS_API_KEY} />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center text-[#5C4324]">
          <MapPin className="w-7 h-7 text-[#C5A467] mb-2" />
          <p className="font-poppins text-[12px] leading-relaxed">
            Peta lokasi belum dikonfigurasi. Klik tombol di bawah untuk membuka Google Maps.
          </p>
        </div>
      )}
    </div>
  );
};
