"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

const {
    loadYouTubeAPI,
    createYouTubePlayerFactory
} = require("../js/live/youtube-player.js");

test("uses an already loaded YouTube API", async () => {
    const YT = { Player: function () {} };

    assert.equal(await loadYouTubeAPI({ YT }, {}), YT);
});

test("requires a player container", () => {
    assert.throws(() => createYouTubePlayerFactory({
        document: {}
    }));
});

test("obsolete requests do not create players", async () => {
    const factory = createYouTubePlayerFactory({
        container: {},
        document: {},
        loadAPI: async () => ({})
    });

    await assert.rejects(
        factory({ isCurrent: () => false }),
        /Obsolete/
    );
});

test("creates, loads and destroys a YouTube player", async () => {
    const calls = [];
    const statuses = [];

    function element() {
        return {
            style: {},
            appendChild() {},
            remove() { calls.push("remove"); }
        };
    }

    const win = {
        location: { origin: "https://example.com" },
        setTimeout,
        clearTimeout
    };

    class Player {
        constructor(target, options) {
            this.options = options;

            queueMicrotask(() => {
                options.events.onReady({ target: this });
            });
        }

        loadVideoById(config) {
            calls.push(config);
            this.options.events.onStateChange({ data: 1 });
        }

        destroy() {
            calls.push("destroy");
        }
    }

    const factory = createYouTubePlayerFactory({
        container: element(),
        document: { createElement: element },
        window: win,
        loadAPI: async () => ({ Player }),
        onStatus: status => statuses.push(status)
    });

    const player = await factory({
        isCurrent: () => true
    });

    player.loadVideoById({
        videoId: "test-video",
        startSeconds: 30
    });

    assert.deepEqual(statuses, ["playing"]);

    player.destroy();
    player.destroy();

    assert.deepEqual(calls, [
        { videoId: "test-video", startSeconds: 30 },
        "destroy",
        "remove"
    ]);
});
