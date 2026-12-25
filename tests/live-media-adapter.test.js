"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

const {
    createMediaAdapter
} = require("../js/live/media-adapter.js");

function fixture(type = "vod") {
    return {
        status: "ready",
        selectedChannelId: "test-channel",
        current: {
            id: "program-1",
            mediaId: "media-1"
        },
        elapsedMs: 120500,
        currentMedia: {
            id: "media-1",
            provider: "youtube",
            externalId: "test-video",
            type,
            effectiveDurationMs: 2637000,
            availabilityStatus: "available",
            embedStatus: "allowed",
            authorizationStatus: "authorized"
        }
    };
}

function setup() {
    const calls = [];
    const errors = [];

    const adapter = createMediaAdapter({
        createPlayer: async () => ({
            loadVideoById(config) {
                calls.push(["load", config]);
            },
            destroy() {
                calls.push(["destroy"]);
            }
        }),
        onError: error => errors.push(error)
    });

    return { adapter, calls, errors };
}

test("requires a player factory", () => {
    assert.throws(() => createMediaAdapter());
});

test("VOD starts at the scheduled offset", async () => {
    const { adapter, calls } = setup();

    await adapter.sync(fixture());

    assert.deepEqual(calls, [
        ["load", {
            videoId: "test-video",
            startSeconds: 120
        }]
    ]);
});

test("external live stream does not seek", async () => {
    const { adapter, calls } = setup();

    await adapter.sync(fixture("live"));

    assert.deepEqual(calls, [
        ["load", { videoId: "test-video" }]
    ]);
});

test("clock updates do not reload the same program", async () => {
    const { adapter, calls } = setup();
    const state = fixture();

    await adapter.sync(state);

    state.elapsedMs += 1000;
    await adapter.sync(state);

    assert.equal(calls.length, 1);
});

test("program transition replaces the player", async () => {
    const { adapter, calls } = setup();
    const state = fixture();

    await adapter.sync(state);

    state.current.id = "program-2";
    state.elapsedMs = 0;

    await adapter.sync(state);

    assert.equal(calls.length, 3);
    assert.deepEqual(calls[1], ["destroy"]);
    assert.equal(calls[2][1].startSeconds, 0);
});

test("missing media releases the player", async () => {
    const { adapter, calls } = setup();

    await adapter.sync(fixture());
    await adapter.sync({ status: "ready" });

    assert.deepEqual(calls[1], ["destroy"]);
});

test("unverified authorization prevents playback", async () => {
    const { adapter, calls } = setup();
    const state = fixture();

    state.currentMedia.authorizationStatus = "unverified";

    await adapter.sync(state);

    assert.equal(calls.length, 0);
});

test("denied embedding prevents playback", async () => {
    const { adapter, calls } = setup();
    const state = fixture();

    state.currentMedia.embedStatus = "denied";

    await adapter.sync(state);

    assert.equal(calls.length, 0);
});

test("unavailable media prevents playback", async () => {
    const { adapter, calls } = setup();
    const state = fixture();

    state.currentMedia.availabilityStatus = "unavailable";

    await adapter.sync(state);

    assert.equal(calls.length, 0);
});

test("VOD offset is limited to its duration", async () => {
    const { adapter, calls } = setup();
    const state = fixture();

    state.elapsedMs = 9999999;

    await adapter.sync(state);

    assert.equal(calls[0][1].startSeconds, 2636);
});

test("dispose is idempotent", async () => {
    const { adapter, calls } = setup();

    await adapter.sync(fixture());

    adapter.dispose();
    adapter.dispose();

    await adapter.sync(fixture());

    assert.equal(calls.length, 2);
});

test("stale asynchronous player is destroyed", async () => {
    let resolvePlayer;
    let destroyed = 0;
    let loaded = 0;

    const adapter = createMediaAdapter({
        createPlayer: () => new Promise(resolve => {
            resolvePlayer = resolve;
        })
    });

    const pending = adapter.sync(fixture());

    adapter.clear();

    resolvePlayer({
        destroy() { destroyed++; },
        loadVideoById() { loaded++; }
    });

    await pending;

    assert.equal(destroyed, 1);
    assert.equal(loaded, 0);
});

test("player creation errors are reported", async () => {
    const errors = [];

    const adapter = createMediaAdapter({
        createPlayer: async () => {
            throw new Error("Player unavailable");
        },
        onError: error => errors.push(error.message)
    });

    await adapter.sync(fixture());

    assert.deepEqual(errors, ["Player unavailable"]);
});
