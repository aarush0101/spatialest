import type { LatLng } from './types';

interface NominatimResult {
  place_id: number;
  licence: string;
  osm_type: string;
  osm_id: number;
  lat: string;
  lon: string;
  display_name: string;
  address: Record<string, string>;
  boundingbox: string[];
}

export async function geocodeAddress(query: string): Promise<{
  coordinates: LatLng;
  displayName: string;
} | null> {
  try {
    const encoded = encodeURIComponent(query);
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encoded}&limit=1&addressdetails=1`,
      {
        headers: {
          'User-Agent': 'Spatialest/1.0',
        },
      }
    );
    const data: NominatimResult[] = await response.json();
    if (data.length === 0) return null;

    const result = data[0];
    return {
      coordinates: {
        lat: parseFloat(result.lat),
        lng: parseFloat(result.lon),
      },
      displayName: result.display_name,
    };
  } catch {
    console.error('Geocoding failed');
    return null;
  }
}

export async function searchAddresses(query: string): Promise<
  Array<{
    coordinates: LatLng;
    displayName: string;
  }>
> {
  if (query.length < 3) return [];
  try {
    const encoded = encodeURIComponent(query);
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encoded}&limit=5&addressdetails=1`,
      {
        headers: {
          'User-Agent': 'Spatialest/1.0',
        },
      }
    );
    const data: NominatimResult[] = await response.json();
    return data.map((r) => ({
      coordinates: {
        lat: parseFloat(r.lat),
        lng: parseFloat(r.lon),
      },
      displayName: r.display_name,
    }));
  } catch {
    console.error('Address search failed');
    return [];
  }
}

export async function reverseGeocode(coords: LatLng): Promise<string> {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.lat}&lon=${coords.lng}`,
      {
        headers: {
          'User-Agent': 'Spatialest/1.0',
        },
      }
    );
    const data = await response.json();
    return data.display_name || `${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`;
  } catch {
    return `${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`;
  }
}
