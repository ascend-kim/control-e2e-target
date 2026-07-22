const assert = require('node:assert');
const { greet } = require('./greet');

assert.strictEqual(greet(), 'Hello!');
assert.strictEqual(greet(undefined), 'Hello!');
assert.strictEqual(greet('Kim'), 'Hello, Kim!');
assert.strictEqual(greet(''), 'Hello, !');
console.log('ok');
