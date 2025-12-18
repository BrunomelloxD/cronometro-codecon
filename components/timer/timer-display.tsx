import { cn } from '@/lib/utils'

interface TimerDisplayProps {
  hours: number
  minutes: number
  seconds: number
  className?: string
}

const formatNumber = (num: number) => String(num).padStart(2, '0')

export function TimerDisplay({ hours, minutes, seconds, className }: TimerDisplayProps) {
  const numberClass = "text-primary drop-shadow-[0_0_20px_hsl(var(--primary)/0.5)]"
  const separatorClass = "text-primary"

  return (
    <div className={cn("flex items-center gap-2 text-8xl font-mono font-bold tracking-wider", className)}>
      <span className={numberClass}>{formatNumber(hours)}</span>
      <span className={separatorClass}>:</span>
      <span className={numberClass}>{formatNumber(minutes)}</span>
      <span className={separatorClass}>:</span>
      <span className={numberClass}>{formatNumber(seconds)}</span>
    </div>
  )
}
