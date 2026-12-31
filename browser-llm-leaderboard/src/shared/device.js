export const DEVICES = {
  mac: 'Apple silicon Mac',
  nvidia: 'Nvidia GPU',
  amd: 'AMD GPU',
  intel: 'Intel GPU',
  mobile: 'Phone or tablet',
  other: 'Other',
};

export function classifyDevice({ userAgent = '', maxTouchPoints = 0, vendor = '' }) {
  const v = vendor.toLowerCase();
  if (/android|iphone|ipad|mobile/i.test(userAgent)) return 'mobile';
  if (/macintosh/i.test(userAgent) && maxTouchPoints > 1) return 'mobile'; // iPadOS calls itself a Mac
  if (v === 'apple') return 'mac';
  return ['nvidia', 'amd', 'intel'].includes(v) ? v : 'other';
}
