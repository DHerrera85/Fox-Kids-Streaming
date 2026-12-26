(function (root, factory) {
    "use strict";

    if (typeof module === "object" && module.exports) {
        module.exports = factory(
            require("./live-controller.js")
        );
    } else {
        root.FoxKidsLiveUI = factory(
            root.FoxKidsLiveController
        );
    }
})(typeof globalThis !== "undefined" ? globalThis : this,
function (controllerApi) {
    "use strict";

    const EMPTY_PROGRAM = "Sin programación disponible";

    const timeFormatter = new Intl.DateTimeFormat("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
    });

    function setText(element, value) {
        if (element.textContent !== value) {
            element.textContent = value;
        }
    }

    function formatTime(value) {
        if (!value) return "--:--";

        const date = new Date(value);

        return Number.isFinite(date.getTime())
            ? timeFormatter.format(date)
            : "--:--";
    }

    function formatDuration(value, roundUp = false) {
        if (!Number.isFinite(value) || value < 0) {
            return "--:--";
        }

        const seconds = roundUp
            ? Math.ceil(value / 1000)
            : Math.floor(value / 1000);

        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const remainder = seconds % 60;

        const pad = number => String(number).padStart(2, "0");

        return hours > 0
            ? `${pad(hours)}:${pad(minutes)}:${pad(remainder)}`
            : `${pad(minutes)}:${pad(remainder)}`;
    }

    function createLiveUI(options = {}) {
        const root = options.root || (
            typeof document !== "undefined"
                ? document.getElementById("fox-kids-live")
                : null
        );

        if (!root) {
            throw new Error("Missing Fox Kids Live interface");
        }

        function required(selector) {
            const element = root.querySelector(selector);

            if (!element) {
                throw new Error("Missing Live element: " + selector);
            }

            return element;
        }

        const elements = {
            status: required("#fkl-status"),
            channels: required("#fkl-channels"),
            playerMessage: required("#fkl-player-message"),
            currentTitle: required("#fkl-current-title"),
            nextTitle: required("#fkl-next-title"),
            nextTime: required("#fkl-next-time"),
            progress: required("#fkl-progress"),
            progressFill: required("#fkl-progress-fill"),
            elapsed: required("#fkl-elapsed"),
            remaining: required("#fkl-remaining"),
            guide: required("#fkl-guide-body")
        };

        const buttons = Array.from(
            elements.channels.querySelectorAll("button[data-channel-id]")
        );

        const rows = Array.from(
            elements.guide.querySelectorAll("tr[data-channel-id]")
        );

        const listeners = [];

        let controller;
        let initializing = null;
        let disposed = false;

        function renderChannels(state) {
            const channels = new Map(
                state.channels.map(channel => [channel.id, channel])
            );

            for (const button of buttons) {
                const id = button.dataset.channelId;
                const channel = channels.get(id);

                const enabled = (
                    state.status === "ready" &&
                    channel &&
                    channel.status !== "unavailable"
                );

                button.disabled = !enabled;

                button.setAttribute(
                    "aria-pressed",
                    String(
                        Boolean(enabled) &&
                        id === state.selectedChannelId
                    )
                );
            }
        }

        function renderStatus(state) {
            const selected = state.channels.find(
                channel => channel.id === state.selectedChannelId
            );

            const messages = {
                idle: "En preparación",
                loading: "Cargando programación",
                error: "Error al cargar la programación",
                disposed: "Interfaz inactiva"
            };

            let status = messages[state.status] || EMPTY_PROGRAM;
            let player = status;

            if (state.status === "ready") {
                status = !selected
                    ? "Sin canales disponibles"
                    : state.current || state.next
                        ? "Programación sincronizada"
                        : EMPTY_PROGRAM;

                if (!selected) {
                    player = "Sin canales disponibles";
                } else if (selected.status === "pending_validation") {
                    player = "Señal pendiente de validación";
                } else if (!state.currentMedia) {
                    player = "Sin contenido audiovisual disponible";
                } else {
                    player = "Reproducción aún no integrada";
                }
            }

            setText(elements.status, status);
            setText(elements.playerMessage, player);
        }

        function renderPrograms(state) {
            const current = state.current;
            const next = state.next;

            setText(
                elements.currentTitle,
                current ? current.title : EMPTY_PROGRAM
            );

            setText(
                elements.nextTitle,
                next ? next.title : EMPTY_PROGRAM
            );

            setText(
                elements.nextTime,
                next ? formatTime(next.start) : "--:--"
            );

            setText(
                elements.elapsed,
                formatDuration(state.elapsedMs)
            );

            setText(
                elements.remaining,
                formatDuration(state.remainingMs, true)
            );

            const hasProgress = (
                Boolean(current) &&
                Number.isFinite(state.progressPercent)
            );

            const progress = hasProgress
                ? Math.max(0, Math.min(100, state.progressPercent))
                : 0;

            elements.progressFill.style.width = progress + "%";

            if (hasProgress) {
                elements.progress.setAttribute(
                    "aria-valuenow",
                    String(Math.round(progress))
                );

                elements.progress.removeAttribute("aria-valuetext");
            } else {
                elements.progress.removeAttribute("aria-valuenow");

                elements.progress.setAttribute(
                    "aria-valuetext",
                    "Sin programa actual"
                );
            }
        }

        function renderGuide(state) {
            let guide = new Map();
            let fallback = EMPTY_PROGRAM;

            if (state.status === "loading") {
                fallback = "Cargando programación";
            }

            if (state.status === "error") {
                fallback = "Programación no disponible";
            }

            if (state.status === "ready") {
                try {
                    const snapshot = controller.getGuideState();

                    guide = new Map(
                        snapshot.channels.map(
                            channel => [channel.channelId, channel]
                        )
                    );
                } catch (error) {
                    fallback = "Guía temporalmente no disponible";
                }
            }

            for (const row of rows) {
                const channelId = row.dataset.channelId;
                const cell = row.querySelector("td");

                if (!cell) continue;

                const channel = state.channels.find(
                    item => item.id === channelId
                );

                let entry = guide.get(channelId);

                if (
                    state.status === "ready" &&
                    channelId === state.selectedChannelId
                ) {
                    entry = {
                        current: state.current,
                        next: state.next
                    };
                }

                let value = fallback;

                if (channel && channel.status === "unavailable") {
                    value = "Canal no disponible";
                } else if (entry && (entry.current || entry.next)) {
                    const current = entry.current
                        ? `Ahora: ${formatTime(entry.current.start)} — ${entry.current.title}`
                        : "Ahora: sin programación";

                    const next = entry.next
                        ? `A continuación: ${formatTime(entry.next.start)} — ${entry.next.title}`
                        : "A continuación: sin programación";

                    value = current + " | " + next;
                }

                setText(cell, value);
            }
        }

        const browser = typeof window !== "undefined"
            ? window : null;

        const playerContainer = browser
            ? root.querySelector("#fkl-player") : null;

        const placeholder = browser
            ? root.querySelector("#fkl-player-placeholder") : null;

        let mediaAdapter = null;
        let playbackKey = null;
        let playbackStatus = null;
        let playerVisible = false;
        let visibilityObserver = null;

        if (
            browser &&
            playerContainer &&
            placeholder &&
            browser.FoxKidsMediaAdapter &&
            browser.FoxKidsYouTubePlayer
        ) {
            function updatePlaybackStatus(status) {
                playbackStatus = status;

                const messages = {
                    loading: "Cargando contenido audiovisual",
                    playing: "Reproduciendo",
                    paused: "Reproduccion en pausa",
                    buffering: "Cargando video",
                    ended: "Fin del contenido",
                    autoplay_blocked: "Pulsa reproducir en el video",
                    error: "Contenido audiovisual no disponible"
                };

                setText(elements.playerMessage,
                    messages[status] || "");
            }

            mediaAdapter = browser.FoxKidsMediaAdapter
                .createMediaAdapter({
                    createPlayer: browser.FoxKidsYouTubePlayer
                        .createYouTubePlayerFactory({
                            container: playerContainer,
                            onStatus: updatePlaybackStatus
                        }),
                    onError() {
                        placeholder.style.display = "";
                        updatePlaybackStatus("error");
                    }
                });
        }

        function renderMedia(state) {
            if (!mediaAdapter) return;

            const media = state.currentMedia;

            const available = Boolean(
                playerVisible &&
                !browser.document.hidden &&
                playerContainer.clientWidth >= 200 &&
                playerContainer.clientHeight >= 200 &&
                state.status === "ready" &&
                state.current &&
                media &&
                media.authorizationStatus === "authorized" &&
                media.availabilityStatus === "available" &&
                media.embedStatus === "allowed"
            );

            const key = available
                ? JSON.stringify([
                    state.selectedChannelId,
                    state.current.id,
                    media.id
                ]) : null;

            if (key !== playbackKey) {
                playbackKey = key;
                playbackStatus = available ? "loading" : null;

                placeholder.style.display = available
                    ? "none" : "";
            }

            if (available && playbackStatus === "error") {
                placeholder.style.display = "";
                setText(elements.playerMessage,
                    "Contenido audiovisual no disponible");
            }

            if (available && playbackStatus === "error") {
                mediaAdapter.clear();
                return;
            }

            mediaAdapter.sync(available ? state : null).catch(error => {
                console.error("[Fox Kids Live Player]", error);
            });
        }

        function render(state) {
            renderChannels(state);
            renderStatus(state);
            renderPrograms(state);
            renderGuide(state);
            renderMedia(state);
        }

        const createController = options.createController ||
            (controllerApi && controllerApi.createLiveController);

        if (typeof createController !== "function") {
            throw new Error("Missing Live controller");
        }

        controller = createController({
            ...options.controllerOptions,
            onStateChange: render
        });

        for (const button of buttons) {
            const handler = () => {
                if (disposed || button.disabled) return;

                if (controller.getState().status !== "ready") {
                    return;
                }

                controller.selectChannel(button.dataset.channelId);
            };

            button.addEventListener("click", handler);
            listeners.push([button, handler]);
        }

        render(controller.getState());

        function refreshVisibility() {
            if (!disposed) render(controller.getState());
        }

        if (mediaAdapter && browser.IntersectionObserver) {
            visibilityObserver = new browser.IntersectionObserver(
                entries => {
                    playerVisible = entries[0].intersectionRatio > 0.5;
                    refreshVisibility();
                },
                { threshold: [0, 0.51, 1] }
            );

            visibilityObserver.observe(playerContainer);

            browser.document.addEventListener(
                "visibilitychange", refreshVisibility
            );
        }

        function initialize() {
            if (disposed) {
                return Promise.reject(
                    new Error("Live UI disposed")
                );
            }

            if (initializing) {
                return initializing;
            }

            if (controller.getState().status === "ready") {
                controller.start();
                return Promise.resolve(controller.getState());
            }

            initializing = controller.initialize()
                .then(() => {
                    if (
                        !disposed &&
                        controller.getState().status === "ready"
                    ) {
                        controller.start();
                    }

                    return controller.getState();
                })
                .finally(() => {
                    initializing = null;
                });

            return initializing;
        }

        function dispose() {
            if (disposed) {
                return controller.getState();
            }

            disposed = true;

            for (const [button, handler] of listeners) {
                button.removeEventListener("click", handler);
            }

            listeners.length = 0;

            if (visibilityObserver) {
                visibilityObserver.disconnect();
                browser.document.removeEventListener(
                    "visibilitychange", refreshVisibility
                );
            }

            if (mediaAdapter) mediaAdapter.dispose();
            return controller.dispose();
        }

        return Object.freeze({
            initialize,
            getState: () => controller.getState(),
            dispose
        });
    }

    return Object.freeze({ createLiveUI });
});
