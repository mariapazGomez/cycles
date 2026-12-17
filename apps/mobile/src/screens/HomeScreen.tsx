import React, { useCallback, useMemo, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { TrainingCycle, TrainingSession } from '@cycles/shared';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { ChainBackground } from '../components/ChainBackground';
import { Icon } from '../components/Icon';
import { ProfileAvatar } from '../components/ProfileAvatar';
import { ScreenHeader } from '../components/ScreenHeader';
import { Spinner } from '../components/Spinner';
import { useTabBarClearance } from '../components/FloatingTabBar';
import { TourAnchor } from '../components/tour/TourAnchor';
import { fetchWeeklySummary } from '../services/executionApi';
import { fetchCycles, fetchCycleSessions, fetchMuscleSummary } from '../services/planApi';
import type { TabParamList } from '../navigation/types';
import { calendarWeek, groupByDay, startOfWeek } from '../utils/eventCalendar';
import { planWeekAt, sessionDay, toLocalDay, totalWeeks } from '../utils/planCalendar';
import { GROUPS } from '../utils/muscleSummary';
import { useEvents } from '../hooks/useEvents';
import { Pearl } from '../components/pearl/Pearl';
import { PEARL_KINDS } from '../components/pearl/kinds';
import { kindFor } from '../components/events/eventKinds';
import type { WeeklySummary } from '@cycles/shared';
import { colors, viewColors } from '../theme/colors';
import { cardShadow } from '../theme/elevation';

type Plan = { cycle: TrainingCycle; sessions: TrainingSession[] };
const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const GROUP_KEYS = GROUPS.map(group => group.key);

function CycleRing({ value }: { value: number }) {
  const size = 92;
  const center = size / 2;
  const radius = 37;
  const count = 40;
  const active = Math.round((Math.min(100, Math.max(0, value)) / 100) * count);
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={`${Math.round(value)} % del ciclo transcurrido`}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {Array.from({ length: count }, (_, index) => {
          const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
          const x1 = center + Math.cos(angle) * (radius - 4);
          const y1 = center + Math.sin(angle) * (radius - 4);
          const x2 = center + Math.cos(angle) * (radius + 4);
          const y2 = center + Math.sin(angle) * (radius + 4);
          return (
            <Circle
              key={index}
              cx={(x1 + x2) / 2}
              cy={(y1 + y2) / 2}
              r={2.2}
              fill={index < active ? (index < active / 2 ? colors.blue : colors.brand) : viewColors.track}
            />
          );
        })}
      </Svg>
      <View pointerEvents="none" style={styles.ringLabel}>
        <Text style={styles.ringPercent}>{Math.round(value)} %</Text>
      </View>
    </View>
  );
}

function dateRangeLabel(start: string) {
  const first = new Date(`${start}T00:00:00Z`);
  const last = new Date(`${calendarWeek(start)[6].iso}T00:00:00Z`);
  const monthNames = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  if (first.getUTCMonth() === last.getUTCMonth()) {
    return `${first.getUTCDate()} al ${last.getUTCDate()} de ${monthNames[last.getUTCMonth()]}`;
  }
  return `${first.getUTCDate()} de ${monthNames[first.getUTCMonth()]} al ${last.getUTCDate()} de ${monthNames[last.getUTCMonth()]}`;
}

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  const navigation = useNavigation<BottomTabNavigationProp<TabParamList>>();
  const [plans, setPlans] = useState<Plan[] | undefined>();
  const [hasAnyCycle, setHasAnyCycle] = useState<boolean | undefined>();
  const [weekly, setWeekly] = useState<WeeklySummary | null>(null);
  const [weeklySets, setWeeklySets] = useState<number | null>(null);
  const [selectedDay, setSelectedDay] = useState(() => toLocalDay(new Date()));
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(false);
  const today = toLocalDay(new Date());
  const days = useMemo(() => calendarWeek(today), [today]);
  const events = useEvents(days[0].iso, days[6].iso);
  const eventsByDay = useMemo(() => groupByDay(events.events), [events.events]);

  const load = useCallback(async () => {
    setError(false);
    const results = await Promise.allSettled([
      fetchCycles().then(async cycles => {
        setHasAnyCycle(cycles.length > 0);
        return Promise.all(cycles.filter(cycle => cycle.status === 'active').map(async cycle => ({
          cycle,
          sessions: await fetchCycleSessions(cycle.id),
        })));
      }),
      fetchWeeklySummary(today),
    ]);
    if (results[0].status === 'fulfilled') {
      const nextPlans = results[0].value;
      setPlans(nextPlans);
      const summaries = await Promise.allSettled(nextPlans.map(plan => fetchMuscleSummary(plan.cycle.id)));
      if (summaries.some(result => result.status === 'fulfilled')) {
        const weekStart = startOfWeek(today);
        const sets = summaries.reduce((total, result) => {
          if (result.status !== 'fulfilled') return total;
          return total + result.value.days
            .filter(day => {
              const trainedDay = toLocalDay(new Date(day.trainedAt));
              return trainedDay >= weekStart && trainedDay <= today;
            })
            .reduce((dayTotal, day) => dayTotal + GROUP_KEYS.reduce((sum, key) => sum + (day.sets[key] ?? 0), 0), 0);
        }, 0);
        setWeeklySets(sets);
      } else {
        setWeeklySets(null);
      }
    } else {
      setPlans([]);
      setHasAnyCycle(false);
      setWeeklySets(null);
      setError(true);
    }
    setWeekly(results[1].status === 'fulfilled' ? results[1].value : null);
  }, [today]);

  useFocusEffect(useCallback(() => { void load(); }, [load]));

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  const plan = plans?.[0];
  const currentWeek = plan ? planWeekAt(plan.cycle.startDate, new Date()) : 0;
  const cycleWeeks = plan ? totalWeeks(plan.cycle, plan.sessions) : 0;
  const completed = plan?.sessions.filter(session => session.status === 'completed').length ?? 0;
  const sessionCount = plan?.sessions.length ?? 0;
  const percent = cycleWeeks ? Math.min(100, (Math.min(currentWeek, cycleWeeks) / cycleWeeks) * 100) : 0;
  const sessionsByDay = useMemo(() => {
    const byDay = new Map<string, TrainingSession[]>();
    for (const item of plans ?? []) {
      for (const session of item.sessions) {
        const day = sessionDay(session);
        if (day) byDay.set(day, [...(byDay.get(day) ?? []), session]);
      }
    }
    return byDay;
  }, [plans]);

  return (
    <View style={styles.root}>
      <ChainBackground />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 12, paddingBottom: clearance + 8 }]}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.brand} />}>
        <ScreenHeader title="Inicio" right={<ProfileAvatar />} />

        <TourAnchor id="homeWeek" radius={18} style={styles.weekBlock}>
          <View style={styles.sectionHeading}>
            <Text style={styles.weekTitle}>Tu semana</Text>
            <Text style={styles.weekRange}>{dateRangeLabel(days[0].iso)}</Text>
          </View>
          <View style={styles.week} accessibilityRole="radiogroup" accessibilityLabel="Días de la semana">
            {days.map((day, index) => {
              const sessions = sessionsByDay.get(day.iso) ?? [];
              const dayEvents = eventsByDay[day.iso] ?? [];
              const isSelected = day.iso === selectedDay;
              const isToday = day.iso === today;
              const completedForDay = sessions.some(session => session.status === 'completed');
              return (
                <TouchableOpacity
                  key={day.iso}
                  onPress={() => {
                    setSelectedDay(day.iso);
                    navigation.navigate('Calendar', { date: day.iso });
                  }}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: isSelected }}
                  accessibilityLabel={`${WEEKDAYS[index]} ${day.day}${sessions.length ? `, ${sessions.length} sesiones del coach` : ''}${dayEvents.length ? `, ${dayEvents.length} actividades` : ''}${!sessions.length && !dayEvents.length ? ', sin sesiones ni actividades' : ''}${isToday ? ', hoy' : ''}`}>
                  <View style={[styles.day, isSelected && styles.daySelected]}>
                    <Text style={[styles.dayName, isSelected && styles.dayTextSelected]}>{WEEKDAYS[index]}</Text>
                    <Text style={[styles.dayNumber, isSelected && styles.dayTextSelected, isToday && !isSelected && styles.todayText]}>{day.day}</Text>
                    <View style={[styles.activityMark, (sessions.length > 0 || dayEvents.length > 0) && styles.activityMarkActive, completedForDay && styles.activityMarkDone]}>
                      {sessions.length > 0 ? <Pearl kind={PEARL_KINDS.coachStrength} size={14} /> : dayEvents.length > 0 ? <Pearl kind={kindFor(dayEvents[0])} size={14} /> : null}
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </TourAnchor>

        {plans === undefined ? (
          <View style={styles.loading}><Spinner /></View>
        ) : error ? (
          <View style={styles.card}><Text style={styles.cardTitle}>No pudimos cargar tu inicio</Text><Text style={styles.muted}>Desliza hacia abajo para volver a intentarlo.</Text></View>
        ) : !plan && !hasAnyCycle ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Tu primera semana empieza aquí</Text>
            <Text style={styles.muted}>Cuando tu coach te asigne un ciclo, lo verás en esta pestaña.</Text>
          </View>
        ) : (
          <>
            {plan && !days.some(day => (sessionsByDay.get(day.iso)?.length ?? 0) > 0 || (eventsByDay[day.iso]?.length ?? 0) > 0) && (
              <View style={styles.card}>
                <Text style={styles.cardTitle}>Sin sesiones esta semana</Text>
                <Text style={styles.muted}>Cuando tengas sesiones programadas, aparecerán aquí.</Text>
              </View>
            )}
            {!plan && hasAnyCycle && (
              <View style={styles.card}>
                <Text style={styles.cardTitle}>Sin ciclo activo</Text>
                <Text style={styles.muted}>Cuando tu coach te asigne sesiones, las verás aquí.</Text>
              </View>
            )}
            {plan && (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Avance del ciclo</Text>
              <View style={styles.cycleProgress}>
                <CycleRing value={percent} />
                <View style={styles.cycleCopy}>
                  <Text style={styles.cycleName}>{plan.cycle.name}</Text>
                  <Text style={styles.muted}>{Math.min(Math.max(currentWeek, 1), cycleWeeks)} de {cycleWeeks} semanas</Text>
                  <Text style={styles.muted}>{completed} de {sessionCount} sesiones completadas</Text>
                </View>
              </View>
            </View>
            )}

            <Text style={styles.sectionTitle}>Carga y esfuerzo</Text>
            <View style={styles.metrics}>
              <View style={[styles.card, styles.metricCard]}>
                <Text style={styles.metricLabel}>Series de fuerza</Text>
                <Text style={styles.metricValue}>{weeklySets === null ? '—' : weeklySets}</Text>
                <Text style={styles.muted}>Registradas esta semana</Text>
              </View>
              <View style={[styles.card, styles.metricCard]}>
                <Text style={styles.metricLabel}>Esfuerzo medio</Text>
                <Text style={styles.metricValue}>{weekly?.averageSrpe == null ? 'Sin dato' : `${weekly.averageSrpe.toLocaleString('es-CL')} / 10`}</Text>
                <Text style={styles.muted}>{weekly?.averageSrpe == null ? 'Aún no hay registros' : `Según ${weekly.sessionsDone} sesiones`}</Text>
                <Text style={styles.scaleNote}>Escala de 0 a 10</Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

export function AchievementsScreen() {
  const insets = useSafeAreaInsets();
  const clearance = useTabBarClearance();
  return (
    <View style={styles.root}>
      <ChainBackground />
      <View style={[styles.achievementsContent, { paddingTop: insets.top + 12, paddingBottom: clearance }]}>
        <ScreenHeader title="Logros" right={<ProfileAvatar />} />
        <View style={styles.card}><Text style={styles.cardTitle}>Espacio reservado</Text><Text style={styles.muted}>Los logros se revisarán por separado.</Text></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: viewColors.bg },
  content: { paddingHorizontal: 18, gap: 16 },
  achievementsContent: { flex: 1, paddingHorizontal: 18, gap: 16 },
  sectionHeading: { marginTop: 3 },
  weekBlock: { gap: 8 },
  weekTitle: { color: colors.ink, fontSize: 20, fontWeight: '600' },
  weekRange: { color: colors.inkSecondary, fontSize: 13, marginTop: 2, textTransform: 'capitalize' },
  week: { flexDirection: 'row', justifyContent: 'space-between', gap: 5 },
  day: { width: 43, minHeight: 80, borderRadius: 999, backgroundColor: '#ffffffcc', alignItems: 'center', justifyContent: 'center', gap: 3 },
  daySelected: { backgroundColor: colors.blueTint },
  dayName: { fontSize: 11, color: colors.inkSecondary },
  dayNumber: { fontSize: 16, color: colors.ink, fontWeight: '600' },
  todayText: { color: colors.blue },
  dayTextSelected: { color: colors.blue, fontWeight: '700' },
  activityMark: { height: 15, width: 18, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  activityMarkActive: { backgroundColor: colors.blueTint },
  activityMarkDone: { backgroundColor: colors.okBg },
  card: { backgroundColor: colors.bg, borderRadius: 16, padding: 16, ...cardShadow },
  cardTitle: { color: colors.ink, fontSize: 18, fontWeight: '600' },
  cycleProgress: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 12 },
  cycleCopy: { flex: 1, gap: 5 },
  cycleName: { color: colors.ink, fontSize: 19, fontWeight: '700' },
  muted: { color: colors.inkSecondary, fontSize: 13, lineHeight: 18 },
  ringLabel: { position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' },
  ringPercent: { color: colors.ink, fontSize: 15, fontWeight: '700' },
  sectionTitle: { marginBottom: -8, color: colors.ink, fontSize: 19, fontWeight: '600' },
  metrics: { flexDirection: 'row', gap: 12 },
  metricCard: { flex: 1, minHeight: 145, paddingHorizontal: 13 },
  metricLabel: { color: colors.inkSecondary, fontSize: 13, minHeight: 34 },
  metricValue: { color: colors.ink, fontSize: 25, fontWeight: '700', marginTop: 4, marginBottom: 7 },
  scaleNote: { color: colors.inkSecondary, fontSize: 11, marginTop: 4 },
  loading: { alignItems: 'center', paddingVertical: 40 },
});
