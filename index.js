/**
 * Generic memoization — caches results by serialized arguments.
 * @param {Function} fn
 * @returns {Function}
 */
export const memoize = (fn) => {
  const cache = new Map();
  return (...args) => {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
};

/**
 * Plain recursive Fibonacci. O(2^n)
 * @param {number} n
 * @returns {number}
 */
export const fibonacciRecursive = (n) => {
  if (n < 0) throw new RangeError('n must be non-negative');
  if (n <= 1) return n;
  return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2);
};

/**
 * Memoized Fibonacci. O(n)
 * @param {number} n
 * @returns {number}
 */
export const fibonacciMemo = memoize((n) => {
  if (n < 0) throw new RangeError('n must be non-negative');
  if (n <= 1) return n;
  return fibonacciMemo(n - 1) + fibonacciMemo(n - 2);
});

/**
 * Compare speed of recursive vs memoized fibonacci.
 * @param {number} n
 * @returns {{ recursive: number, memoized: number, speedup: string }}
 */
export const benchmarkFibonacci = (n) => {
  const t1 = performance.now();
  fibonacciRecursive(n);
  const recursive = performance.now() - t1;

  const t2 = performance.now();
  fibonacciMemo(n);
  const memoized = performance.now() - t2;

  return {
    recursive: +recursive.toFixed(4),
    memoized: +memoized.toFixed(4),
    speedup: recursive > 0 ? `${(recursive / Math.max(memoized, 0.0001)).toFixed(1)}x` : 'N/A',
  };
};

/**
 * Recursive factorial. O(n)
 * @param {number} n
 * @returns {number}
 */
export const factorial = (n) => {
  if (n < 0) throw new RangeError('n must be non-negative');
  if (!Number.isInteger(n)) throw new TypeError('n must be an integer');
  return n === 0 ? 1 : n * factorial(n - 1);
};

/**
 * Check if n is prime. O(sqrt(n))
 * @param {number} n
 * @returns {boolean}
 */
export const isPrime = (n) => {
  if (n < 2 || !Number.isInteger(n)) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
};

/**
 * Generate array from start to end (exclusive) with step.
 * @param {number} start
 * @param {number} end
 * @param {number} [step=1]
 * @returns {number[]}
 */
export const range = (start, end, step = 1) => {
  if (step === 0) throw new RangeError('step cannot be zero');
  const result = [];
  if (step > 0) {
    for (let i = start; i < end; i += step) result.push(i);
  } else {
    for (let i = start; i > end; i += step) result.push(i);
  }
  return result;
};

/**
 * Constrain value between min and max.
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
