"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const { createLiveUI } = require("../js/live/live-ui.js");

const {
    createLiveController
} = require("../js/live/live-controller.js");

const IDS = [
    "goosebumps",
    "power-rangers",
    "marvel-hq"
];

const EMPTY = "Sin programación disponible";

function fakeElement(channelId) {
    const attributes = new Map();
    const listeners = new Map();

    const element = {
        dataset: { channelId },
        textContent: "",
        disabled: false,
        style: {},

        setAttribute(name, value) {
            attributes.set(name, String(value));
        },

        getAttribute(name) {
            return attributes.get(name) ?? null;
        },

        removeAttribute(name) {
            attributes.delete(name);
        },

        addEventListener(type, handler) {
            if (!listeners.has(type)) {
                listeners.set(type, new Set());
            }

            listeners.get(type).add(handler);
        },

        removeEventListener(type, handler) {
            listeners.get(type)?.delete(handler);
        },

        listenerCount(type) {
            return listeners.get(type)?.size || 0;
        },

        emit(type) {
            for (const handler of listeners.get(type) || []) {
                handler();
            }
        }
    };

    Object.defineProperty(element, "innerHTML", {
        set() {
            throw new Error("Unsafe HTML insertion");
        }
    });

    return element;
}

function createDOM() {
    const names = [
        "status",
        "channels",
        "player-message",
        "current-title",
        "next-title",
        "next-time",
        "progress",
        "progress-fill",
        "elapsed",
        "remaining",
        "guide-body"
    ];

    const elements = new Map(
        names.map(name => [
            "#fkl-" + name,
            fakeElement()
        ])
    );

    const buttons = new Map(
        IDS.map(id => [id, fakeElement(id)])
    );

    const rows = new Map(
        IDS.map(id => {
            const row = fakeElement(id);
            const cell = fakeElement();

            row.querySelector = selector =>
                selector === "td" ? cell : null;

            return [id, { row, cell }];
        })
    );

    const el = name => elements.get("#fkl-" + name);

    el("channels").querySelectorAll = () =>
        Array.from(buttons.values());

    el("guide-body").querySelectorAll = () =>
        Array.from(rows.values(), entry => entry.row);

    return {
        root: {
            querySelector: selector =>
                elements.get(selector) || null
        },

        elements,
        el,
        buttons,
        rows
    };
}

function createChannels() {
    return [
        {
            id: "goosebumps",
            name: "Goosebumps",
            logo: null,
            status: "pending_validation"
        },
        {
            id: "power-rangers",
            name: "Power Rangers",
            logo: null,
            status: "available"
        },
        {
            id: "marvel-hq",
            name: "Marvel HQ",
            logo: null,
            status: "pending_validation"
        }
    ];
}

function block(id, channelId, title, start, end) {
    return { id, channelId, title, start, end };
}

function timestamp(time) {
    return "2026-01-01T" + time + ":00Z";
}

function createSchedule() {
    return [
        block(
            "a1", IDS[0], "Bloque A1",
            timestamp("12:00"), timestamp("12:30")
        ),
        block(
            "a2", IDS[0], "Bloque A2",
            timestamp("12:30"), timestamp("13:00")
        ),
        block(
            "b1", IDS[1], "Bloque B1",
            timestamp("12:05"), timestamp("12:25")
        ),
        block(
            "b2", IDS[1], "Bloque B2",
            timestamp("12:30"), timestamp("13:00")
        ),
        block(
            "c1", IDS[2], "Bloque C1",
            timestamp("12:10"), timestamp("12:20")
        ),
        block(
            "c2", IDS[2], "Bloque C2",
            timestamp("12:20"), timestamp("12:40")
        )
    ];
}

function fixture(options = {}) {
    const dom = createDOM();

    const catalogs = {
        "data/live-channels.json":
            options.channels ?? createChannels(),

        "data/live-schedule.json":
            options.schedule ?? createSchedule(),

        "data/live-media.json":
            options.media ?? []
    };

    let time = options.time || timestamp("12:15");
    let sequence = 0;
    let loads = 0;

    const timers = new Map();

    const ui = createLiveUI({
        root: dom.root,
        createController: options.createController,

        controllerOptions: {
            now: () => new Date(time),

            loadJson: async file => {
                loads++;

                return options.loadJson
                    ? options.loadJson(file, catalogs)
                    : catalogs[file];
            },

            setInterval: callback => {
                const id = ++sequence;
                timers.set(id, callback);
                return id;
            },

            clearInterval: id => {
                timers.delete(id);
            }
        }
    });

    return {
        ui,
        dom,

        setTime(value) {
            time = value;
        },

        tick() {
            for (const callback of [...timers.values()]) {
                callback();
            }
        },

        timerCount: () => timers.size,
        timerStarts: () => sequence,
        loadCount: () => loads
    };
}

async function ready(options) {
    const f = fixture(options);

    await f.ui.initialize();

    return f;
}

function localTime(value) {
    return new Intl.DateTimeFormat("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23"
    }).format(new Date(value));
}

test("01 - rechaza una interfaz inexistente", () => {
    assert.throws(
        () => createLiveUI(),
        /Missing Fox Kids Live interface/
    );
});

test("02 - detecta selectores obligatorios ausentes", () => {
    const dom = createDOM();

    dom.elements.delete("#fkl-progress");

    assert.throws(
        () => createLiveUI({ root: dom.root }),
        /Missing Live element/
    );
});

test("03 - representa correctamente el estado inicial", () => {
    const f = fixture();

    assert.equal(f.ui.getState().status, "idle");

    assert.equal(
        f.dom.el("status").textContent,
        "En preparación"
    );

    assert.equal(
        f.dom.el("current-title").textContent,
        EMPTY
    );

    assert.equal(
        f.dom.el("progress-fill").style.width,
        "0%"
    );

    assert.equal(f.timerCount(), 0);

    for (const button of f.dom.buttons.values()) {
        assert.equal(button.disabled, true);
    }
});

test("04 - representa el estado de carga", async () => {
    const f = fixture();

    const pending = f.ui.initialize();

    assert.equal(f.ui.getState().status, "loading");

    assert.equal(
        f.dom.el("status").textContent,
        "Cargando programación"
    );

    await pending;

    assert.equal(f.ui.getState().status, "ready");
});

test("05 - habilita y selecciona el primer canal valido", async () => {
    const f = await ready();

    assert.equal(
        f.ui.getState().selectedChannelId,
        IDS[0]
    );

    assert.equal(
        f.dom.buttons.get(IDS[0]).getAttribute("aria-pressed"),
        "true"
    );

    assert.equal(
        f.dom.buttons.get(IDS[1]).getAttribute("aria-pressed"),
        "false"
    );

    for (const button of f.dom.buttons.values()) {
        assert.equal(button.disabled, false);
    }

    assert.equal(
        f.dom.el("player-message").textContent,
        "Señal pendiente de validación"
    );

    assert.equal(f.timerCount(), 1);
});

test("06 - actualiza Ahora, A continuacion y progreso", async () => {
    const f = await ready();

    assert.equal(
        f.dom.el("current-title").textContent,
        "Bloque A1"
    );

    assert.equal(
        f.dom.el("next-title").textContent,
        "Bloque A2"
    );

    assert.equal(
        f.dom.el("next-time").textContent,
        localTime(timestamp("12:30"))
    );

    assert.equal(
        f.dom.el("elapsed").textContent,
        "15:00"
    );

    assert.equal(
        f.dom.el("remaining").textContent,
        "15:00"
    );

    assert.equal(
        f.dom.el("progress-fill").style.width,
        "50%"
    );

    assert.equal(
        f.dom.el("progress").getAttribute("aria-valuenow"),
        "50"
    );
});

test("07 - actualiza la EPG de los tres canales", async () => {
    const f = await ready();

    assert.match(
        f.dom.rows.get(IDS[0]).cell.textContent,
        /Bloque A1.*Bloque A2/
    );

    assert.match(
        f.dom.rows.get(IDS[1]).cell.textContent,
        /Bloque B1.*Bloque B2/
    );

    assert.match(
        f.dom.rows.get(IDS[2]).cell.textContent,
        /Bloque C1.*Bloque C2/
    );
});

test("08 - cambia de canal mediante el selector", async () => {
    const f = await ready();

    f.dom.buttons.get(IDS[1]).emit("click");

    assert.equal(
        f.ui.getState().selectedChannelId,
        IDS[1]
    );

    assert.equal(
        f.dom.el("current-title").textContent,
        "Bloque B1"
    );

    assert.equal(
        f.dom.el("next-title").textContent,
        "Bloque B2"
    );

    assert.equal(
        f.dom.buttons.get(IDS[0]).getAttribute("aria-pressed"),
        "false"
    );

    assert.equal(
        f.dom.buttons.get(IDS[1]).getAttribute("aria-pressed"),
        "true"
    );

    assert.equal(f.timerCount(), 1);
});

test("09 - impide seleccionar canales no disponibles", async () => {
    const channels = createChannels();

    channels[2].status = "unavailable";

    const f = await ready({ channels });

    const button = f.dom.buttons.get(IDS[2]);

    assert.equal(button.disabled, true);

    button.emit("click");

    assert.equal(
        f.ui.getState().selectedChannelId,
        IDS[0]
    );

    assert.equal(
        f.dom.rows.get(IDS[2]).cell.textContent,
        "Canal no disponible"
    );
});

test("10 - representa catalogos vacios sin inventar emisiones", async () => {
    const f = await ready({ schedule: [] });

    assert.equal(
        f.dom.el("current-title").textContent,
        EMPTY
    );

    assert.equal(
        f.dom.el("next-title").textContent,
        EMPTY
    );

    assert.equal(
        f.dom.el("progress-fill").style.width,
        "0%"
    );

    assert.equal(
        f.dom.el("progress").getAttribute("aria-valuenow"),
        null
    );

    assert.equal(
        f.dom.el("remaining").textContent,
        "--:--"
    );

    for (const entry of f.dom.rows.values()) {
        assert.equal(entry.cell.textContent, EMPTY);
    }
});

test("11 - actualiza automaticamente el progreso temporal", async () => {
    const f = await ready();

    f.setTime(timestamp("12:20"));
    f.tick();

    assert.equal(
        f.dom.el("elapsed").textContent,
        "20:00"
    );

    assert.equal(
        f.dom.el("remaining").textContent,
        "10:00"
    );

    assert.ok(
        Math.abs(
            parseFloat(
                f.dom.el("progress-fill").style.width
            ) - 66.6666667
        ) < 0.001
    );
});

test("12 - actualiza la transicion exacta entre programas", async () => {
    const f = await ready();

    f.setTime(timestamp("12:30"));
    f.tick();

    assert.equal(
        f.dom.el("current-title").textContent,
        "Bloque A2"
    );

    assert.equal(
        f.dom.el("next-title").textContent,
        EMPTY
    );

    assert.equal(
        f.dom.el("progress-fill").style.width,
        "0%"
    );

    assert.equal(
        f.dom.el("progress").getAttribute("aria-valuenow"),
        "0"
    );

    assert.match(
        f.dom.rows.get(IDS[1]).cell.textContent,
        /Ahora:.*Bloque B2/
    );
});

test("13 - representa intervalos sin programacion actual", async () => {
    const f = await ready();

    f.dom.buttons.get(IDS[1]).emit("click");

    f.setTime(timestamp("12:26"));
    f.tick();

    assert.equal(
        f.dom.el("current-title").textContent,
        EMPTY
    );

    assert.equal(
        f.dom.el("next-title").textContent,
        "Bloque B2"
    );

    assert.equal(
        f.dom.el("progress").getAttribute("aria-valuenow"),
        null
    );

    assert.match(
        f.dom.rows.get(IDS[1]).cell.textContent,
        /Ahora: sin programación.*Bloque B2/
    );
});

test("14 - presenta duraciones superiores a una hora", async () => {
    const f = await ready({
        time: timestamp("13:05"),

        schedule: [
            block(
                "long", IDS[0], "Bloque extendido",
                timestamp("12:00"), timestamp("15:00")
            )
        ]
    });

    assert.equal(
        f.dom.el("elapsed").textContent,
        "01:05:00"
    );

    assert.equal(
        f.dom.el("remaining").textContent,
        "01:55:00"
    );
});

test("15 - inserta titulos como texto y no como HTML", async () => {
    const title = "<img src=x onerror=alert(1)>";

    const f = await ready({
        schedule: [
            block(
                "safe", IDS[0], title,
                timestamp("12:00"), timestamp("12:30")
            )
        ]
    });

    assert.equal(
        f.dom.el("current-title").textContent,
        title
    );

    assert.ok(
        f.dom.rows.get(IDS[0]).cell.textContent.includes(title)
    );
});

test("16 - gestiona errores de carga sin iniciar temporizadores", async () => {
    const f = await ready({
        loadJson: async () => {
            throw new Error("Network error");
        }
    });

    assert.equal(f.ui.getState().status, "error");

    assert.equal(
        f.dom.el("status").textContent,
        "Error al cargar la programación"
    );

    assert.equal(f.timerCount(), 0);

    for (const button of f.dom.buttons.values()) {
        assert.equal(button.disabled, true);
    }
});

test("17 - evita inicializaciones y temporizadores duplicados", async () => {
    const f = fixture();

    const first = f.ui.initialize();
    const second = f.ui.initialize();

    assert.equal(first, second);

    await Promise.all([first, second]);

    await f.ui.initialize();

    assert.equal(f.loadCount(), 3);
    assert.equal(f.timerStarts(), 1);
    assert.equal(f.timerCount(), 1);

    for (const button of f.dom.buttons.values()) {
        assert.equal(button.listenerCount("click"), 1);
    }
});

test("18 - libera recursos y listeners de forma idempotente", async () => {
    const f = await ready();

    f.ui.dispose();
    f.ui.dispose();

    assert.equal(f.ui.getState().status, "disposed");
    assert.equal(f.timerCount(), 0);

    for (const button of f.dom.buttons.values()) {
        assert.equal(button.listenerCount("click"), 0);
        assert.equal(button.disabled, true);
    }

    await assert.rejects(
        f.ui.initialize(),
        /Live UI disposed/
    );
});

test("19 - tolera la liberacion durante una carga pendiente", async () => {
    let release;

    const gate = new Promise(resolve => {
        release = resolve;
    });

    const f = fixture({
        loadJson: async (file, catalogs) => {
            await gate;
            return catalogs[file];
        }
    });

    const pending = f.ui.initialize();

    f.ui.dispose();
    release();

    await pending;

    assert.equal(f.ui.getState().status, "disposed");
    assert.equal(f.timerCount(), 0);
});

test("20 - integra los catalogos reales sin generar datos ficticios", async () => {
    const loadJson = file => JSON.parse(
        fs.readFileSync(path.join(__dirname, "..", file), "utf8")
    );

    const schedule = loadJson("data/live-schedule.json");
    const first = schedule.find(p => p.channelId === "goosebumps");
    assert.ok(first);

    const f = await ready({
        loadJson,
        time: new Date(Date.parse(first.start) + 1000).toISOString()
    });

    assert.equal(f.ui.getState().status, "ready");
    assert.equal(f.ui.getState().channels.length, 3);
    assert.equal(f.dom.el("current-title").textContent, first.title);
    assert.equal(f.ui.getState().currentMedia.id, first.mediaId);
    assert.equal(f.timerCount(), 1);

    f.dom.buttons.get("power-rangers").emit("click");
    assert.equal(f.ui.getState().currentMedia, null);

    f.ui.dispose();
});
