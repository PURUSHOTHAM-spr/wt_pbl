export function normalizeUndefinedToNull<T>(value: T): T {
  if (value === undefined) return null as unknown as T;
  if (value === null) return value;
  if (Array.isArray(value)) {
    return value.map(v => normalizeUndefinedToNull(v)) as unknown as T;
  }
  if (typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj)) {
      out[k] = normalizeUndefinedToNull(v as unknown);
    }
    return out as unknown as T;
  }
  return value;
}

export function safeParseNumber(input: unknown, fallback: number | null = null): number | null {
  if (typeof input === 'number' && !Number.isNaN(input)) return input;
  if (typeof input === 'string' && input.trim() !== '' && !Number.isNaN(Number(input))) return Number(input);
  return fallback;
}

export type ApiSuccess<T> = { success: true; data: T };
export type ApiError = { success: false; error: { message: string; details?: unknown } };

export function ok<T>(data: T): ApiSuccess<T> {
  return normalizeUndefinedToNull({ success: true, data });
}

export function fail(message: string, details?: unknown): ApiError {
  return normalizeUndefinedToNull({ success: false, error: { message, details } });
}
