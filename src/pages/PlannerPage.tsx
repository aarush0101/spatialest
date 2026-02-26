import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { LocationInput } from '@/components/planner/LocationInput';
import { DecisionPanel } from '@/components/planner/DecisionPanel';
import { MapView } from '@/components/map/MapView';
import { computeDecision, TRAVEL_MODES } from '@/lib/engine';
import { saveArtifact, encodeDecisionToUrl } from '@/lib/storage';
import { getOriginColor } from '@/lib/colors';
import type { Location, DecisionResult, CandidateLocation, TravelMode } from '@/lib/types';
import {
  Plus, Car, Bike, Footprints, Loader2, RotateCcw,
  Shield, Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const modeIcons: Record<TravelMode['id'], React.ReactNode> = {
  driving: <Car className="h-4 w-4" />,
  cycling: <Bike className="h-4 w-4" />,
  walking: <Footprints className="h-4 w-4" />,
};

export function PlannerPage() {
  const navigate = useNavigate();
  const [origins, setOrigins] = useState<Location[]>([
    { id: '1', label: 'Person A', address: '', coordinates: { lat: 0, lng: 0 }, color: getOriginColor(0) },
    { id: '2', label: 'Person B', address: '', coordinates: { lat: 0, lng: 0 }, color: getOriginColor(1) },
  ]);
  const [mode, setMode] = useState<TravelMode['id']>('driving');
  const [result, setResult] = useState<DecisionResult | null>(null);
  const [selectedCandidate, setSelectedCandidate] = useState<CandidateLocation | null>(null);
  const [isComputing, setIsComputing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validOrigins = origins.filter((o) => o.coordinates.lat !== 0 && o.coordinates.lng !== 0);

  const handleLocationSelect = useCallback(
    (index: number, address: string, coordinates: { lat: number; lng: number }) => {
      setOrigins((prev) => {
        const updated = [...prev];
        updated[index] = { ...updated[index], address, coordinates };
        return updated;
      });
      setResult(null);
      setError(null);
    },
    []
  );

  const addOrigin = () => {
    const newIndex = origins.length;
    setOrigins((prev) => [
      ...prev,
      {
        id: String(newIndex + 1),
        label: `Person ${String.fromCharCode(65 + newIndex)}`,
        address: '',
        coordinates: { lat: 0, lng: 0 },
        color: getOriginColor(newIndex),
      },
    ]);
  };

  const removeOrigin = (index: number) => {
    if (origins.length <= 2) return;
    setOrigins((prev) => prev.filter((_, i) => i !== index));
    setResult(null);
  };

  const handleCompute = async () => {
    if (validOrigins.length < 2) {
      setError('Please enter at least 2 valid locations');
      return;
    }

    setIsComputing(true);
    setError(null);

    try {
      // Small delay for UX feel
      await new Promise((r) => setTimeout(r, 500));
      const decision = computeDecision(validOrigins, mode);
      setResult(decision);
      setSelectedCandidate(decision.bestCandidate);
      saveArtifact(decision);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to compute');
    } finally {
      setIsComputing(false);
    }
  };

  const handleShare = () => {
    if (!result) return;
    const encoded = encodeDecisionToUrl(result);
    const url = `${window.location.origin}/share?d=${encoded}`;
    navigator.clipboard.writeText(url);
    // Navigate to share page
    navigate(`/share?d=${encoded}`);
  };

  const handleSelectCandidate = (candidate: CandidateLocation) => {
    setSelectedCandidate(candidate);
  };

  const handleReset = () => {
    setOrigins([
      { id: '1', label: 'Person A', address: '', coordinates: { lat: 0, lng: 0 }, color: getOriginColor(0) },
      { id: '2', label: 'Person B', address: '', coordinates: { lat: 0, lng: 0 }, color: getOriginColor(1) },
    ]);
    setResult(null);
    setSelectedCandidate(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-sm">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Meeting Point Finder</h1>
              <p className="text-sm text-zinc-500">Find the optimal location where everyone meets fairly</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Left panel - inputs */}
          <div className="lg:col-span-2 space-y-6">
            {/* Location inputs */}
            <Card>
              <CardContent className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Locations</p>
                  <Badge variant="secondary" className="text-xs">
                    {validOrigins.length}/{origins.length} set
                  </Badge>
                </div>

                <div className="space-y-3">
                  {origins.map((origin, i) => (
                    <LocationInput
                      key={origin.id}
                      value={origin.address}
                      color={origin.color}
                      label={origin.label}
                      placeholder={`Enter ${origin.label}'s address...`}
                      onSelect={(address, coordinates) => handleLocationSelect(i, address, coordinates)}
                      onRemove={() => removeOrigin(i)}
                      canRemove={origins.length > 2}
                    />
                  ))}
                </div>

                {origins.length < 8 && (
                  <Button variant="outline" size="sm" onClick={addOrigin} className="w-full gap-1.5">
                    <Plus className="h-3.5 w-3.5" />
                    Add Location
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Travel mode */}
            <Card>
              <CardContent className="p-5">
                <p className="mb-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300">Travel Mode</p>
                <div className="flex gap-2">
                  {(Object.keys(TRAVEL_MODES) as TravelMode['id'][]).map((m) => (
                    <Button
                      key={m}
                      variant={mode === m ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => { setMode(m); setResult(null); }}
                      className={`flex-1 gap-1.5 ${mode === m ? 'bg-emerald-600 hover:bg-emerald-700 text-white' : ''}`}
                    >
                      {modeIcons[m]}
                      {TRAVEL_MODES[m].label}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Action buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handleCompute}
                disabled={validOrigins.length < 2 || isComputing}
                className="flex-1 gap-2 bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
                size="lg"
              >
                {isComputing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Computing...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Find Meeting Point
                  </>
                )}
              </Button>
              <Button variant="outline" size="lg" onClick={handleReset} className="gap-1.5">
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
                {error}
              </div>
            )}

            {/* Privacy note */}
            <div className="flex items-start gap-2 rounded-lg bg-zinc-100 p-3 dark:bg-zinc-900">
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <p className="text-xs text-zinc-500">
                Your locations are processed client-side. No data is sent to any server. 
                Shared links encode minimal information and contain no tracking.
              </p>
            </div>

            {/* Decision panel */}
            {result && (
              <DecisionPanel
                result={result}
                onShare={handleShare}
                onSelectCandidate={handleSelectCandidate}
                selectedCandidateId={selectedCandidate?.id}
              />
            )}
          </div>

          {/* Right panel - map */}
          <div className="lg:col-span-3">
            <div className="sticky top-24">
              <MapView
                origins={validOrigins}
                candidate={selectedCandidate}
                routes={result?.routes}
                className="h-[calc(100vh-8rem)]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
