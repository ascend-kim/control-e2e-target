const assert = require('node:assert');
const { greet } = require('./greet');

assert.strictEqual(greet(), 'Hello!');
console.log('ok');
