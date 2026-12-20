import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateSalary, getEstimatedTA8 } from '../utils/salaryEngine.js';

const inputs = {
  level: 'L6', basic: 35400, fitmentFactor: 2.28, hraPercent8: 24,
  city: 'X', daPercent: 0, tptaType: 'HIGHER',
  otherAllowances: [], otherDeductions: []
};

test('TA uses the existing lookup and applies the projection once', () => {
  for (const [level, basic, category, expected] of [
    ['L1', 18000, 'HIGHER', 5760],
    ['L3', 21700, 'OTHER', 2880],
    ['L6', 35400, 'HIGHER', 5760],
    ['L9', 53100, 'PWD_HIGHER', 23040],
    ['L9', 53100, 'PWD_OTHER', 11520],
    ['L6', 35400, 'NONE', 0]
  ]) {
    assert.equal(getEstimatedTA8(level, basic, 2.28, category), expected);
  }
  assert.equal(getEstimatedTA8('L1', 18000, 1, 'HIGHER'), 2160);
});

test('manual TA controls gross and net without changing 7th CPC or applying DA', () => {
  const automatic = calculateSalary(inputs);
  const edited = calculateSalary({ ...inputs, ta8Override: 1234 });
  assert.deepEqual(edited.seventh, automatic.seventh);
  assert.equal(edited.eighth.ta, 1234);
  assert.equal(edited.eighth.gross - automatic.eighth.gross, 1234 - automatic.eighth.ta);
  assert.equal(edited.difference.monthly, edited.eighth.net - edited.seventh.net);
  assert.equal(calculateSalary({ ...inputs, daPercent: 50, ta8Override: 1234 }).eighth.ta, 1234);
  assert.equal(calculateSalary({ ...inputs, basic: 36500, ta8Override: 1234 }).eighth.ta, 1234);
});

test('zero is valid and invalid overrides fall back to the estimate', () => {
  assert.equal(calculateSalary({ ...inputs, ta8Override: 0 }).eighth.ta, 0);
  for (const ta8Override of [null, '', NaN, Infinity, -1]) {
    assert.equal(calculateSalary({ ...inputs, ta8Override }).eighth.ta, 5760);
  }
});
