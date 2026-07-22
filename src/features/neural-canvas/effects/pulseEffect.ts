export function pulseEffect(
  baseRadius: number,
  pulse: number
) {

  return (
    baseRadius +
    Math.sin(pulse) * 1.5
  );

}