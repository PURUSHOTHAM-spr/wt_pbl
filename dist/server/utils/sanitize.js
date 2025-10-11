"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizeUndefinedToNull = normalizeUndefinedToNull;
exports.safeParseNumber = safeParseNumber;
exports.ok = ok;
exports.fail = fail;
function normalizeUndefinedToNull(value) {
    if (value === undefined)
        return null;
    if (value === null)
        return value;
    if (Array.isArray(value)) {
        return value.map(v => normalizeUndefinedToNull(v));
    }
    if (typeof value === 'object') {
        const obj = value;
        const out = {};
        for (const [k, v] of Object.entries(obj)) {
            out[k] = normalizeUndefinedToNull(v);
        }
        return out;
    }
    return value;
}
function safeParseNumber(input, fallback = null) {
    if (typeof input === 'number' && !Number.isNaN(input))
        return input;
    if (typeof input === 'string' && input.trim() !== '' && !Number.isNaN(Number(input)))
        return Number(input);
    return fallback;
}
function ok(data) {
    return normalizeUndefinedToNull({ success: true, data });
}
function fail(message, details) {
    return normalizeUndefinedToNull({ success: false, error: { message, details } });
}
