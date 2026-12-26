"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const {
    createLiveController
} = require("../js/live/live-controller.js");

function fixture() {
    return {
        channels: [
            {
                id: "test-a",
                name: "Test A",
                logo: null,
                status: "available"
            },
            {
                id: "test-b",
                name: "Test B",
                logo: null,
                status: "pending_validation"
            },
            {
                id: "test-c",
                name: "Test C",
                logo: null,
                status: "unavailable"
            }
        ],
        schedule: [
            {
                id: "block-a",
                channelId: "test-a",
                title: "Synthetic A",
                start: "2026-12-18T12:00:00-03:00",
                end: "2026-12-18T12:30:00-03:00",
                mediaId: "media-a"
            },
            {
                id: "block-b",
                channelId: "test-a",
                title: "Synthetic B",
                start: "2026-12-18T12:30:00-03:00",
                end: "2026-12-18T13:00:00-03:00",
                mediaId: null
            }
        ],
        media: [
            {
                id: "media-a",
                provider: "youtube",
                externalId: "TEST_ONLY_001",
                type: "vod",
                availabilityStatus: "available",
                embedStatus: "allowed",
                authorizationStatus: "authorized"
            }
        ]
    };
}

function setup(config = fixture(), overrides = {}) {
    let time = new Date("2026-12-18T12:15:00-03:00");
    let counter = 0;

    const timers = new Map();
    const cancelled = [];
    const states = [];

    const controller = createLiveController({
        loadJson: async file => {
            if (file.endsWith("channels.json")) {
                return config.channels;
            }

            if (file.endsWith("schedule.json")) {
                return config.schedule;
            }

            if (file.endsWith("media.json")) {
                return config.media;
            }

            throw new Error("Unexpected catalog");
        },
        now: () => new Date(time),
        setInterval: (fn, ms) => {
            const id = ++counter;
            timers.set(id, { fn, ms });
            return id;
        },
        clearInterval: id => {
            cancelled.push(id);
            timers.delete(id);
        },
        onStateChange: state => states.push(state),
        ...overrides
    });

    return {
        controller,
        timers,
        cancelled,
        states,
        setTime: value => {
            time = new Date(value);
        }
    };
}

test("01. initial state is idle", () => {
    const { controller } = setup();

    assert.equal(controller.getState().status, "idle");
    assert.equal(controller.getState().selectedChannelId, null);
});

test("02. initializes and selects the first eligible channel", async () => {
    const { controller } = setup();
    const state = await controller.initialize();

    assert.equal(state.status, "ready");
    assert.equal(state.selectedChannelId, "test-a");
    assert.equal(state.channels.length, 3);
});

test("03. publishes loading and ready states", async () => {
    const { controller, states } = setup();

    await controller.initialize();

    assert.deepEqual(
        states.map(state => state.status),
        ["loading", "ready"]
    );
});

test("04. resolves current and next blocks", async () => {
    const { controller } = setup();
    const state = await controller.initialize();

    assert.equal(state.current.id, "block-a");
    assert.equal(state.next.id, "block-b");
});

test("05. calculates progress using the temporal engine", async () => {
    const { controller } = setup();
    const state = await controller.initialize();

    assert.equal(state.progressPercent, 50);
    assert.equal(state.elapsedMs, 900000);
    assert.equal(state.remainingMs, 900000);
});

test("06. resolves eligible current media", async () => {
    const { controller } = setup();
    const state = await controller.initialize();

    assert.equal(state.currentMedia.id, "media-a");
});

test("07. changes to a pending channel without playback", async () => {
    const { controller } = setup();

    await controller.initialize();

    const state = controller.selectChannel("test-b");

    assert.equal(state.selectedChannelId, "test-b");
    assert.equal(state.current, null);
    assert.equal(state.currentMedia, null);
});

test("08. rejects unknown channels", async () => {
    const { controller } = setup();

    await controller.initialize();

    assert.throws(
        () => controller.selectChannel("unknown"),
        /unknown/
    );
});

test("09. rejects unavailable channels", async () => {
    const { controller } = setup();

    await controller.initialize();

    assert.throws(
        () => controller.selectChannel("test-c"),
        /unavailable/
    );
});

test("10. resolves a block transition at its exact boundary", async () => {
    const { controller, setTime } = setup();

    await controller.initialize();

    setTime("2026-12-18T12:30:00-03:00");

    const state = controller.refresh();

    assert.equal(state.current.id, "block-b");
    assert.equal(state.next, null);
    assert.equal(state.progressPercent, 0);
    assert.equal(state.currentMedia, null);
});

test("11. clears program data after the schedule ends", async () => {
    const { controller, setTime } = setup();

    await controller.initialize();

    setTime("2026-12-18T13:00:00-03:00");

    const state = controller.refresh();

    assert.equal(state.current, null);
    assert.equal(state.next, null);
    assert.equal(state.progressPercent, null);
});

test("12. starts one timer only", async () => {
    const { controller, timers } = setup();

    await controller.initialize();

    controller.start();
    controller.start();

    assert.equal(timers.size, 1);
    assert.equal([...timers.values()][0].ms, 1000);

    controller.dispose();
});

test("13. timer refreshes progress", async () => {
    const { controller, timers, setTime } = setup();

    await controller.initialize();
    controller.start();

    setTime("2026-12-18T12:20:00-03:00");

    [...timers.values()][0].fn();

    assert.equal(controller.getState().elapsedMs, 1200000);

    controller.dispose();
});

test("14. stop cancels the timer", async () => {
    const { controller, timers, cancelled } = setup();

    await controller.initialize();
    controller.start();
    controller.stop();
    controller.stop();

    assert.equal(timers.size, 0);
    assert.deepEqual(cancelled, [1]);
});

test("15. obsolete callbacks cannot update state", async () => {
    const { controller, timers, states } = setup();

    await controller.initialize();
    controller.start();

    const obsolete = [...timers.values()][0].fn;

    controller.stop();
    controller.start();

    const count = states.length;

    obsolete();

    assert.equal(states.length, count);

    controller.dispose();
});

test("16. disposal releases resources", async () => {
    const { controller, timers } = setup();

    await controller.initialize();
    controller.start();

    const state = controller.dispose();

    assert.equal(timers.size, 0);
    assert.equal(state.status, "disposed");
    assert.deepEqual(state.channels, []);
    assert.equal(state.selectedChannelId, null);
});

test("17. disposal is idempotent", () => {
    const { controller, states } = setup();

    controller.dispose();
    controller.dispose();

    assert.equal(states.length, 1);
});

test("18. disposed controllers reject further operations", async () => {
    const { controller } = setup();

    controller.dispose();

    await assert.rejects(
        controller.initialize(),
        /disposed/
    );

    assert.throws(() => controller.start(), /disposed/);
    assert.throws(() => controller.refresh(), /disposed/);
    assert.throws(
        () => controller.selectChannel("test-a"),
        /disposed/
    );
});

test("19. reports catalog loading failures", async () => {
    const { controller } = setup(fixture(), {
        loadJson: async () => {
            throw new Error("Network failure");
        }
    });

    const state = await controller.initialize();

    assert.equal(state.status, "error");
    assert.equal(state.error, "Network failure");
});

test("20. reports invalid configuration", async () => {
    const config = fixture();

    config.channels.push(config.channels[0]);

    const { controller } = setup(config);
    const state = await controller.initialize();

    assert.equal(state.status, "error");
    assert.equal(state.current, null);
    assert.equal(state.channels.length, 0);
});

test("21. accepts empty catalogs", async () => {
    const { controller } = setup({
        channels: [],
        schedule: [],
        media: []
    });

    const state = await controller.initialize();

    assert.equal(state.status, "ready");
    assert.equal(state.selectedChannelId, null);
    assert.equal(state.current, null);
});

test("22. state snapshots cannot mutate controller data", async () => {
    const { controller } = setup();

    await controller.initialize();

    const state = controller.getState();

    state.channels[0].name = "Modified";
    state.current.title = "Modified";

    assert.equal(
        controller.getState().channels[0].name,
        "Test A"
    );

    assert.equal(
        controller.getState().current.title,
        "Synthetic A"
    );
});

test("23. does not modify catalog inputs", async () => {
    const config = fixture();
    const original = JSON.stringify(config);

    const { controller } = setup(config);

    await controller.initialize();
    controller.selectChannel("test-b");
    controller.refresh();

    assert.equal(JSON.stringify(config), original);
});

test("24. ignores loading results after disposal", async () => {
    const resolvers = [];

    const { controller } = setup(fixture(), {
        loadJson: () => new Promise(resolve => {
            resolvers.push(resolve);
        })
    });

    const pending = controller.initialize();

    controller.dispose();

    for (const resolve of resolvers) {
        resolve([]);
    }

    const state = await pending;

    assert.equal(state.status, "disposed");
});

test("25. reinitialization cancels the previous timer", async () => {
    const { controller, timers } = setup();

    await controller.initialize();
    controller.start();
    await controller.initialize();

    assert.equal(timers.size, 0);
    assert.equal(controller.getState().status, "ready");
});

test("26. rejects invalid update intervals", () => {
    assert.throws(
        () => createLiveController({ intervalMs: 0 }),
        /interval/
    );
});

test("27. supports configurable update intervals", async () => {
    const { controller, timers } = setup(fixture(), {
        intervalMs: 250
    });

    await controller.initialize();
    controller.start();

    assert.equal([...timers.values()][0].ms, 250);

    controller.dispose();
});

test("28. initializes the actual project catalogs", async () => {
    const root = path.join(__dirname, "..");
    const loadJson = file => JSON.parse(
        fs.readFileSync(path.join(root, file), "utf8")
    );

    const schedule = loadJson("data/live-schedule.json");
    const first = schedule.find(p => p.channelId === "goosebumps");
    assert.ok(first);

    const controller = createLiveController({
        loadJson,
        now: () => new Date(Date.parse(first.start) + 1000)
    });

    const state = await controller.initialize();

    assert.equal(state.status, "ready");
    assert.equal(state.channels.length, 3);
    assert.equal(state.selectedChannelId, "goosebumps");
    assert.equal(state.current.id, first.id);
    assert.equal(state.currentMedia.id, first.mediaId);
    assert.equal(state.elapsedMs, 1000);

    controller.selectChannel("power-rangers");
    assert.equal(controller.getState().currentMedia, null);

    controller.dispose();
});

test("29. exposes the browser API", () => {
    const context = vm.createContext({});
    const root = path.join(__dirname, "../js/live");

    for (const file of [
        "schedule-engine.js",
        "config-validator.js",
        "live-controller.js"
    ]) {
        vm.runInContext(
            fs.readFileSync(path.join(root, file), "utf8"),
            context
        );
    }

    assert.equal(
        typeof context.FoxKidsLiveController.createLiveController,
        "function"
    );
});

test("30. pending channels do not expose associated media", async () => {
    const config = fixture();

    config.channels[0].status = "pending_validation";

    const { controller } = setup(config);
    const state = await controller.initialize();

    assert.equal(state.current.id, "block-a");
    assert.equal(state.currentMedia, null);
});

test("31. temporal errors stop periodic updates", async () => {
    const { controller, timers, setTime } = setup();

    await controller.initialize();
    controller.start();

    setTime("invalid");

    [...timers.values()][0].fn();

    assert.equal(controller.getState().status, "error");
    assert.equal(timers.size, 0);
});

test("32. rejects start before initialization", () => {
    const { controller } = setup();

    assert.throws(
        () => controller.start(),
        /not ready/
    );
});

test("33. newest initialization wins", async () => {
    const resolvers = [];

    const { controller } = setup(fixture(), {
        loadJson: () => new Promise(resolve => {
            resolvers.push(resolve);
        })
    });

    const first = controller.initialize();
    const second = controller.initialize();

    const config = fixture();

    resolvers[3](config.channels);
    resolvers[4](config.schedule);
    resolvers[5](config.media);

    await second;

    resolvers[0]([]);
    resolvers[1]([]);
    resolvers[2]([]);

    await first;

    assert.equal(controller.getState().channels.length, 3);
    assert.equal(
        controller.getState().selectedChannelId,
        "test-a"
    );
});

test("34. unavailable-only configuration selects no channel", async () => {
    const config = fixture();

    for (const channel of config.channels) {
        channel.status = "unavailable";
    }

    const { controller } = setup(config);
    const state = await controller.initialize();

    assert.equal(state.status, "ready");
    assert.equal(state.selectedChannelId, null);
    assert.equal(state.current, null);
});

test("35. guide rejects queries before initialization", () => {
    const { controller } = setup();

    assert.throws(
        () => controller.getGuideState(),
        /not ready/
    );
});

test("36. guide resolves current and next blocks for all channels", async () => {
    const { controller } = setup();

    await controller.initialize();

    const guide = controller.getGuideState();

    assert.equal(guide.at, "2026-12-18T15:15:00.000Z");

    assert.deepEqual(
        guide.channels.map(channel => channel.channelId),
        ["test-a", "test-b", "test-c"]
    );

    assert.equal(guide.channels[0].current.id, "block-a");
    assert.equal(guide.channels[0].next.id, "block-b");

    assert.deepEqual(guide.channels[1], {
        channelId: "test-b",
        current: null,
        next: null
    });

    assert.deepEqual(guide.channels[2], {
        channelId: "test-c",
        current: null,
        next: null
    });
});

test("37. guide uses a single temporal reference", async () => {
    let calls = 0;

    const { controller } = setup(fixture(), {
        now: () => {
            calls += 1;
            return new Date("2026-12-18T12:15:00-03:00");
        }
    });

    await controller.initialize();

    calls = 0;

    controller.getGuideState();

    assert.equal(calls, 1);
});

test("38. guide resolves schedule transitions", async () => {
    const { controller, setTime } = setup();

    await controller.initialize();

    setTime("2026-12-18T12:30:00-03:00");

    const guide = controller.getGuideState();

    assert.equal(guide.channels[0].current.id, "block-b");
    assert.equal(guide.channels[0].next, null);

    setTime("2026-12-18T13:00:00-03:00");

    const ended = controller.getGuideState();

    assert.equal(ended.channels[0].current, null);
    assert.equal(ended.channels[0].next, null);
});

test("39. guide is independent of selected channel", async () => {
    const { controller } = setup();

    await controller.initialize();

    const before = controller.getGuideState();

    controller.selectChannel("test-b");

    assert.deepEqual(controller.getGuideState(), before);
    assert.equal(controller.getState().selectedChannelId, "test-b");
});

test("40. guide returns independent copies", async () => {
    const { controller } = setup();

    await controller.initialize();

    const guide = controller.getGuideState();

    guide.channels[0].current.title = "Modified";
    guide.channels[0].next.title = "Modified";
    guide.channels.pop();

    const fresh = controller.getGuideState();

    assert.equal(fresh.channels.length, 3);
    assert.equal(fresh.channels[0].current.title, "Synthetic A");
    assert.equal(fresh.channels[0].next.title, "Synthetic B");
});

test("41. guide does not load catalogs or create side effects", async () => {
    const config = fixture();
    let loads = 0;

    const { controller, timers, states } = setup(config, {
        loadJson: async file => {
            loads += 1;

            if (file.endsWith("channels.json")) {
                return config.channels;
            }

            if (file.endsWith("schedule.json")) {
                return config.schedule;
            }

            if (file.endsWith("media.json")) {
                return config.media;
            }

            throw new Error("Unexpected catalog");
        }
    });

    await controller.initialize();

    const before = controller.getState();
    const publications = states.length;

    controller.getGuideState();
    controller.getGuideState();

    assert.equal(loads, 3);
    assert.equal(timers.size, 0);
    assert.equal(states.length, publications);
    assert.deepEqual(controller.getState(), before);
});

test("42. guide rejects queries after disposal", async () => {
    const { controller } = setup();

    await controller.initialize();
    controller.dispose();

    assert.throws(
        () => controller.getGuideState(),
        /disposed/
    );
});
