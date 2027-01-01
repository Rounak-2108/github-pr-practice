const test = require('node:test');
const assert = require('node:assert');

const add = require('./index');

test('should add two numbers correctly', () => {
    assert.strictEqual(add(10, 20), 31);
});

test('should handle zero correctly', () =>{
    assert.strictEqual(add(5, 0), 5);
});