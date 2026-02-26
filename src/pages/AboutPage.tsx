import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
  MapPin, Navigation, Shield, Share2, Clock, Code,
  ArrowRight, Zap, Database, Globe, Lock, Eye,
  Server, Layers, Users, BarChart3
} from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: <MapPin className="h-6 w-6" />,
    title: 'Enter Locations',
    description: 'Add 2 or more starting points. Type an address, pick from suggestions, or click the map. Your data stays in your browser.',
  },
  {
    number: '02',
    icon: <Navigation className="h-6 w-6" />,
    title: 'Choose Travel Mode',
    description: 'Select driving, cycling, or walking. The engine factors in realistic travel speeds and road distance multipliers.',
  },
  {
    number: '03',
    icon: <Zap className="h-6 w-6" />,
    title: 'Decision Engine Computes',
    description: 'Our spatiotemporal engine uses Weiszfeld algorithm to find the geometric median, generates candidate points, then scores each on efficiency, fairness, and convenience.',
  },
  {
    number: '04',
    icon: <Eye className="h-6 w-6" />,
    title: 'Explainable Results',
    description: 'Every recommendation shows transparent scoring factors. You see why a location was chosen — not a black box.',
  },
  {
    number: '05',
    icon: <Share2 className="h-6 w-6" />,
    title: 'Share as Artifact',
    description: 'Generate a shareable link that anyone can open — no sign-up required. The viral primitive, like a Calendly link for locations.',
  },
];

const architecture = [
  {
    icon: <Layers className="h-5 w-5" />,
    title: 'Decision Engine',
    tech: 'Weiszfeld Algorithm + Multi-factor Scoring',
    description: 'Computes weighted geometric median, generates candidates, applies explainable scoring (efficiency 40%, fairness 40%, convenience 20%).',
  },
  {
    icon: <Globe className="h-5 w-5" />,
    title: 'Map Rendering',
    tech: 'MapLibre GL + OpenStreetMap',
    description: 'Open-source vector map rendering. Zero vendor lock-in. PMTiles-ready for self-hosting.',
  },
  {
    icon: <Database className="h-5 w-5" />,
    title: 'Geocoding',
    tech: 'Nominatim (OpenStreetMap)',
    description: 'Free, open-source geocoding. No API keys or usage limits for development.',
  },
  {
    icon: <Lock className="h-5 w-5" />,
    title: 'Privacy Layer',
    tech: 'Client-side Processing',
    description: 'All computation happens in your browser. Shared links encode only minimal coordinates.',
  },
  {
    icon: <Server className="h-5 w-5" />,
    title: 'Infrastructure',
    tech: 'Edge-first Architecture',
    description: 'Designed for CDN + edge compute deployment. PMTiles for tile hosting at near-zero COGS.',
  },
  {
    icon: <Code className="h-5 w-5" />,
    title: 'API-First Design',
    tech: 'REST + SDK + Webhooks',
    description: 'Every feature is API-accessible. Embeddable artifacts for third-party integration.',
  },
];

const scoringFactors = [
  {
    factor: 'Efficiency (40%)',
    description: 'Minimizes total combined travel time across all participants.',
    icon: <Clock className="h-4 w-4 text-blue-500" />,
  },
  {
    factor: 'Fairness (40%)',
    description: 'Equalizes travel time so no single person bears disproportionate burden.',
    icon: <Users className="h-4 w-4 text-emerald-500" />,
  },
  {
    factor: 'Convenience (20%)',
    description: 'Penalizes solutions where any individual must travel excessively.',
    icon: <BarChart3 className="h-4 w-4 text-violet-500" />,
  },
];

export function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-zinc-50 to-white py-20 dark:from-zinc-950 dark:to-zinc-950">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Badge variant="secondary" className="mb-6">How It Works</Badge>
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-100">
            Location decisions,{' '}
            <span className="text-emerald-600">explained</span>
          </h1>
          <p className="mt-4 text-lg text-zinc-500">
            Spatialest is not a map. It is a decision engine that happens to render on a map.
            Every recommendation is transparent, privacy-first, and shareable.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50">
                    {step.icon}
                  </div>
                  {i < steps.length - 1 && (
                    <div className="mt-2 h-full w-px bg-zinc-200 dark:bg-zinc-800" />
                  )}
                </div>
                <div className="pb-8">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-600">{step.number}</span>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{step.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-zinc-500 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scoring methodology */}
      <section className="border-t border-zinc-200 bg-zinc-50/50 py-20 dark:border-zinc-800 dark:bg-zinc-950/50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">Scoring Methodology</Badge>
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Explainable by Design</h2>
            <p className="mt-3 text-zinc-500">
              Every score is a weighted composite of three transparent factors.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {scoringFactors.map((sf, i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2">
                    {sf.icon}
                    <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">{sf.factor}</h3>
                  </div>
                  <p className="mt-2 text-sm text-zinc-500 leading-relaxed">{sf.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <strong className="text-zinc-900 dark:text-zinc-100">Algorithm: </strong>
              The engine finds the weighted geometric median of all origins using the iterative Weiszfeld algorithm 
              (50 iterations). It then generates candidate points biased toward each origin and around the center. 
              Each candidate is scored on the composite formula:{' '}
              <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-xs dark:bg-zinc-800">
                score = efficiency(0.4) + fairness(0.4) + convenience(0.2)
              </code>
              . Fairness uses normalized variance of travel times. All scoring is deterministic — no ML, no black box.
            </p>
          </div>
        </div>
      </section>

      {/* Architecture */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">Architecture</Badge>
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Built for Scale & Privacy</h2>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {architecture.map((item, i) => (
              <Card key={i} className="group transition-all hover:shadow-md">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors dark:bg-zinc-800">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{item.title}</h3>
                      <p className="text-xs text-emerald-600">{item.tech}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-zinc-500 leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy commitment */}
      <section className="border-t border-zinc-200 bg-zinc-50/50 py-20 dark:border-zinc-800 dark:bg-zinc-950/50">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-900/50">
              <Shield className="h-8 w-8 text-emerald-600" />
            </div>
          </div>
          <h2 className="mt-6 text-3xl font-bold text-zinc-900 dark:text-zinc-100">Privacy is Product</h2>
          <p className="mt-4 text-zinc-500 leading-relaxed">
            We don't treat privacy as compliance theater. It is a core product feature.
            All computation is client-side by default. Shared links contain only minimal 
            coordinate data — no names, no metadata, no tracking pixels. 
            Enterprise customers get on-prem deployment via Helm chart.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {['Client-side Processing', 'No Tracking', 'Minimal Data in Links', 'On-Prem Ready', 'Audit Logging', 'SOC2 Path'].map((tag) => (
              <Badge key={tag} variant="outline">{tag}</Badge>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Try it now</h2>
          <p className="mt-3 text-zinc-500">No sign-up. No credit card. Just enter locations and go.</p>
          <Link to="/plan" className="mt-8 inline-block">
            <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg gap-2">
              Find a Meeting Point
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
