interface BadgeProps {
  label: string
  variant: 'hot' | 'qualified' | 'not_qualified'
}

const VARIANT_CLASSES: Record<BadgeProps['variant'], string> = {
  hot: 'bg-cyan-400/20 text-cyan-300',
  qualified: 'bg-amber-400/10 text-amber-400',
  not_qualified: 'bg-white/5 text-gray-400',
}

export function Badge({ label, variant }: BadgeProps) {
  return (
    <span
      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${VARIANT_CLASSES[variant]}`}
    >
      {label}
    </span>
  )
}