import { isValidElement } from 'react';

// Text interpolation, matching the design runtime: strings and numbers are
// wrapped in a <span> (layout in flex rows depends on it), elements/arrays
// render as-is, and null/undefined/booleans render nothing.
export function t(v) {
  if (v === undefined || v === null || typeof v === 'boolean') return null;
  if (isValidElement(v) || Array.isArray(v)) return v;
  return <span>{String(v)}</span>;
}

// List rendering for `sc-for`: anything that is not an array renders nothing.
export function each(list, fn) {
  return Array.isArray(list) ? list.map(fn) : null;
}
