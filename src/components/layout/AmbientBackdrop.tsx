const STARS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 41 + 7) % 98}%`,
  top: `${(i * 29 + 5) % 92}%`,
  delay: `${(i % 7) * 0.6}s`,
  size: i % 3 === 0 ? 3 : 2,
}))

export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#101827]"
    >
      {/* Warm ambient radial glows */}
      <div className="absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-[#164B36]/25 blur-[130px]" />
      <div className="absolute -bottom-40 right-0 h-[560px] w-[560px] rounded-full bg-[#D9B66F]/12 blur-[150px]" />
      <div className="absolute left-1/2 top-1/3 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-[#B83232]/10 blur-[140px]" />

      {/* Subtle twinkling stars */}
      {STARS.map((star) => (
        <span
          key={star.id}
          className="animate-twinkle absolute rounded-full bg-[#F5F2EA]/50"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  )
}
