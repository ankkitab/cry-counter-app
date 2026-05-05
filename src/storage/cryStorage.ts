import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@cry_counter_log_v1';

export type CryType = 'soft' | 'ugly' | 'major';

export type CryLogEntry = {
  date: string;
  type: CryType;
};

const CRY_TYPES: ReadonlySet<string> = new Set(['soft', 'ugly', 'major']);

function isCryType(x: string): x is CryType {
  return CRY_TYPES.has(x);
}

/** Local calendar day `YYYY-MM-DD` (device timezone). */
export function localDateString(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function normalizeEntry(raw: unknown): CryLogEntry | null {
  if (!raw || typeof raw !== 'object') return null;
  const rec = raw as Record<string, unknown>;
  if (typeof rec.date !== 'string' || typeof rec.type !== 'string') return null;
  if (!isCryType(rec.type)) return null;
  return { date: rec.date, type: rec.type };
}

/**
 * Supports legacy format: JSON array of `YYYY-MM-DD` strings (upgrade to typed entries).
 */
function parseStoredJson(parsed: unknown): CryLogEntry[] {
  if (!Array.isArray(parsed) || parsed.length === 0) return [];

  if (typeof parsed[0] === 'string') {
    return parsed
      .filter((x): x is string => typeof x === 'string')
      .map((date) => ({ date, type: 'soft' as CryType }));
  }

  return parsed
    .map(normalizeEntry)
    .filter((e): e is CryLogEntry => e !== null);
}

export async function loadCryEntries(): Promise<CryLogEntry[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    return parseStoredJson(parsed);
  } catch {
    return [];
  }
}

async function persist(entries: CryLogEntry[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

/**
 * Append one log for today with a cry type. Migrates legacy string-only data on first save.
 */
export async function addCryForToday(type: CryType): Promise<CryLogEntry[]> {
  const entries = await loadCryEntries();
  entries.push({ date: localDateString(), type });
  await persist(entries);
  return entries;
}

export function countForDate(entries: CryLogEntry[], day: string): number {
  return entries.filter((e) => e.date === day).length;
}

export function countToday(entries: CryLogEntry[]): number {
  return countForDate(entries, localDateString());
}

/** Days that have at least one log (for calendar dots). */
export function uniqueDays(entries: CryLogEntry[]): string[] {
  return [...new Set(entries.map((e) => e.date))];
}
