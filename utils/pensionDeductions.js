export function getUPSContribution(basic, da) {
  return Math.round((basic + da) * 0.10);
}

export function getPensionDeductions(pensionType, editableDeductions, gpf) {
  switch (pensionType) {
    case 'UPS':
      return { seventh: editableDeductions.ups7, eighth: editableDeductions.ups8 };
    case 'OPS':
      return { seventh: gpf.gpf7, eighth: gpf.gpf8 };
    case 'NPS':
    default:
      return { seventh: editableDeductions.nps7, eighth: editableDeductions.nps8 };
  }
}
