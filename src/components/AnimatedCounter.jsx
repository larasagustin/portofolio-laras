export default function AnimatedCounter({ target, decimals = 0, suffix = '', prefix = '', separator = ',' }) {
  const formatted =
    decimals > 0
      ? Number(target).toFixed(decimals).replace('.', separator)
      : Math.round(Number(target)).toString();

  return (
    <span style={{ fontVariantNumeric: 'tabular-nums' }}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
