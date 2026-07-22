// Minimal greeting module used as the e2e change surface.
function greet(name) {
  return name ? `Hello, ${name}!` : 'Hello!';
}

module.exports = { greet };
