// Minimal greeting module used as the e2e change surface.
function greet(name) {
  return name === undefined ? 'Hello!' : `Hello, ${name}!`;
}

module.exports = { greet };
