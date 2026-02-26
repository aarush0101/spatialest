import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapView } from '@/components/map/MapView';
import { decodeDecisionFromUrl } from '@/lib/storage';
import { computeDecision } from '@/lib/engine';
import { getOriginColor } from '@/lib/colors';
import type { Location, DecisionResult, TravelMode } from '@/lib/types';
import {
  MapPin, Clock, TrendingUp, Users, Shield, Copy, Check,
  ExternalLink, Share2, ArrowLeft, Loader2
} from 'lucide-react';

export function SharePage() {
  const [searchParams] = useSearchParams();
  const [result, setResult] = useState<DecisionResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const encoded = searchParams.get('d');
    if (!encoded) {
      setError('No decision data found in link');
      setLoading(false);
      return;
    }

    try {
      const decoded = decodeDecisionFromUrl(encoded);
      if (!decoded) {
        setError('Invalid or expired link');
        setLoading(false);
        return;
      }

      // Reconstruct origins from decoded data
      const origins: Location[] = decoded.origins.map((o, i) => ({
        id: String(i + 1),
        label: o.label,
        address: `${o.lat.toFixed(4)}, ${o.lng.toFixed(4)}`,
        coordinates: { lat: o.lat, lng: o.lng },
        color: getOriginColor(i),
      }));

      // Recompute the decision
      const decision = computeDecision(origins, decoded.mode as TravelMode['id']);
      setResult(decision);
    } catch {
      setError('Failed to load shared decision');
    } finally {
      setLoading(false);
    }
  }, [searchParams]);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <div className="text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-emerald-500" />
          <p className="mt-3 text-sm text-zinc-500">Loading shared decision...</p>
        </div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <Card className="mx-4 max-w-md">
          <CardContent className="p-8 text-center">
            <MapPin className="mx-auto h-12 w-12 text-zinc-300" />
            <h2 className="mt-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              {error || 'Decision not found'}
            </h2>
            <p className="mt-2 text-sm text-zinc-500">
              This link may have expired or is invalid.
            </p>
            <Link to="/plan" className="mt-6 inline-block">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
                <MapPin className="h-4 w-4" />
                Create New Meeting Point
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const best = result.bestCandidate;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Top bar */}
      <div className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link to="/">
              <Button variant="ghost" size="sm" className="gap-1.5">
                <ArrowLeft className="h-4 w-4" />
                Spatialest
              </Button>
            </Link>
            <Badge variant="secondary" className="gap-1">
              <Share2 className="h-3 w-3" />
              Shared Decision
            </Badge>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleCopy} className="gap-1.5">
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied!' : 'Copy Link'}
            </Button>
            <Link to="/plan">
              <Button size="sm" className="gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white">
                <ExternalLink className="h-3.5 w-3.5" />
                Create Your Own
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Info panel */}
          <div className="lg:col-span-2 space-y-4">
            <Card className="border-emerald-200 dark:border-emerald-900">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <Badge className="bg-emerald-500 text-white">Recommended</Badge>
                  <span className="text-2xl font-bold text-emerald-600">{best.score}/100</span>
                </div>
                <CardTitle className="text-xl">{best.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Travel breakdown */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Travel Times</p>
                  {best.travelTimes.map((tt, i) => (
                    <div key={i} className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-900">
                      <div className="flex items-center gap-2">
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: result.origins[i]?.color }}
                        />
                        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{tt.fromLabel}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-zinc-400">{tt.distanceKm} km</span>
                        <Badge variant="secondary">{tt.durationMinutes} min</Badge>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-lg bg-emerald-50 p-3 text-center dark:bg-emerald-950/30">
                    <Clock className="mx-auto h-4 w-4 text-emerald-600" />
                    <p className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">{best.totalTravelMinutes}</p>
                    <p className="text-xs text-zinc-500">Total min</p>
                  </div>
                  <div className="rounded-lg bg-blue-50 p-3 text-center dark:bg-blue-950/30">
                    <TrendingUp className="mx-auto h-4 w-4 text-blue-600" />
                    <p className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">{best.maxTravelMinutes}</p>
                    <p className="text-xs text-zinc-500">Max min</p>
                  </div>
                  <div className="rounded-lg bg-violet-50 p-3 text-center dark:bg-violet-950/30">
                    <Users className="mx-auto h-4 w-4 text-violet-600" />
                    <p className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">{best.fairnessScore}%</p>
                    <p className="text-xs text-zinc-500">Fairness</p>
                  </div>
                </div>

                {/* Reasons */}
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">Why this location?</p>
                  <div className="space-y-1.5">
                    {best.reasons.map((reason, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm">
                        <span className={`mt-0.5 text-base leading-none font-bold ${
                          reason.impact === 'positive' ? 'text-emerald-500' :
                          reason.impact === 'negative' ? 'text-red-500' : 'text-amber-500'
                        }`}>
                          {reason.impact === 'positive' ? '+' : reason.impact === 'negative' ? '-' : '~'}
                        </span>
                        <div>
                          <span className="font-medium text-zinc-700 dark:text-zinc-300">{reason.factor}: </span>
                          <span className="text-zinc-500">{reason.description}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Privacy */}
                <div className="flex items-center gap-2 rounded-lg bg-zinc-100 p-3 dark:bg-zinc-900">
                  <Shield className="h-4 w-4 shrink-0 text-emerald-500" />
                  <p className="text-xs text-zinc-500">
                    This shared link contains no personal data or tracking. Locations are encoded minimally.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map */}
          <div className="lg:col-span-3">
            <MapView
              origins={result.origins}
              candidate={best}
              routes={result.routes}
              className="h-[calc(100vh-10rem)]"
              interactive={true}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
