import { getTABase } from './salaryEngine.js';

export const taCategories = [
  { id: 'low', label: 'Level 1–2', level: 'L1', basic: 18000, fifth: [100, 75], sixth: [600, 400], scale: 'Below ₹6,500–6,900', sixthScale: 'Grade pay below ₹4,200 and pay band below ₹7,440' },
  { id: 'mid', label: 'Level 3–8', level: 'L3', basic: 21700, fifth: [400, 200], sixth: [1600, 800], scale: '₹6,500–6,900 or above, below ₹8,000–13,500', sixthScale: 'Grade pay ₹4,200–4,800, or lower grade pay with pay band ≥ ₹7,440' },
  { id: 'high', label: 'Level 9 and above', level: 'L9', basic: 53100, fifth: [800, 400], sixth: [3200, 1600], scale: '₹8,000–13,500 or above', sixthScale: 'Grade pay ₹5,400 and above' }
];

export const taCityOptions = [
  { id: 'X', label: 'X Class City', type: 'HIGHER' },
  { id: 'YZ', label: 'Y & Z Class City', type: 'OTHER' },
  { id: 'PWD_X', label: 'X Class City (PwD)', type: 'PWD_HIGHER', pwd: true },
  { id: 'PWD_YZ', label: 'Y & Z Class City (PwD)', type: 'PWD_OTHER', pwd: true }
];

export function getCurrentTA(category, city, higherLowPay = false) {
  const row = taCategories.find(item => item.id === category);
  const cityOption = taCityOptions.find(item => item.id === city);
  if (!row || !cityOption) return 0;
  const base = getTABase(row.level, row.id === 'low' && higherLowPay ? 24200 : row.basic, cityOption.type);
  // The 7th CPC order sets a minimum basic TA for eligible PwD employees.
  return cityOption.pwd ? Math.max(2250, base) : base;
}

export function projectTA(base, da) {
  const rate = Number(da);
  const safeRate = da === '' || !Number.isFinite(rate) || rate < 0 || rate > 1000 ? 0 : rate;
  const absorption = Math.round(base * safeRate / 100);
  return { base, da: safeRate, absorption, projected: base + absorption };
}

export const formatRupees = value => `₹${value.toLocaleString('en-IN')}`;
