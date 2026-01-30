type DiffUnit = 'millisecond' | 'second' | 'minute' | 'hour' | 'day';

const pad = (value: number) => value.toString().padStart(2, '0');

const parseDatePart = (dateString: string) => {
  const [year, month, day] = dateString.split('-').map(Number);
  if ([year, month, day].some(part => Number.isNaN(part))) {
    throw new Error(`Invalid date string: ${dateString}`);
  }

  return { year, month, day };
};

const parseTimePart = (timeString: string | undefined) => {
  if (!timeString) {
    return { hour: 0, minute: 0, second: 0, millisecond: 0 };
  }

  const cleanedTime = timeString.trim();
  const [timeSegment, fractionalSegment] = cleanedTime.split('.');
  const [hourStr = '0', minuteStr = '0', secondStr = '0'] = (timeSegment ?? '').split(':');

  const hour = Number(hourStr);
  const minute = Number(minuteStr);
  const second = Number(secondStr);
  const millisecond = fractionalSegment ? Number((fractionalSegment + '000').slice(0, 3)) : 0;

  if ([hour, minute, second, millisecond].some(part => Number.isNaN(part))) {
    throw new Error(`Invalid time string: ${timeString}`);
  }

  return { hour, minute, second, millisecond };
};

const createUtcDate = (
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  second: number,
  millisecond: number
) => {
  return Date.UTC(year, month - 1, day, hour, minute, second, millisecond);
};

const convertLocalToUTC = (dateString: string, timeString: string, timezone?: string) => {
  // Derive the UTC instant that matches the provided local time in the given timezone.
  const { year, month, day } = parseDatePart(dateString);
  const { hour, minute, second, millisecond } = parseTimePart(timeString);
  const targetUtcTimestamp = createUtcDate(year, month, day, hour, minute, second, millisecond);

  if (!timezone || !checkValidTimezone(timezone)) {
    return new Date(targetUtcTimestamp);
  }

  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  const parts = formatter.formatToParts(new Date(targetUtcTimestamp));
  const map: Record<string, string> = {};

  for (const part of parts) {
    if (part.type !== 'literal') {
      map[part.type] = part.value;
    }
  }

  const actualUtcTimestamp = createUtcDate(
    Number(map.year),
    Number(map.month),
    Number(map.day),
    Number(map.hour),
    Number(map.minute),
    Number(map.second),
    millisecond
  );

  const offset = targetUtcTimestamp - actualUtcTimestamp;
  return new Date(targetUtcTimestamp + offset);
};

const getCurrentDateString = () => {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = pad(now.getUTCMonth() + 1);
  const day = pad(now.getUTCDate());
  return `${year}-${month}-${day}`;
};

const containsOffset = (value: string) => /[zZ]|[+-]\d{2}:?\d{2}$/.test(value);

export const checkValidTimezone = (timezone?: string) => {
  if (!timezone) return false;

  try {
    Intl.DateTimeFormat('en-US', { timeZone: timezone });
    return true;
  } catch (e) {
    return false;
  }
};

export const convertTimeToUTC = (time: string, timezone?: string): Date => {
  const currentDate = getCurrentDateString();
  return convertLocalToUTC(currentDate, time, timezone);
};

export const convertDateTimeToUTC = (datetime: string, timezone?: string): Date => {
  if (!timezone || !checkValidTimezone(timezone) || containsOffset(datetime)) {
    return new Date(datetime);
  }

  const normalized = datetime.replace(' ', 'T');
  const [datePart, timePart] = normalized.split('T');
  return convertLocalToUTC(datePart, timePart ?? '00:00:00', timezone);
};

export const getNowUTC = () => {
  return new Date();
};

export const convertStartOfDayToUTC = (dateString: string, timezone?: string) => {
  return convertLocalToUTC(dateString, '00:00:00.000', timezone);
};

export const convertEndOfDayToUTC = (dateString: string, timezone?: string) => {
  return convertLocalToUTC(dateString, '23:59:59.999', timezone);
};

export const diffTwoTime = (start: Date, end: Date, type: DiffUnit = 'millisecond') => {
  const startTime = start.getTime();
  const endTime = end.getTime();
  const diffMs = endTime - startTime;

  switch (type) {
    case 'second':
      return diffMs / 1000;
    case 'minute':
      return diffMs / (1000 * 60);
    case 'hour':
      return diffMs / (1000 * 60 * 60);
    case 'day':
      return diffMs / (1000 * 60 * 60 * 24);
    default:
      return diffMs;
  }
};
