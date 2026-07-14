const assert = require('node:assert');
const { greet } = require('./greet');

assert.strictEqual(greet(), 'Hello!');
assert.strictEqual(greet(''), 'Hello!');
assert.strictEqual(greet('Kim'), 'Hello, Kim!');
console.log('ok');
