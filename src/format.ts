// Duration formatting utility used by the e2e change surface.

/**
 * Formats a duration given in milliseconds into a human-readable string.
 *
 * - Less than 1000ms:  "<n>ms"
 * - Less than 60000ms: "<n>s" with one decimal digit
 * - 60000ms or more:   "<m>m <s>s" (whole minutes and whole seconds)
 *
 * @throws {Error} if `ms` is negative.
 */
function formatDurationMs(ms: number): string {
  if (ms < 0) {
    throw new Error(`formatDurationMs: ms must not be negative, got ${ms}`);
  }

  if (ms < 1000) {
    return `${ms}ms`;
  }

  if (ms < 60000) {
    const seconds = Math.floor(ms / 100) / 10;
    return `${seconds.toFixed(1)}s`;
  }

  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}m ${seconds}s`;
}

module.exports = { formatDurationMs };
