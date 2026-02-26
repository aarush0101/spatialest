// Client-side storage for shareable artifacts
// In production this would be a database; for MVP we use URL state + localStorage

import type { DecisionResult, ShareableArtifact } from './types';

const STORAGE_KEY = 'spatialest_artifacts';

export function saveArtifact(decision: DecisionResult, title?: string): ShareableArtifact {
  const artifact: ShareableArtifact = {
    id: decision.id,
    decision,
    title: title || 'Meeting Point',
    description: `Optimal meeting point for ${decision.origins.length} locations`,
    createdBy: 'Anonymous',
    viewCount: 0,
    isPublic: true,
  };

  const existing = getAllArtifacts();
  existing[artifact.id] = artifact;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));

  return artifact;
}

export function getArtifact(id: string): ShareableArtifact | null {
  const all = getAllArtifacts();
  return all[id] || null;
}

export function getAllArtifacts(): Record<string, ShareableArtifact> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function deleteArtifact(id: string): void {
  const all = getAllArtifacts();
  delete all[id];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

// Encode decision to URL-safe base64 for sharing
export function encodeDecisionToUrl(decision: DecisionResult): string {
  // Compact representation - only essential data
  const compact = {
    o: decision.origins.map((o) => ({
      l: o.label,
      a: o.coordinates.lat,
      n: o.coordinates.lng,
    })),
    m: decision.mode,
    p: decision.privacyLevel,
  };
  const json = JSON.stringify(compact);
  const encoded = btoa(encodeURIComponent(json));
  return encoded;
}

// Decode decision data from URL
export function decodeDecisionFromUrl(encoded: string): {
  origins: Array<{ label: string; lat: number; lng: number }>;
  mode: string;
  privacyLevel: string;
} | null {
  try {
    const json = decodeURIComponent(atob(encoded));
    const compact = JSON.parse(json);
    return {
      origins: compact.o.map((o: { l: string; a: number; n: number }) => ({
        label: o.l,
        lat: o.a,
        lng: o.n,
      })),
      mode: compact.m,
      privacyLevel: compact.p,
    };
  } catch {
    return null;
  }
}
