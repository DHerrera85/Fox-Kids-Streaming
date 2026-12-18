(function (root, factory) {
    "use strict";

    if (typeof module === "object" && module.exports) {
        module.exports = factory(
            require("./schedule-engine.js")
        );
    } else {
        root.FoxKidsConfigValidator = factory(
            root.FoxKidsScheduleEngine
        );
    }
})(
    typeof globalThis !== "undefined" ? globalThis : this,
    function (scheduleEngine) {
        "use strict";

        const CHANNEL_STATUSES = new Set([
            "pending_validation",
            "available",
            "unavailable"
        ]);

        const MEDIA_TYPES = new Set([
            "vod",
            "live"
        ]);

        const EMBED_STATUSES = new Set([
            "unverified",
            "allowed",
            "denied"
        ]);

        const AUTHORIZATION_STATUSES = new Set([
            "unverified",
            "authorized",
            "not_authorized"
        ]);

        function fail(message) {
            throw new Error(
                "Invalid live configuration: " + message
            );
        }

        function requireArray(value, label) {
            if (!Array.isArray(value)) {
                fail(label + " must be an array");
            }
        }

        function requireObject(value, label) {
            if (
                value === null ||
                typeof value !== "object" ||
                Array.isArray(value)
            ) {
                fail(label + " must be an object");
            }
        }

        function requireString(value, label) {
            if (
                typeof value !== "string" ||
                value.trim().length === 0
            ) {
                fail(label + " must be a non-empty string");
            }
        }

        function requireEnum(value, allowed, label) {
            if (!allowed.has(value)) {
                fail(label + " has an invalid value");
            }
        }

        function validateLogo(value, label) {
            if (value === null) {
                return;
            }

            requireString(value, label);

            if (
                value !== value.trim() ||
                /^[a-z][a-z0-9+.-]*:/i.test(value) ||
                /^[\\/]/.test(value) ||
                /[\\?#%\u0000-\u001f]/.test(value) ||
                value.split("/").some(function (part) {
                    return (
                        part === ".." ||
                        part === "." ||
                        part === ""
                    );
                })
            ) {
                fail(label + " must be a relative local path");
            }
        }

        function validateChannels(channels) {
            const ids = new Set();

            for (let index = 0; index < channels.length; index++) {
                const channel = channels[index];
                const label = "channels[" + index + "]";

                requireObject(channel, label);
                requireString(channel.id, label + ".id");
                requireString(channel.name, label + ".name");

                validateLogo(channel.logo, label + ".logo");

                requireEnum(
                    channel.status,
                    CHANNEL_STATUSES,
                    label + ".status"
                );

                if (ids.has(channel.id)) {
                    fail("duplicate channel id: " + channel.id);
                }

                ids.add(channel.id);
            }

            return ids;
        }

        function validateMedia(media) {
            const records = new Map();
            const externalKeys = new Set();

            for (let index = 0; index < media.length; index++) {
                const item = media[index];
                const label = "media[" + index + "]";

                requireObject(item, label);
                requireString(item.id, label + ".id");

                if (item.provider !== "youtube") {
                    fail(label + ".provider must be youtube");
                }

                requireString(
                    item.externalId,
                    label + ".externalId"
                );

                if (/[:/\\?#\s]/.test(item.externalId)) {
                    fail(label + ".externalId must be an identifier");
                }

                requireEnum(
                    item.type,
                    MEDIA_TYPES,
                    label + ".type"
                );

                if (
                    Object.prototype.hasOwnProperty.call(
                        item,
                        "effectiveDurationMs"
                    ) &&
                    (
                        !Number.isSafeInteger(
                            item.effectiveDurationMs
                        ) ||
                        item.effectiveDurationMs <= 0
                    )
                ) {
                    fail(
                        label +
                        ".effectiveDurationMs must be a positive integer"
                    );
                }

                requireEnum(
                    item.availabilityStatus,
                    CHANNEL_STATUSES,
                    label + ".availabilityStatus"
                );

                requireEnum(
                    item.embedStatus,
                    EMBED_STATUSES,
                    label + ".embedStatus"
                );

                requireEnum(
                    item.authorizationStatus,
                    AUTHORIZATION_STATUSES,
                    label + ".authorizationStatus"
                );

                if (records.has(item.id)) {
                    fail("duplicate media id: " + item.id);
                }

                const externalKey = JSON.stringify([
                    item.provider,
                    item.externalId
                ]);

                if (externalKeys.has(externalKey)) {
                    fail("duplicate provider and externalId");
                }

                externalKeys.add(externalKey);
                records.set(item.id, item);
            }

            return records;
        }

        function isMediaEligible(item) {
            return (
                item.availabilityStatus === "available" &&
                item.embedStatus === "allowed" &&
                item.authorizationStatus === "authorized"
            );
        }

        function validateConfig(channels, schedule, media) {
            requireArray(channels, "channels");
            requireArray(schedule, "schedule");
            requireArray(media, "media");

            const channelIds = validateChannels(channels);
            const mediaRecords = validateMedia(media);

            if (
                !scheduleEngine ||
                typeof scheduleEngine.validateSchedule !== "function"
            ) {
                fail("schedule engine is unavailable");
            }

            scheduleEngine.validateSchedule(schedule);

            for (const block of schedule) {
                if (!channelIds.has(block.channelId)) {
                    fail(
                        "unknown channelId in block " +
                        block.id + ": " + block.channelId
                    );
                }

                if (
                    block.mediaId === null ||
                    block.mediaId === undefined
                ) {
                    continue;
                }

                requireString(
                    block.mediaId,
                    "mediaId in block " + block.id
                );

                const item = mediaRecords.get(block.mediaId);

                if (!item) {
                    fail(
                        "unknown mediaId in block " +
                        block.id + ": " + block.mediaId
                    );
                }

                if (!isMediaEligible(item)) {
                    fail(
                        "media is not eligible in block " +
                        block.id + ": " + block.mediaId
                    );
                }
            }

            return true;
        }

        return Object.freeze({
            validateConfig: validateConfig
        });
    }
);
