// Minimal greeting module used as the e2e change surface.
function greet() {
  return 'Hello!';
}

function farewell(name) {
  return `Goodbye, ${name}!`;
}

module.exports = { greet, farewell };
