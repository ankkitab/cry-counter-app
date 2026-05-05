import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { CalendarProps } from 'react-native-calendars';
import type { CryLogEntry, CryType } from '../storage/cryStorage';
import * as cryStorage from '../storage/cryStorage';

type MarkedDates = NonNullable<CalendarProps['markedDates']>;

type CryLogContextValue = {
  entries: CryLogEntry[];
  todayCount: number;
  isLoading: boolean;
  refresh: () => Promise<void>;
  logCryToday: (type: CryType) => Promise<void>;
  markedDates: MarkedDates;
};

const CryLogContext = createContext<CryLogContextValue | null>(null);

export function CryLogProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<CryLogEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    const next = await cryStorage.loadCryEntries();
    setEntries(next);
  }, []);

  useEffect(() => {
    void refresh().finally(() => setIsLoading(false));
  }, [refresh]);

  const logCryToday = useCallback(
    async (type: CryType) => {
      await cryStorage.addCryForToday(type);
      await refresh();
    },
    [refresh],
  );

  const todayCount = useMemo(
    () => cryStorage.countToday(entries),
    [entries],
  );

  const markedDates = useMemo<MarkedDates>(() => {
    const days = cryStorage.uniqueDays(entries);
    const out: MarkedDates = {};
    for (const day of days) {
      out[day] = { marked: true, dotColor: '#E8A0BF' };
    }
    return out;
  }, [entries]);

  const value = useMemo(
    () => ({
      entries,
      todayCount,
      isLoading,
      refresh,
      logCryToday,
      markedDates,
    }),
    [
      entries,
      todayCount,
      isLoading,
      refresh,
      logCryToday,
      markedDates,
    ],
  );

  return (
    <CryLogContext.Provider value={value}>{children}</CryLogContext.Provider>
  );
}

export function useCryLog(): CryLogContextValue {
  const ctx = useContext(CryLogContext);
  if (!ctx) {
    throw new Error('useCryLog must be used inside CryLogProvider');
  }
  return ctx;
}
