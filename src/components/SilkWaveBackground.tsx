export function SilkWaveBackground() {
  return (
    <div
      aria-hidden="true"
      className="silk-bg-root pointer-events-none fixed inset-0 -z-10"
      style={{
        background: `
          radial-gradient(ellipse 68% 48% at 14% 12%, rgba(203, 213, 225, 0.085), transparent 65%),
          radial-gradient(ellipse 58% 46% at 86% 24%, rgba(226, 232, 240, 0.075), transparent 68%),
          radial-gradient(ellipse 75% 42% at 50% 58%, rgba(148, 163, 184, 0.07), transparent 65%),
          radial-gradient(ellipse 60% 45% at 80% 88%, rgba(100, 116, 139, 0.075), transparent 68%),
          radial-gradient(ellipse 110% 85% at 50% 42%, #151820 0%, #0d0f15 52%, #08090d 100%)
        `,
        transform: "translateZ(0)",
      }}
    />
  );
}
