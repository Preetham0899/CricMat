export const linScale = (domain, range) => {
  const [d0, d1] = domain;
  const [r0, r1] = range;
  const m = (r1 - r0) / (d1 - d0 || 1);
  return (x) => r0 + (x - d0) * m;
};
