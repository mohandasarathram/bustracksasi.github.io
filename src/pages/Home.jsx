import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, MapPin, Clock, ArrowRight, CheckCircle2, Bell, TrendingUp, Users } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import BusCard from '../components/BusCard';
import { BUSES } from '../data/buses';
import { getPrimaryArrival } from '../utils/time';

const steps = [
  {
    icon: Search,
    title: 'Search your bus',
    description: 'Enter a bus number, route name, or your stop to find the bus you need.',
  },
  {
    icon: MapPin,
    title: 'Pick your stop',
    description: 'Choose the stop you are waiting at to see arrivals relevant to you.',
  },
  {
    icon: Clock,
    title: 'Know your arrival',
    description: 'See the estimated arrival time and status so you can plan with confidence.',
  },
];

const benefits = [
  {
    icon: Clock,
    title: 'Save time every day',
    description: 'Stop guessing. Know when to leave so you spend less time waiting at the stop.',
  },
  {
    icon: Bell,
    title: 'Clear bus status',
    description: 'See at a glance whether your bus is on time, delayed, or approaching.',
  },
  {
    icon: TrendingUp,
    title: 'Plan your journey',
    description: 'Check upcoming arrivals and full routes to pick the best option for your trip.',
  },
  {
    icon: Users,
    title: 'Built for daily riders',
    description: 'Designed for students, commuters, and anyone who relies on public buses.',
  },
];

export default function Home() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = () => {
    const q = query.trim();
    if (q) {
      navigate(`/track?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/track');
    }
  };

  // Pick a few buses for the "live-looking" demo section
  const demoBuses = BUSES.slice(0, 3).map((bus) => {
    const primary = getPrimaryArrival(bus);
    return { bus, ...primary };
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-navy-100 bg-white">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-50 blur-3xl" />
          <div className="absolute top-32 -left-16 h-56 w-56 rounded-full bg-navy-50 blur-3xl" />
        </div>
        <div className="container-page relative py-16 sm:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                Smarter daily commutes
              </p>
              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-navy-950 leading-[1.1]">
                Stop waiting.
                <span className="block text-brand-600">Start knowing.</span>
              </h1>
              <p className="mt-5 text-lg text-navy-600 max-w-xl leading-relaxed">
                Know when your bus arrives. Save time on every journey with simple, clear arrival estimates.
              </p>

              <div className="mt-8 max-w-xl">
                <SearchBar
                  value={query}
                  onChange={setQuery}
                  onSubmit={handleSearch}
                  placeholder="Search by bus number or route (e.g. 12A)"
                  buttonLabel="Track My Bus"
                />
                <p className="mt-3 text-xs text-navy-400">
                  Try: <button type="button" onClick={() => { setQuery('12A'); navigate('/track?q=12A'); }} className="underline decoration-navy-300 hover:text-navy-700">12A</button>
                  {', '}
                  <button type="button" onClick={() => { setQuery('Central Station'); navigate('/track?q=Central%20Station'); }} className="underline decoration-navy-300 hover:text-navy-700">Central Station</button>
                  {', or '}
                  <button type="button" onClick={() => { setQuery('24'); navigate('/track?q=24'); }} className="underline decoration-navy-300 hover:text-navy-700">24</button>
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-navy-500">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-600" />
                  Free to use
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-600" />
                  No sign-up needed
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-600" />
                  Works on any device
                </span>
              </div>
            </div>

            {/* Demo arrival card */}
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-brand-50 to-navy-50/50" aria-hidden="true" />
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-semibold text-navy-900">Live arrivals</p>
                    <p className="text-xs text-navy-500 mt-0.5">Near Central Station</p>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white border border-navy-100 px-3 py-1 text-xs text-navy-500">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-60 animate-ping" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
                    </span>
                    Demo preview
                  </span>
                </div>
                <div className="space-y-3">
                  {demoBuses.map(({ bus, stopName, arrivalMinutes, delay }) => (
                    <BusCard
                      key={bus.id}
                      bus={bus}
                      stopName={stopName}
                      arrivalMinutes={arrivalMinutes}
                      delay={delay}
                      compact
                    />
                  ))}
                </div>
                <p className="mt-4 text-[11px] text-navy-400 text-center">
                  Sample schedule data for demonstration purposes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand-700">How it works</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-navy-950">
              Find your bus in seconds
            </h2>
            <p className="mt-4 text-lg text-navy-600">
              Three simple steps to know exactly when your bus will arrive.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative card p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700 border border-brand-100">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold tracking-wider text-navy-300">0{index + 1}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-navy-900">{step.title}</h3>
                  <p className="mt-2 text-sm text-navy-600 leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 sm:py-20 bg-white border-y border-navy-100">
        <div className="container-page">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <p className="text-sm font-semibold text-brand-700">Why BusTrack</p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-navy-950">
                Made for people who ride the bus every day
              </h2>
              <p className="mt-4 text-lg text-navy-600 leading-relaxed">
                BusTrack gives you the information you actually need at the bus stop — nothing more, nothing less. No clutter, no confusion.
              </p>
              <Link
                to="/track"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-medium text-white hover:bg-navy-800 transition-colors"
              >
                Open the tracker
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {benefits.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="p-5 rounded-2xl border border-navy-100 bg-[#FAFBFC]">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-navy-100 text-brand-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-navy-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-navy-600 leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="rounded-3xl bg-navy-950 px-6 py-12 sm:px-12 sm:py-14 text-center">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Ready to catch your bus on time?
            </h2>
            <p className="mt-4 text-lg text-navy-200 max-w-2xl mx-auto">
              Check arrival estimates for your route in seconds. No account, no hassle.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/track"
                className="inline-flex items-center justify-center rounded-xl bg-brand-500 px-7 py-3.5 text-base font-medium text-white hover:bg-brand-400 transition-colors w-full sm:w-auto"
              >
                Track My Bus
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center rounded-xl px-7 py-3.5 text-base font-medium text-white/90 hover:text-white border border-white/20 hover:border-white/35 transition-colors w-full sm:w-auto"
              >
                Learn more
              </Link>
            </div>
            <p className="mt-6 text-xs text-navy-400">
              Demo project — arrival times shown are sample data, not live GPS.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
