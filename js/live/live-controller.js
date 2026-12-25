(function (root, factory) {
    "use strict";

    if (typeof module === "object" && module.exports) {
        module.exports = factory(
            require("./schedule-engine.js"),
            require("./config-validator.js")
        );
    } else {
        root.FoxKidsLiveController = factory(
            root.FoxKidsScheduleEngine,
            root.FoxKidsConfigValidator
        );
    }
})(typeof globalThis !== "undefined" ? globalThis : this,
function (engine, validator) {
    "use strict";

    function clone(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function createLiveController(options = {}) {
        if (!engine || !validator) {
            throw new Error("Missing Live dependencies");
        }

        const loadJson = options.loadJson || (async function (path) {
            const response = await fetch(path);

            if (!response.ok) {
                throw new Error("Unable to load " + path);
            }

            return response.json();
        });

        const now = options.now || (() => new Date());
        const scheduleTimer = options.setInterval ||
            ((fn, ms) => setInterval(fn, ms));

        const cancelTimer = options.clearInterval ||
            (id => clearInterval(id));

        const onStateChange = options.onStateChange || (() => {});
        const intervalMs = options.intervalMs ?? 1000;

        if (!Number.isSafeInteger(intervalMs) || intervalMs <= 0) {
            throw new Error("Invalid update interval");
        }

        for (const fn of [
            loadJson, now, scheduleTimer,
            cancelTimer, onStateChange
        ]) {
            if (typeof fn !== "function") {
                throw new Error("Invalid controller dependency");
            }
        }

        let channels = [];
        let schedule = [];
        let media = [];
        let timer = null;
        let generation = 0;

        let state = {
            status: "idle",
            channels: [],
            selectedChannelId: null,
            current: null,
            next: null,
            elapsedMs: null,
            remainingMs: null,
            progressPercent: null,
            currentMedia: null,
            error: null
        };

        function getState() {
            return clone(state);
        }

        function getGuideState() {
            ensureActive();

            if (state.status !== "ready") {
                throw new Error("Controller not ready");
            }

            const at = new Date(now());
            const timestamp = at.toISOString();

            const guide = channels.map(channel => {
                if (channel.status === "unavailable") {
                    return {
                        channelId: channel.id,
                        current: null,
                        next: null
                    };
                }

                const result = engine.getScheduleState(
                    schedule,
                    channel.id,
                    at
                );

                return {
                    channelId: channel.id,
                    current: result.current,
                    next: result.next
                };
            });

            return clone({
                at: timestamp,
                channels: guide
            });
        }

        function publish(patch) {
            state = { ...state, ...patch };
            onStateChange(getState());
            return getState();
        }

        function ensureActive() {
            if (state.status === "disposed") {
                throw new Error("Controller disposed");
            }
        }

        function stop() {
            if (timer !== null) {
                const previous = timer;
                timer = null;
                cancelTimer(previous.id);
            }
        }

        function emptyProgram() {
            return {
                current: null,
                next: null,
                elapsedMs: null,
                remainingMs: null,
                progressPercent: null,
                currentMedia: null
            };
        }

        function fail(error) {
            stop();

            return publish({
                ...emptyProgram(),
                status: "error",
                error: error instanceof Error
                    ? error.message
                    : String(error)
            });
        }

        function resolve(channelId) {
            if (channelId === null) {
                return emptyProgram();
            }

            const result = engine.getScheduleState(
                schedule,
                channelId,
                now()
            );

            const channel = channels.find(
                item => item.id === channelId
            );

            const currentMedia = (
                channel &&
                channel.status === "available" &&
                result.current &&
                result.current.mediaId
            ) ? media.find(
                item => item.id === result.current.mediaId
            ) || null : null;

            return {
                current: result.current,
                next: result.next,
                elapsedMs: result.elapsedMs,
                remainingMs: result.remainingMs,
                progressPercent: result.progressPercent,
                currentMedia
            };
        }

        async function initialize() {
            ensureActive();

            stop();

            const request = ++generation;

            channels = [];
            schedule = [];
            media = [];

            publish({
                ...emptyProgram(),
                status: "loading",
                channels: [],
                selectedChannelId: null,
                error: null
            });

            if (request !== generation) {
                return getState();
            }

            let result;

            try {
                const loaded = await Promise.all([
                    loadJson("data/live-channels.json"),
                    loadJson("data/live-schedule.json"),
                    loadJson("data/live-media.json")
                ]);

                if (request !== generation) {
                    return getState();
                }

                const config = clone(loaded);

                validator.validateConfig(
                    config[0],
                    config[1],
                    config[2]
                );

                channels = config[0];
                schedule = config[1];
                media = config[2];

                const first = channels.find(
                    item => item.status !== "unavailable"
                );

                const selectedChannelId = first
                    ? first.id
                    : null;

                result = {
                    ...resolve(selectedChannelId),
                    status: "ready",
                    channels: clone(channels),
                    selectedChannelId,
                    error: null
                };
            } catch (error) {
                if (request !== generation) {
                    return getState();
                }

                channels = [];
                schedule = [];
                media = [];

                return fail(error);
            }

            return publish(result);
        }

        function refresh() {
            ensureActive();

            if (state.status !== "ready") {
                return getState();
            }

            let result;

            try {
                result = resolve(state.selectedChannelId);
            } catch (error) {
                return fail(error);
            }

            return publish(result);
        }

        function selectChannel(channelId) {
            ensureActive();

            if (state.status !== "ready") {
                throw new Error("Controller not ready");
            }

            const channel = channels.find(
                item => item.id === channelId
            );

            if (!channel || channel.status === "unavailable") {
                throw new Error("Channel unavailable or unknown");
            }

            let result;

            try {
                result = resolve(channelId);
            } catch (error) {
                return fail(error);
            }

            return publish({
                ...result,
                selectedChannelId: channelId
            });
        }

        function start() {
            ensureActive();

            if (state.status !== "ready") {
                throw new Error("Controller not ready");
            }

            if (timer !== null) {
                return getState();
            }

            const request = generation;
            const token = {};

            timer = {
                token,
                id: scheduleTimer(() => {
                    if (
                        request === generation &&
                        timer !== null &&
                        timer.token === token &&
                        state.status === "ready"
                    ) {
                        refresh();
                    }
                }, intervalMs)
            };

            return getState();
        }

        function stopUpdates() {
            if (timer !== null) {
                const previous = timer;
                timer = null;
                cancelTimer(previous.id);
            }
        }

        function dispose() {
            if (state.status === "disposed") {
                return getState();
            }

            generation += 1;
            stopUpdates();

            channels = [];
            schedule = [];
            media = [];

            return publish({
                ...emptyProgram(),
                status: "disposed",
                channels: [],
                selectedChannelId: null,
                error: null
            });
        }

        return Object.freeze({
            initialize,
            selectChannel,
            refresh,
            start,
            stop: stopUpdates,
            getState,
            getGuideState,
            dispose
        });
    }

    return Object.freeze({ createLiveController });
});
