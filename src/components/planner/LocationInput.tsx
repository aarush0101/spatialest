import { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MapPin, X, Search, Loader2 } from 'lucide-react';
import { searchAddresses } from '@/lib/geocoding';
import { useDebounce } from '@/hooks/useDebounce';
import type { LatLng } from '@/lib/types';

interface LocationInputProps {
  value: string;
  color: string;
  label: string;
  placeholder?: string;
  onSelect: (address: string, coordinates: LatLng) => void;
  onRemove?: () => void;
  canRemove?: boolean;
}

export function LocationInput({
  value,
  color,
  label,
  placeholder = 'Enter an address...',
  onSelect,
  onRemove,
  canRemove = false,
}: LocationInputProps) {
  const [query, setQuery] = useState(value);
  const [suggestions, setSuggestions] = useState<Array<{ coordinates: LatLng; displayName: string }>>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const debouncedQuery = useDebounce(query, 400);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    if (debouncedQuery.length < 3 || debouncedQuery === value) {
      setSuggestions([]);
      return;
    }

    let cancelled = false;
    setIsSearching(true);

    searchAddresses(debouncedQuery).then((results) => {
      if (!cancelled) {
        setSuggestions(results);
        setShowSuggestions(results.length > 0);
        setIsSearching(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery, value]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectSuggestion = (suggestion: { coordinates: LatLng; displayName: string }) => {
    setQuery(suggestion.displayName);
    setShowSuggestions(false);
    setSuggestions([]);
    onSelect(suggestion.displayName, suggestion.coordinates);
  };

  return (
    <div ref={wrapperRef} className="relative">
      <div className="flex items-center gap-2">
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow-sm"
          style={{ backgroundColor: color }}
        >
          {label.charAt(0).toUpperCase()}
        </div>
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <Input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (e.target.value.length >= 3) setShowSuggestions(true);
            }}
            onFocus={() => {
              if (suggestions.length > 0) setShowSuggestions(true);
            }}
            placeholder={placeholder}
            className="pl-9 pr-8"
          />
          {isSearching && (
            <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-zinc-400" />
          )}
        </div>
        {canRemove && onRemove && (
          <Button variant="ghost" size="icon" onClick={onRemove} className="h-8 w-8 shrink-0 text-zinc-400 hover:text-red-500">
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Suggestions dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute left-10 right-0 z-50 mt-1 max-h-60 overflow-auto rounded-lg border border-zinc-200 bg-white shadow-lg dark:border-zinc-700 dark:bg-zinc-900">
          {suggestions.map((suggestion, i) => (
            <button
              key={i}
              className="flex w-full items-start gap-2 px-3 py-2.5 text-left text-sm transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800"
              onClick={() => handleSelectSuggestion(suggestion)}
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400" />
              <span className="text-zinc-700 dark:text-zinc-300 line-clamp-2">{suggestion.displayName}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
