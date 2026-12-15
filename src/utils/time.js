// Utility helpers for working with the demo schedule data.
// "Now" is fixed to a realistic morning time so the demo feels consistent.
export const DEMO_NOW_MINUTES = 8 * 60 + 28; // 08:28 AM

export function formatTime(totalMinutes) {
  const minsInDay = ((totalMinutes % (24 * 60)) + 24 * 60) % (24 * 60);
  const hours24 = Math.floor(minsInDay / 60);
  const minutes = minsInDay % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${String(minutes).padStart(2, '0')} ${period}`;
}

export function minutesFromNow(targetMinutes, now = DEMO_NOW_MINUTES) {
  return targetMinutes - now;
}

export function formatEta(targetMinutes, now = DEMO_NOW_MINUTES) {
  const diff = minutesFromNow(targetMinutes, now);
  if (diff <= 0) return 'Due now';
  if (diff === 1) return '1 min';
  return `${diff} min`;
}

export function getDelay(bus) {
  return bus.status === 'delayed' ? (bus.delayMinutes || 0) : 0;
}

// Compute the scheduled arrival of a bus at a given stop (minutes from midnight).
export function getArrivalAtStop(bus, stopName, now = DEMO_NOW_MINUTES) {
  const stop = bus.stops.find((s) => s.name.toLowerCase() === stopName.toLowerCase());
  if (!stop) return null;
  const delay = getDelay(bus);

  // Find the next occurrence of this bus at the stop relative to "now".
  // Start from the base departure and step by frequency.
  let departure = bus.baseDeparture;
  // advance until the arrival at this stop is in a reasonable window (next 120 min)
  let arrival = departure + stop.offset + delay;
  let guard = 0;
  while (arrival < now - 5 && guard < 200) {
    departure += bus.frequency;
    arrival = departure + stop.offset + delay;
    guard++;
  }
  return {
    arrivalMinutes: arrival,
    scheduledMinutes: arrival - delay,
    delay,
    stopOffset: stop.offset,
  };
}

// Get the next N upcoming arrivals for a bus at a stop.
export function getUpcomingArrivals(bus, stopName, count = 3, now = DEMO_NOW_MINUTES) {
  const stop = bus.stops.find((s) => s.name.toLowerCase() === stopName.toLowerCase());
  if (!stop) return [];
  const delay = getDelay(bus);
  let departure = bus.baseDeparture;
  let arrival = departure + stop.offset + delay;
  let guard = 0;
  while (arrival < now - 5 && guard < 200) {
    departure += bus.frequency;
    arrival = departure + stop.offset + delay;
    guard++;
  }
  const results = [];
  for (let i = 0; i < count; i++) {
    const a = arrival + i * bus.frequency;
    results.push({
      arrivalMinutes: a,
      scheduledMinutes: a - delay,
      delay,
    });
  }
  return results;
}

// Find the next stop name for a bus based on its currentStopIndex.
export function getNextStop(bus) {
  const idx = Math.min(bus.currentStopIndex + 1, bus.stops.length - 1);
  return bus.stops[idx].name;
}

export function getStopsRemaining(bus, stopName) {
  const idx = bus.stops.findIndex((s) => s.name.toLowerCase() === stopName.toLowerCase());
  if (idx === -1) return null;
  const remaining = idx - bus.currentStopIndex;
  return Math.max(0, remaining);
}

// Get the "primary" display stop for a bus (its next stop) for dashboard cards.
export function getPrimaryArrival(bus, now = DEMO_NOW_MINUTES) {
  const next = getNextStop(bus);
  const info = getArrivalAtStop(bus, next, now);
  return { stopName: next, ...info };
}

// Search buses by bus number or route name (case-insensitive, partial).
export function searchBuses(buses, query) {
  const q = query.trim().toLowerCase();
  if (!q) return buses;
  return buses.filter((b) => {
    return (
      b.number.toLowerCase().includes(q) ||
      b.routeName.toLowerCase().includes(q) ||
      b.id.toLowerCase().includes(q)
    );
  });
}

// Get all buses that serve a given stop, with their arrival info at that stop.
export function getBusesForStop(buses, stopName, now = DEMO_NOW_MINUTES) {
  const q = stopName.trim().toLowerCase();
  if (!q) return [];
  return buses
    .filter((b) => b.stops.some((s) => s.name.toLowerCase().includes(q)))
    .map((b) => {
      // pick the matching stop name (actual name from route)
      const matchedStop = b.stops.find((s) => s.name.toLowerCase().includes(q));
      const arrival = getArrivalAtStop(b, matchedStop.name, now);
      return {
        bus: b,
        stopName: matchedStop.name,
        ...arrival,
      };
    })
    .sort((a, b) => a.arrivalMinutes - b.arrivalMinutes);
}
