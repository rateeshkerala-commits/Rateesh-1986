import type { NextFunction, Request, RequestHandler, Response } from 'express';

export interface CircuitBreakerOptions {
  name: string;
  failureThreshold?: number;
  cooldownMs?: number;
}

export interface CircuitBreakerState {
  failures: number;
  openedUntilMs: number;
  lastError: string | null;
}

export class ServiceCircuitBreaker {
  readonly name: string;
  private readonly failureThreshold: number;
  private readonly cooldownMs: number;
  private failures = 0;
  private openedUntilMs = 0;
  private lastError: string | null = null;

  constructor(options: CircuitBreakerOptions) {
    this.name = options.name;
    this.failureThreshold = options.failureThreshold ?? 3;
    this.cooldownMs = options.cooldownMs ?? 30_000;
  }

  canAttempt(nowMs = Date.now()): boolean {
    if (this.openedUntilMs === 0) return true;
    return nowMs >= this.openedUntilMs;
  }

  recordSuccess(): void {
    this.failures = 0;
    this.openedUntilMs = 0;
    this.lastError = null;
  }

  recordFailure(err: unknown, nowMs = Date.now()): void {
    this.failures += 1;
    this.lastError = err instanceof Error ? err.message : String(err);
    if (this.failures >= this.failureThreshold) {
      this.openedUntilMs = nowMs + this.cooldownMs;
    }
  }

  getState(nowMs = Date.now()): {
    status: 'closed' | 'open' | 'half-open';
    failures: number;
    retryAfterMs: number;
  } {
    if (this.openedUntilMs === 0) {
      return { status: 'closed', failures: this.failures, retryAfterMs: 0 };
    }
    if (nowMs >= this.openedUntilMs) {
      return { status: 'half-open', failures: this.failures, retryAfterMs: 0 };
    }
    return {
      status: 'open',
      failures: this.failures,
      retryAfterMs: Math.max(0, this.openedUntilMs - nowMs),
    };
  }
}

export async function fetchWithFastRetry(
  url: string,
  init: RequestInit = {},
  options: { timeoutMs?: number; retries?: number; retryDelayMs?: number } = {}
): Promise<globalThis.Response> {
  const timeoutMs = options.timeoutMs ?? 6500;
  const retries = options.retries ?? 1;
  const retryDelayMs = options.retryDelayMs ?? 180;

  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const resp = await fetch(url, {
        ...init,
        signal: AbortSignal.timeout(timeoutMs),
      });
      // Retry quickly only on transient upstream 5xx errors
      if (resp.status >= 500 && resp.status <= 599 && attempt < retries) {
        await new Promise((r) => setTimeout(r, retryDelayMs * (attempt + 1)));
        continue;
      }
      return resp;
    } catch (err) {
      lastErr = err;
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, retryDelayMs * (attempt + 1)));
    }
  }
  throw lastErr;
}

export function safeRoute(
  handler: (req: Request, res: Response, next: NextFunction) => Promise<void> | void
): RequestHandler {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = handler(req, res, next);
      if (result && typeof (result as Promise<void>).catch === 'function') {
        (result as Promise<void>).catch((err) => {
          console.error(`[self-heal] Route error on ${req.method} ${req.path}:`, err);
          if (!res.headersSent) {
            res.status(500).json({ error: 'Temporary issue handled automatically. Please try again.' });
          }
        });
      }
    } catch (err) {
      console.error(`[self-heal] Sync route error on ${req.method} ${req.path}:`, err);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Temporary issue handled automatically. Please try again.' });
      }
    }
  };
}

export function installProcessCrashGuards(): void {
  const marker = '__sacred_kerala_crash_guards__';
  const g = globalThis as Record<string, unknown>;
  if (g[marker]) return;
  g[marker] = true;

  process.on('uncaughtException', (err: Error) => {
    console.error('[self-heal] Caught uncaughtException (server kept alive):', err?.message || err);
  });

  process.on('unhandledRejection', (reason: unknown) => {
    const msg = reason instanceof Error ? reason.message : String(reason);
    console.error('[self-heal] Caught unhandledRejection (server kept alive):', msg);
  });
}

export function expressSafeErrorMiddleware(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const maybe = err as { status?: number; type?: string; message?: string } | null;
  if (maybe?.type === 'entity.parse.failed') {
    res.status(400).json({ error: 'Invalid JSON request body.' });
    return;
  }
  if (maybe?.type === 'entity.too.large') {
    res.status(413).json({ error: 'Request payload is too large.' });
    return;
  }
  console.error(`[self-heal] Middleware recovered ${req.method} ${req.path}:`, maybe?.message || err);
  if (!res.headersSent) {
    res.status(maybe?.status && maybe.status >= 400 && maybe.status < 600 ? maybe.status : 500).json({
      error: 'Request encountered a temporary error and was recovered safely.',
    });
  }
}

export function pruneExpiredEntries<T extends { expiresAt: number }>(
  cache: Map<string, T>,
  nowMs = Date.now()
): number {
  let removed = 0;
  for (const [key, entry] of cache.entries()) {
    if (entry.expiresAt <= nowMs) {
      cache.delete(key);
      removed += 1;
    }
  }
  return removed;
}
