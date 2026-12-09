const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const catalogSource = fs.readFileSync(
  path.join(__dirname, '..', 'js', 'shorts-catalog.js'),
  'utf8'
);
const gameSystemSource = fs.readFileSync(
  path.join(__dirname, '..', 'js', 'puntos.js'),
  'utf8'
);

const requiredUnlocks = [
  ['power-rangers-opening', 'videos/shorts/openings/power-rangers-opening-1993.mp4', 150],
  ['digimon-tamers-promo', 'videos/shorts/promos/US/digimon-tamers-promo-US-2002.mp4', 250],
  ['xmen-us-opening', 'videos/shorts/openings/x-men-opening-US-1992.mp4', 300],
  ['transformers-beast-machines-promo', 'videos/shorts/promos/US/transformers-beast-machines-fox-kids-US-promo-2000.mp4', 400],
  ['xmen-japan-opening', 'videos/shorts/openings/x-men-opening-japan-1994.mp4', 500],
  ['cybersix-promo', 'videos/shorts/promos/US/cybersix-Promo-Fox-Kids-US-1999.mp4', 600],
  ['spiderman-opening', 'videos/shorts/openings/spider-man-opening-1994.mp4', 700],
  ['gargoyles-promo', 'videos/shorts/promos/US/gargoyles-promo-fox-kids-US-1994.mp4', 900]
];

const balances = [
  0, 149, 150, 249, 250, 299, 300, 399, 400,
  499, 500, 599, 600, 699, 700, 899, 900, 1329
];

function createAccess(balance, systemUser) {
  const values = new Map();
  if (balance !== undefined) {
    values.set('foxKidsUser', JSON.stringify({ totalPoints: balance }));
  }

  const localStorage = {
    getItem: key => values.has(key) ? values.get(key) : null,
    setItem: (key, value) => values.set(key, value)
  };
  const window = { localStorage };

  if (systemUser) {
    window.FoxKidsGameSystem = {
      getUser: () => systemUser
    };
  }

  vm.runInNewContext(catalogSource, {
    window,
    console: { warn() {}, error() {} }
  });

  return { window, values };
}

test('catalog retains 61 free Shorts and exact unlock identities/thresholds', () => {
  const { window } = createAccess();
  const catalog = window.FoxKidsShortsCatalog;
  const unlockables = catalog.filter(item => item.pointsRequired > 0);

  assert.equal(catalog.length, 69);
  assert.equal(catalog.filter(item => item.pointsRequired === 0).length, 61);
  assert.deepEqual(
    Array.from(unlockables, item =>
      [item.id, item.videoPath, item.pointsRequired]
    ).sort((a, b) => a[2] - b[2]),
    requiredUnlocks
  );
  assert.equal(
    catalog.filter(item => item.id.startsWith('cybersix-promo-0') &&
      item.pointsRequired === 0).length,
    2
  );
});

test('catalog thresholds match the existing game-system unlock definitions', () => {
  const window = {};
  vm.runInNewContext(gameSystemSource, {
    window,
    document: { addEventListener() {} },
    console: { log() {}, warn() {}, error() {} },
    localStorage: { getItem() { return null; } }
  });

  const gameUnlocks = [
    ...window.FoxKidsGameSystem.lockableShorts.openings,
    ...window.FoxKidsGameSystem.lockableShorts.promos
  ]
    .filter(item => item.pointsRequired > 0)
    .map(item => [item.id, item.videoPath, item.pointsRequired])
    .sort((a, b) => a[2] - b[2]);

  assert.deepEqual(gameUnlocks, requiredUnlocks);
});

test('all eight unlocks enforce exact thresholds across simulated balances', () => {
  for (const balance of balances) {
    const { window } = createAccess(balance);
    const access = window.FoxKidsShortsAccess;

    for (const [id, videoPath, required] of requiredUnlocks) {
      assert.equal(
        access.canAccess(id, videoPath),
        balance >= required,
        `${id} at ${balance} points`
      );
    }

    assert.equal(
      window.FoxKidsShortsCatalog
        .filter(item => item.pointsRequired === 0)
        .every(item => access.canAccess(item.id, item.videoPath)),
      true,
      `free Shorts at ${balance} points`
    );
  }
});

test('access requires a matching ID and catalog path and never creates storage', () => {
  const { window, values } = createAccess(250);
  const access = window.FoxKidsShortsAccess;
  const short = requiredUnlocks[1];
  const storageBefore = Array.from(values.entries());

  assert.equal(access.canAccess(short[0], short[1]), true);
  assert.equal(access.canAccess('power-rangers-opening', short[1]), false);
  assert.equal(access.canAccess(short[0], 'videos/shorts/unknown.mp4'), false);
  assert.equal(access.canAccessPath('videos/shorts/unknown.mp4'), false);
  assert.deepEqual(Array.from(values.entries()), storageBefore);

  const { window: emptyWindow, values: emptyValues } = createAccess();
  assert.equal(
    emptyWindow.FoxKidsShortsAccess.canAccess(short[0], short[1]),
    false
  );
  assert.equal(emptyValues.size, 0);
});

test('available game-system balance is read without altering its user', () => {
  const user = { totalPoints: 600 };
  const { window, values } = createAccess(0, user);
  const access = window.FoxKidsShortsAccess;

  assert.equal(access.getPointsBalance(), 600);
  assert.equal(access.canAccess('cybersix-promo',
    'videos/shorts/promos/US/cybersix-Promo-Fox-Kids-US-1999.mp4'), true);
  assert.deepEqual(user, { totalPoints: 600 });
  assert.equal(values.get('foxKidsUser'), JSON.stringify({ totalPoints: 0 }));
});
