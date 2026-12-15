import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MapPin, Bus as BusIcon, Filter, Clock, Info, SearchX } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import BusRow from '../components/BusRow';
import BusCard from '../components/BusCard';
import StatusBadge from '../components/StatusBadge';
import { BUSES, BUS_STOPS } from '../data/buses';
import { searchBuses, getBusesForStop, getPrimaryArrival, formatTime, formatEta } from '../utils/time';

const TABS = [
  { id: 'bus', label: 'By bus or route' },
  { id: 'stop', label: 'By stop' },
];

function matchesStopName(query) {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  return BUS_STOPS.find((s) => s.toLowerCase().includes(q)) || null;
}

export default function Track() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const initialTab = searchParams.get('mode') === 'stop' ? 'stop' : 'bus';

  const [query, setQuery] = useState(initialQ);
  const [activeQuery, setActiveQuery] = useState(initialQ);
  const [tab, setTab] = useState(initialTab);
  const [statusFilter, setStatusFilter] = useState('all');

  // Sync when URL params change (e.g. coming from home)
  useEffect(() => {
    const q = searchParams.get('q') || '';
    const mode = searchParams.get('mode') === 'stop' ? 'stop' : (q && matchesStopName(q) && !searchBuses(BUSES, q).length ? 'stop' : 'bus');
    setQuery(q);
    setActiveQuery(q);
    setTab(searchParams.get('mode') === 'stop' ? 'stop' : mode);
  }, [searchParams]);

  const handleSearch = () => {
    const q = query.trim();
    setActiveQuery(q);
    const next = new URLSearchParams();
    if (q) next.set('q', q);
    if (tab === 'stop') next.set('mode', 'stop');
    setSearchParams(next, { replace: true });
  };

  const handleTabChange = (nextTab) => {
    setTab(nextTab);
    const next = new URLSearchParams(searchParams);
    if (nextTab === 'stop') next.set('mode', 'stop');
    else next.delete('mode');
    setSearchParams(next, { replace: true });
  };

  const busResults = useMemo(() => {
    let list = searchBuses(BUSES, activeQuery);
    if (statusFilter !== 'all') list = list.filter((b) => b.status === statusFilter);
    return list.map((bus) => {
      const primary = getPrimaryArrival(bus);
      return { bus, ...primary };
    });
  }, [activeQuery, statusFilter]);

  const stopResults = useMemo(() => {
    const q = activeQuery.trim();
    if (!q) {
      // Show a default stop to make the feature discoverable
      return { stopLabel: 'Central Station', items: getBusesForStop(BUSES, 'Central Station') };
    }
    const items = getBusesForStop(BUSES, q);
    // Determine a friendly label for the matched stop
    const matchedName =
      items.length > 0
        ? items[0].stopName
        : BUS_STOPS.find((s) => s.toLowerCase().includes(q.toLowerCase())) || q;
    return { stopLabel: matchedName, items };
  }, [activeQuery]);

  const filteredStopResults = useMemo(() => {
    if (statusFilter === 'all') return stopResults.items;
    return stopResults.items.filter((r) => r.bus.status === statusFilter);
  }, [stopResults, statusFilter]);

  const activeResultsCount = tab === 'bus' ? busResults.length : filteredStopResults.length;

  return (
    <div className="py-8 sm:py-10">
      <div className="container-page">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-brand-700">Bus tracker</p>
            <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-navy-950">
              Track your bus
            </h1>
            <p className="mt-3 text-navy-600 max-w-2xl">
              Search by bus number, route, or stop name to see estimated arrivals. 
              <span className="text-navy-400"> Times shown are demo schedule data.</span>
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800">
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
            Demo data, not live GPS
          </div>
        </div>

        {/* Search + controls */}
        <div className="mt-8 card p-4 sm:p-5">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              <div className="inline-flex rounded-lg border border-navy-200 bg-navy-50/50 p-1 self-start">
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleTabChange(t.id)}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                      tab === t.id
                        ? 'bg-white text-navy-900 shadow-sm border border-navy-100'
                        : 'text-navy-500 hover:text-navy-800'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="flex-1">
                <SearchBar
                  value={query}
                  onChange={setQuery}
                  onSubmit={handleSearch}
                  placeholder={
                    tab === 'stop'
                      ? 'Enter a bus stop name (e.g. Central Station)'
                      : 'Search by bus number or route (e.g. 12A)'
                  }
                  buttonLabel="Search"
                  size="md"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-navy-500">
                <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                Status:
              </span>
              {[
                { id: 'all', label: 'All' },
                { id: 'on-time', label: 'On time' },
                { id: 'approaching', label: 'Approaching' },
                { id: 'delayed', label: 'Delayed' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStatusFilter(f.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium border transition-colors ${
                    statusFilter === f.id
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-white text-navy-600 border-navy-200 hover:border-navy-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
              {activeQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setActiveQuery('');
                    setSearchParams(tab === 'stop' ? { mode: 'stop' } : {}, { replace: true });
                  }}
                  className="ml-auto text-xs font-medium text-navy-500 hover:text-navy-800 underline decoration-navy-300"
                >
                  Clear search
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mt-8">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="text-lg font-semibold text-navy-900">
                {tab === 'stop' ? (
                  <>
                    Buses arriving at <span className="text-brand-700">{stopResults.stopLabel}</span>
                  </>
                ) : activeQuery ? (
                  <>Results for “{activeQuery}”</>
                ) : (
                  'All buses'
                )}
              </h2>
              <p className="mt-1 text-sm text-navy-500">
                {activeResultsCount} {activeResultsCount === 1 ? 'bus' : 'buses'} found
                {tab === 'stop' && !activeQuery && ' (showing a popular stop)'}
              </p>
            </div>
          </div>

          {tab === 'bus' ? (
            busResults.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {busResults.map(({ bus, stopName, arrivalMinutes, delay }) => (
                  <BusCard
                    key={bus.id}
                    bus={bus}
                    stopName={stopName}
                    arrivalMinutes={arrivalMinutes}
                    delay={delay}
                  />
                ))}
              </div>
            ) : (
              <NoResults query={activeQuery} kind="bus" />
            )
          ) : filteredStopResults.length > 0 ? (
            <div className="space-y-3">
              {filteredStopResults.map(({ bus, stopName, arrivalMinutes, delay }) => (
                <BusRow
                  key={`${bus.id}-${stopName}`}
                  bus={bus}
                  stopName={stopName}
                  arrivalMinutes={arrivalMinutes}
                  delay={delay}
                />
              ))}
            </div>
          ) : (
            <NoResults query={activeQuery} kind="stop" />
          )}
        </div>

        {/* Quick stop picks */}
        <div className="mt-10 card p-5 sm:p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
            <MapPin className="h-4 w-4 text-brand-600" aria-hidden="true" />
            Popular stops
          </div>
          <p className="mt-1 text-sm text-navy-500">Jump to arrivals for a common stop.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {BUS_STOPS.slice(0, 8).map((stop) => (
              <button
                key={stop}
                type="button"
                onClick={() => {
                  setTab('stop');
                  setQuery(stop);
                  setActiveQuery(stop);
                  setSearchParams({ q: stop, mode: 'stop' }, { replace: true });
                }}
                className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeQuery.toLowerCase() === stop.toLowerCase() && tab === 'stop'
                    ? 'bg-brand-50 border-brand-200 text-brand-700'
                    : 'bg-white border-navy-200 text-navy-600 hover:border-navy-300 hover:text-navy-900'
                }`}
              >
                {stop}
              </button>
            ))}
          </div>
        </div>

        {/* Small directory note */}
        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-navy-500">
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-navy-400" aria-hidden="true" />
            Looking for a specific route? Open a bus to see its full stop list and schedule.
          </p>
          <Link to="/" className="text-brand-700 font-medium hover:text-brand-800">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

function NoResults({ query, kind }) {
  return (
    <div className="card px-6 py-14 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-50 text-navy-400 border border-navy-100">
        <SearchX className="h-7 w-7" aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-navy-900">No buses found</h3>
      <p className="mt-2 text-sm text-navy-600 max-w-md mx-auto">
        {query ? (
          <>
            We couldn&apos;t find any {kind === 'stop' ? 'buses arriving at' : 'buses matching'}{' '}
            <span className="font-medium text-navy-800">“{query}”</span>. Try another route or bus stop.
          </>
        ) : (
          'Try another route or bus stop.'
        )}
      </p>
      <p className="mt-4 text-xs text-navy-400">
        Suggestions: 12A, 24, Central Station, University Gate
      </p>
    </div>
  );
}
