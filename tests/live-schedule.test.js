'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const scheduleEngine = require('../js/live/schedule-engine.js');

const START = '2026-12-18T21:00:00.000Z';
const END = '2026-12-18T21:30:00.000Z';
const DURATION_MS = 30 * 60 * 1000;

function makeBlock(overrides = {}) {
  return {
    id: 'block-001',
    channelId: 'goosebumps',
    title: 'Bloque de demostración',
    description: 'Emisión de prueba',
    start: '2026-12-18T18:00:00-03:00',
    end: '2026-12-18T18:30:00-03:00',
    mediaId: null,
    image: null,
    ...overrides
  };
}

function at(value = '2026-12-18T21:15:00.000Z') {
  return new Date(value);
}

const scenarios = [
  ['1. acepta una programación vacía', () => {
    assert.equal(scheduleEngine.validateSchedule([]), true);
  }],
  ['2. acepta el modelo de bloque con campos opcionales de texto', () => {
    assert.equal(scheduleEngine.validateSchedule([makeBlock({
      description: 'Descripción',
      mediaId: 'media-001',
      image: 'poster.jpg'
    })]), true);
  }],
  ['3. acepta null en todos los campos opcionales', () => {
    assert.equal(scheduleEngine.validateSchedule([makeBlock({
      description: null,
      mediaId: null,
      image: null
    })]), true);
  }],
  ['4. acepta timestamps UTC terminados en Z', () => {
    assert.equal(scheduleEngine.validateSchedule([makeBlock({
      start: START,
      end: END
    })]), true);
  }],
  ['5. acepta desplazamientos horarios explícitos positivos y negativos', () => {
    assert.equal(scheduleEngine.validateSchedule([
      makeBlock({ id: 'negative-offset' }),
      makeBlock({
        id: 'positive-offset',
        channelId: 'power-rangers',
        start: '2026-12-19T02:00:00+05:00',
        end: '2026-12-19T02:30:00+05:00'
      })
    ]), true);
  }],
  ['6. no modifica la programación al validarla', () => {
    const schedule = [makeBlock()];
    const before = structuredClone(schedule);

    scheduleEngine.validateSchedule(schedule);

    assert.deepEqual(schedule, before);
  }],
  ['7. acepta bloques desordenados sin reordenar la entrada', () => {
    const later = makeBlock({
      id: 'later',
      start: '2026-12-18T22:00:00Z',
      end: '2026-12-18T22:30:00Z'
    });
    const earlier = makeBlock({
      id: 'earlier',
      start: START,
      end: END
    });
    const schedule = [later, earlier];

    assert.equal(scheduleEngine.validateSchedule(schedule), true);
    assert.deepEqual(schedule, [later, earlier]);
  }],
  ['8. rechaza IDs duplicados incluso en canales diferentes', () => {
    assert.throws(() => scheduleEngine.validateSchedule([
      makeBlock({ id: 'duplicate' }),
      makeBlock({
        id: 'duplicate',
        channelId: 'power-rangers',
        start: START,
        end: END
      })
    ]), TypeError);
  }],
  ['9. rechaza IDs vacíos o compuestos solo por espacios', () => {
    for (const id of ['', '   ']) {
      assert.throws(() => scheduleEngine.validateSchedule([makeBlock({ id })]), TypeError);
    }
  }],
  ['10. rechaza channelId vacío o compuesto solo por espacios', () => {
    for (const channelId of ['', '   ']) {
      assert.throws(() => scheduleEngine.validateSchedule([makeBlock({ channelId })]), TypeError);
    }
  }],
  ['11. rechaza títulos vacíos o compuestos solo por espacios', () => {
    for (const title of ['', '   ']) {
      assert.throws(() => scheduleEngine.validateSchedule([makeBlock({ title })]), TypeError);
    }
  }],
  ['12. requiere cada campo obligatorio', () => {
    for (const field of ['id', 'channelId', 'title', 'start', 'end']) {
      const block = makeBlock();
      delete block[field];
      assert.throws(() => scheduleEngine.validateSchedule([block]), TypeError, field);
    }
  }],
  ['13. restringe los campos opcionales a string o null', () => {
    for (const field of ['description', 'mediaId', 'image']) {
      assert.throws(() => scheduleEngine.validateSchedule([
        makeBlock({ [field]: 42 })
      ]), TypeError, field);
    }
  }],
  ['14. rechaza schedule cuando no es un arreglo', () => {
    for (const schedule of [null, {}, 'schedule']) {
      assert.throws(() => scheduleEngine.validateSchedule(schedule), TypeError);
    }
  }],
  ['15. rechaza elementos que no son objetos de bloque', () => {
    for (const block of [null, [], 'block', 7]) {
      assert.throws(() => scheduleEngine.validateSchedule([block]), TypeError);
    }
  }],
  ['16. rechaza posiciones vacías dentro del arreglo', () => {
    const schedule = [];
    schedule.length = 1;

    assert.throws(() => scheduleEngine.validateSchedule(schedule), TypeError);
  }],
  ['17. rechaza fechas sin zona horaria explícita', () => {
    assert.throws(() => scheduleEngine.validateSchedule([
      makeBlock({ start: '2026-12-18T18:00:00' })
    ]), TypeError);
  }],
  ['18. rechaza fechas de calendario inexistentes', () => {
    for (const start of ['2026-02-30T12:00:00Z', '2026-13-01T12:00:00Z']) {
      assert.throws(() => scheduleEngine.validateSchedule([
        makeBlock({ start })
      ]), TypeError);
    }
  }],
  ['19. rechaza el 29 de febrero en un año no bisiesto', () => {
    assert.throws(() => scheduleEngine.validateSchedule([
      makeBlock({
        start: '2026-02-29T12:00:00Z',
        end: '2026-03-01T12:00:00Z'
      })
    ]), TypeError);
  }],
  ['20. rechaza horas y minutos fuera de rango', () => {
    for (const start of ['2026-12-18T24:00:00Z', '2026-12-18T12:60:00Z']) {
      assert.throws(() => scheduleEngine.validateSchedule([
        makeBlock({ start })
      ]), TypeError);
    }
  }],
  ['21. rechaza desplazamientos horarios inválidos', () => {
    for (const start of ['2026-12-18T18:00:00+24:00', '2026-12-18T18:00:00-03:60']) {
      assert.throws(() => scheduleEngine.validateSchedule([
        makeBlock({ start })
      ]), TypeError);
    }
  }],
  ['22. rechaza bloques cuyo inicio es igual al fin', () => {
    assert.throws(() => scheduleEngine.validateSchedule([
      makeBlock({ start: START, end: START })
    ]), RangeError);
  }],
  ['23. rechaza bloques cuyo inicio es posterior al fin', () => {
    assert.throws(() => scheduleEngine.validateSchedule([
      makeBlock({ start: END, end: START })
    ]), RangeError);
  }],
  ['24. rechaza superposiciones dentro del mismo canal', () => {
    assert.throws(() => scheduleEngine.validateSchedule([
      makeBlock({ id: 'first', start: START, end: END }),
      makeBlock({
        id: 'overlapping',
        start: '2026-12-18T21:29:00Z',
        end: '2026-12-18T22:00:00Z'
      })
    ]), RangeError);
  }],
  ['25. permite horarios simultáneos en canales diferentes', () => {
    assert.equal(scheduleEngine.validateSchedule([
      makeBlock({ channelId: 'goosebumps', start: START, end: END }),
      makeBlock({
        id: 'other-channel',
        channelId: 'power-rangers',
        start: START,
        end: END
      })
    ]), true);
  }],
  ['26. permite bloques consecutivos sin separación', () => {
    assert.equal(scheduleEngine.validateSchedule([
      makeBlock({ start: START, end: END }),
      makeBlock({
        id: 'consecutive',
        start: END,
        end: '2026-12-18T22:00:00Z'
      })
    ]), true);
  }],
  ['27. getScheduleState rechaza schedule de tipo incorrecto', () => {
    assert.throws(() => scheduleEngine.getScheduleState(null, 'goosebumps', at()), TypeError);
  }],
  ['28. getScheduleState rechaza channelId inválido', () => {
    for (const channelId of ['', '  ', null, 3]) {
      assert.throws(() => scheduleEngine.getScheduleState([], channelId, at()), TypeError);
    }
  }],
  ['29. getScheduleState requiere una instancia Date válida', () => {
    for (const value of ['2026-12-18T21:15:00Z', null, new Date(NaN)]) {
      assert.throws(() => scheduleEngine.getScheduleState([], 'goosebumps', value), TypeError);
    }
  }],
  ['30. valida toda la grilla antes de resolver el canal consultado', () => {
    const schedule = [
      makeBlock({ start: START, end: END }),
      makeBlock({
        id: 'invalid-other-channel',
        channelId: 'power-rangers',
        start: '2026-12-18T21:20:00Z',
        end: '2026-12-18T22:00:00Z'
      }),
      makeBlock({
        id: 'overlapping-other-channel',
        channelId: 'power-rangers',
        start: '2026-12-18T21:30:00Z',
        end: '2026-12-18T22:30:00Z'
      })
    ];

    assert.throws(() => scheduleEngine.getScheduleState(schedule, 'goosebumps', at()), RangeError);
  }],
  ['31. devuelve la forma de estado definida para una grilla vacía', () => {
    assert.deepEqual(
      scheduleEngine.getScheduleState([], 'goosebumps', at('2026-12-18T21:00:00Z')),
      {
        channelId: 'goosebumps',
        at: '2026-12-18T21:00:00.000Z',
        current: null,
        next: null,
        elapsedMs: null,
        remainingMs: null,
        progressPercent: null
      }
    );
  }],
  ['32. devuelve estado sin programación para un canal desconocido', () => {
    const state = scheduleEngine.getScheduleState(
      [makeBlock()],
      'unknown-channel',
      at()
    );

    assert.equal(state.current, null);
    assert.equal(state.next, null);
    assert.equal(state.elapsedMs, null);
    assert.equal(state.remainingMs, null);
    assert.equal(state.progressPercent, null);
  }],
  ['33. incluye el instante exacto de inicio del bloque', () => {
    const state = scheduleEngine.getScheduleState(
      [makeBlock({ start: START, end: END })],
      'goosebumps',
      at(START)
    );

    assert.equal(state.current.id, 'block-001');
    assert.equal(state.elapsedMs, 0);
    assert.equal(state.remainingMs, DURATION_MS);
    assert.equal(state.progressPercent, 0);
  }],
  ['34. calcula elapsedMs, remainingMs y progreso en milisegundos', () => {
    const state = scheduleEngine.getScheduleState(
      [makeBlock({ start: START, end: END })],
      'goosebumps',
      at('2026-12-18T21:07:30Z')
    );

    assert.equal(state.elapsedMs, 7.5 * 60 * 1000);
    assert.equal(state.remainingMs, 22.5 * 60 * 1000);
    assert.equal(state.progressPercent, 25);
  }],
  ['35. no redondea el porcentaje de progreso', () => {
    const state = scheduleEngine.getScheduleState(
      [makeBlock({ start: START, end: END })],
      'goosebumps',
      at('2026-12-18T21:10:00Z')
    );

    assert.equal(state.progressPercent, (10 * 60 * 1000 / DURATION_MS) * 100);
    assert.notEqual(state.progressPercent, 33);
  }],
  ['36. aplica fin exclusivo y cambia al bloque consecutivo en su inicio', () => {
    const second = makeBlock({
      id: 'second',
      start: END,
      end: '2026-12-18T22:00:00Z'
    });
    const state = scheduleEngine.getScheduleState([
      makeBlock({ start: START, end: END }),
      second
    ], 'goosebumps', at(END));

    assert.equal(state.current.id, 'second');
    assert.equal(state.next, null);
    assert.equal(state.elapsedMs, 0);
  }],
  ['37. en un intervalo vacío devuelve el primer bloque futuro y métricas nulas', () => {
    const future = makeBlock({
      id: 'future',
      start: '2026-12-18T22:00:00Z',
      end: '2026-12-18T22:30:00Z'
    });
    const state = scheduleEngine.getScheduleState(
      [future],
      'goosebumps',
      at('2026-12-18T21:45:00Z')
    );

    assert.equal(state.current, null);
    assert.equal(state.next.id, 'future');
    assert.equal(state.elapsedMs, null);
    assert.equal(state.remainingMs, null);
    assert.equal(state.progressPercent, null);
  }],
  ['38. identifica el siguiente bloque mientras hay uno activo', () => {
    const future = makeBlock({
      id: 'future',
      start: '2026-12-18T22:00:00Z',
      end: '2026-12-18T22:30:00Z'
    });
    const state = scheduleEngine.getScheduleState([
      makeBlock({ start: START, end: END }),
      future
    ], 'goosebumps', at());

    assert.equal(state.current.id, 'block-001');
    assert.equal(state.next.id, 'future');
  }],
  ['39. no repite la grilla ni inventa un siguiente bloque tras su fin', () => {
    const last = makeBlock({ start: START, end: END });
    const state = scheduleEngine.getScheduleState(
      [last],
      'goosebumps',
      at('2026-12-18T22:00:00Z')
    );

    assert.equal(state.current, null);
    assert.equal(state.next, null);
    assert.equal(state.elapsedMs, null);
    assert.equal(state.remainingMs, null);
    assert.equal(state.progressPercent, null);
  }],
  ['40. resuelve correctamente una consulta sobre una grilla desordenada', () => {
    const future = makeBlock({
      id: 'future',
      start: '2026-12-18T22:00:00Z',
      end: '2026-12-18T22:30:00Z'
    });
    const current = makeBlock({ start: START, end: END });
    const schedule = [future, current];
    const state = scheduleEngine.getScheduleState(schedule, 'goosebumps', at());

    assert.equal(state.current.id, current.id);
    assert.equal(state.next.id, future.id);
    assert.equal(schedule[0].id, 'future');
  }],
  ['41. aísla la consulta por canal aunque haya otro canal activo', () => {
    const state = scheduleEngine.getScheduleState([
      makeBlock({ channelId: 'goosebumps', start: START, end: END }),
      makeBlock({
        id: 'power-rangers',
        channelId: 'power-rangers',
        start: START,
        end: END
      })
    ], 'power-rangers', at());

    assert.equal(state.current.id, 'power-rangers');
  }],
  ['42. calcula elapsedMs y remainingMs al cruzar la medianoche', () => {
    const overnight = makeBlock({
      start: '2026-12-18T23:45:00-03:00',
      end: '2026-12-19T00:15:00-03:00'
    });
    const state = scheduleEngine.getScheduleState(
      [overnight],
      'goosebumps',
      at('2026-12-19T03:00:00Z')
    );

    assert.equal(state.current.id, overnight.id);
    assert.equal(state.elapsedMs, 15 * 60 * 1000);
    assert.equal(state.remainingMs, 15 * 60 * 1000);
    assert.equal(state.progressPercent, 50);
  }],
  ['43. convierte offsets horarios al instante consultado y devuelve at en UTC', () => {
    const state = scheduleEngine.getScheduleState(
      [makeBlock()],
      'goosebumps',
      at('2026-12-18T18:15:00-03:00')
    );

    assert.equal(state.current.id, 'block-001');
    assert.equal(state.at, '2026-12-18T21:15:00.000Z');
  }],
  ['44. devuelve copias de bloques y no altera entradas ni Date', () => {
    const current = makeBlock({ start: START, end: END });
    const next = makeBlock({
      id: 'next',
      start: END,
      end: '2026-12-18T22:00:00Z'
    });
    const schedule = [current, next];
    const queryDate = at();
    const scheduleBefore = structuredClone(schedule);
    const queryTimestampBefore = queryDate.getTime();
    const state = scheduleEngine.getScheduleState(schedule, 'goosebumps', queryDate);

    assert.notStrictEqual(state.current, current);
    assert.notStrictEqual(state.next, next);
    assert.equal(state.at, queryDate.toISOString());

    state.current.title = 'Mutated result';
    state.next.title = 'Mutated result';

    assert.deepEqual(schedule, scheduleBefore);
    assert.equal(queryDate.getTime(), queryTimestampBefore);
  }],
  ['45. un milisegundo antes del fin mantiene el bloque activo y progreso inferior a 100', () => {
    const state = scheduleEngine.getScheduleState(
      [makeBlock({ start: START, end: END })],
      'goosebumps',
      at('2026-12-18T21:29:59.999Z')
    );

    assert.equal(state.current.id, 'block-001');
    assert.equal(state.remainingMs, 1);
    assert.equal(state.progressPercent, ((DURATION_MS - 1) / DURATION_MS) * 100);
    assert.ok(state.progressPercent < 100);
  }],
  ['46. cambia de bloque exactamente a medianoche de Catamarca', () => {
    const previous = makeBlock({
      id: 'before-midnight',
      start: '2026-12-18T23:30:00-03:00',
      end: '2026-12-19T00:00:00-03:00'
    });
    const next = makeBlock({
      id: 'after-midnight',
      start: '2026-12-19T00:00:00-03:00',
      end: '2026-12-19T00:30:00-03:00'
    });
    const state = scheduleEngine.getScheduleState(
      [previous, next],
      'goosebumps',
      at('2026-12-19T03:00:00Z')
    );

    assert.equal(state.current.id, 'after-midnight');
    assert.equal(state.next, null);
    assert.equal(state.elapsedMs, 0);
  }],
  ['47. acepta el 29 de febrero de un año bisiesto', () => {
    assert.equal(scheduleEngine.validateSchedule([makeBlock({
      start: '2024-02-29T12:00:00Z',
      end: '2024-02-29T12:30:00Z'
    })]), true);
  }],
  ['48. resuelve una programación histórica sin consultar el reloj del sistema', () => {
    const historical = makeBlock({
      start: '2002-06-15T10:00:00-03:00',
      end: '2002-06-15T10:30:00-03:00'
    });
    const state = scheduleEngine.getScheduleState(
      [historical],
      'goosebumps',
      at('2002-06-15T10:15:00-03:00')
    );

    assert.equal(state.current.id, historical.id);
    assert.equal(state.elapsedMs, 15 * 60 * 1000);
    assert.equal(state.at, '2002-06-15T13:15:00.000Z');
  }],
  ['49. consultas idénticas conservan el resultado tras otras consultas', () => {
    const schedule = [
      makeBlock({ start: START, end: END }),
      makeBlock({
        id: 'goosebumps-later',
        start: '2026-12-18T22:00:00Z',
        end: '2026-12-18T22:30:00Z'
      }),
      makeBlock({
        id: 'power-rangers',
        channelId: 'power-rangers',
        start: START,
        end: END
      })
    ];
    const queryAt = at('2026-12-18T21:15:00Z');
    const firstResult = scheduleEngine.getScheduleState(schedule, 'goosebumps', queryAt);

    scheduleEngine.getScheduleState(schedule, 'goosebumps', at('2026-12-18T22:15:00Z'));
    scheduleEngine.getScheduleState(schedule, 'power-rangers', queryAt);

    assert.deepEqual(
      scheduleEngine.getScheduleState(schedule, 'goosebumps', queryAt),
      firstResult
    );
  }],
  ['50. en un intervalo vacío entre dos bloques no conserva el anterior como activo', () => {
    const previous = makeBlock({ start: START, end: END });
    const next = makeBlock({
      id: 'after-gap',
      start: '2026-12-18T22:00:00Z',
      end: '2026-12-18T22:30:00Z'
    });
    const state = scheduleEngine.getScheduleState(
      [previous, next],
      'goosebumps',
      at('2026-12-18T21:45:00Z')
    );

    assert.equal(state.current, null);
    assert.equal(state.next.id, 'after-gap');
    assert.equal(state.elapsedMs, null);
    assert.equal(state.remainingMs, null);
    assert.equal(state.progressPercent, null);
  }],
  ['51. rechaza superposiciones del mismo canal aunque la entrada esté en orden inverso', () => {
    const later = makeBlock({
      id: 'later',
      start: '2026-12-18T21:20:00Z',
      end: '2026-12-18T22:00:00Z'
    });
    const earlier = makeBlock({
      id: 'earlier',
      start: START,
      end: '2026-12-18T21:30:00Z'
    });

    assert.throws(() => scheduleEngine.validateSchedule([later, earlier]), RangeError);
  }]
];

for (const [name, run] of scenarios) {
  test(name, run);
}
