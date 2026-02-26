import { MapPin, Github, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600">
                <MapPin className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                Spatial<span className="text-emerald-600">est</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-zinc-500">
              Turn location data into explainable, privacy-first decisions. Where to meet, route, plan — exposed as shareable artifacts.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Product</h3>
            <ul className="mt-3 space-y-2">
              <li><Link to="/plan" className="text-sm text-zinc-500 hover:text-zinc-700 transition-colors">Meeting Planner</Link></li>
              <li><Link to="/about" className="text-sm text-zinc-500 hover:text-zinc-700 transition-colors">How It Works</Link></li>
              <li><span className="text-sm text-zinc-400">API (Coming Soon)</span></li>
              <li><span className="text-sm text-zinc-400">SDKs (Coming Soon)</span></li>
            </ul>
          </div>

          {/* Use Cases */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Use Cases</h3>
            <ul className="mt-3 space-y-2">
              <li><span className="text-sm text-zinc-500">Real Estate Tours</span></li>
              <li><span className="text-sm text-zinc-500">Meeting Planning</span></li>
              <li><span className="text-sm text-zinc-500">Fleet Routing</span></li>
              <li><span className="text-sm text-zinc-500">Field Trips</span></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Company</h3>
            <ul className="mt-3 space-y-2">
              <li><span className="text-sm text-zinc-500">Privacy Policy</span></li>
              <li><span className="text-sm text-zinc-500">Terms of Service</span></li>
              <li><span className="text-sm text-zinc-500">SOC2 Compliance</span></li>
            </ul>
            <div className="mt-4 flex gap-3">
              <Github className="h-5 w-5 text-zinc-400 hover:text-zinc-600 cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-zinc-400 hover:text-zinc-600 cursor-pointer transition-colors" />
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-zinc-200 pt-8 dark:border-zinc-800">
          <p className="text-center text-xs text-zinc-400">
            &copy; {new Date().getFullYear()} Spatialest. Privacy-first location intelligence. No tracking. No ad spam.
          </p>
        </div>
      </div>
    </footer>
  );
}
