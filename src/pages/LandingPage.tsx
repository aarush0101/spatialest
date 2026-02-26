import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  MapPin, Clock, Shield, Share2, Navigation, Building2,
  Users, Truck, GraduationCap, ArrowRight, Zap, Eye,
  Lock, Code, Globe, ChevronRight
} from 'lucide-react';

const features = [
  {
    icon: <Navigation className="h-6 w-6" />,
    title: 'Decision Engine',
    description: 'Multi-origin + time windows + mode + traffic → ranked locations with explainable scoring.',
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: 'Privacy-First',
    description: 'Generalized inputs, consented GPS optional, minimal metadata retention, on-prem ready.',
  },
  {
    icon: <Share2 className="h-6 w-6" />,
    title: 'Shareable Artifacts',
    description: 'Short links & embeds that show recommendations and reasoning. The viral primitive.',
  },
  {
    icon: <Clock className="h-6 w-6" />,
    title: 'Time-Aware ETAs',
    description: 'Historical + real-time traffic, congestion-aware routing, precomputed matrices.',
  },
  {
    icon: <Code className="h-6 w-6" />,
    title: 'Developer-First API',
    description: 'REST & SDK integrations for calendar, CRM, expense/mileage, webhooks.',
  },
  {
    icon: <Eye className="h-6 w-6" />,
    title: 'Explainable Decisions',
    description: 'Every recommendation comes with transparent scoring factors and reasoning.',
  },
];

const useCases = [
  {
    icon: <Building2 className="h-8 w-8 text-blue-500" />,
    title: 'Real Estate',
    description: 'Plan multi-property visits so clients arrive on time with minimal driving.',
    tag: 'High LTV',
    color: 'from-blue-500/10 to-blue-600/5',
  },
  {
    icon: <Users className="h-8 w-8 text-emerald-500" />,
    title: 'Meetings',
    description: 'Pick a place where all parties arrive simultaneously with minimal total travel.',
    tag: 'Viral',
    color: 'from-emerald-500/10 to-emerald-600/5',
  },
  {
    icon: <Truck className="h-8 w-8 text-amber-500" />,
    title: 'Logistics',
    description: 'Route vehicles while accounting for driver breaks, welfare, and return trips.',
    tag: 'Enterprise',
    color: 'from-amber-500/10 to-amber-600/5',
  },
  {
    icon: <GraduationCap className="h-8 w-8 text-violet-500" />,
    title: 'Field Trips',
    description: 'Keep groups together and adjust pacing for delays and conditions.',
    tag: 'Education',
    color: 'from-violet-500/10 to-violet-600/5',
  },
];

const metrics = [
  { value: '<10ms', label: 'Decision latency (cached)' },
  { value: '99.9%', label: 'Uptime SLA target' },
  { value: '$0', label: 'Viewer sign-up required' },
  { value: '7+', label: 'Scoring factors per decision' },
];

export function LandingPage() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50/50 via-white to-white dark:from-emerald-950/20 dark:via-zinc-950 dark:to-zinc-950" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-emerald-100/40 blur-3xl dark:bg-emerald-900/20" />
          <div className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-teal-100/30 blur-3xl dark:bg-teal-900/10" />
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-6 gap-1.5 px-3 py-1">
              <Zap className="h-3 w-3" />
              Developer-first location platform
            </Badge>
            
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl dark:text-zinc-100">
              Turn maps into{' '}
              <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                decision infrastructure
              </span>
            </h1>
            
            <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Where to meet, route, geofence, plan multi-stop visits — exposed as explainable, 
              privacy-first artifacts and APIs. Shareable like a Calendly link, integrated like infrastructure.
            </p>
            
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link to="/plan">
                <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-500/25 gap-2">
                  Find a Meeting Point
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="gap-2">
                  How It Works
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Hero visual - mini map preview */}
          <div className="mx-auto mt-16 max-w-4xl">
            <div className="relative rounded-2xl border border-zinc-200 bg-white p-2 shadow-2xl shadow-zinc-900/10 dark:border-zinc-800 dark:bg-zinc-900">
              <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 p-8 dark:from-emerald-950/30 dark:to-teal-950/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500 shadow-sm">
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Optimal Meeting Point Found</p>
                      <p className="text-xs text-zinc-500">Score: 94/100 &middot; 3 participants &middot; Driving</p>
                    </div>
                  </div>
                  <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">Fair &amp; Efficient</Badge>
                </div>
                
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {['Alice — 12 min', 'Bob — 15 min', 'Carol — 11 min'].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 rounded-lg bg-white/80 px-3 py-2 text-sm dark:bg-zinc-900/50">
                      <div className={`h-2.5 w-2.5 rounded-full ${['bg-blue-500', 'bg-red-500', 'bg-emerald-500'][i]}`} />
                      <span className="text-zinc-700 dark:text-zinc-300">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center gap-4 text-xs text-zinc-500">
                  <span className="flex items-center gap-1"><Lock className="h-3 w-3" /> Privacy-first</span>
                  <span className="flex items-center gap-1"><Share2 className="h-3 w-3" /> Shareable link</span>
                  <span className="flex items-center gap-1"><Globe className="h-3 w-3" /> No sign-up to view</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics bar */}
      <section className="border-y border-zinc-200 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-950/50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
          {metrics.map((m, i) => (
            <div key={i} className="text-center">
              <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">{m.value}</p>
              <p className="mt-1 text-sm text-zinc-500">{m.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Systems */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">Core Platform</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
              Location is a decision primitive
            </h2>
            <p className="mt-4 text-lg text-zinc-500">
              Not just visualization — a full decision infrastructure layer with explainable scoring, 
              privacy controls, and workflow integration.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <Card key={i} className="group relative overflow-hidden transition-all hover:shadow-md hover:-translate-y-0.5">
                <CardContent className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 transition-colors group-hover:bg-emerald-500 group-hover:text-white dark:bg-emerald-900/50 dark:text-emerald-400">
                    {feature.icon}
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-zinc-900 dark:text-zinc-100">{feature.title}</h3>
                  <p className="mt-2 text-sm text-zinc-500 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="border-t border-zinc-200 bg-zinc-50/50 py-20 sm:py-28 dark:border-zinc-800 dark:bg-zinc-950/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">Use Cases</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
              Built for real workflows
            </h2>
            <p className="mt-4 text-lg text-zinc-500">
              Workflow embedding &gt; map features. Calendar, CRM, and expense integration is where value lives.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2">
            {useCases.map((uc, i) => (
              <Card key={i} className="group overflow-hidden transition-all hover:shadow-md hover:-translate-y-0.5">
                <CardContent className="p-6">
                  <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${uc.color}`}>
                    {uc.icon}
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{uc.title}</h3>
                    <Badge variant="outline" className="text-xs">{uc.tag}</Badge>
                  </div>
                  <p className="mt-2 text-sm text-zinc-500 leading-relaxed">{uc.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Defensibility / Why Us */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">Why Spatialest</Badge>
            <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
              Infrastructure moat, not just features
            </h2>
          </div>

          <div className="mx-auto mt-16 max-w-3xl space-y-4">
            {[
              { icon: <Zap className="h-5 w-5" />, text: 'Low-COGS via PMTiles + CDN + edge caching — no Mapbox/Google tax' },
              { icon: <Lock className="h-5 w-5" />, text: 'Privacy & on-prem as product — unlocks regulated enterprises (HIPAA, gov)' },
              { icon: <Share2 className="h-5 w-5" />, text: 'Shareable explainable artifact = virality primitive (like Calendly\'s link)' },
              { icon: <Users className="h-5 w-5" />, text: 'Driver-first logistics — optimize welfare, not just efficiency' },
              { icon: <Code className="h-5 w-5" />, text: 'Developer-first: embed via SDK, integrate via API, self-host via Helm chart' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 rounded-xl border border-zinc-200 bg-white p-4 transition-all hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50">
                  {item.icon}
                </div>
                <p className="text-sm text-zinc-700 leading-relaxed pt-2 dark:text-zinc-300">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-700 px-8 py-16 text-center shadow-xl sm:px-16">
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute -left-20 bottom-0 h-60 w-60 rounded-full bg-white/10 blur-2xl" />
            </div>
            <div className="relative">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Stop sending "where should we meet?" texts
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-emerald-100">
                Find the optimal meeting point in seconds. Share it with a link. No sign-up required to view.
              </p>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <Link to="/plan">
                  <Button size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50 shadow-lg gap-2">
                    Try It Now — Free
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
