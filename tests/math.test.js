const { describe, test } = require('node:test');
const assert = require('node:assert/strict');
const { add, subtract, multiply, divide, isEven, factorial } = require('../src/math');

describe('add', () => {
  test('adds two positive numbers', () => {
    assert.strictEqual(add(2, 3), 5);
  });

  test('adds negative numbers', () => {
    assert.strictEqual(add(-1, -2), -3);
  });

  test('adds zero', () => {
    assert.strictEqual(add(5, 0), 5);
  });
});

describe('subtract', () => {
  test('subtracts two numbers', () => {
    assert.strictEqual(subtract(10, 4), 6);
  });

  test('returns negative when second is larger', () => {
    assert.strictEqual(subtract(3, 7), -4);
  });
});

describe('multiply', () => {
  test('multiplies two numbers', () => {
    assert.strictEqual(multiply(3, 4), 12);
  });

  test('multiplying by zero returns zero', () => {
    assert.strictEqual(multiply(5, 0), 0);
  });
});

describe('divide', () => {
  test('divides two numbers', () => {
    assert.strictEqual(divide(10, 2), 5);
  });

  test('throws on division by zero', () => {
    assert.throws(() => divide(10, 0), {
      message: 'Cannot divide by zero',
    });
  });
});

describe('isEven', () => {
  test('returns true for even numbers', () => {
    assert.strictEqual(isEven(4), true);
  });

  test('returns false for odd numbers', () => {
    assert.strictEqual(isEven(7), false);
  });

  test('zero is even', () => {
    assert.strictEqual(isEven(0), true);
  });
});

describe('factorial', () => {
  test('factorial of 0 is 1', () => {
    assert.strictEqual(factorial(0), 1);
  });

  test('factorial of 1 is 1', () => {
    assert.strictEqual(factorial(1), 1);
  });

  test('factorial of 5 is 120', () => {
    assert.strictEqual(factorial(5), 120);
  });

  test('throws for negative numbers', () => {
    assert.throws(() => factorial(-1), {
      message: 'Factorial is not defined for negative numbers',
    });
  });
});
