import test from 'node:test';
import assert from 'node:assert/strict';

import {
  parseReports,
  isSafeReport,
  isSafeWithProblemDampener,
  solvePart1,
  solvePart2,
} from './index.js';

const exampleInput = `7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
1 3 2 4 5
8 6 4 4 1
1 3 6 7 9`;

test('parseReports parses lines into arrays of numbers', () => {
  assert.deepEqual(parseReports('1 2 3\n4 5 6'), [
    [1, 2, 3],
    [4, 5, 6],
  ]);
});

test('isSafeReport returns true for steadily decreasing reports', () => {
  assert.equal(isSafeReport([7, 6, 4, 2, 1]), true);
});

test('isSafeReport returns true for steadily increasing reports', () => {
  assert.equal(isSafeReport([1, 3, 6, 7, 9]), true);
});

test('isSafeReport returns false when a step is too large', () => {
  assert.equal(isSafeReport([1, 2, 7, 8, 9]), false);
  assert.equal(isSafeReport([9, 7, 6, 2, 1]), false);
});

test('isSafeReport returns false when direction changes', () => {
  assert.equal(isSafeReport([1, 3, 2, 4, 5]), false);
});

test('isSafeReport returns false when adjacent values are equal', () => {
  assert.equal(isSafeReport([8, 6, 4, 4, 1]), false);
});

test('solvePart1 matches the Advent of Code example', () => {
  assert.equal(solvePart1(exampleInput), 2);
});

test('problem dampener saves a report when removing one bad middle value', () => {
  assert.equal(isSafeWithProblemDampener([1, 3, 2, 4, 5]), true);
});

test('problem dampener saves a report when removing a duplicate', () => {
  assert.equal(isSafeWithProblemDampener([8, 6, 4, 4, 1]), true);
});

test('problem dampener does not save a truly unsafe report', () => {
  assert.equal(isSafeWithProblemDampener([1, 2, 7, 8, 9]), false);
  assert.equal(isSafeWithProblemDampener([9, 7, 6, 2, 1]), false);
});

test('problem dampener can remove the first value', () => {
  assert.equal(isSafeWithProblemDampener([10, 7, 6, 4, 3]), true);
});

test('problem dampener can remove the last value', () => {
  assert.equal(isSafeWithProblemDampener([1, 3, 5, 7, 20]), true);
});

test('solvePart2 matches the Advent of Code example', () => {
  assert.equal(solvePart2(exampleInput), 4);
});
