import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bus, Info, X } from 'lucide-react';

const developers = [
  { name: 'JOHN RAKSHAK', roll: '26K61A4231', role: 'Frontend' },
  { name: 'VIVEK', roll: '26K61A4232', role: 'Frontend' },
  { name: 'SRAVINI', roll: '26K61A4233', role: 'Back End' },
  { name: 'GAGAN TEJA', roll: '26K61A4234', role: 'Back End' },
  { name: 'Mohan Dasarath Ram', roll: '26K61A4235', role: 'Full Stack' },
];

export default function Footer() {
  const [showDevelopers, setShowDevelopers] = useState(false);

  useEffect(() => {
    if (!showDevelopers) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setShowDevelopers(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [showDevelopers]);

  return (
    <footer className="border-t border-navy-100 bg-white">
      <div className="container-page py-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
            <Bus className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-base font-semibold text-navy-900">
              Bus<span className="text-brand-600">Track</span>
            </p>
            <p className="mt-1 text-sm text-navy-500 max-w-xs">
              Simple arrival estimates for everyday bus riders.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-navy-500">
          <Link to="/" className="hover:text-navy-900 transition-colors">Home</Link>
          <Link to="/track" className="hover:text-navy-900 transition-colors">Track Bus</Link>
          <Link to="/about" className="hover:text-navy-900 transition-colors">About</Link>
        </div>

        <div className="text-sm text-navy-400">
          <p>© {new Date().getFullYear()} BusTrack. Demo project.</p>
          <p className="mt-1 text-xs">Arrival times shown are sample data, not live GPS.</p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setShowDevelopers(true)}
        className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy-900 text-white shadow-lg transition-transform hover:scale-105 hover:bg-navy-800 focus:outline-none focus:ring-4 focus:ring-brand-200"
        aria-label="View developer information"
      >
        <Info className="h-5 w-5" aria-hidden="true" />
      </button>

      {showDevelopers && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end bg-navy-950/20 p-4 sm:items-center"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowDevelopers(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="developer-heading"
            className="w-full max-w-md rounded-lg border border-navy-100 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4">
              <h2 id="developer-heading" className="text-lg font-semibold text-navy-950">Developers</h2>
              <button
                type="button"
                onClick={() => setShowDevelopers(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-navy-500 hover:bg-navy-50 hover:text-navy-900"
                aria-label="Close developer information"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto px-5 py-2">
              {developers.map((developer) => (
                <div key={developer.roll} className="flex items-center justify-between gap-4 border-b border-navy-100 py-3 last:border-b-0">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-navy-900">{developer.name}</p>
                    <p className="mt-0.5 text-xs text-navy-500">{developer.role}</p>
                  </div>
                  <p className="shrink-0 text-sm font-medium tabular-nums text-navy-700">{developer.roll}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </footer>
  );
}
