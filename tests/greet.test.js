const { describe, test } = require('node:test');
const assert = require('node:assert/strict');
const { greet, farewell } = require('../src/greet');

describe('greet', () => {
  test('greets a person by name', () => {
    assert.strictEqual(greet('Alice'), 'Hello, Alice!');
  });

  test('greets the world when no name is given', () => {
    assert.strictEqual(greet(), 'Hello, World!');
  });

  test('greets the world for empty string', () => {
    assert.strictEqual(greet(''), 'Hello, World!');
  });

  test('greets the world for non-string input', () => {
    assert.strictEqual(greet(42), 'Hello, World!');
  });
});

describe('farewell', () => {
  test('says goodbye to a person by name', () => {
    assert.strictEqual(farewell('Bob'), 'Goodbye, Bob!');
  });

  test('says goodbye to the world when no name is given', () => {
    assert.strictEqual(farewell(), 'Goodbye, World!');
  });
});
