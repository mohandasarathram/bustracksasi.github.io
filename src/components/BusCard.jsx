import { Link } from 'react-router-dom';
import { Clock, MapPin, ArrowRight, Route } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatTime, formatEta } from '../utils/time';

export default function BusCard({ bus, stopName, arrivalMinutes, delay, compact = false }) {
  const nextStop = bus.stops[Math.min(bus.currentStopIndex + 1, bus.stops.length - 1)].name;
  const stopsRemaining = stopName
    ? Math.max(0, bus.stops.findIndex((s) => s.name.toLowerCase() === stopName.toLowerCase()) - bus.currentStopIndex)
    : Math.max(0, bus.stops.length - 1 - bus.currentStopIndex);

  return (
    <div className={`card p-5 sm:p-6 hover:shadow-card-hover transition-shadow ${compact ? '' : 'h-full'}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white font-semibold text-sm">
            {bus.number}
          </div>
          <div>
            <p className="text-sm font-semibold text-navy-900 leading-tight">{bus.routeName}</p>
            <p className="mt-1 text-xs text-navy-500 flex items-center gap-1.5">
              <Route className="h-3.5 w-3.5" aria-hidden="true" />
              {bus.direction}
            </p>
          </div>
        </div>
        <StatusBadge status={bus.status} />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-navy-400">Arrives in</p>
          <p className="mt-1.5 text-2xl font-semibold text-navy-900 tracking-tight">
            {arrivalMinutes != null ? formatEta(arrivalMinutes) : '—'}
          </p>
          {arrivalMinutes != null && (
            <p className="mt-1 text-xs text-navy-500 flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {formatTime(arrivalMinutes)}
              {delay > 0 && <span className="text-amber-600">(+{delay} min)</span>}
            </p>
          )}
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-navy-400">
            {stopName ? 'Your stop' : 'Next stop'}
          </p>
          <p className="mt-1.5 text-sm font-medium text-navy-900 flex items-start gap-1.5">
            <MapPin className="h-4 w-4 text-brand-600 mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span>{stopName || nextStop}</span>
          </p>
          <p className="mt-2 text-xs text-navy-500">
            {stopsRemaining === 0 ? 'At or before this stop' : `${stopsRemaining} stop${stopsRemaining === 1 ? '' : 's'} away`}
          </p>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-navy-100 flex items-center justify-between gap-4">
        <p className="text-xs text-navy-400">
          {bus.stops.length} stops on this route
        </p>
        <Link
          to={`/bus/${bus.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:text-brand-800 transition-colors"
        >
          View route
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
