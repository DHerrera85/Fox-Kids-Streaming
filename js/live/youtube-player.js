(function (root, factory) {
    "use strict";

    if (typeof module === "object" && module.exports) {
        module.exports = factory();
    } else {
        root.FoxKidsYouTubePlayer = factory();
    }
})(typeof globalThis !== "undefined" ? globalThis : this,
function () {
    "use strict";

    let apiPromise = null;

    function loadYouTubeAPI(win, doc) {
        if (win.YT && typeof win.YT.Player === "function") {
            return Promise.resolve(win.YT);
        }

        if (apiPromise) return apiPromise;

        apiPromise = new Promise((resolve, reject) => {
            const previous = win.onYouTubeIframeAPIReady;

            const timeout = win.setTimeout(() => {
                reject(new Error("YouTube API timeout"));
            }, 15000);

            win.onYouTubeIframeAPIReady = function () {
                win.clearTimeout(timeout);

                if (win.YT && typeof win.YT.Player === "function") {
                    resolve(win.YT);
                } else {
                    reject(new Error("YouTube API unavailable"));
                }

                if (typeof previous === "function") {
                    previous();
                }
            };

            let script = doc.querySelector(
                'script[src="https://www.youtube.com/iframe_api"]'
            );

            if (!script) {
                script = doc.createElement("script");
                script.src = "https://www.youtube.com/iframe_api";
                script.async = true;

                script.addEventListener("error", () => {
                    win.clearTimeout(timeout);
                    reject(new Error("Unable to load YouTube API"));
                }, { once: true });

                doc.head.appendChild(script);
            }
        }).catch(error => {
            apiPromise = null;
            throw error;
        });

        return apiPromise;
    }

    function createYouTubePlayerFactory(options = {}) {
        const container = options.container;
        const win = options.window || globalThis;
        const doc = options.document || win.document;
        const onStatus = options.onStatus || (() => {});

        const loadAPI = options.loadAPI ||
            (() => loadYouTubeAPI(win, doc));

        if (!container || !doc) {
            throw new Error("Missing YouTube player container");
        }

        return async function createPlayer(request) {
            const isCurrent = request.isCurrent || (() => true);

            const YT = await loadAPI();

            if (!isCurrent()) {
                throw new Error("Obsolete player request");
            }

            const wrapper = doc.createElement("div");

            wrapper.style.width = "100%";
            wrapper.style.height = "100%";
            wrapper.style.aspectRatio = "16 / 9";

            const target = doc.createElement("div");

            wrapper.appendChild(target);
            container.appendChild(wrapper);

            return new Promise((resolve, reject) => {
                let player;
                let destroyed = false;
                let ready = false;

                function destroy() {
                    if (destroyed) return;

                    destroyed = true;
                    win.clearTimeout(timeout);

                    try {
                        if (player) player.destroy();
                    } finally {
                        wrapper.remove();
                    }
                }

                function report(status) {
                    if (!destroyed && isCurrent()) {
                        onStatus(status);
                    }
                }

                const timeout = win.setTimeout(() => {
                    destroy();
                    reject(new Error("Player initialization timeout"));
                }, 15000);

                try {
                    player = new YT.Player(target, {
                        width: "100%",
                        height: "100%",
                        playerVars: {
                            autoplay: 1,
                            controls: 1,
                            playsinline: 1,
                            origin: win.location.origin
                        },
                        events: {
                            onReady(event) {
                                win.clearTimeout(timeout);
                                ready = true;

                                resolve({
                                    loadVideoById(config) {
                                        event.target.loadVideoById(config);
                                    },
                                    destroy
                                });
                            },
                            onStateChange(event) {
                                if (event.data === 1) {
                                    report("playing");
                                } else if (event.data === 2) {
                                    report("paused");
                                } else if (event.data === 3) {
                                    report("buffering");
                                } else if (event.data === 0) {
                                    report("ended");
                                }
                            },
                            onAutoplayBlocked() {
                                report("autoplay_blocked");
                            },
                            onError(event) {
                                report("error");

                                if (!ready) {
                                    destroy();
                                    reject(new Error(
                                        "YouTube error: " + event.data
                                    ));
                                }
                            }
                        }
                    });
                } catch (error) {
                    destroy();
                    reject(error);
                }
            });
        };
    }

    return Object.freeze({
        loadYouTubeAPI,
        createYouTubePlayerFactory
    });
});
