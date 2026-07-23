const assert = require('node:assert');
const { greet, farewell } = require('./greet');

assert.strictEqual(greet(), 'Hello!');
assert.strictEqual(farewell('World'), 'Goodbye, World!');
console.log('ok');
