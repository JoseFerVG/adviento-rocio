import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CalendarGrid } from './components/CalendarGrid';
import { DayModal } from './components/DayModal';
import { Footer } from './components/Footer';
import { Header, type ActiveTab } from './components/Header';
import { VoucherAlbum } from './components/VoucherAlbum';
import { calendarConfig } from './data/config';
import { adventDays } from './data/days';
import type { DayContent } from './types/calendar';
import { getCountdownToNextLockedDay, isPreviewModeFromUrl } from './utils/dates';
import {
  getOpenedDays,
  getRedeemedVouchers,
  markDayOpened,
  markVoucherRedeemed,
  saveRedeemedVouchers,
  type RedeemedVouchersMap,
} from './utils/storage';

export function App() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [previewMode, setPreviewMode] = useState<boolean>(() => isPreviewModeFromUrl());
  const [activeTab, setActiveTab] = useState<ActiveTab>('calendar');
  const [openedDays, setOpenedDays] = useState<number[]>(() => getOpenedDays());
  const [redeemedVouchers, setRedeemedVouchers] = useState<RedeemedVouchersMap>(() =>
    getRedeemedVouchers()
  );
  const [selectedDay, setSelectedDay] = useState<DayContent | null>(null);
  const [shakeCounts, setShakeCounts] = useState<Record<number, number>>({});
  const [lockedHintDay, setLockedHintDay] = useState<number | null>(null);
  const hintTimerRef = useRef<number | null>(null);

  // Live 1-second clock tick for countdowns
  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  // Cleanup locked-hint timer on unmount
  useEffect(() => {
    return () => {
      if (hintTimerRef.current !== null) {
        window.clearTimeout(hintTimerRef.current);
      }
    };
  }, []);

  const allVoucherDays = useMemo(
    () => adventDays.filter((d) => d.type === 'voucher'),
    []
  );

  const unlockedVoucherCount = useMemo(
    () => allVoucherDays.filter((d) => openedDays.includes(d.day)).length,
    [allVoucherDays, openedDays]
  );

  const nextLocked = useMemo(
    () => getCountdownToNextLockedDay(calendarConfig.year, now),
    [now]
  );

  const handleSelectDay = useCallback((dayContent: DayContent) => {
    const updated = markDayOpened(dayContent.day);
    setOpenedDays(updated);
    setLockedHintDay(null);
    setSelectedDay(dayContent);
  }, []);

  const handleLockedTap = useCallback((dayContent: DayContent) => {
    setShakeCounts((prev) => ({
      ...prev,
      [dayContent.day]: (prev[dayContent.day] ?? 0) + 1,
    }));
    setLockedHintDay(dayContent.day);

    if (hintTimerRef.current !== null) {
      window.clearTimeout(hintTimerRef.current);
    }
    hintTimerRef.current = window.setTimeout(() => {
      setLockedHintDay(null);
    }, 4200);
  }, []);

  const handleDismissHint = useCallback(() => {
    if (hintTimerRef.current !== null) {
      window.clearTimeout(hintTimerRef.current);
      hintTimerRef.current = null;
    }
    setLockedHintDay(null);
  }, []);

  const handleToggleRedeem = useCallback((day: number) => {
    setRedeemedVouchers((prev) => {
      if (prev[day]) {
        const next: RedeemedVouchersMap = { ...prev };
        delete next[day];
        return saveRedeemedVouchers(next);
      }
      return markVoucherRedeemed(day);
    });
  }, []);

  const clearPreviewUrlParam = useCallback(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (url.searchParams.has('preview')) {
      url.searchParams.delete('preview');
      window.history.replaceState({}, '', url.toString());
    }
  }, []);

  const handleExitPreview = useCallback(() => {
    setPreviewMode(false);
    clearPreviewUrlParam();
  }, [clearPreviewUrlParam]);

  const handleTogglePreview = useCallback(() => {
    setPreviewMode((prev) => {
      const next = !prev;
      if (!next) {
        clearPreviewUrlParam();
      }
      return next;
    });
  }, [clearPreviewUrlParam]);

  return (
    <div className="paper-grain flex min-h-dvh flex-col bg-linen text-ink">
      <Header
        config={calendarConfig}
        openedCount={openedDays.length}
        totalDays={adventDays.length}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        unlockedVoucherCount={unlockedVoucherCount}
        totalVoucherCount={allVoucherDays.length}
        previewMode={previewMode}
        onExitPreview={handleExitPreview}
        nextLocked={nextLocked}
      />

      <main className="flex-1 pt-2 pb-4">
        {activeTab === 'calendar' ? (
          <CalendarGrid
            days={adventDays}
            year={calendarConfig.year}
            now={now}
            previewMode={previewMode}
            openedDays={openedDays}
            shakeCounts={shakeCounts}
            lockedHintDay={lockedHintDay}
            onSelectDay={handleSelectDay}
            onLockedTap={handleLockedTap}
            onDismissHint={handleDismissHint}
          />
        ) : (
          <VoucherAlbum
            allVoucherDays={allVoucherDays}
            openedDays={openedDays}
            redeemedVouchers={redeemedVouchers}
            whatsappNumber={calendarConfig.whatsappNumber}
            onToggleRedeem={handleToggleRedeem}
            onGoToCalendar={() => setActiveTab('calendar')}
            onOpenDay={handleSelectDay}
          />
        )}
      </main>

      <Footer
        config={calendarConfig}
        previewMode={previewMode}
        onTogglePreview={handleTogglePreview}
      />

      <DayModal
        dayContent={selectedDay}
        config={calendarConfig}
        redeemedAt={selectedDay ? redeemedVouchers[selectedDay.day] : undefined}
        onClose={() => setSelectedDay(null)}
        onToggleRedeem={handleToggleRedeem}
      />
    </div>
  );
}

export default App;
