'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { MapPin } from 'lucide-react';
import {
  emitMapsQuotaExceeded,
  isMapsQuotaError,
} from '@/components/maps/MapsQuotaGuard';

interface ResolvedTown {
  town: string;
  label: string;
  position: google.maps.LatLngLiteral;
  placeId: string;
}

interface ServiceAreaMapProps {
  apiKey: string;
  towns: readonly string[];
  activeTown: string | null;
  onSelectTown: (town: string | null) => void;
  onBookTown?: (town: string) => void;
}

const CACHE_KEY = 'brisa_wnc_service_places_v1';
const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days max per Maps Service Specific Terms
const MAP_ID = 'DEMO_MAP_ID';

interface CachedEntry {
  savedAt: number;
  items: Record<string, ResolvedTown>;
}

function readPlaceCache(): Record<string, ResolvedTown> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as CachedEntry;
    if (
      !parsed ||
      typeof parsed.savedAt !== 'number' ||
      Date.now() - parsed.savedAt > CACHE_TTL_MS ||
      !parsed.items ||
      typeof parsed.items !== 'object'
    ) {
      window.localStorage.removeItem(CACHE_KEY);
      return {};
    }
    return parsed.items;
  } catch {
    return {};
  }
}

function writePlaceCache(items: Record<string, ResolvedTown>) {
  if (typeof window === 'undefined') return;
  try {
    const payload: CachedEntry = { savedAt: Date.now(), items };
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota / privacy mode failures
  }
}

function TownMarker({
  item,
  isActive,
  onSelect,
  onBookTown,
  onClose,
}: {
  item: ResolvedTown;
  isActive: boolean;
  onSelect: () => void;
  onBookTown?: (town: string) => void;
  onClose: () => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={item.position}
        title={`${item.town}, NC`}
        zIndex={isActive ? 50 : 10}
        onClick={onSelect}
      >
        <button
          type="button"
          aria-label={`Focus ${item.town} on map`}
          onClick={onSelect}
          className={`flex items-center justify-center rounded-full border-2 border-white shadow-[0_4px_14px_rgba(17,24,39,0.28)] transition-transform duration-200 ${
            isActive
              ? 'h-[30px] w-[30px] scale-110 bg-[#da6828]'
              : 'h-[20px] w-[20px] bg-[#1e3a4c] hover:scale-110 hover:bg-[#da6828]'
          }`}
        >
          <span
            className={`rounded-full bg-white ${
              isActive ? 'h-[10px] w-[10px]' : 'h-[6px] w-[6px]'
            }`}
            aria-hidden="true"
          />
        </button>
      </AdvancedMarker>

      {isActive && marker && (
        <InfoWindow
          anchor={marker}
          onCloseClick={onClose}
          maxWidth={228}
          pixelOffset={[0, -4]}
          headerContent={
            <span className="font-display text-[15px] font-bold leading-[1.25] text-[#1e3a4c]">
              {item.town}, NC
            </span>
          }
        >
          <div className="flex flex-col gap-[6px] pr-[2px] font-sans text-[#1e3a4c]">
            <p className="text-[12px] font-medium leading-[1.45] text-[#4b5563]">
              Active septic &amp; well service route across Western NC.
            </p>
            <a
              href="#book"
              onClick={() => onBookTown?.(item.town)}
              className="mt-[2px] inline-flex items-center gap-[4px] text-[12px] font-semibold text-[#da6828] no-underline hover:underline"
            >
              Request service in {item.town}
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function ServiceAreaMapInner({
  towns,
  activeTown,
  onSelectTown,
  onBookTown,
}: Omit<ServiceAreaMapProps, 'apiKey'>) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const coreLib = useMapsLibrary('core');

  const [resolved, setResolved] = useState<Record<string, ResolvedTown>>({});
  const [centerReady, setCenterReady] = useState<google.maps.LatLngLiteral | null>(
    null
  );
  const [lookupError, setLookupError] = useState<string | null>(null);
  const fetchedAllRef = useRef(false);
  const hasFitBoundsRef = useRef(false);

  const townsKey = towns.join('|');

  // Seed from local 30-day cache on mount
  useEffect(() => {
    let active = true;
    const cached = readPlaceCache();
    if (Object.keys(cached).length > 0) {
      queueMicrotask(() => {
        if (!active) return;
        setResolved(cached);
        const firstTown = cached[towns[0]] || Object.values(cached)[0];
        if (firstTown?.position) {
          setCenterReady(firstTown.position);
        }
      });
    }
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [townsKey]);

  // Resolve missing town coordinates exclusively from Google Places API (New)
  useEffect(() => {
    if (!placesLib || fetchedAllRef.current) return;
    fetchedAllRef.current = true;

    let cancelled = false;
    const cached = readPlaceCache();
    const missing = towns.filter((town) => !cached[town]);

    if (missing.length === 0) {
      queueMicrotask(() => {
        if (cancelled) return;
        setResolved(cached);
        const firstTown = cached[towns[0]] || Object.values(cached)[0];
        if (firstTown?.position) {
          setCenterReady(firstTown.position);
        }
      });
      return () => {
        cancelled = true;
      };
    }

    async function resolveTowns() {
      const next: Record<string, ResolvedTown> = { ...cached };
      let quotaTripped = false;

      for (const town of missing) {
        if (cancelled || quotaTripped) break;
        try {
          const { places } = await placesLib!.Place.searchByText({
            textQuery: `${town}, North Carolina`,
            fields: ['id', 'displayName', 'location'],
            maxResultCount: 1,
          });
          const match = places?.[0];
          const loc = match?.location;
          if (loc) {
            next[town] = {
              town,
              label: match.displayName || `${town}, NC`,
              position: { lat: loc.lat(), lng: loc.lng() },
              placeId: match.id || town,
            };
          }
        } catch (err) {
          if (isMapsQuotaError(err)) {
            quotaTripped = true;
            emitMapsQuotaExceeded();
            if (!cancelled) {
              setLookupError('Map pin lookup paused. Please try again later.');
            }
            break;
          }
          if (!cancelled) {
            setLookupError('Unable to load all town pins right now.');
          }
        }
      }

      if (cancelled) return;
      if (Object.keys(next).length > 0) {
        writePlaceCache(next);
        setResolved(next);
        const firstTown = next[towns[0]] || Object.values(next)[0];
        if (firstTown?.position) {
          setCenterReady((prev) => prev ?? firstTown.position);
        }
      }
    }

    void resolveTowns();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Boolean(placesLib), townsKey]);

  const resolvedList = useMemo(
    () =>
      towns
        .map((town) => resolved[town])
        .filter((item): item is ResolvedTown => Boolean(item)),
    [towns, resolved]
  );

  // Fit bounds once when multiple town markers are resolved
  useEffect(() => {
    if (!map || !coreLib || hasFitBoundsRef.current || resolvedList.length < 2) {
      return;
    }
    const bounds = new coreLib.LatLngBounds();
    for (const item of resolvedList) {
      bounds.extend(item.position);
    }
    map.fitBounds(bounds, { top: 68, right: 36, bottom: 44, left: 36 });
    hasFitBoundsRef.current = true;
  }, [map, coreLib, resolvedList]);

  // Smoothly pan/zoom to the selected town from the left list
  useEffect(() => {
    if (!map || !activeTown) return;
    const target = resolved[activeTown];
    if (!target) return;
    map.panTo(target.position);
    const currentZoom = map.getZoom();
    if (typeof currentZoom === 'number' && currentZoom < 10) {
      map.setZoom(10);
    }
  }, [map, activeTown, resolved]);

  if (!centerReady) {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#e8ece8]">
        <Image
          src="/images/blue-ridge-sunset-v2.jpg"
          alt="Blue Ridge mountain ridges across the Western North Carolina service area"
          fill
          loading="eager"
          referrerPolicy="no-referrer"
          sizes="(max-width: 1199px) 100vw, 1280px"
          className="object-cover object-center opacity-85"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[#14201a]/20"
          aria-hidden="true"
        />
        <div className="relative z-[1] rounded-full bg-white/95 px-[16px] py-[8px] font-sans text-[13px] font-medium text-[#1e3a4c] shadow-sm">
          {lookupError ?? 'Loading Western NC map…'}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      <GoogleMap
        mapId={MAP_ID}
        defaultCenter={centerReady}
        defaultZoom={9}
        gestureHandling="cooperative"
        disableDefaultUI={false}
        zoomControl={true}
        mapTypeControl={false}
        streetViewControl={false}
        fullscreenControl={false}
        clickableIcons={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="h-full w-full"
      >
        {resolvedList.map((item) => (
          <TownMarker
            key={item.town}
            item={item}
            isActive={activeTown === item.town}
            onSelect={() => onSelectTown(item.town)}
            onBookTown={onBookTown}
            onClose={() => onSelectTown(null)}
          />
        ))}
      </GoogleMap>

      {lookupError && (
        <div className="pointer-events-none absolute right-[16px] bottom-[34px] z-[2] rounded-full bg-white/95 px-[12px] py-[6px] font-sans text-[12px] font-medium text-[#4b5563] shadow-sm">
          {lookupError}
        </div>
      )}
    </div>
  );
}

export default function ServiceAreaMap({
  apiKey,
  towns,
  activeTown,
  onSelectTown,
  onBookTown,
}: ServiceAreaMapProps) {
  if (!apiKey) {
    return (
      <div className="relative h-full w-full overflow-clip bg-[#14201a]">
        <Image
          src="/images/blue-ridge-sunset-v2.jpg"
          alt="Layered Blue Ridge mountain ridges at sunset representing the Western NC service area"
          fill
          loading="eager"
          referrerPolicy="no-referrer"
          sizes="(max-width: 1199px) 100vw, 1280px"
          className="object-cover object-center"
        />
        <div className="absolute top-[16px] left-[16px] z-[1] inline-flex items-center gap-[8px] rounded-full bg-white py-[8px] pr-[14px] pl-[10px] tablet:top-[20px] tablet:left-[20px]">
          <MapPin
            className="h-[18px] w-[18px] shrink-0 text-[#da6828]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="whitespace-nowrap font-sans text-[13px] font-medium leading-[1.5] text-[#1e3a4c]">
            Western NC service area
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-clip bg-[#e8ece8]">
      <APIProvider apiKey={apiKey} libraries={['places', 'marker', 'core']}>
        <ServiceAreaMapInner
          towns={towns}
          activeTown={activeTown}
          onSelectTown={onSelectTown}
          onBookTown={onBookTown}
        />
      </APIProvider>

      {/* Top pills keep the bottom edge clear for Google Maps attribution & copyright */}
      <div className="pointer-events-none absolute top-[16px] left-[16px] z-[2] flex flex-wrap items-center gap-[8px] tablet:top-[20px] tablet:left-[20px]">
        <span className="inline-flex items-center gap-[8px] rounded-full bg-white py-[8px] pr-[14px] pl-[10px] shadow-[0_1px_2px_0_#1118270f,0_8px_24px_0_#11182714]">
          <MapPin
            className="h-[18px] w-[18px] shrink-0 text-[#da6828]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="whitespace-nowrap font-sans text-[13px] font-medium leading-[1.5] text-[#1e3a4c]">
            Western NC service area
          </span>
        </span>

        <span className="hidden items-center rounded-full bg-white px-[14px] py-[8px] shadow-[0_1px_2px_0_#1118270f,0_8px_24px_0_#11182714] tablet:inline-flex">
          <span className="whitespace-nowrap font-sans text-[13px] font-medium leading-[1.5] text-[#1e3a4c]">
            {towns.length} communities served
          </span>
        </span>
      </div>
    </div>
  );
}
