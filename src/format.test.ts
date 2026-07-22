const assert = require('node:assert');
const { formatDurationMs } = require('./format.ts');

// ms branch
assert.strictEqual(formatDurationMs(0), '0ms');
assert.strictEqual(formatDurationMs(1), '1ms');
assert.strictEqual(formatDurationMs(999), '999ms');

// s branch (boundary + mid-range)
assert.strictEqual(formatDurationMs(1000), '1.0s');
assert.strictEqual(formatDurationMs(1500), '1.5s');
assert.strictEqual(formatDurationMs(59999), '59.9s');

// m s branch (boundary + mid-range)
assert.strictEqual(formatDurationMs(60000), '1m 0s');
assert.strictEqual(formatDurationMs(90000), '1m 30s');
assert.strictEqual(formatDurationMs(3661000), '61m 1s');

// negative input throws
assert.throws(() => formatDurationMs(-1), Error);

console.log('ok');
