(function (global) {
  'use strict';

  const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
  const ARG_OFFSET = 3 * 60 * 60 * 1000;
  const EPOCH = Date.UTC(2026, 11, 7, 3);

  const CONFIG = {
    'promos-us': { visible: 20, rotation: 3 },
    'promos-latam': { visible: 8, rotation: 3 }
  };

  function getWeek(date = new Date()) {
    return Math.max(0, Math.floor(
      (date.getTime() - EPOCH) / WEEK_MS
    ));
  }

  function shuffle(items) {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  function getRotation(catalog, category, date = new Date()) {
    const config = CONFIG[category];

    if (!config) {
      throw new Error('Categoria no compatible: ' + category);
    }

    const pool = catalog.filter(item =>
      item.category === category &&
      item.pointsRequired === 0
    );

    const { visible, rotation } = config;

    if (pool.length < visible + rotation) {
      throw new Error('Catalogo insuficiente: ' + category);
    }

    const week = getWeek(date);

    const offset = (week * rotation) % pool.length;

    const ordered = [
      ...pool.slice(offset),
      ...pool.slice(0, offset)
    ];

    const outgoing = ordered.slice(0, rotation);

    const incoming = ordered.slice(
      visible - rotation,
      visible
    );

    const regular = ordered.slice(
      rotation,
      visible - rotation
    );

    const reserve = ordered.slice(visible);

    return {
      week,
      category,
      total: pool.length,
      incoming,
      outgoing,
      regular,
      reserve,
      items: [
        ...incoming.map(item => ({
          ...item,
          rotationStatus: 'new'
        })),
        ...outgoing.map(item => ({
          ...item,
          rotationStatus: 'leaving'
        })),
        ...shuffle(regular).map(item => ({
          ...item,
          rotationStatus: null
        }))
      ]
    };
  }

  global.FoxKidsShortsRotation = {
    getWeek,
    getRotation
  };

})(typeof window !== 'undefined' ? window : globalThis);
