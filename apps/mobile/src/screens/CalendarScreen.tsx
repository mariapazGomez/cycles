import React, { useCallback, useMemo, useState } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AthleteEventOccurrence, TrainingCycle, TrainingSession } from '@cycles/shared';
import { RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon } from '../components/Icon';
import { ProfileAvatar } from '../components/ProfileAvatar';
import { Spinner } from '../components/Spinner';
import { ScreenHeader } from '../components/ScreenHeader';
import { useTabBarClearance } from '../components/FloatingTabBar';
import { DayDetail } from '../components/calendar/DayDetail';
import { EventSheet } from '../components/calendar/EventSheet';
import { MonthView, type MonthSession } from '../components/calendar/MonthView';
import { EVENTS_ERROR, useEvents } from '../hooks/useEvents';
import { useViewScale } from '../hooks/useViewScale';
import { fetchCycles, fetchCycleSessions } from '../services/planApi';
import { colors, pearlColors, viewColors } from '../theme/colors';
import { groupByDay, monthOf, monthRange, shiftMonth } from '../utils/eventCalendar';
import { sessionDay, toLocalDay } from '../utils/planCalendar';
import type { AppStackParamList } from '../navigation/types';

interface PlanData {
  cycle: TrainingCycle;
  sessions: TrainingSession[];
}

// La API no asigna un color visual a los ciclos. El calendario usa una paleta
// fija, en el orden estable de inicio de los ciclos activos.
const CYCLE_COLORS = [colors.blue, '#7354c8', pearlColors.green, pearlColors.orange, pearlColors.red];

export function CalendarScreen() {
  const insets = useSafeAreaInsets();
  const scale = useViewScale();
  const clearance = useTabBarClearance();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const [plans, setPlans] = useState<PlanData[] | undefined>(undefined);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cursor, setCursor] = useState(() => monthOf(toLocalDay(new Date())));
  const [selectedDay, setSelectedDay] = useState(() => toLocalDay(new Date()));
  const [eventSheet, setEventSheet] = useState<{ day: string; editing: AthleteEventOccurrence | null } | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const cycles = await fetchCycles();
      const ordered = [...cycles].sort((a, b) => Date.parse(a.startDate) - Date.parse(b.startDate));
      const loaded = await Promise.all(
        ordered.map(async cycle => ({ cycle, sessions: await fetchCycleSessions(cycle.id) })),
      );
      setPlans(loaded);
    } catch {
      setError('No pudimos cargar tus sesiones. Desliza para reintentar.');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const today = toLocalDay(new Date());
  const range = monthRange(cursor.year, cursor.month);
  const monthEvents = useEvents(range.from, range.to);
  const eventsByDay = useMemo(() => groupByDay(monthEvents.events), [monthEvents.events]);

  const sessions = useMemo<MonthSession[]>(
    () =>
      (plans ?? []).flatMap((plan, cycleIndex) =>
        plan.sessions.flatMap(session => {
          const day = sessionDay(session);
          if (session.status !== 'completed' || !day) {
            return [];
          }
          return [{
            id: session.id,
            name: session.name,
            day,
            color: CYCLE_COLORS[cycleIndex % CYCLE_COLORS.length],
            done: true as const,
          }];
        }),
      ),
    [plans],
  );
  const daySessions = sessions.filter(session => session.day === selectedDay);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([load(), monthEvents.reload()]);
    setRefreshing(false);
  };

  const goToday = () => {
    setCursor(monthOf(today));
    setSelectedDay(today);
  };
  const moveMonth = (amount: number) => {
    const next = shiftMonth(cursor.year, cursor.month, amount);
    setCursor(next);
    setSelectedDay(`${next.year}-${String(next.month).padStart(2, '0')}-01`);
  };

  if (plans === undefined && !error) {
    return (
      <View style={styles.centered}>
        <Spinner size={44} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={[styles.content, scale.big && styles.contentNarrow, { paddingTop: insets.top + 8, paddingBottom: clearance }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}>
      <ScreenHeader
        title="Ciclos"
        right={
          <>
            <TouchableOpacity
              onPress={() => setEventSheet({ day: selectedDay, editing: null })}
              accessibilityRole="button"
              accessibilityLabel="Agregar actividad"
              style={styles.addButton}>
              <Icon name="plus" size={20} color={colors.onBlue} strokeWidth={2.5} />
            </TouchableOpacity>
            <ProfileAvatar />
          </>
        }
      />

      {error && (
        <View style={styles.message}>
          <Text style={styles.error}>{error}</Text>
          <TouchableOpacity onPress={load} accessibilityRole="button" accessibilityLabel="Reintentar" style={styles.retry}>
            <Text style={styles.retryText}>Reintentar</Text>
          </TouchableOpacity>
        </View>
      )}

      {monthEvents.error && (
        <View style={styles.message}>
          <Text style={styles.error}>{EVENTS_ERROR}</Text>
          <TouchableOpacity onPress={monthEvents.reload} accessibilityRole="button" accessibilityLabel="Reintentar actividades" style={styles.retry}>
            <Text style={styles.retryText}>Reintentar</Text>
          </TouchableOpacity>
        </View>
      )}

      <MonthView
        year={cursor.year}
        month={cursor.month}
        today={today}
        selected={selectedDay}
        eventsByDay={eventsByDay}
        sessions={sessions}
        largeText={scale.big}
        onSelect={setSelectedDay}
        onPrev={() => moveMonth(-1)}
        onNext={() => moveMonth(1)}
        onToday={goToday}
      />

      {!error && plans?.length === 0 && (
        <View style={styles.note}>
          <Text style={styles.noteText}>Aún no tienes un ciclo asignado. Tus eventos personales siguen aquí.</Text>
        </View>
      )}

      {monthEvents.loading && <Text style={styles.status}>Cargando tus actividades…</Text>}
      {!monthEvents.loading && !monthEvents.error && sessions.length === 0 && monthEvents.events.length === 0 && (
        <Text style={styles.status}>Aún no hay actividades este mes.</Text>
      )}

      <DayDetail
        day={selectedDay}
        events={eventsByDay[selectedDay] ?? []}
        sessions={daySessions}
        onOpenEvent={event => setEventSheet({ day: event.date, editing: event })}
        onOpenSession={sessionId => navigation.navigate('SessionDetail', { sessionId })}
        onAdd={() => setEventSheet({ day: selectedDay, editing: null })}
      />

      <EventSheet
        visible={eventSheet !== null}
        day={eventSheet?.day ?? today}
        editing={eventSheet?.editing ?? null}
        onClose={() => setEventSheet(null)}
        onChanged={monthEvents.reload}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  addButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.blue, alignItems: 'center', justifyContent: 'center' },
  container: { flex: 1, backgroundColor: viewColors.bg },
  content: { paddingHorizontal: 16 },
  contentNarrow: { paddingHorizontal: 4 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: viewColors.bg },
  message: { marginBottom: 8 },
  error: { color: colors.painInk, fontSize: 14 },
  retry: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  retryText: { color: colors.blue, fontSize: 14, fontWeight: '700' },
  note: { backgroundColor: colors.bg, borderRadius: 16, padding: 14, marginTop: 8 },
  noteText: { color: colors.inkSecondary, fontSize: 14, lineHeight: 20 },
  status: { color: colors.inkSecondary, fontSize: 14, textAlign: 'center', paddingVertical: 16 },
});
