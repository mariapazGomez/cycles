import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import { CalendarScreen } from '../src/screens/CalendarScreen';
import { fetchCycles, fetchCycleSessions } from '../src/services/planApi';
import { createEvent, deleteEvent, fetchEvents, updateEvent } from '../src/services/eventsApi';
import { ApiError } from '../src/services/httpClient';

const mockNavigate = jest.fn();
jest.mock('@react-navigation/native', () => {
  const ReactModule = require('react');
  return {
    useFocusEffect: (cb: () => void) => ReactModule.useEffect(cb, [cb]),
    useNavigation: () => ({ navigate: mockNavigate }),
  };
});
jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('../src/services/planApi', () => ({ fetchCycles: jest.fn(), fetchCycleSessions: jest.fn() }));
jest.mock('../src/services/eventsApi', () => {
  const actual = jest.requireActual('../src/services/eventsApi');
  return { ...actual, fetchEvents: jest.fn(), createEvent: jest.fn(), updateEvent: jest.fn(), deleteEvent: jest.fn() };
});
jest.mock('../src/components/ProfileAvatar', () => ({ ProfileAvatar: () => null }));

const cycles = fetchCycles as jest.Mock;
const sessions = fetchCycleSessions as jest.Mock;
const events = fetchEvents as jest.Mock;
const create = createEvent as jest.Mock;
const update = updateEvent as jest.Mock;
const remove = deleteEvent as jest.Mock;

const todayIso = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
const occurrence = (date: string, over = {}) => ({
  seriesId: 'ev1', date, isException: false, type: 'training' as const, sport: 'volleyball' as const, title: 'Voleibol',
  startTime: '19:00', durationMin: 90, allDay: false, intensity: 'medium' as const, notes: null, repeat: null, ...over,
});
const cycle = {
  id: 'c1', coachId: 'coach', athleteId: 'athlete', name: 'Ciclo de fuerza', startDate: '2026-11-01', endDate: '2026-12-31',
  status: 'active', isTemplate: false, cycleType: 'mesocycle',
};
const session = (id: string, status: 'completed' | 'pending', day: string) => ({
  id, cycleId: cycle.id, name: `Sesión ${id}`, weekNumber: 1, slotNumber: 1, status, scheduledDate: `${day}T00:00:00.000Z`,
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
const press = async (tree: ReactTestRenderer.ReactTestRenderer, label: string) => {
  await ReactTestRenderer.act(async () => {
    tree.root.find(n => n.props.accessibilityLabel === label && typeof n.props.onPress === 'function').props.onPress();
  });
};
const type = async (tree: ReactTestRenderer.ReactTestRenderer, label: string, value: string) => {
  await ReactTestRenderer.act(async () => {
    tree.root.find(n => n.props.accessibilityLabel === label && typeof n.props.onChangeText === 'function').props.onChangeText(value);
  });
};

beforeEach(() => {
  jest.clearAllMocks();
  cycles.mockResolvedValue([]);
  sessions.mockResolvedValue([]);
  events.mockResolvedValue([]);
});

test('sin ciclo muestra el calendario mensual y sigue cargando los eventos personales', async () => {
  const tree = await mount();
  expect(events).toHaveBeenCalledTimes(1);
  const [from, to] = events.mock.calls[0];
  expect(from <= todayIso() && todayIso() <= to).toBe(true);
  const days = (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86400000 + 1;
  expect(days).toBeGreaterThanOrEqual(28);
  expect(days).toBeLessThanOrEqual(42);
  expect(texts(tree)).toContain('Ciclos');
  expect(texts(tree).some(t => /^[A-Z][a-z]+ \d{4}$/.test(t))).toBe(true);
  expect(texts(tree)).toContain('Aún no tienes un ciclo asignado. Tus eventos personales siguen aquí.');
});

test('un ciclo muestra entrenamientos completados y no marca los pendientes', async () => {
  cycles.mockResolvedValue([cycle]);
  sessions.mockResolvedValue([session('hecha', 'completed', todayIso()), session('pendiente', 'pending', todayIso())]);
  const tree = await mount();
  expect(sessions).toHaveBeenCalledWith(cycle.id);
  expect(texts(tree)).toContain('Sesión hecha');
  expect(texts(tree)).toContain('Completada');
  expect(texts(tree)).not.toContain('Sesión pendiente');
  const today = tree.root.find(n => typeof n.props.accessibilityLabel === 'string' && n.props.accessibilityLabel.includes('Entrenamiento completado: Sesión hecha') && typeof n.props.onPress === 'function');
  expect(today.props.accessibilityState.selected).toBe(true);
});

test('el día combinado muestra el entrenamiento completado y el evento; ambos se pueden abrir', async () => {
  cycles.mockResolvedValue([cycle]);
  sessions.mockResolvedValue([session('hecha', 'completed', todayIso())]);
  events.mockResolvedValue([occurrence(todayIso())]);
  const tree = await mount();
  expect(texts(tree)).toContain('Sesión hecha');
  expect(texts(tree)).toContain('Voleibol');
  await ReactTestRenderer.act(async () => {
    tree.root.find(n => typeof n.props.accessibilityLabel === 'string' && n.props.accessibilityLabel.startsWith('Voleibol: Voleibol') && typeof n.props.onPress === 'function').props.onPress();
  });
  expect(texts(tree)).toContain('Editar actividad');
});

test('agregar una actividad valida, guarda y recarga el mes', async () => {
  const tree = await mount();
  create.mockResolvedValue({ id: 'nuevo' });
  await press(tree, 'Agregar actividad');
  expect(texts(tree)).toContain('Agregar al calendario');
  await press(tree, 'Guardar');
  expect(create).not.toHaveBeenCalled();
  expect(texts(tree)).toContain('Escribe un nombre.');
  await type(tree, 'Nombre', 'Voleibol');
  await press(tree, 'Guardar');
  expect(create).toHaveBeenCalledTimes(1);
  expect(create.mock.calls[0][0]).toMatchObject({ type: 'training', title: 'Voleibol', date: todayIso() });
  expect(events).toHaveBeenCalledTimes(2);
});

test('si guardar falla, la hoja sigue abierta con el mensaje de la API', async () => {
  const tree = await mount();
  create.mockRejectedValue(new ApiError(400, 'La fecha de inicio debe caer en uno de los días de la repetición.'));
  await press(tree, 'Agregar actividad');
  await type(tree, 'Nombre', 'Voleibol');
  await press(tree, 'Guardar');
  expect(texts(tree)).toContain('La fecha de inicio debe caer en uno de los días de la repetición.');
  expect(texts(tree)).toContain('Agregar al calendario');
});

test('editar y eliminar una ocurrencia mantienen su alcance de un solo día', async () => {
  events.mockResolvedValue([occurrence(todayIso(), { repeat: { days: [0, 1, 2, 3, 4, 5, 6], until: null } })]);
  update.mockResolvedValue({});
  remove.mockResolvedValue(undefined);
  const tree = await mount();
  const openEvent = async () => ReactTestRenderer.act(async () => {
    tree.root.find(n => typeof n.props.accessibilityLabel === 'string' && n.props.accessibilityLabel.startsWith('Voleibol: Voleibol') && typeof n.props.onPress === 'function').props.onPress();
  });
  await openEvent();
  await press(tree, 'Guardar');
  expect(update).toHaveBeenCalledWith('ev1', expect.objectContaining({ scope: 'occurrence', occurrenceDate: todayIso() }));
  await openEvent();
  await press(tree, 'Eliminar');
  expect(remove).toHaveBeenCalledWith('ev1', 'occurrence', todayIso());
});

test('si los eventos no cargan, muestra un error y permite reintentar', async () => {
  events.mockRejectedValueOnce(new Error('sin red')).mockResolvedValue([occurrence(todayIso())]);
  const tree = await mount();
  expect(texts(tree)).toContain('No pudimos cargar tus actividades. Tus sesiones sí están al día.');
  await press(tree, 'Reintentar actividades');
  expect(texts(tree)).not.toContain('No pudimos cargar tus actividades. Tus sesiones sí están al día.');
  expect(texts(tree)).toContain('Voleibol');
});

test('las flechas cambian de mes y Hoy regresa al mes actual', async () => {
  const tree = await mount();
  const title = () => texts(tree).find(t => /^[A-Z][a-z]+ \d{4}$/.test(t));
  const first = title();
  await press(tree, 'Mes siguiente');
  expect(title()).not.toBe(first);
  expect(events).toHaveBeenCalledTimes(2);
  await press(tree, 'Ir a hoy');
  expect(title()).toBe(first);
});
