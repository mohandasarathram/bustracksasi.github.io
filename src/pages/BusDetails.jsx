import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Route, Navigation, Info, CircleDot } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { BUSES } from '../data/buses';
import { formatTime, formatEta, getArrivalAtStop, getDelay, getNextStop, DEMO_NOW_MINUTES } from '../utils/time';

export default function BusDetails() {
  const { busId } = useParams();
  const bus = BUSES.find((b) => b.id.toLowerCase() === (busId || '').toLowerCase());

  if (!bus) {
    return (
      <div className="py-16">
        <div className="container-page">
          <div className="card px-6 py-14 text-center max-w-xl mx-auto">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-50 text-navy-400 border border-navy-100">
              <Route className="h-7 w-7" aria-hidden="true" />
            </div>
            <h1 className="mt-5 text-2xl font-semibold text-navy-900">Bus not found</h1>
            <p className="mt-2 text-sm text-navy-600">
              We couldn&apos;t find a bus with the number “{busId}”. It may not be in our demo data.
            </p>
            <Link
              to="/track"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-medium text-white hover:bg-navy-800 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to tracker
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const nextStop = getNextStop(bus);
  const delay = getDelay(bus);
  const nextArrival = getArrivalAtStop(bus, nextStop);

  return (
    <div className="py-8 sm:py-10">
      <div className="container-page">
        <Link
          to="/track"
          className="inline-flex items-center gap-2 text-sm font-medium text-navy-500 hover:text-navy-900 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to tracker
        </Link>

        {/* Header card */}
        <div className="mt-5 card p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-white font-semibold text-lg">
                {bus.number}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-navy-950">
                    {bus.routeName}
                  </h1>
                  <StatusBadge status={bus.status} />
                </div>
                <p className="mt-2 text-navy-600 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <Route className="h-4 w-4 text-navy-400" aria-hidden="true" />
                    {bus.direction}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-navy-400" aria-hidden="true" />
                    {bus.stops.length} stops
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-navy-400" aria-hidden="true" />
                    Every {bus.frequency} min
                  </span>
                </p>
                {bus.status === 'delayed' && (
                  <p className="mt-3 text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2 inline-block">
                    Running about {delay} minutes behind schedule.
                  </p>
                )}
                {bus.status === 'approaching' && (
                  <p className="mt-3 text-sm text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2 inline-block">
                    Approaching {nextStop} now.
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:min-w-[280px]">
              <div className="rounded-xl bg-[#FAFBFC] border border-navy-100 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-navy-400">Next stop</p>
                <p className="mt-2 text-sm font-semibold text-navy-900">{nextStop}</p>
                <p className="mt-1 text-xs text-navy-500">
                  {nextArrival ? formatEta(nextArrival.arrivalMinutes) : '—'}
                </p>
              </div>
              <div className="rounded-xl bg-[#FAFBFC] border border-navy-100 p-4">
                <p className="text-xs font-medium uppercase tracking-wider text-navy-400">Est. arrival</p>
                <p className="mt-2 text-sm font-semibold text-navy-900">
                  {nextArrival ? formatTime(nextArrival.arrivalMinutes) : '—'}
                </p>
                <p className="mt-1 text-xs text-navy-500">
                  {delay > 0 ? `+${delay} min delay` : 'On schedule'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          {/* Route timeline */}
          <div className="card p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-navy-900">Route &amp; upcoming stops</h2>
                <p className="mt-1 text-sm text-navy-500">
                  Estimated arrival at each stop on this route.
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-2 text-xs text-navy-400">
                <span className="h-2 w-2 rounded-full bg-brand-500" />
                Current position
              </span>
            </div>

            <div className="mt-6">
              <ol className="relative">
                {bus.stops.map((stop, index) => {
                  const arrival = getArrivalAtStop(bus, stop.name);
                  const isCurrent = index === bus.currentStopIndex;
                  const isPassed = index < bus.currentStopIndex;
                  const isNext = index === bus.currentStopIndex + 1;
                  const isLast = index === bus.stops.length - 1;

                  return (
                    <li key={stop.name} className="relative pl-10 pb-7 last:pb-0">
                      {/* vertical line */}
                      {!isLast && (
                        <span
                          className={`absolute left-[11px] top-5 bottom-0 w-px ${
                            isPassed ? 'bg-brand-300' : 'bg-navy-200'
                          }`}
                          aria-hidden="true"
                        />
                      )}

                      {/* dot */}
                      <span
                        className={`absolute left-0 top-0.5 flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                          isCurrent
                            ? 'border-brand-500 bg-brand-500 text-white'
                            : isPassed
                            ? 'border-brand-300 bg-brand-50 text-brand-600'
                            : isNext
                            ? 'border-brand-500 bg-white text-brand-600'
                            : 'border-navy-200 bg-white text-navy-300'
                        }`}
                        aria-hidden="true"
                      >
                        {isCurrent ? (
                          <Navigation className="h-3 w-3" />
                        ) : isPassed ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                        ) : (
                          <span className={`h-1.5 w-1.5 rounded-full ${isNext ? 'bg-brand-500' : 'bg-navy-300'}`} />
                        )}
                      </span>

                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <p className={`text-sm font-medium ${isPassed ? 'text-navy-400' : 'text-navy-900'}`}>
                              {stop.name}
                            </p>
                            {isCurrent && (
                              <span className="inline-flex items-center rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-700 ring-1 ring-inset ring-brand-200">
                                Bus is here
                              </span>
                            )}
                            {isNext && (
                              <span className="inline-flex items-center rounded-full bg-navy-50 px-2 py-0.5 text-[11px] font-semibold text-navy-700 ring-1 ring-inset ring-navy-200">
                                Next stop
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-navy-500">
                            {isPassed
                              ? 'Already passed'
                              : isCurrent
                              ? 'At this stop now'
                              : `Stop ${index + 1} of ${bus.stops.length}`}
                          </p>
                        </div>
                        <div className="sm:text-right">
                          {arrival ? (
                            <>
                              <p className={`text-sm font-semibold ${isPassed ? 'text-navy-400' : 'text-navy-900'}`}>
                                {isPassed ? formatTime(arrival.scheduledMinutes) : formatTime(arrival.arrivalMinutes)}
                              </p>
                              <p className="mt-0.5 text-xs text-navy-500">
                                {isPassed
                                  ? 'Departed'
                                  : isCurrent
                                  ? 'Now'
                                  : formatEta(arrival.arrivalMinutes)}
                                {!isPassed && delay > 0 && (
                                  <span className="text-amber-600"> (+{delay} min)</span>
                                )}
                              </p>
                            </>
                          ) : (
                            <p className="text-sm text-navy-400">—</p>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* Side info */}
          <div className="space-y-5">
            <div className="card p-5">
              <h3 className="text-sm font-semibold text-navy-900">Trip summary</h3>
              <dl className="mt-4 space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-navy-500">Bus number</dt>
                  <dd className="font-medium text-navy-900">{bus.number}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-navy-500">Status</dt>
                  <dd><StatusBadge status={bus.status} /></dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-navy-500">Direction</dt>
                  <dd className="font-medium text-navy-900 text-right">{bus.direction}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-navy-500">Frequency</dt>
                  <dd className="font-medium text-navy-900">Every {bus.frequency} min</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-navy-500">Total stops</dt>
                  <dd className="font-medium text-navy-900">{bus.stops.length}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-navy-500">Next stop</dt>
                  <dd className="font-medium text-navy-900 text-right">{nextStop}</dd>
                </div>
              </dl>
            </div>

            <div className="card p-5">
              <h3 className="text-sm font-semibold text-navy-900">Check another stop</h3>
              <p className="mt-2 text-sm text-navy-600">
                Want to see all buses arriving at a specific stop on this route?
              </p>
              <div className="mt-4 flex flex-col gap-2">
                {bus.stops.map((stop) => (
                  <Link
                    key={stop.name}
                    to={`/track?q=${encodeURIComponent(stop.name)}&mode=stop`}
                    className="flex items-center justify-between gap-3 rounded-lg border border-navy-100 px-3 py-2.5 text-sm text-navy-700 hover:border-navy-200 hover:bg-navy-50/50 transition-colors"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <CircleDot className="h-3.5 w-3.5 text-navy-400 flex-shrink-0" aria-hidden="true" />
                      <span className="truncate">{stop.name}</span>
                    </span>
                    <span className="text-xs text-navy-400 flex-shrink-0">View</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <div className="flex items-start gap-3">
                <Info className="h-4 w-4 text-amber-700 mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-medium text-amber-900">Demo schedule data</p>
                  <p className="mt-1 text-xs text-amber-800 leading-relaxed">
                    Arrival times are sample estimates for this demo. They are not connected to live GPS or a real transit feed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
