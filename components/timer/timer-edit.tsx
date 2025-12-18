import { cn } from '@/lib/utils'

interface TimerEditProps {
  hours: number
  minutes: number
  seconds: number
  onHoursChange: (value: number) => void
  onMinutesChange: (value: number) => void
  onSecondsChange: (value: number) => void
  className?: string
}

const inputClass = cn(
  "w-32 bg-transparent text-primary text-center text-8xl font-mono font-bold",
  "border-2 border-primary rounded-lg",
  "focus:outline-none focus:ring-2 focus:ring-primary"
)

const separatorClass = "text-primary text-8xl font-mono font-bold"

export function TimerEdit({
  hours,
  minutes,
  seconds,
  onHoursChange,
  onMinutesChange,
  onSecondsChange,
  className,
}: TimerEditProps) {
  const handleInputChange = (
    value: string,
    onChange: (value: number) => void,
    max?: number
  ) => {
    const numValue = Math.max(0, Number.parseInt(value) || 0)
    onChange(max ? Math.min(max, numValue) : numValue)
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <input
        type="number"
        value={hours}
        onChange={(e) => handleInputChange(e.target.value, onHoursChange)}
        className={inputClass}
        min="0"
        aria-label="Horas"
      />
      <span className={separatorClass}>:</span>
      <input
        type="number"
        value={minutes}
        onChange={(e) => handleInputChange(e.target.value, onMinutesChange, 59)}
        className={inputClass}
        min="0"
        max="59"
        aria-label="Minutos"
      />
      <span className={separatorClass}>:</span>
      <input
        type="number"
        value={seconds}
        onChange={(e) => handleInputChange(e.target.value, onSecondsChange, 59)}
        className={inputClass}
        min="0"
        max="59"
        aria-label="Segundos"
      />
    </div>
  )
}
