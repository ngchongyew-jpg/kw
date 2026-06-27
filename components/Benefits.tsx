const BENEFITS = ['Biblical', 'Practical', 'Weekly wisdom'] as const

export default function Benefits() {
  return (
    <div className="flex justify-center gap-6 flex-wrap text-sm text-warm-brown/70 mt-4">
      {BENEFITS.map((benefit) => (
        <span key={benefit} className="flex items-center gap-1">
          <span className="text-forest-green font-bold">✓</span> {benefit}
        </span>
      ))}
    </div>
  )
}
