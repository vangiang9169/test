'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { isPrime, parseInteger } = require('../src/prime');

test('negative numbers, zero and one are not prime', () => {
    for (const n of [-17, -1, 0, 1]) assert.equal(isPrime(n), false);
});
test('recognizes prime numbers including two', () => {
    for (const n of [2, 3, 5, 17, 97, 7919]) assert.equal(isPrime(n), true);
});
test('rejects composites and perfect squares', () => {
    for (const n of [4, 9, 25, 49, 121, 1000]) assert.equal(isPrime(n), false);
});
test('parses signed integers and surrounding whitespace', () => {
    assert.equal(parseInteger('  +17  '), 17);
    assert.equal(parseInteger('-3'), -3);
});
test('rejects empty, malformed and unsafe inputs', () => {
    for (const input of ['', ' ', 'abc', '2.5', '2 3', '1e3', '9007199254740992']) {
        assert.throws(() => parseInteger(input));
    }
    for (const n of [NaN, Infinity, 2.5]) assert.throws(() => isPrime(n));
});
test('CLI returns expected output and reports input errors', () => {
    const script = path.join(__dirname, '../src/prime.js');
    for (const [input, output, status] of [['17\n', 'PRIME', 0], ['49\n', 'NOT PRIME', 0], ['abc\n', '', 1], ['', '', 1]]) {
        const result = spawnSync(process.execPath, [script], { input, encoding: 'utf8' });
        assert.equal(result.status, status);
        assert.equal(result.stdout.trim(), output);
        if (status) assert.ok(result.stderr.trim());
    }
});
