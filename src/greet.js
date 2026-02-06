/**
 * Returns a greeting message for the given name.
 * @param {string} name - The name to greet.
 * @returns {string} A greeting message.
 */
function greet(name) {
  if (!name || typeof name !== 'string') {
    return 'Hello, World!';
  }
  return `Hello, ${name}!`;
}

/**
 * Returns a farewell message for the given name.
 * @param {string} name - The name to say goodbye to.
 * @returns {string} A farewell message.
 */
function farewell(name) {
  if (!name || typeof name !== 'string') {
    return 'Goodbye, World!';
  }
  return `Goodbye, ${name}!`;
}

module.exports = { greet, farewell };
