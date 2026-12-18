"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const { validateConfig } = require(
    "../js/live/config-validator.js"
);

const engine = require(
    "../js/live/schedule-engine.js"
);

const root = path.resolve(__dirname, "..");

// Synthetic fixtures for testing only.
// No real audiovisual resources are represented.

function channel(overrides = {}) {
    return {
        id: "test-channel",
        name: "Test Channel",
        logo: null,
        status: "available",
        ...overrides
    };
}

function media(overrides = {}) {
    return {
        id: "test-media",
        provider: "youtube",
        externalId: "TEST_ONLY_001",
        type: "vod",
        effectiveDurationMs: 1800000,
        availabilityStatus: "available",
        embedStatus: "allowed",
        authorizationStatus: "authorized",
        ...overrides
    };
}

function block(overrides = {}) {
    return {
        id: "test-block",
        channelId: "test-channel",
        title: "Synthetic Test Block",
        start: "2026-12-18T12:00:00-03:00",
        end: "2026-12-18T12:30:00-03:00",
        mediaId: "test-media",
        ...overrides
    };
}

function readJson(relativePath) {
    return JSON.parse(
        fs.readFileSync(
            path.join(root, relativePath),
            "utf8"
        )
    );
}

// GROUP 1: STRUCTURE

test("01. accepts three empty catalogs", () => {
    assert.equal(validateConfig([], [], []), true);
});

test("02. rejects a non-array channel catalog", () => {
    assert.throws(
        () => validateConfig({}, [], []),
        /channels must be an array/
    );
});

test("03. rejects a non-array schedule", () => {
    assert.throws(
        () => validateConfig([], {}, []),
        /schedule must be an array/
    );
});

test("04. rejects a non-array media catalog", () => {
    assert.throws(
        () => validateConfig([], [], {}),
        /media must be an array/
    );
});

test("05. rejects invalid catalog records", () => {
    for (const value of [null, [], 12, "invalid"]) {
        assert.throws(
            () => validateConfig([value], [], []),
            /must be an object/
        );

        assert.throws(
            () => validateConfig([], [], [value]),
            /must be an object/
        );
    }

    assert.throws(
        () => validateConfig(Array(1), [], []),
        /must be an object/
    );

    assert.throws(
        () => validateConfig([], [], Array(1)),
        /must be an object/
    );
});

// GROUP 2: CHANNELS

test("06. accepts all supported channel statuses", () => {
    for (const status of [
        "available",
        "unavailable",
        "pending_validation"
    ]) {
        assert.equal(
            validateConfig([channel({ status })], [], []),
            true
        );
    }
});

test("07. rejects duplicate channel identifiers", () => {
    assert.throws(
        () => validateConfig(
            [channel(), channel()],
            [],
            []
        ),
        /duplicate channel id/
    );
});

test("08. rejects empty channel identifiers", () => {
    for (const id of ["", " ", null, 123]) {
        assert.throws(
            () => validateConfig(
                [channel({ id })],
                [],
                []
            ),
            /non-empty string/
        );
    }
});

test("09. rejects missing or empty channel names", () => {
    for (const name of ["", " ", undefined]) {
        assert.throws(
            () => validateConfig(
                [channel({ name })],
                [],
                []
            ),
            /non-empty string/
        );
    }
});

test("10. rejects unsupported channel statuses", () => {
    assert.throws(
        () => validateConfig(
            [channel({ status: "unknown" })],
            [],
            []
        ),
        /invalid value/
    );
});

test("11. accepts null and relative local logo paths", () => {
    for (const logo of [
        null,
        "img/test-logo.png",
        "img/test logo.png"
    ]) {
        assert.equal(
            validateConfig(
                [channel({ logo })],
                [],
                []
            ),
            true
        );
    }
});

test("12. rejects invalid or external logo paths", () => {
    for (const logo of [
        "https://example.invalid/logo.png",
        "//example.invalid/logo.png",
        "/img/logo.png",
        "../logo.png",
        "img/../logo.png",
        "img/%2e%2e/logo.png",
        "C:\\logo.png",
        "img/logo.png?query=1",
        "img/logo.png#fragment",
        "",
        undefined
    ]) {
        assert.throws(
            () => validateConfig(
                [channel({ logo })],
                [],
                []
            ),
            /logo/
        );
    }
});

// GROUP 3: MEDIA

test("13. accepts valid VOD and live media records", () => {
    assert.equal(
        validateConfig([], [], [media()]),
        true
    );

    const live = media({ type: "live" });
    delete live.effectiveDurationMs;

    assert.equal(
        validateConfig([], [], [live]),
        true
    );
});

test("14. rejects duplicate media identifiers", () => {
    assert.throws(
        () => validateConfig([], [], [
            media(),
            media({ externalId: "TEST_ONLY_002" })
        ]),
        /duplicate media id/
    );
});

test("15. rejects duplicate provider and externalId pairs", () => {
    assert.throws(
        () => validateConfig([], [], [
            media(),
            media({ id: "another-media" })
        ]),
        /duplicate provider and externalId/
    );
});

test("16. rejects unsupported providers", () => {
    assert.throws(
        () => validateConfig([], [], [
            media({ provider: "unknown" })
        ]),
        /provider must be youtube/
    );
});

test("17. rejects invalid external identifiers", () => {
    for (const externalId of [
        "",
        " ",
        "https://example.invalid/video",
        "invalid identifier",
        "invalid/id"
    ]) {
        assert.throws(
            () => validateConfig([], [], [
                media({ externalId })
            ]),
            /externalId/
        );
    }
});

test("18. rejects unsupported media types", () => {
    assert.throws(
        () => validateConfig([], [], [
            media({ type: "unknown" })
        ]),
        /invalid value/
    );
});

test("19. rejects invalid effective durations", () => {
    for (const effectiveDurationMs of [
        0,
        -1,
        1.5,
        "1800000",
        null,
        Infinity,
        Number.MAX_SAFE_INTEGER + 1
    ]) {
        assert.throws(
            () => validateConfig([], [], [
                media({ effectiveDurationMs })
            ]),
            /positive integer/
        );
    }
});

test("20. rejects unsupported availability statuses", () => {
    assert.throws(
        () => validateConfig([], [], [
            media({ availabilityStatus: "unknown" })
        ]),
        /availabilityStatus/
    );
});

test("21. rejects unsupported embedding statuses", () => {
    assert.throws(
        () => validateConfig([], [], [
            media({ embedStatus: "unknown" })
        ]),
        /embedStatus/
    );
});

test("22. rejects unsupported authorization statuses", () => {
    assert.throws(
        () => validateConfig([], [], [
            media({ authorizationStatus: "unknown" })
        ]),
        /authorizationStatus/
    );
});

// GROUP 4: REFERENTIAL INTEGRITY

test("23. rejects unknown channel references", () => {
    assert.throws(
        () => validateConfig(
            [channel()],
            [block({ channelId: "missing-channel" })],
            [media()]
        ),
        /unknown channelId/
    );
});

test("24. rejects unknown media references", () => {
    assert.throws(
        () => validateConfig(
            [channel()],
            [block({ mediaId: "missing-media" })],
            [media()]
        ),
        /unknown mediaId/
    );
});

test("25. accepts blocks with null media references", () => {
    assert.equal(
        validateConfig(
            [channel()],
            [block({ mediaId: null })],
            []
        ),
        true
    );
});

test("26. accepts blocks without a mediaId field", () => {
    const item = block();
    delete item.mediaId;

    assert.equal(
        validateConfig([channel()], [item], []),
        true
    );
});

test("27. rejects empty media references", () => {
    for (const mediaId of ["", " "]) {
        assert.throws(
            () => validateConfig(
                [channel()],
                [block({ mediaId })],
                [media()]
            ),
            /mediaId/
        );
    }
});

// GROUP 5: AUDIOVISUAL ELIGIBILITY

test("28. accepts an eligible associated media record", () => {
    assert.equal(
        validateConfig(
            [channel()],
            [block()],
            [media()]
        ),
        true
    );
});

test("29. rejects associated unavailable or pending media", () => {
    for (const availabilityStatus of [
        "unavailable",
        "pending_validation"
    ]) {
        assert.throws(
            () => validateConfig(
                [channel()],
                [block()],
                [media({ availabilityStatus })]
            ),
            /media is not eligible/
        );
    }
});

test("30. rejects associated denied or unverified embedding", () => {
    for (const embedStatus of ["denied", "unverified"]) {
        assert.throws(
            () => validateConfig(
                [channel()],
                [block()],
                [media({ embedStatus })]
            ),
            /media is not eligible/
        );
    }
});

test("31. rejects associated unauthorized or unverified media", () => {
    for (const authorizationStatus of [
        "not_authorized",
        "unverified"
    ]) {
        const item = media({ authorizationStatus });

        assert.throws(
            () => validateConfig(
                [channel()],
                [block()],
                [item]
            ),
            /media is not eligible/
        );

        assert.equal(
            validateConfig([channel()], [], [item]),
            true
        );
    }
});

// GROUP 6: TEMPORAL INTEGRATION

test("32. rejects invalid temporal intervals", () => {
    assert.throws(
        () => validateConfig(
            [channel()],
            [block({
                end: "2026-12-18T11:30:00-03:00"
            })],
            [media()]
        )
    );
});

test("33. rejects overlapping blocks on the same channel", () => {
    assert.throws(
        () => validateConfig(
            [channel()],
            [
                block(),
                block({
                    id: "second-block",
                    start: "2026-12-18T12:15:00-03:00",
                    end: "2026-12-18T12:45:00-03:00"
                })
            ],
            [media()]
        )
    );
});

test("34. accepts simultaneous blocks on different channels", () => {
    assert.equal(
        validateConfig(
            [
                channel(),
                channel({ id: "second-channel" })
            ],
            [
                block(),
                block({
                    id: "second-block",
                    channelId: "second-channel"
                })
            ],
            [media()]
        ),
        true
    );
});

test("35. accepts consecutive blocks and resolves the boundary", () => {
    const schedule = [
        block(),
        block({
            id: "second-block",
            start: "2026-12-18T12:30:00-03:00",
            end: "2026-12-18T13:00:00-03:00"
        })
    ];

    assert.equal(
        validateConfig([channel()], schedule, [media()]),
        true
    );

    const state = engine.getScheduleState(
        schedule,
        "test-channel",
        new Date("2026-12-18T12:30:00-03:00")
    );

    assert.equal(state.current.id, "second-block");
    assert.equal(state.elapsedMs, 0);
    assert.equal(state.progressPercent, 0);
});

test("36. resolves current block, next block and progress", () => {
    const schedule = [
        block(),
        block({
            id: "second-block",
            start: "2026-12-18T12:30:00-03:00",
            end: "2026-12-18T13:00:00-03:00"
        })
    ];

    assert.equal(
        validateConfig([channel()], schedule, [media()]),
        true
    );

    const state = engine.getScheduleState(
        schedule,
        "test-channel",
        new Date("2026-12-18T12:15:00-03:00")
    );

    assert.equal(state.current.id, "test-block");
    assert.equal(state.next.id, "second-block");
    assert.equal(state.elapsedMs, 900000);
    assert.equal(state.remainingMs, 900000);
    assert.equal(state.progressPercent, 50);
});

// GROUP 7: IMMUTABILITY AND DETERMINISM

test("37. does not modify frozen configuration inputs", () => {
    const channels = Object.freeze([
        Object.freeze(channel())
    ]);

    const schedule = Object.freeze([
        Object.freeze(block())
    ]);

    const records = Object.freeze([
        Object.freeze(media())
    ]);

    const snapshot = JSON.stringify({
        channels,
        schedule,
        records
    });

    assert.equal(
        validateConfig(channels, schedule, records),
        true
    );

    assert.equal(
        JSON.stringify({ channels, schedule, records }),
        snapshot
    );
});

test("38. produces consistent results across repeated calls", () => {
    const channels = [channel()];
    const schedule = [block()];
    const records = [media()];

    for (let i = 0; i < 5; i++) {
        assert.equal(
            validateConfig(channels, schedule, records),
            true
        );

        assert.throws(
            () => validateConfig(channels, schedule, []),
            /unknown mediaId/
        );
    }
});

// GROUP 8: BROWSER COMPATIBILITY

test("39. exposes the browser API with the engine loaded", () => {
    const context = vm.createContext({});

    for (const filename of [
        "schedule-engine.js",
        "config-validator.js"
    ]) {
        const source = fs.readFileSync(
            path.join(root, "js", "live", filename),
            "utf8"
        );

        vm.runInContext(source, context, { filename });
    }

    assert.equal(
        typeof context.FoxKidsConfigValidator.validateConfig,
        "function"
    );

    assert.equal(
        vm.runInContext(
            "FoxKidsConfigValidator.validateConfig([], [], [])",
            context
        ),
        true
    );

    assert.equal(
        context.FoxKidsConfigValidator.validateConfig(
            [channel()],
            [block()],
            [media()]
        ),
        true
    );
});

test("40. rejects validation when the browser engine is absent", () => {
    const context = vm.createContext({});

    const source = fs.readFileSync(
        path.join(root, "js", "live", "config-validator.js"),
        "utf8"
    );

    vm.runInContext(source, context);

    assert.throws(
        () => vm.runInContext(
            "FoxKidsConfigValidator.validateConfig([], [], [])",
            context
        ),
        /schedule engine is unavailable/
    );
});

// GROUP 9: REAL CONFIGURATION

test("41. accepts the actual configuration catalogs", () => {
    const channels = readJson("data/live-channels.json");
    const schedule = readJson("data/live-schedule.json");
    const records = readJson("data/live-media.json");

    assert.equal(
        validateConfig(channels, schedule, records),
        true
    );
});
