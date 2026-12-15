import { Search } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search by bus number or route (e.g. 12A)',
  buttonLabel = 'Track My Bus',
  size = 'lg',
  className = '',
}) {
  const isLarge = size === 'lg';
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      className={`flex flex-col sm:flex-row gap-3 ${className}`}
      role="search"
    >
      <label className="relative flex-1">
        <span className="sr-only">Search for a bus</span>
        <Search
          className={`absolute left-4 top-1/2 -translate-y-1/2 text-navy-400 ${isLarge ? 'h-5 w-5' : 'h-4 w-4'}`}
          aria-hidden="true"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full rounded-xl border border-navy-200 bg-white text-navy-900 placeholder:text-navy-400 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-50 ${
            isLarge ? 'h-14 pl-12 pr-4 text-base' : 'h-11 pl-10 pr-4 text-sm'
          }`}
        />
      </label>
      <button
        type="submit"
        className={`inline-flex items-center justify-center rounded-xl bg-brand-600 font-medium text-white shadow-sm transition-colors hover:bg-brand-700 focus:outline-none focus:ring-4 focus:ring-brand-100 ${
          isLarge ? 'h-14 px-7 text-base' : 'h-11 px-5 text-sm'
        }`}
      >
        {buttonLabel}
      </button>
    </form>
  );
}
