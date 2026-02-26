import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Clock, TrendingUp, Users, Share2, Copy, Check,
  ChevronDown, ChevronUp, ArrowRight
} from 'lucide-react';
import type { CandidateLocation, DecisionResult } from '@/lib/types';
import { useState } from 'react';

interface DecisionPanelProps {
  result: DecisionResult;
  onShare: () => void;
  onSelectCandidate: (candidate: CandidateLocation) => void;
  selectedCandidateId?: string;
}

export function DecisionPanel({
  result,
  onShare,
  onSelectCandidate,
  selectedCandidateId,
}: DecisionPanelProps) {
  const [copied, setCopied] = useState(false);
  const [showAllCandidates, setShowAllCandidates] = useState(false);

  const best = result.bestCandidate;
  const displayedCandidates = showAllCandidates ? result.candidates : result.candidates.slice(0, 3);

  const handleCopyLink = () => {
    const url = `${window.location.origin}/share/${result.id}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="space-y-4">
      {/* Best result */}
      <Card className="border-emerald-200 bg-gradient-to-br from-emerald-50 to-white dark:border-emerald-900 dark:from-emerald-950/30 dark:to-zinc-950">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge className="bg-emerald-500 text-white">Best Match</Badge>
              <span className="text-2xl font-bold text-emerald-600">{best.score}/100</span>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleCopyLink} className="gap-1.5">
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied!' : 'Copy Link'}
              </Button>
              <Button size="sm" onClick={onShare} className="gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white">
                <Share2 className="h-3.5 w-3.5" />
                Share
              </Button>
            </div>
          </div>
          <CardTitle className="text-lg">{best.name}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Travel times */}
          <div className="space-y-2">
            {best.travelTimes.map((tt, i) => (
              <div key={i} className="flex items-center justify-between rounded-lg bg-white/80 px-3 py-2 dark:bg-zinc-900/50">
                <div className="flex items-center gap-2">
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: result.origins[i]?.color }}
                  />
                  <span className="text-sm text-zinc-700 dark:text-zinc-300">{tt.fromLabel}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-zinc-500">{tt.distanceKm} km</span>
                  <span className="font-medium text-zinc-900 dark:text-zinc-100">{tt.durationMinutes} min</span>
                </div>
              </div>
            ))}
          </div>

          {/* Summary stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-white/80 p-3 text-center dark:bg-zinc-900/50">
              <Clock className="mx-auto h-4 w-4 text-zinc-400" />
              <p className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">{best.totalTravelMinutes}</p>
              <p className="text-xs text-zinc-500">Total min</p>
            </div>
            <div className="rounded-lg bg-white/80 p-3 text-center dark:bg-zinc-900/50">
              <TrendingUp className="mx-auto h-4 w-4 text-zinc-400" />
              <p className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">{best.maxTravelMinutes}</p>
              <p className="text-xs text-zinc-500">Max min</p>
            </div>
            <div className="rounded-lg bg-white/80 p-3 text-center dark:bg-zinc-900/50">
              <Users className="mx-auto h-4 w-4 text-zinc-400" />
              <p className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">{best.fairnessScore}%</p>
              <p className="text-xs text-zinc-500">Fairness</p>
            </div>
          </div>

          {/* Explainable reasons */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">Why this location?</p>
            <div className="space-y-1.5">
              {best.reasons.map((reason, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <span className={`mt-0.5 text-lg leading-none ${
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
        </CardContent>
      </Card>

      {/* Other candidates */}
      <div>
        <div className="flex items-center justify-between px-1">
          <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Other Options</p>
          {result.candidates.length > 3 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAllCandidates(!showAllCandidates)}
              className="gap-1 text-xs"
            >
              {showAllCandidates ? 'Show Less' : `Show All (${result.candidates.length})`}
              {showAllCandidates ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            </Button>
          )}
        </div>
        <div className="mt-2 space-y-2">
          {displayedCandidates.slice(1).map((c) => (
            <button
              key={c.id}
              onClick={() => onSelectCandidate(c)}
              className={`w-full rounded-lg border p-3 text-left transition-all hover:shadow-sm ${
                selectedCandidateId === c.id
                  ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30'
                  : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{c.name}</span>
                  <Badge variant="outline" className="text-xs">{c.score}/100</Badge>
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-400" />
              </div>
              <div className="mt-1 flex gap-3 text-xs text-zinc-500">
                <span>{c.totalTravelMinutes} min total</span>
                <span>Max {c.maxTravelMinutes} min</span>
                <span>Fairness {c.fairnessScore}%</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
