import { Link } from 'react-router-dom';
import { Clock, MapPin, Users, ShieldCheck, ArrowRight, Bus, Sparkles } from 'lucide-react';

const values = [
  {
    icon: Clock,
    title: 'Respect your time',
    description: 'Waiting without information is frustrating. BusTrack gives you clear arrival estimates so you can plan your day better.',
  },
  {
    icon: MapPin,
    title: 'Simple by design',
    description: 'No cluttered maps or confusing menus. Search, pick your stop, and see when your bus arrives — that’s it.',
  },
  {
    icon: Users,
    title: 'Built for everyday riders',
    description: 'Students, office workers, and daily commuters all share the same problem. BusTrack is designed around that real need.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest and transparent',
    description: 'This demo uses sample schedule data, clearly labeled. A real version would connect to live transit data sources.',
  },
];

export default function About() {
  return (
    <div>
      <section className="border-b border-navy-100 bg-white">
        <div className="container-page py-16 sm:py-20">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              About BusTrack
            </p>
            <h1 className="mt-6 text-4xl sm:text-5xl font-semibold tracking-tight text-navy-950 leading-[1.1]">
              A simpler way to catch your bus
            </h1>
            <p className="mt-5 text-lg text-navy-600 leading-relaxed max-w-2xl">
              BusTrack is a smart public transport tracker concept built to solve one everyday problem: 
              people wasting time at bus stops because they don&apos;t know when their bus will arrive.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-sm font-semibold text-brand-700">The problem</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-950">
                Uncertainty wastes time
              </h2>
              <div className="mt-5 space-y-4 text-navy-600 leading-relaxed">
                <p>
                  Every day, students and commuters wait at bus stops with no clear idea of when their bus will show up. 
                  Some arrive too early and lose time. Others arrive late and miss the bus.
                </p>
                <p>
                  Most people don&apos;t need a complex app with dozens of features. They just need a quick, reliable answer to one question: 
                  <span className="text-navy-900 font-medium"> “When is my bus coming?”</span>
                </p>
                <p>
                  BusTrack focuses on that single moment. It makes arrival information easy to find, easy to read, and useful in under 10 seconds.
                </p>
              </div>
            </div>

            <div className="card p-6 sm:p-8">
              <p className="text-sm font-semibold text-navy-900">What BusTrack helps you do</p>
              <ul className="mt-5 space-y-4">
                {[
                  'Search for a bus by number or route name.',
                  'Find buses arriving at a specific stop.',
                  'See estimated arrival times at a glance.',
                  'Check whether a bus is on time, delayed, or approaching.',
                  'View the full route and upcoming stops for a bus.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-navy-600">
                    <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-200">
                      <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" aria-hidden="true">
                        <path d="M2.5 6.5L4.5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-navy-100">
                <Link
                  to="/track"
                  className="inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:text-brand-800"
                >
                  Try the tracker
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white border-y border-navy-100">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand-700">Our approach</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-950">
              Practical, clear, and people-first
            </h2>
            <p className="mt-4 text-navy-600">
              The design choices behind BusTrack are guided by what commuters actually need at a bus stop.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="rounded-2xl border border-navy-100 bg-[#FAFBFC] p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-navy-100 text-brand-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-navy-900">{value.title}</h3>
                  <p className="mt-2 text-sm text-navy-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="card p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white flex-shrink-0">
                <Bus className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-navy-950">See it in action</h2>
                <p className="mt-2 text-navy-600 max-w-xl">
                  Explore the tracking dashboard to search for buses, check stop arrivals, and view full route details.
                </p>
                <p className="mt-3 text-xs text-navy-400">
                  Note: This is a frontend MVP using sample schedule data (no live GPS feed).
                </p>
              </div>
            </div>
            <Link
              to="/track"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-medium text-white hover:bg-brand-700 transition-colors self-start md:self-auto flex-shrink-0"
            >
              Open Bus Tracker
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
