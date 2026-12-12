'use strict';

const readline = require('node:readline');

/** Return whether a safe integer is prime. Trial division takes O(sqrt(n)) time. */
function isPrime(n) {
    if (!Number.isSafeInteger(n)) {
        throw new TypeError('Input must be a safe integer.');
    }
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (let divisor = 3; divisor <= n / divisor; divisor += 2) {
        if (n % divisor === 0) return false;
    }
    return true;
}

function parseInteger(text) {
    const value = text.trim();
    if (!/^[+-]?\d+$/.test(value)) {
        throw new TypeError('Please enter exactly one integer.');
    }
    const number = Number(value);
    if (!Number.isSafeInteger(number)) {
        throw new RangeError('Integer is outside the supported safe range.');
    }
    return number;
}

if (require.main === module) {
    const input = readline.createInterface({ input: process.stdin });
    let received = false;
    input.once('line', (line) => {
        received = true;
        try {
            console.log(isPrime(parseInteger(line)) ? 'PRIME' : 'NOT PRIME');
        } catch (error) {
            console.error(error.message);
            process.exitCode = 1;
        }
        input.close();
    });
    input.once('close', () => {
        if (!received) {
            console.error('Please enter exactly one integer.');
            process.exitCode = 1;
        }
    });
}

module.exports = { isPrime, parseInteger };
