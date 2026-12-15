import { Link } from 'react-router-dom';
import { Clock, ChevronRight } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatEta, formatTime } from '../utils/time';

export default function BusRow({ bus, stopName, arrivalMinutes, delay }) {
  return (
    <Link
      to={`/bus/${bus.id}`}
      className="flex items-center gap-4 p-4 sm:p-5 bg-white rounded-xl border border-navy-100 shadow-card hover:shadow-card-hover hover:border-navy-200 transition-all group"
    >
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-navy-900 text-white font-semibold text-sm">
        {bus.number}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="text-sm font-semibold text-navy-900 truncate">{bus.routeName}</p>
          <StatusBadge status={bus.status} />
        </div>
        <p className="mt-1 text-xs text-navy-500 truncate">
          {stopName ? `Arriving at ${stopName}` : bus.direction}
        </p>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-lg font-semibold text-navy-900">{formatEta(arrivalMinutes)}</p>
        <p className="mt-0.5 text-xs text-navy-500 flex items-center justify-end gap-1">
          <Clock className="h-3 w-3" aria-hidden="true" />
          {formatTime(arrivalMinutes)}
          {delay > 0 && <span className="text-amber-600">+{delay}</span>}
        </p>
      </div>
      <ChevronRight className="h-5 w-5 text-navy-300 group-hover:text-navy-500 flex-shrink-0 hidden sm:block" aria-hidden="true" />
    </Link>
  );
}
