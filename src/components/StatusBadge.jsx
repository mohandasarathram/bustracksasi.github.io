import { STATUS_LABELS } from '../data/buses';

const styles = {
  'on-time': 'bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200',
  delayed: 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-200',
  approaching: 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200',
};

const dotStyles = {
  'on-time': 'bg-brand-500',
  delayed: 'bg-amber-500',
  approaching: 'bg-emerald-500',
};

export default function StatusBadge({ status, className = '' }) {
  const label = STATUS_LABELS[status] || status;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${styles[status] || 'bg-gray-50 text-gray-700 ring-1 ring-gray-200'} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotStyles[status] || 'bg-gray-400'}`} aria-hidden="true" />
      {label}
    </span>
  );
}
