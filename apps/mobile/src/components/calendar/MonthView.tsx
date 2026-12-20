import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { AthleteEventOccurrence } from '@cycles/shared';
import { Pearl } from '../pearl/Pearl';
import { kindFor } from '../events/eventKinds';
import { Icon } from '../Icon';
import { colors, viewColors } from '../../theme/colors';
import { viewShadow } from '../../theme/elevation';
import { useViewScale } from '../../hooks/useViewScale';
import { scaledIcon } from '../../utils/viewScale';
import { WEEKDAY_LETTER, longDay, monthGrid, monthTitle, timeLabel } from '../../utils/eventCalendar';

export interface MonthSession {
  id: string;
  name: string;
  day: string;
  color: string;
  done: true;
}

interface Props {
  year: number;
  month: number;
  today: string;
  selected: string;
  eventsByDay: Record<string, AthleteEventOccurrence[]>;
  sessions: MonthSession[];
  largeText?: boolean;
  onSelect: (iso: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}

const EVENT_LIMIT = 2;
const SESSION_LIMIT = 3;
const PEARL_SIZE = 22;

// Calendario mensual de Ciclos. Los eventos conservan sus perlas; los
// entrenamientos completados se marcan con una barra del color de su ciclo.
export function MonthView({ year, month, today, selected, eventsByDay, sessions, largeText, onSelect, onPrev, onNext, onToday }: Props) {
  const rows = monthGrid(year, month);
  const scale = useViewScale();
  const eventsByDate = eventsByDay;
  const sessionsByDate = useMemo(() => {
    const grouped: Record<string, MonthSession[]> = {};
    sessions.forEach(session => (grouped[session.day] ??= []).push(session));
    return grouped;
  }, [sessions]);
  const cellHeight = Math.max(
    largeText || scale.big ? 64 : rows.length === 6 ? 67 : 77,
    Math.round(77 * scale.font),
  );
  const pearlSize = scaledIcon(PEARL_SIZE, scale);

  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Text style={styles.title} accessibilityRole="header">{monthTitle(year, month)}</Text>
        <TouchableOpacity onPress={onPrev} accessibilityRole="button" accessibilityLabel="Mes anterior" style={styles.arrow} hitSlop={6}>
          <Icon name="chevronLeft" size={21} color={colors.ink} />
        </TouchableOpacity>
        <TouchableOpacity onPress={onToday} accessibilityRole="button" accessibilityLabel="Ir a hoy" style={styles.todayButton}>
          <Text style={styles.todayText}>Hoy</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onNext} accessibilityRole="button" accessibilityLabel="Mes siguiente" style={[styles.arrow, styles.flip]} hitSlop={6}>
          <Icon name="chevronLeft" size={21} color={colors.ink} />
        </TouchableOpacity>
      </View>

      <View style={styles.weekdays}>
        {WEEKDAY_LETTER.map((letter, index) => (
          <Text key={`${letter}-${index}`} style={styles.weekday} accessibilityElementsHidden importantForAccessibility="no">
            {letter}
          </Text>
        ))}
      </View>

      {rows.map(row => (
        <View key={row[0].iso} style={styles.row}>
          {row.map(day => {
            const events = day.inMonth ? eventsByDate[day.iso] ?? [] : [];
            const completed = day.inMonth ? sessionsByDate[day.iso] ?? [] : [];
            const shownEvents = events.slice(0, EVENT_LIMIT);
            const shownSessions = completed.slice(0, SESSION_LIMIT);
            const isToday = day.iso === today;
            const isSelected = day.iso === selected;
            const contents = [
              ...events.map(event => `${kindFor(event).label}: ${event.title}, ${timeLabel(event)}`),
              ...completed.map(session => `Entrenamiento completado: ${session.name}`),
            ];
            const spoken = [
              longDay(day.iso),
              isToday ? 'hoy' : '',
              contents.length ? contents.join('; ') : 'sin actividades',
            ].filter(Boolean).join(', ');

            return (
              <TouchableOpacity
                key={day.iso}
                disabled={!day.inMonth}
                onPress={() => onSelect(day.iso)}
                accessibilityRole="button"
                accessibilityLabel={spoken}
                accessibilityState={{ selected: isSelected, disabled: !day.inMonth }}
                style={[styles.cell, { minHeight: cellHeight }, !day.inMonth && styles.cellOff]}>
                <View style={[styles.number, isToday && styles.numberToday, isSelected && styles.numberSelected]}>
                  <Text style={[styles.numberText, isToday && styles.numberTextToday, isSelected && styles.numberTextSelected]}>{day.day}</Text>
                </View>
                <View style={styles.marks} accessibilityElementsHidden importantForAccessibility="no">
                  <View style={styles.eventMarks}>
                    {shownEvents.map((event, index) => (
                      <Pearl key={`${event.seriesId}-${index}`} kind={kindFor(event)} size={pearlSize} />
                    ))}
                    {events.length > EVENT_LIMIT && <Text style={styles.more}>{`+${events.length - EVENT_LIMIT}`}</Text>}
                  </View>
                  <View style={styles.trainingMarks}>
                    {shownSessions.map(session => <View key={session.id} style={[styles.trainingBar, { backgroundColor: session.color }]} />)}
                    {completed.length > SESSION_LIMIT && <Text style={styles.more}>{`+${completed.length - SESSION_LIMIT}`}</Text>}
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.bg, borderRadius: 16, paddingHorizontal: 2, paddingTop: 12, paddingBottom: 10, marginBottom: 8, ...viewShadow },
  head: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 10 },
  title: { flex: 1, fontSize: 20, fontWeight: '700', color: colors.ink },
  arrow: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 6, backgroundColor: viewColors.surfaceMuted },
  flip: { transform: [{ scaleX: -1 }] },
  todayButton: { minHeight: 44, minWidth: 44, paddingHorizontal: 9, alignItems: 'center', justifyContent: 'center', borderRadius: 6, backgroundColor: viewColors.surfaceMuted },
  todayText: { fontSize: 13, fontWeight: '600', color: colors.ink },
  weekdays: { flexDirection: 'row', marginBottom: 2 },
  weekday: { flex: 1, textAlign: 'center', fontSize: 11, color: colors.inkSecondary, paddingVertical: 5 },
  row: { flexDirection: 'row' },
  cell: { flex: 1, alignItems: 'center', minWidth: 44, paddingTop: 4, paddingBottom: 4 },
  cellOff: { opacity: 0.32 },
  number: { width: 30, height: 30, borderRadius: 15, borderWidth: 1, borderColor: 'transparent', alignItems: 'center', justifyContent: 'center' },
  numberToday: { borderColor: colors.blue },
  numberSelected: { borderColor: colors.blue, backgroundColor: colors.blue },
  numberText: { fontSize: 15, color: colors.ink },
  numberTextToday: { color: colors.blue, fontWeight: '600' },
  numberTextSelected: { color: colors.onBlue, fontWeight: '600' },
  marks: { width: '100%', flex: 1, alignItems: 'center', gap: 3, paddingTop: 2 },
  eventMarks: { minHeight: 22, width: '100%', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 2 },
  trainingMarks: { width: '100%', paddingHorizontal: 3, alignItems: 'center', gap: 2 },
  trainingBar: { width: '100%', height: 4, borderRadius: 3 },
  more: { fontSize: 9, lineHeight: 10, color: colors.inkSecondary },
});
