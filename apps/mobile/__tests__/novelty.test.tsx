import React from 'react';
import { Text } from 'react-native';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { CURRENT_NOVELTY_KEYS, MAX_NOVELTY_SLIDES, MAX_NOVELTY_TEXT, NOVELTIES, noveltyKey, pendingNovelty, visibleSlides } from '@cycles/shared';
import { NoveltyLayer } from '../src/components/novelty/NoveltyLayer';
import { NoveltyDialog } from '../src/components/novelty/NoveltyDialog';
import { canShowNovelty, NOVELTY_DELAY_MS, NOVELTY_VIEWER } from '../src/utils/novelty';
import { useAuth } from '../src/store/AuthContext';

jest.mock('../src/store/AuthContext', () => ({ useAuth: jest.fn() }));
jest.mock('../src/store/TourContext', () => ({ useTour: () => null }));
jest.mock('../src/hooks/useReduceMotion', () => ({ useReduceMotion: () => false }));

const authMock = useAuth as jest.Mock;
const markNewsSeen = jest.fn();
const athlete = (over: object = {}, userOver: object = {}) => ({
  status: 'signedIn',
  welcome: false,
  markNewsSeen,
  user: { id: 'u1', role: 'athlete', tourStatus: 'completed', tourNewsSeen: ['routine-blocks@1', 'athlete-share-session@1', 'athlete-rm-percent@1'], ...userOver },
  ...over,
});

const texts = (r: ReactTestRenderer.ReactTestRenderer) => r.root.findAll(n => (n.type as unknown) === Text).map(t => [t.props.children].flat().join(''));
const press = (r: ReactTestRenderer.ReactTestRenderer, label: string) => {
  const btn = r.root.findAll(n => n.props.accessibilityRole === 'button' && texts({ root: n } as never).includes(label))[0];
  act(() => btn.props.onPress());
};

beforeEach(() => {
  jest.useFakeTimers();
  markNewsSeen.mockClear();
});
const mounted: ReactTestRenderer.ReactTestRenderer[] = [];
const create = (el: Parameters<typeof ReactTestRenderer.create>[0]) => {
  const r = ReactTestRenderer.create(el);
  mounted.push(r);
  return r;
};
afterEach(() => {
  act(() => mounted.splice(0).forEach(r => r.unmount()));
  jest.useRealTimers();
});

describe('ficha athlete-home@1', () => {
  const n = NOVELTIES.find(x => x.key === 'athlete-home')!;
  test('es la novedad móvil de Inicio con tres láminas y animaciones', () => {
    expect(n).toMatchObject({ platforms: ['mobile'], roles: ['athlete'], version: 1 });
    expect(n.slides).toHaveLength(3);
    expect(n.slides.map(slide => slide.demo)).toEqual([
      'athlete-home-week', 'athlete-home-cycle', 'athlete-home-load',
    ]);
    n.slides.forEach(slide => {
      expect(slide.text.length).toBeLessThanOrEqual(MAX_NOVELTY_TEXT);
      expect(slide.demoLabel.length).toBeGreaterThan(0);
    });
  });
  test('las tres láminas muestran su título y su demo correspondiente', () => {
    let r!: ReactTestRenderer.ReactTestRenderer;
    act(() => {
      r = ReactTestRenderer.create(<NoveltyDialog novelty={n} slides={n.slides} onClose={() => {}} />);
    });
    mounted.push(r);
    expect(texts(r)).toContain('Tu semana, a la vista');
    press(r, 'Siguiente');
    expect(texts(r)).toContain('Avance del ciclo');
    press(r, 'Siguiente');
    expect(texts(r)).toContain('Series de fuerza');
    expect(texts(r)).toContain('Esfuerzo medio');
  });
});

describe('ficha athlete-blocks@1', () => {
  const n = NOVELTIES.find(x => x.key === 'athlete-blocks')!;
  test('es de la atleta en móvil, con 2 a 4 slides de texto corto y demostración', () => {
    expect(n).toMatchObject({ platforms: ['mobile'], roles: ['athlete'] });
    expect(n.slides.length).toBeGreaterThanOrEqual(2);
    expect(n.slides.length).toBeLessThanOrEqual(MAX_NOVELTY_SLIDES);
    n.slides.forEach(s => {
      expect(s.text.length).toBeLessThanOrEqual(MAX_NOVELTY_TEXT);
      expect(s.demo).toBeTruthy();
      expect(s.demoLabel.length).toBeGreaterThan(0);
    });
  });
  test('la atleta en móvil la ve; la coach en la web no', () => {
    expect(pendingNovelty(['athlete-home@1', 'routine-blocks@1', 'athlete-share-session@1', 'athlete-rm-percent@1'], NOVELTY_VIEWER)?.key).toBe('athlete-blocks');
    expect(pendingNovelty(['coach-team-session-panel@1', 'coach-team-calendar@1', 'coach-team-events@1', 'coach-team-cycle@1', 'coach-teams@1', 'coach-two-cycles@1', 'cycle-calendar@1', 'coach-rm-percent@1'], { role: 'coach', platform: 'web' })?.key).toBe('routine-blocks');
    expect(pendingNovelty(['athlete-home@1', 'athlete-blocks@1', 'athlete-weekly@1', 'athlete-share-session@1', 'athlete-rm-percent@1'], NOVELTY_VIEWER)).toBeNull();
  });
});

describe('ficha athlete-weekly@1', () => {
  const n = NOVELTIES.find(x => x.key === 'athlete-weekly')!;
  test('es de la atleta en móvil, con 2 slides de texto corto, con demostración y sin condiciones', () => {
    expect(n).toMatchObject({ platforms: ['mobile'], roles: ['athlete'] });
    expect(n.slides).toHaveLength(2);
    n.slides.forEach(sl => {
      expect(sl.text.length).toBeLessThanOrEqual(MAX_NOVELTY_TEXT);
      expect(sl.demo).toBeTruthy();
      expect(sl.when).toBeUndefined();
    });
  });
  test('sale cuando ya vio la de bloques, y una sola a la vez', () => {
    expect(pendingNovelty(['athlete-home@1', 'routine-blocks@1', 'athlete-share-session@1', 'athlete-rm-percent@1'], NOVELTY_VIEWER)?.key).toBe('athlete-blocks');
    expect(pendingNovelty(['athlete-home@1', 'routine-blocks@1', 'athlete-blocks@1', 'athlete-share-session@1', 'athlete-rm-percent@1'], NOVELTY_VIEWER)?.key).toBe('athlete-weekly');
    expect(pendingNovelty(['athlete-home@1', 'routine-blocks@1', 'athlete-blocks@1', 'athlete-weekly@1', 'athlete-share-session@1', 'athlete-rm-percent@1'], NOVELTY_VIEWER)).toBeNull();
  });
  test('las dos demostraciones se dibujan con su descripción', () => {
    let r!: ReactTestRenderer.ReactTestRenderer;
    act(() => {
      r = ReactTestRenderer.create(<NoveltyDialog novelty={n} slides={n.slides} onClose={() => {}} />);
    });
    mounted.push(r);
    expect(texts(r)).toEqual(expect.arrayContaining(['Esta semana', '9 al 15 nov', '0%']));
    press(r, 'Siguiente');
    expect(texts(r)).toEqual(expect.arrayContaining(['Sesiones', '2 de 3', 'Tiempo entrenado', '3 h 20 min', 'Esfuerzo medio', '6,5']));
    expect(r.root.findAll(x => x.props.accessibilityRole === 'image').map(x => x.props.accessibilityLabel)).toContain(n.slides[1].demoLabel);
  });
});

describe('ficha athlete-share-session@1', () => {
  const n = NOVELTIES.find(x => x.key === 'athlete-share-session')!;
  test('es de la atleta en móvil, con 3 slides de texto corto, con demostración y sin condiciones', () => {
    expect(n).toMatchObject({ platforms: ['mobile'], roles: ['athlete'], version: 1 });
    expect(n.slides).toHaveLength(3);
    n.slides.forEach(sl => {
      expect(sl.text.length).toBeLessThanOrEqual(MAX_NOVELTY_TEXT);
      expect(sl.demo).toBeTruthy();
      expect(sl.demoLabel.length).toBeGreaterThan(0);
      expect(sl.when).toBeUndefined();
    });
  });
  test('sale a quien aún no la vio, y una cuenta nueva la recibe ya vista', () => {
    expect(pendingNovelty(['athlete-home@1', 'routine-blocks@1', 'athlete-blocks@1', 'athlete-weekly@1', 'athlete-rm-percent@1'], NOVELTY_VIEWER)?.key).toBe('athlete-share-session');
    expect(CURRENT_NOVELTY_KEYS).toContain('athlete-share-session@1');
  });
  test('no promete nada que la imagen no lleve: nunca pesos, esfuerzo, notas ni nombre', () => {
    expect(n.slides[2].text).toMatch(/Nunca tus pesos, esfuerzo, notas ni tu nombre/);
  });
  test('las tres demostraciones se dibujan con su descripción', () => {
    let r!: ReactTestRenderer.ReactTestRenderer;
    act(() => {
      r = ReactTestRenderer.create(<NoveltyDialog novelty={n} slides={n.slides} onClose={() => {}} />);
    });
    mounted.push(r);
    expect(texts(r)).toEqual(expect.arrayContaining(['Terminaste todos los ejercicios', 'Compartir']));
    press(r, 'Siguiente');
    expect(texts(r)).toEqual(expect.arrayContaining(['Post', 'Historia', 'Sticker', 'Sin fondo']));
    press(r, 'Siguiente');
    expect(texts(r)).toEqual(expect.arrayContaining(['Ejercicios', 'Series', 'Duración', 'Sin pesos, esfuerzo ni notas']));
    expect(r.root.findAll(x => x.props.accessibilityRole === 'image').map(x => x.props.accessibilityLabel)).toContain(n.slides[2].demoLabel);
  });
});

describe('ficha athlete-rm-percent@1 (CYC-313)', () => {
  const n = NOVELTIES.find(x => x.key === 'athlete-rm-percent')!;
  test('es de la atleta en web y móvil, con 1 slide de texto corto, con demostración y sin condiciones', () => {
    expect(n).toMatchObject({ platforms: ['web', 'mobile'], roles: ['athlete'], version: 1 });
    expect(n.slides).toHaveLength(1);
    expect(n.slides[0].title).toBe('Tu peso, calculado');
    expect(n.slides[0].text.length).toBeLessThanOrEqual(MAX_NOVELTY_TEXT);
    expect(n.slides[0].demo).toBe('athlete-rm-percent');
    expect(n.slides[0].when).toBeUndefined();
  });
  test('es la más reciente: sale primero a quien aún no la vio, y una cuenta nueva la recibe ya vista', () => {
    expect(pendingNovelty(['athlete-home@1', 'routine-blocks@1', 'athlete-blocks@1', 'athlete-weekly@1', 'athlete-share-session@1'], NOVELTY_VIEWER)?.key).toBe('athlete-rm-percent');
    expect(CURRENT_NOVELTY_KEYS).toContain('athlete-rm-percent@1');
  });
  test('la demostración se dibuja con su descripción y termina con «72,5 kg»', () => {
    let r!: ReactTestRenderer.ReactTestRenderer;
    act(() => {
      r = ReactTestRenderer.create(<NoveltyDialog novelty={n} slides={n.slides} onClose={() => {}} />);
    });
    mounted.push(r);
    expect(texts(r)).toEqual(expect.arrayContaining(['80 %', 'de tu RM', '72,5 kg', 'tu peso']));
    expect(r.root.findAll(x => x.props.accessibilityRole === 'image').map(x => x.props.accessibilityLabel)).toContain(n.slides[0].demoLabel);
  });
});

describe('canShowNovelty', () => {
  test('solo en una pestaña, sin guía pendiente ni cortina de bienvenida', () => {
    expect(canShowNovelty({ route: 'Today', tourPending: false, welcome: false })).toBe(true);
    expect(canShowNovelty({ route: 'Home', tourPending: false, welcome: false })).toBe(true);
    expect(canShowNovelty({ route: 'ExerciseLog', tourPending: false, welcome: false })).toBe(false);
    expect(canShowNovelty({ route: undefined, tourPending: false, welcome: false })).toBe(false);
    expect(canShowNovelty({ route: 'Today', tourPending: true, welcome: false })).toBe(false);
    expect(canShowNovelty({ route: 'Today', tourPending: false, welcome: true })).toBe(false);
  });
});

describe('NoveltyLayer', () => {
  const render = (route = 'Today') => {
    let r!: ReactTestRenderer.ReactTestRenderer;
    act(() => {
      r = create(<NoveltyLayer route={route} />);
    });
    return r;
  };
  const wait = () => act(() => void jest.advanceTimersByTime(NOVELTY_DELAY_MS + 50));

  test('sale 1,5 s después, con su primera slide', () => {
    authMock.mockReturnValue(athlete());
    const r = render();
    expect(texts(r)).toEqual([]);
    wait();
    expect(texts(r)).toContain('Tu semana, a la vista');
  });

  test('cerrar la marca como vista con su clave', () => {
    authMock.mockReturnValue(athlete());
    const r = render();
    wait();
    press(r, 'Saltar');
    expect(markNewsSeen).toHaveBeenCalledWith('athlete-home@1');
    expect(texts(r)).toEqual([]);
  });

  test('no sale con la guía pendiente, en una pantalla que no es pestaña, ni si ya la vio', () => {
    authMock.mockReturnValue(athlete({}, { tourStatus: 'pending' }));
    expect(texts((wait(), render()))).toEqual([]);
    authMock.mockReturnValue(athlete());
    const onExercise = render('ExerciseLog');
    wait();
    expect(texts(onExercise)).toEqual([]);
    authMock.mockReturnValue(athlete({}, { tourNewsSeen: ['athlete-home@1', 'athlete-blocks@1', 'athlete-weekly@1', 'athlete-share-session@1', 'athlete-rm-percent@1'] }));
    const seen = render();
    wait();
    expect(texts(seen)).toEqual([]);
  });

  test('una coach no la ve', () => {
    authMock.mockReturnValue(athlete({}, { role: 'coach' }));
    const r = render();
    wait();
    expect(texts(r)).toEqual([]);
  });
});

describe('NoveltyDialog', () => {
  const n = NOVELTIES.find(x => x.key === 'athlete-blocks')!;
  test('recorre las slides con Siguiente y Atrás y termina con Entendido', () => {
    const onClose = jest.fn();
    let r!: ReactTestRenderer.ReactTestRenderer;
    act(() => {
      r = create(<NoveltyDialog novelty={n} slides={visibleSlides(n, {})} onClose={onClose} />);
    });
    expect(texts(r)).toContain(n.slides[0].title);
    press(r, 'Siguiente');
    expect(texts(r)).toContain(n.slides[1].title);
    press(r, 'Atrás');
    expect(texts(r)).toContain(n.slides[0].title);
    press(r, 'Siguiente');
    press(r, 'Siguiente');
    expect(texts(r)).toContain('Entendido');
    expect(onClose).not.toHaveBeenCalled();
    press(r, 'Entendido');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('cada slide describe su demostración para el lector de pantalla', () => {
    let r!: ReactTestRenderer.ReactTestRenderer;
    act(() => {
      r = create(<NoveltyDialog novelty={n} slides={n.slides} onClose={() => {}} />);
    });
    expect(r.root.findAll(x => x.props.accessibilityRole === 'image').map(x => x.props.accessibilityLabel)).toContain(n.slides[0].demoLabel);
    expect(noveltyKey(n)).toBe('athlete-blocks@1');
  });
});
