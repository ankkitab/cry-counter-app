import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@cry_counter_log_v1';

/** Local calendar day `YYYY-MM-DD` (device timezone). */
export function localDateString(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export async function loadCryDates(): Promise<string[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === 'string');
  } catch {
    return [];
  }
}

/** Appends one log for today; returns full list after save. */
export async function addCryForToday(): Promise<string[]> {
  const dates = await loadCryDates();
  dates.push(localDateString());
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(dates));
  return dates;
}

export function countForDate(dates: string[], day: string): number {
  return dates.filter((d) => d === day).length;
}

export function countToday(dates: string[]): number {
  return countForDate(dates, localDateString());
}
