import { test } from 'node:test';
import assert from 'node:assert/strict';
import { memoize, fibonacciRecursive, fibonacciMemo, factorial, isPrime, range, clamp } from '../src/index.js';

test('memoize - caches results', () => {
  let calls = 0;
  const fn = memoize((x) => { calls++; return x * 2; });
  assert.equal(fn(5), 10);
  assert.equal(fn(5), 10);
  assert.equal(calls, 1);
  fn(6);
  assert.equal(calls, 2);
});

test('fibonacciRecursive', () => {
  assert.equal(fibonacciRecursive(0), 0);
  assert.equal(fibonacciRecursive(1), 1);
  assert.equal(fibonacciRecursive(10), 55);
});

test('fibonacciMemo', () => {
  assert.equal(fibonacciMemo(0), 0);
  assert.equal(fibonacciMemo(1), 1);
  assert.equal(fibonacciMemo(30), 832040);
});

test('factorial - basic', () => {
  assert.equal(factorial(0), 1);
  assert.equal(factorial(1), 1);
  assert.equal(factorial(5), 120);
  assert.equal(factorial(10), 3628800);
});

test('factorial - negative throws', () => {
  assert.throws(() => factorial(-1), RangeError);
});

test('isPrime', () => {
  assert.equal(isPrime(0), false);
  assert.equal(isPrime(1), false);
  assert.equal(isPrime(2), true);
  assert.equal(isPrime(3), true);
  assert.equal(isPrime(4), false);
  assert.equal(isPrime(17), true);
  assert.equal(isPrime(18), false);
  assert.equal(isPrime(97), true);
});

test('range - default step', () => {
  assert.deepEqual(range(0, 5), [0, 1, 2, 3, 4]);
  assert.deepEqual(range(1, 4), [1, 2, 3]);
});

test('range - custom step', () => {
  assert.deepEqual(range(0, 10, 2), [0, 2, 4, 6, 8]);
  assert.deepEqual(range(5, 0, -1), [5, 4, 3, 2, 1]);
});

test('range - empty', () => {
  assert.deepEqual(range(5, 5), []);
  assert.deepEqual(range(5, 0, 1), []);
});

test('clamp', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-5, 0, 10), 0);
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(0, 0, 0), 0);
});
