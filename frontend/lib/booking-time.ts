export function localMinute(timeZone: string, instant: number) {
  const format = new Intl.DateTimeFormat('sv-SE', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  return format.format(instant).replace(' ', 'T');
}

export function bookingError(value: string, zone: string, now = Date.now()) {
  const wall = Date.parse(value + 'Z');
  if (!Number.isFinite(wall)) return 'Choose a valid date and time.';
  try {
    // Check both offsets around daylight saving transitions.
    const offsets = new Set(
      [-86400000, 86400000].map((delta) => {
        const instant = wall + delta;
        return Date.parse(localMinute(zone, instant) + 'Z') - instant;
      }),
    );
    const matches = Array.from(offsets, (offset) => wall - offset).filter(
      (instant) => localMinute(zone, instant) === value,
    );
    if (matches.length !== 1)
      return 'This time is skipped or repeated when clocks change. Choose another time.';
    return matches[0] > now ? '' : 'Choose a future time in the selected time zone.';
  } catch {
    return 'Enter a valid time zone such as Asia/Kolkata or UTC.';
  }
}
