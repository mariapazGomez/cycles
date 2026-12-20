import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { CalendarScreen } from '../src/screens/CalendarScreen';
import { fetchCycles, fetchCycleSessions } from '../src/services/planApi';
import { fetchEvents } from '../src/services/eventsApi';
import { toLocalDay } from '../src/utils/planCalendar';

const mockNavigate = jest.fn();

jest.mock('@react-navigation/native', () => {
  const ReactModule = require('react');
  return {
    useNavigation: () => ({ navigate: mockNavigate }),
    useFocusEffect: (cb: () => void) => ReactModule.useEffect(cb, [cb]),
  };
});
jest.mock('react-native-safe-area-context', () => ({ useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }) }));
jest.mock('../src/services/planApi', () => ({ fetchCycles: jest.fn(), fetchCycleSessions: jest.fn() }));
jest.mock('../src/services/eventsApi', () => ({ fetchEvents: jest.fn() }));
jest.mock('../src/components/ProfileAvatar', () => ({ ProfileAvatar: () => null }));

const cycles = fetchCycles as jest.Mock;
const sessions = fetchCycleSessions as jest.Mock;
const events = fetchEvents as jest.Mock;
const cycle = {
  id: 'c1', coachId: 'coach', athleteId: 'athlete', name: 'Ciclo de fuerza', startDate: '2026-11-01', endDate: '2026-12-31',
  status: 'active', isTemplate: false, cycleType: 'mesocycle',
};
const session = (id: string, status: string, day = toLocalDay(new Date())) => ({
  id, cycleId: 'c1', name: `Entrenamiento ${id}`, weekNumber: 1, slotNumber: 1, status, scheduledDate: `${day}T00:00:00.000Z`,
});

async function mount() {
  let tree!: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(async () => {
    tree = ReactTestRenderer.create(<CalendarScreen />);
  });
  return tree;
}
const texts = (tree: ReactTestRenderer.ReactTestRenderer) =>
  tree.root.findAll(n => typeof n.props.children === 'string').map(n => n.props.children as string);

beforeEach(() => {
  jest.clearAllMocks();
  cycles.mockResolvedValue([]);
  sessions.mockResolvedValue([]);
  events.mockResolvedValue([]);
});

test('el calendario mensual muestra sesiones completadas y abre su detalle', async () => {
  cycles.mockResolvedValue([cycle]);
  sessions.mockResolvedValue([session('a', 'completed'), session('b', 'pending')]);
  const tree = await mount();
  expect(texts(tree)).toContain('Entrenamiento a');
  expect(texts(tree)).toContain('Completada');
  expect(texts(tree)).not.toContain('Entrenamiento b');
  await ReactTestRenderer.act(async () => {
    tree.root.find(n => n.props.accessibilityLabel === 'Sesión del coach: Entrenamiento a, hecha. Abrir').props.onPress();
  });
  expect(mockNavigate).toHaveBeenCalledWith('SessionDetail', { sessionId: 'a' });
});

test('sin ciclos conserva el calendario para eventos personales', async () => {
  const tree = await mount();
  expect(texts(tree)).toContain('Aún no tienes un ciclo asignado. Tus eventos personales siguen aquí.');
  expect(events).toHaveBeenCalledTimes(1);
});

test('si falla la carga de ciclos, muestra el error con reintento', async () => {
  cycles.mockRejectedValue(new Error('sin red'));
  const tree = await mount();
  expect(texts(tree)).toContain('No pudimos cargar tus sesiones. Desliza para reintentar.');
});
