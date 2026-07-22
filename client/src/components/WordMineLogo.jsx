import { Pickaxe } from 'lucide-react'

export function WordmineLogo({
  className = '',
  iconClassName = '',
  showText = true,
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground ${iconClassName}`}
      >
        <Pickaxe className="h-[18px] w-[18px]" strokeWidth={2.25} />
      </span>
      {showText && (
        <span className="text-lg font-bold tracking-tight text-foreground">
          WordMine
        </span>
      )}
    </span>
  )
}
