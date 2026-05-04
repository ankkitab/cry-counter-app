import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { CalendarProps } from 'react-native-calendars';
import * as cryStorage from '../storage/cryStorage';

type MarkedDates = NonNullable<CalendarProps['markedDates']>;

type CryLogContextValue = {
  dates: string[];
  todayCount: number;
  isLoading: boolean;
  refresh: () => Promise<void>;
  logCryToday: () => Promise<void>;
  markedDates: MarkedDates;
};

const CryLogContext = createContext<CryLogContextValue | null>(null);

export function CryLogProvider({ children }: { children: React.ReactNode }) {
  const [dates, setDates] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    const next = await cryStorage.loadCryDates();
    setDates(next);
  }, []);

  useEffect(() => {
    void refresh().finally(() => setIsLoading(false));
  }, [refresh]);

  const logCryToday = useCallback(async () => {
    await cryStorage.addCryForToday();
    await refresh();
  }, [refresh]);

  const todayCount = useMemo(
    () => cryStorage.countToday(dates),
    [dates],
  );

  const markedDates = useMemo<MarkedDates>(() => {
    const uniqueDays = new Set(dates);
    const out: MarkedDates = {};
    for (const day of uniqueDays) {
      out[day] = { marked: true, dotColor: '#E8A0BF' };
    }
    return out;
  }, [dates]);

  const value = useMemo(
    () => ({
      dates,
      todayCount,
      isLoading,
      refresh,
      logCryToday,
      markedDates,
    }),
    [dates, todayCount, isLoading, refresh, logCryToday, markedDates],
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
