// Minimal greeting module used as the e2e change surface.
function greet(name) {
  if (name) {
    return `Hello, ${name}!`;
  }
  return 'Hello!';
}

module.exports = { greet };
