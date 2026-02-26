import { useEffect, useRef, useCallback } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { Location, CandidateLocation, RouteSegment } from '@/lib/types';
import { MIDPOINT_COLOR } from '@/lib/colors';

interface MapViewProps {
  origins: Location[];
  candidate?: CandidateLocation | null;
  routes?: RouteSegment[];
  className?: string;
  interactive?: boolean;
  onMapClick?: (lat: number, lng: number) => void;
}

export function MapView({
  origins,
  candidate,
  routes,
  className = '',
  interactive = true,
  onMapClick,
}: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);

  const clearMarkers = useCallback(() => {
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];
  }, []);

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: {
        version: 8,
        sources: {
          osm: {
            type: 'raster',
            tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          },
        },
        layers: [
          {
            id: 'osm',
            type: 'raster',
            source: 'osm',
          },
        ],
      },
      center: [-98.5, 39.8], // US center
      zoom: 3,
      interactive,
    });

    map.current.addControl(new maplibregl.NavigationControl(), 'top-right');

    if (onMapClick) {
      map.current.on('click', (e) => {
        onMapClick(e.lngLat.lat, e.lngLat.lng);
      });
      map.current.getCanvas().style.cursor = 'crosshair';
    }

    return () => {
      clearMarkers();
      map.current?.remove();
      map.current = null;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update markers and routes when data changes
  useEffect(() => {
    if (!map.current) return;

    clearMarkers();

    // Remove old route layers and sources
    const style = map.current.getStyle();
    if (style?.layers) {
      style.layers.forEach((layer) => {
        if (layer.id.startsWith('route-')) {
          map.current?.removeLayer(layer.id);
        }
      });
    }
    if (style?.sources) {
      Object.keys(style.sources).forEach((sourceId) => {
        if (sourceId.startsWith('route-')) {
          map.current?.removeSource(sourceId);
        }
      });
    }

    // Add origin markers
    origins.forEach((origin) => {
      const el = document.createElement('div');
      el.className = 'origin-marker';
      el.style.cssText = `
        width: 32px; height: 32px; border-radius: 50%;
        background: ${origin.color}; border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex; align-items: center; justify-content: center;
        color: white; font-weight: bold; font-size: 12px;
      `;
      el.textContent = origin.label.charAt(0).toUpperCase();

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([origin.coordinates.lng, origin.coordinates.lat])
        .setPopup(
          new maplibregl.Popup({ offset: 25 }).setHTML(
            `<div style="font-family: system-ui; padding: 4px;">
              <strong>${origin.label}</strong><br/>
              <span style="color: #666; font-size: 12px;">${origin.address}</span>
            </div>`
          )
        )
        .addTo(map.current!);

      markersRef.current.push(marker);
    });

    // Add candidate marker
    if (candidate) {
      const el = document.createElement('div');
      el.className = 'candidate-marker';
      el.style.cssText = `
        width: 40px; height: 40px; border-radius: 50%;
        background: ${MIDPOINT_COLOR}; border: 4px solid white;
        box-shadow: 0 2px 12px rgba(34,197,94,0.5);
        display: flex; align-items: center; justify-content: center;
        animation: pulse 2s infinite;
      `;
      el.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`;

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([candidate.coordinates.lng, candidate.coordinates.lat])
        .setPopup(
          new maplibregl.Popup({ offset: 25 }).setHTML(
            `<div style="font-family: system-ui; padding: 4px;">
              <strong style="color: #16a34a;">${candidate.name}</strong><br/>
              <span style="font-size: 13px;">Score: ${candidate.score}/100</span><br/>
              <span style="color: #666; font-size: 12px;">Total: ${candidate.totalTravelMinutes} min combined</span>
            </div>`
          )
        )
        .addTo(map.current!);

      markersRef.current.push(marker);
    }

    // Add route lines
    const addRoutes = () => {
      if (!routes || routes.length === 0 || !map.current) return;

      routes.forEach((route, i) => {
        const sourceId = `route-${i}`;
        const layerId = `route-${i}`;

        try {
          if (map.current?.getLayer(layerId)) {
            map.current.removeLayer(layerId);
          }
          if (map.current?.getSource(sourceId)) {
            map.current.removeSource(sourceId);
          }
        } catch {
          // ignore cleanup errors
        }

        map.current?.addSource(sourceId, {
          type: 'geojson',
          data: {
            type: 'Feature',
            properties: {},
            geometry: {
              type: 'LineString',
              coordinates: route.coordinates,
            },
          },
        });

        map.current?.addLayer({
          id: layerId,
          type: 'line',
          source: sourceId,
          layout: {
            'line-join': 'round',
            'line-cap': 'round',
          },
          paint: {
            'line-color': route.color,
            'line-width': 3,
            'line-opacity': 0.8,
            'line-dasharray': [2, 1],
          },
        });
      });
    };

    if (map.current.isStyleLoaded()) {
      addRoutes();
    } else {
      map.current.once('style.load', addRoutes);
    }

    // Fit bounds
    if (origins.length > 0) {
      const bounds = new maplibregl.LngLatBounds();
      origins.forEach((o) => bounds.extend([o.coordinates.lng, o.coordinates.lat]));
      if (candidate) {
        bounds.extend([candidate.coordinates.lng, candidate.coordinates.lat]);
      }
      map.current.fitBounds(bounds, { padding: 80, maxZoom: 14, duration: 1000 });
    }
  }, [origins, candidate, routes, clearMarkers]);

  return (
    <div className={`relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 ${className}`}>
      <div ref={mapContainer} className="h-full w-full" style={{ minHeight: '400px' }} />
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        .maplibregl-popup-content {
          border-radius: 12px !important;
          padding: 12px !important;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15) !important;
        }
      `}</style>
    </div>
  );
}
