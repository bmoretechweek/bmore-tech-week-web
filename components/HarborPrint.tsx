/** Curves share the same endpoints along adjacent poster edges. */
export function HarborPrint({ day }: { day: number }) {
  return (
    <svg viewBox="0 0 360 240" aria-hidden="true" preserveAspectRatio="none">
      {Array.from({ length: 54 }, (_, i) => {
        const y = 164 + i * 1.6;
        const curves = [
          `C100 ${280 - i * 2} 175 ${-70 + i * 6} 360 ${y}`,
          `C130 ${365 - i * 3} 220 ${-120 + i * 7} 360 ${y}`,
          `C110 ${310 - i * 4} 265 ${-55 + i * 7} 360 ${y}`,
        ];
        return <path key={i} d={`M0 ${y} ${curves[day]}`} fill="none" stroke="currentColor" strokeWidth=".85" />;
      })}
    </svg>
  );
}
