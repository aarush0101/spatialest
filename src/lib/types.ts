// Core types for the Spatialest platform

export interface LatLng {
  lat: number;
  lng: number;
}

export interface Location {
  id: string;
  label: string;
  address: string;
  coordinates: LatLng;
  color: string;
}

export interface TravelMode {
  id: 'driving' | 'cycling' | 'walking';
  label: string;
  icon: string;
  speedKmh: number;
}

export interface CandidateLocation {
  id: string;
  name: string;
  address: string;
  coordinates: LatLng;
  category: string;
  score: number;
  reasons: ScoreReason[];
  travelTimes: TravelTime[];
  totalTravelMinutes: number;
  maxTravelMinutes: number;
  fairnessScore: number;
}

export interface ScoreReason {
  factor: string;
  description: string;
  impact: 'positive' | 'neutral' | 'negative';
  weight: number;
}

export interface TravelTime {
  fromLocationId: string;
  fromLabel: string;
  distanceKm: number;
  durationMinutes: number;
  mode: TravelMode['id'];
}

export interface RouteSegment {
  from: LatLng;
  to: LatLng;
  coordinates: [number, number][];
  distanceKm: number;
  durationMinutes: number;
  color: string;
}

export interface DecisionResult {
  id: string;
  origins: Location[];
  candidates: CandidateLocation[];
  bestCandidate: CandidateLocation;
  routes: RouteSegment[];
  mode: TravelMode['id'];
  createdAt: string;
  expiresAt: string;
  privacyLevel: 'exact' | 'neighborhood' | 'city';
}

export interface ShareableArtifact {
  id: string;
  decision: DecisionResult;
  title: string;
  description: string;
  createdBy: string;
  viewCount: number;
  isPublic: boolean;
}

export type PlannerStep = 'locations' | 'preferences' | 'results';
