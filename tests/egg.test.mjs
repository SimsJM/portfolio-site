import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const ctx = { module: { exports: {} } };
vm.runInNewContext(readFileSync(new URL('../public/egg.js', import.meta.url), 'utf8'), ctx);
const { feed, CARD } = ctx.module.exports;
const type = (s) => [...s].reduce(feed, '');

test('typing the card with spaces matches', () => assert.equal(type('4242 4242 4242 4242'), CARD));
test('extra digits before still match', () => assert.equal(type('99' + CARD), CARD));
test('a wrong digit does not match', () => assert.notEqual(type('4242 4242 4242 4241'), CARD));
test('letters are ignored', () => assert.equal(type('a4242b'), '4242'));
