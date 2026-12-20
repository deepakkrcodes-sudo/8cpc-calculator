import test from 'node:test';
import assert from 'node:assert/strict';
import { taCategories, taCityOptions, getCurrentTA, projectTA } from '../utils/transportAllowanceEstimate.js';

test('all categories and city rates match the 7th CPC basic table', () => {
  const expected = { low: [1350, 900], mid: [3600, 1800], high: [7200, 3600] };
  for (const row of taCategories) {
    for (const [i, city] of ['X', 'YZ'].entries()) {
      const base = getCurrentTA(row.id, city);
      assert.equal(base, expected[row.id][i]);
      for (const da of [50, 60, 70]) {
        const result = projectTA(base, da);
        assert.equal(result.projected, Math.round(base * (1 + da / 100)));
        assert.equal(result.projected, base + result.absorption);
      }
    }
  }
});

test('Level 1–2 higher pay amendment and invalid assumptions', () => {
  assert.equal(getCurrentTA('low', 'X', true), 3600);
  assert.equal(getCurrentTA('low', 'YZ', true), 1800);
  assert.equal(projectTA(3600, 60).projected, 5760);
  for (const da of ['', NaN, Infinity, -1, 1001]) {
    assert.equal(projectTA(3600, da).projected, 3600);
  }
});

test('PwD rates use double basic TA with the notified minimum', () => {
  const expected = { low: [2700, 2250], mid: [7200, 3600], high: [14400, 7200] };
  for (const row of taCategories) {
    for (const [i, city] of ['PWD_X', 'PWD_YZ'].entries()) {
      const base = getCurrentTA(row.id, city);
      assert.equal(base, expected[row.id][i]);
      for (const da of [50, 60, 70]) {
        assert.equal(projectTA(base, da).projected, Math.round(base * (1 + da / 100)));
      }
    }
  }
  assert.equal(getCurrentTA('low', 'PWD_YZ', true), 3600);
  assert.equal(taCityOptions.length, 4);
});
