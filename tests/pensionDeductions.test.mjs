import test from 'node:test';
import assert from 'node:assert/strict';
import { getUPSContribution, getPensionDeductions } from '../utils/pensionDeductions.js';
import { calculateSalary } from '../utils/salaryEngine.js';

const inputs = {
  level: 'L7', basic: 56100, fitmentFactor: 2.28, hraPercent8: 24,
  city: 'X', daPercent: 0, tptaType: 'HIGHER',
  otherAllowances: [], otherDeductions: [{ amount7: 100, amount8: 200 }]
};

test('UPS uses each CPC basic and DA, including projected DA', () => {
  assert.equal(getUPSContribution(56100, 35343), 9144);
  const salary = calculateSalary({ ...inputs, daPercent: 12 });
  assert.equal(salary.eighth.basic, 127908);
  assert.equal(salary.eighth.da, 15349);
  assert.equal(getUPSContribution(salary.eighth.basic, salary.eighth.da), 14326);
  const changed = calculateSalary({ ...inputs, basic: 60000, fitmentFactor: 2.5, daPercent: 12 });
  assert.equal(getUPSContribution(changed.seventh.basic, changed.seventh.da), 9780);
  assert.equal(getUPSContribution(changed.eighth.basic, changed.eighth.da), 16800);
});

test('switching selects only the active deduction and leaves gross and other deductions intact', () => {
  const salary = calculateSalary(inputs);
  const editable = {
    nps7: 1234, nps8: 2345,
    ups7: getUPSContribution(salary.seventh.basic, salary.seventh.da),
    ups8: getUPSContribution(salary.eighth.basic, salary.eighth.da)
  };
  const gpf = { gpf7: 3456, gpf8: 4567 };
  for (const [type, expected] of [
    ['NPS', [1234, 2345]], ['UPS', [9144, 12791]],
    ['OPS', [3456, 4567]], ['NPS', [1234, 2345]]
  ]) {
    const selected = getPensionDeductions(type, editable, gpf);
    assert.deepEqual([selected.seventh, selected.eighth], expected);
    for (const [i, cpc] of ['seventh', 'eighth'].entries()) {
      const s = salary[cpc];
      const other = s.cgegis + s.cghs + s.tax + inputs.otherDeductions[0][i ? 'amount8' : 'amount7'];
      const net = s.gross - selected[cpc] - other;
      assert.equal(s.gross - net, expected[i] + other);
    }
  }
  assert.equal(editable.nps7, 1234);
  assert.deepEqual(gpf, { gpf7: 3456, gpf8: 4567 });
});

test('existing NPS and GPF defaults retain their original rates', () => {
  const salary = calculateSalary(inputs);
  const editable = { nps7: salary.seventh.nps, nps8: salary.eighth.nps };
  const gpf = {
    gpf7: Math.round((salary.seventh.basic + salary.seventh.da) * 0.06),
    gpf8: Math.round((salary.eighth.basic + salary.eighth.da) * 0.06)
  };
  for (const [cpc, suffix] of [['seventh', '7'], ['eighth', '8']]) {
    const pay = salary[cpc].basic + salary[cpc].da;
    assert.equal(getPensionDeductions('NPS', editable, gpf)[cpc], Math.round(pay * 0.10));
    assert.equal(getPensionDeductions('OPS', editable, gpf)[cpc], Math.round(pay * 0.06));
    assert.equal(editable['nps' + suffix], salary[cpc].nps);
  }
});
