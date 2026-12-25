(function (root, factory) {
    "use strict";

    if (typeof module === "object" && module.exports) {
        module.exports = factory();
    } else {
        root.FoxKidsMediaAdapter = factory();
    }
})(typeof globalThis !== "undefined" ? globalThis : this,
function () {
    "use strict";

    function createMediaAdapter(options = {}) {
        const createPlayer = options.createPlayer;
        const onError = options.onError || (() => {});

        if (typeof createPlayer !== "function") {
            throw new Error("Missing player factory");
        }

        let player = null;
        let activeKey = null;
        let generation = 0;
        let disposed = false;
        let latestElapsed = 0;

        function release() {
            const previous = player;
            player = null;

            if (previous) {
                previous.destroy();
            }
        }

        function clear() {
            generation++;
            activeKey = null;
            release();
        }

        async function sync(state) {
            if (disposed) return;

            const media = state && state.currentMedia;
            const current = state && state.current;

            const allowed = (
                state &&
                state.status === "ready" &&
                current &&
                media &&
                current.mediaId === media.id &&
                media.provider === "youtube" &&
                media.availabilityStatus === "available" &&
                media.embedStatus === "allowed" &&
                media.authorizationStatus === "authorized" &&
                ["vod", "live"].includes(media.type)
            );

            if (!allowed) {
                clear();
                return;
            }

            const key = JSON.stringify([
                state.selectedChannelId,
                current.id,
                media.id,
                media.externalId
            ]);

            latestElapsed = Number.isFinite(state.elapsedMs)
                ? Math.max(0, state.elapsedMs)
                : 0;

            if (key === activeKey) return;

            clear();

            activeKey = key;
            const request = generation;

            try {
                const created = await createPlayer({
                    media,
                    isCurrent: () => (
                        !disposed && request === generation
                    )
                });

                if (disposed || request !== generation) {
                    created.destroy();
                    return;
                }

                player = created;

                const config = {
                    videoId: media.externalId
                };

                if (media.type === "vod") {
                    const duration = media.effectiveDurationMs;

                    const elapsed = Number.isFinite(duration)
                        ? Math.min(
                            latestElapsed,
                            Math.max(0, duration - 1000)
                        )
                        : latestElapsed;

                    config.startSeconds = Math.floor(elapsed / 1000);
                }

                player.loadVideoById(config);

            } catch (error) {
                if (!disposed && request === generation) {
                    release();
                    onError(error);
                }
            }
        }

        function dispose() {
            if (disposed) return;
            disposed = true;
            clear();
        }

        return Object.freeze({
            sync,
            clear,
            dispose
        });
    }

    return Object.freeze({ createMediaAdapter });
});
