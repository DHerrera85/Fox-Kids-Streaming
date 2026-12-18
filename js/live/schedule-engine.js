(function (root, factory) {
    'use strict';

    var api = factory();

    if (typeof module === 'object' && module.exports) {
        module.exports = api;
    }

    if (root) {
        root.FoxKidsScheduleEngine = api;
    }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    var hasOwn = Object.prototype.hasOwnProperty;
    var dateTimePattern = /^(\d{4})-(\d{2})-(\d{2})[Tt](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?([Zz]|[+-]\d{2}:\d{2})$/;

    function isNonEmptyString(value) {
        return typeof value === 'string' && value.trim().length > 0;
    }

    function parseScheduleDate(value, fieldName) {
        if (typeof value !== 'string') {
            throw new TypeError(fieldName + ' must be an ISO 8601 date-time string.');
        }

        var match = dateTimePattern.exec(value);
        if (!match) {
            throw new TypeError(fieldName + ' must include an explicit timezone offset or Z.');
        }

        var year = Number(match[1]);
        var month = Number(match[2]);
        var day = Number(match[3]);
        var hour = Number(match[4]);
        var minute = Number(match[5]);
        var second = Number(match[6]);
        var fraction = match[7] || '';
        var millisecond = Number((fraction + '000').slice(0, 3));

        var isLeapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
        var daysInMonth = [31, isLeapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

        if (
            month < 1 || month > 12 ||
            day < 1 || day > daysInMonth[month - 1] ||
            hour > 23 ||
            minute > 59 ||
            second > 59
        ) {
            throw new TypeError(fieldName + ' is not a valid date-time.');
        }

        var offsetMinutes = 0;
        var zone = match[8];

        if (zone !== 'Z' && zone !== 'z') {
            var offsetHour = Number(zone.slice(1, 3));
            var offsetMinute = Number(zone.slice(4, 6));

            if (offsetHour > 23 || offsetMinute > 59) {
                throw new TypeError(fieldName + ' has an invalid timezone offset.');
            }

            offsetMinutes = (offsetHour * 60) + offsetMinute;
            if (zone.charAt(0) === '-') {
                offsetMinutes *= -1;
            }
        }

        var localDate = new Date(0);
        localDate.setUTCFullYear(year, month - 1, day);
        localDate.setUTCHours(hour, minute, second, millisecond);

        return localDate.getTime() - (offsetMinutes * 60 * 1000);
    }

    function validateRequiredString(block, fieldName, blockIndex) {
        if (!hasOwn.call(block, fieldName) || !isNonEmptyString(block[fieldName])) {
            throw new TypeError('Block at index ' + blockIndex + ' must have a non-empty ' + fieldName + '.');
        }
    }

    function parseSchedule(schedule) {
        if (!Array.isArray(schedule)) {
            throw new TypeError('schedule must be an array.');
        }

        var seenIds = new Set();
        var parsedBlocks = [];

        for (var index = 0; index < schedule.length; index += 1) {
            var block = schedule[index];

            if (block === null || typeof block !== 'object' || Array.isArray(block)) {
                throw new TypeError('Block at index ' + index + ' must be an object.');
            }

            validateRequiredString(block, 'id', index);
            validateRequiredString(block, 'channelId', index);
            validateRequiredString(block, 'title', index);

            if (!hasOwn.call(block, 'start')) {
                throw new TypeError('Block at index ' + index + ' must have a start.');
            }
            if (!hasOwn.call(block, 'end')) {
                throw new TypeError('Block at index ' + index + ' must have an end.');
            }

            ['description', 'mediaId', 'image'].forEach(function (fieldName) {
                if (
                    hasOwn.call(block, fieldName) &&
                    block[fieldName] !== null &&
                    typeof block[fieldName] !== 'string'
                ) {
                    throw new TypeError(fieldName + ' on block at index ' + index + ' must be a string or null.');
                }
            });

            if (seenIds.has(block.id)) {
                throw new TypeError('Duplicate block id: ' + block.id + '.');
            }
            seenIds.add(block.id);

            var start = parseScheduleDate(block.start, 'start on block at index ' + index);
            var end = parseScheduleDate(block.end, 'end on block at index ' + index);

            if (start >= end) {
                throw new RangeError('Block at index ' + index + ' must end after it starts.');
            }

            parsedBlocks.push({
                block: block,
                channelId: block.channelId,
                start: start,
                end: end
            });
        }

        parsedBlocks.sort(function (left, right) {
            return left.start - right.start || left.end - right.end;
        });

        var previousByChannel = new Map();
        parsedBlocks.forEach(function (parsedBlock) {
            var previous = previousByChannel.get(parsedBlock.channelId);
            if (previous && parsedBlock.start < previous.end) {
                throw new RangeError('Blocks ' + previous.block.id + ' and ' + parsedBlock.block.id + ' overlap.');
            }
            previousByChannel.set(parsedBlock.channelId, parsedBlock);
        });

        return parsedBlocks;
    }

    function validateSchedule(schedule) {
        parseSchedule(schedule);
        return true;
    }

    function getScheduleState(schedule, channelId, at) {
        if (!Array.isArray(schedule)) {
            throw new TypeError('schedule must be an array.');
        }
        if (!isNonEmptyString(channelId)) {
            throw new TypeError('channelId must be a non-empty string.');
        }
        if (!(at instanceof Date) || !Number.isFinite(at.getTime())) {
            throw new TypeError('at must be a valid Date instance.');
        }

        var parsedSchedule = parseSchedule(schedule);
        var timestamp = at.getTime();
        var channelBlocks = parsedSchedule.filter(function (parsedBlock) {
            return parsedBlock.channelId === channelId;
        });

        var current = null;
        var next = null;

        for (var index = 0; index < channelBlocks.length; index += 1) {
            var parsedBlock = channelBlocks[index];

            if (parsedBlock.start <= timestamp && timestamp < parsedBlock.end) {
                current = parsedBlock;
            } else if (parsedBlock.start > timestamp) {
                next = parsedBlock;
                break;
            }
        }

        var state = {
            channelId: channelId,
            at: at.toISOString(),
            current: current ? Object.assign({}, current.block) : null,
            next: next ? Object.assign({}, next.block) : null,
            elapsedMs: null,
            remainingMs: null,
            progressPercent: null
        };

        if (current) {
            var durationMs = current.end - current.start;
            var elapsedMs = timestamp - current.start;

            state.elapsedMs = elapsedMs;
            state.remainingMs = current.end - timestamp;
            state.progressPercent = Math.min(100, Math.max(0, (elapsedMs / durationMs) * 100));
        }

        return state;
    }

    return Object.freeze({
        validateSchedule: validateSchedule,
        getScheduleState: getScheduleState
    });
}));
