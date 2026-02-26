// Spatiotemporal Decision Engine
// Multi-origin + constraints -> ranked candidate locations with explainable scoring

import type {
  LatLng,
  Location,
  CandidateLocation,
  ScoreReason,
  TravelTime,
  DecisionResult,
  RouteSegment,
  TravelMode,
} from './types';
import { getOriginColor } from './colors';

const TRAVEL_MODES: Record<TravelMode['id'], TravelMode> = {
  driving: { id: 'driving', label: 'Driving', icon: 'car', speedKmh: 50 },
  cycling: { id: 'cycling', label: 'Cycling', icon: 'bike', speedKmh: 15 },
  walking: { id: 'walking', label: 'Walking', icon: 'footprints', speedKmh: 5 },
};

// Haversine distance between two points
export function haversineDistance(a: LatLng, b: LatLng): number {
  const R = 6371; // km
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLon = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;

  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  return R * c;
}

// Calculate weighted geometric median (iterative Weiszfeld algorithm)
function weightedGeometricMedian(points: LatLng[], weights?: number[], iterations = 50): LatLng {
  const w = weights || points.map(() => 1);
  let median: LatLng = {
    lat: points.reduce((sum, p, i) => sum + p.lat * w[i], 0) / w.reduce((a, b) => a + b, 0),
    lng: points.reduce((sum, p, i) => sum + p.lng * w[i], 0) / w.reduce((a, b) => a + b, 0),
  };

  for (let iter = 0; iter < iterations; iter++) {
    let numLat = 0, numLng = 0, denom = 0;
    for (let i = 0; i < points.length; i++) {
      const dist = haversineDistance(median, points[i]);
      if (dist < 0.001) continue; // skip if too close
      const weight = w[i] / dist;
      numLat += points[i].lat * weight;
      numLng += points[i].lng * weight;
      denom += weight;
    }
    if (denom > 0) {
      median = { lat: numLat / denom, lng: numLng / denom };
    }
  }

  return median;
}

// Generate candidate points around the optimal center
function generateCandidates(center: LatLng, origins: Location[], count: number = 7): LatLng[] {
  const candidates: LatLng[] = [center];

  // Add points biased toward each origin
  for (const origin of origins) {
    const biased: LatLng = {
      lat: center.lat + (origin.coordinates.lat - center.lat) * 0.3,
      lng: center.lng + (origin.coordinates.lng - center.lng) * 0.3,
    };
    candidates.push(biased);
  }

  // Add jittered points around center
  const radius = 0.01; // ~1km
  for (let i = candidates.length; i < count; i++) {
    const angle = (2 * Math.PI * i) / count;
    candidates.push({
      lat: center.lat + radius * Math.cos(angle),
      lng: center.lng + radius * Math.sin(angle),
    });
  }

  return candidates.slice(0, count);
}

// Estimate travel time
function estimateTravelTime(
  from: LatLng,
  to: LatLng,
  mode: TravelMode['id']
): { distanceKm: number; durationMinutes: number } {
  const distance = haversineDistance(from, to);
  // Road distance is typically 1.3-1.5x straight line
  const roadFactor = mode === 'driving' ? 1.4 : mode === 'cycling' ? 1.3 : 1.2;
  const roadDistance = distance * roadFactor;
  const speed = TRAVEL_MODES[mode].speedKmh;
  return {
    distanceKm: Math.round(roadDistance * 10) / 10,
    durationMinutes: Math.round((roadDistance / speed) * 60),
  };
}

// Score a candidate location
function scoreCandidate(
  candidateCoords: LatLng,
  origins: Location[],
  mode: TravelMode['id'],
  index: number
): CandidateLocation {
  const travelTimes: TravelTime[] = origins.map((origin) => {
    const estimate = estimateTravelTime(origin.coordinates, candidateCoords, mode);
    return {
      fromLocationId: origin.id,
      fromLabel: origin.label,
      distanceKm: estimate.distanceKm,
      durationMinutes: estimate.durationMinutes,
      mode,
    };
  });

  const totalTravelMinutes = travelTimes.reduce((sum, t) => sum + t.durationMinutes, 0);
  const maxTravelMinutes = Math.max(...travelTimes.map((t) => t.durationMinutes));
  const minTravelMinutes = Math.min(...travelTimes.map((t) => t.durationMinutes));

  // Fairness = 1 - (variance normalized)
  const avgTravel = totalTravelMinutes / travelTimes.length;
  const variance =
    travelTimes.reduce((sum, t) => sum + Math.pow(t.durationMinutes - avgTravel, 2), 0) /
    travelTimes.length;
  const fairnessScore = Math.max(0, 1 - Math.sqrt(variance) / (avgTravel || 1));

  // Composite score (higher is better)
  // Weight: 40% total efficiency, 40% fairness, 20% max penalty
  const efficiencyScore = Math.max(0, 1 - totalTravelMinutes / (origins.length * 120));
  const maxPenalty = Math.max(0, 1 - maxTravelMinutes / 120);
  const score = Math.round((efficiencyScore * 0.4 + fairnessScore * 0.4 + maxPenalty * 0.2) * 100);

  const reasons: ScoreReason[] = [];

  if (fairnessScore > 0.8) {
    reasons.push({
      factor: 'Fairness',
      description: `Travel times are well-balanced (${minTravelMinutes}-${maxTravelMinutes} min range)`,
      impact: 'positive',
      weight: 0.4,
    });
  } else if (fairnessScore > 0.5) {
    reasons.push({
      factor: 'Fairness',
      description: `Moderate balance in travel times (${minTravelMinutes}-${maxTravelMinutes} min range)`,
      impact: 'neutral',
      weight: 0.4,
    });
  } else {
    reasons.push({
      factor: 'Fairness',
      description: `Uneven travel times (${minTravelMinutes}-${maxTravelMinutes} min range)`,
      impact: 'negative',
      weight: 0.4,
    });
  }

  if (totalTravelMinutes < origins.length * 30) {
    reasons.push({
      factor: 'Efficiency',
      description: `Low total travel: ${totalTravelMinutes} min combined`,
      impact: 'positive',
      weight: 0.4,
    });
  } else {
    reasons.push({
      factor: 'Efficiency',
      description: `Total travel: ${totalTravelMinutes} min combined`,
      impact: 'neutral',
      weight: 0.4,
    });
  }

  if (maxTravelMinutes <= 30) {
    reasons.push({
      factor: 'Convenience',
      description: `No one travels more than ${maxTravelMinutes} min`,
      impact: 'positive',
      weight: 0.2,
    });
  }

  const candidateNames = [
    'Optimal Midpoint',
    'Central Hub',
    'Fair Meeting Point',
    'Balanced Location',
    'Accessible Center',
    'Equidistant Point',
    'Convergence Point',
  ];

  return {
    id: `candidate-${index}`,
    name: candidateNames[index % candidateNames.length],
    address: `${candidateCoords.lat.toFixed(4)}N, ${candidateCoords.lng.toFixed(4)}E`,
    coordinates: candidateCoords,
    category: 'meeting_point',
    score,
    reasons,
    travelTimes,
    totalTravelMinutes,
    maxTravelMinutes,
    fairnessScore: Math.round(fairnessScore * 100),
  };
}

// Generate a simple route (straight line with midpoints for now)
function generateRoute(from: LatLng, to: LatLng, color: string, mode: TravelMode['id']): RouteSegment {
  const estimate = estimateTravelTime(from, to, mode);
  // Generate a curved path for visual appeal
  const midLat = (from.lat + to.lat) / 2;
  const midLng = (from.lng + to.lng) / 2;
  const perpLat = -(to.lng - from.lng) * 0.1;
  const perpLng = (to.lat - from.lat) * 0.1;

  const points: [number, number][] = [
    [from.lng, from.lat],
    [midLng + perpLng * 0.5, midLat + perpLat * 0.5],
    [to.lng, to.lat],
  ];

  // Interpolate more points for smoother curve
  const smooth: [number, number][] = [];
  for (let t = 0; t <= 1; t += 0.05) {
    const t2 = t * t;
    const mt = 1 - t;
    const mt2 = mt * mt;
    const lng = mt2 * points[0][0] + 2 * mt * t * points[1][0] + t2 * points[2][0];
    const lat = mt2 * points[0][1] + 2 * mt * t * points[1][1] + t2 * points[2][1];
    smooth.push([lng, lat]);
  }
  smooth.push(points[2]);

  return {
    from,
    to,
    coordinates: smooth,
    distanceKm: estimate.distanceKm,
    durationMinutes: estimate.durationMinutes,
    color,
  };
}

// Main decision function
export function computeDecision(
  origins: Location[],
  mode: TravelMode['id'] = 'driving'
): DecisionResult {
  if (origins.length < 2) {
    throw new Error('Need at least 2 origins');
  }

  // Step 1: Find optimal center using weighted geometric median
  const center = weightedGeometricMedian(origins.map((o) => o.coordinates));

  // Step 2: Generate candidate locations
  const candidateCoords = generateCandidates(center, origins);

  // Step 3: Score each candidate
  const candidates = candidateCoords
    .map((coords, i) => scoreCandidate(coords, origins, mode, i))
    .sort((a, b) => b.score - a.score);

  const bestCandidate = candidates[0];

  // Step 4: Generate routes from each origin to best candidate
  const routes: RouteSegment[] = origins.map((origin, i) =>
    generateRoute(origin.coordinates, bestCandidate.coordinates, getOriginColor(i), mode)
  );

  const id = generateId();

  return {
    id,
    origins,
    candidates,
    bestCandidate,
    routes,
    mode,
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    privacyLevel: 'exact',
  };
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 10) + Date.now().toString(36);
}

export { TRAVEL_MODES };
