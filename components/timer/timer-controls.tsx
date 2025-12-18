import { Maximize, Edit, Square, Play, Pause } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface TimerControlsProps {
  isRunning: boolean
  isEditing: boolean
  onFullscreen: () => void
  onEdit: () => void
  onReset: () => void
  onPlayPause: () => void
  className?: string
}

const baseButtonClass = cn(
  "w-12 h-12 rounded-full bg-transparent border",
  "hover:bg-muted transition-colors"
)

export function TimerControls({
  isRunning,
  isEditing,
  onFullscreen,
  onEdit,
  onReset,
  onPlayPause,
  className,
}: TimerControlsProps) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <Button
        onClick={onFullscreen}
        variant="ghost"
        size="icon"
        className={cn(baseButtonClass, "border-muted-foreground text-muted-foreground hover:text-foreground")}
        aria-label="Tela cheia"
      >
        <Maximize className="w-5 h-5" />
      </Button>

      <Button
        onClick={onEdit}
        variant="ghost"
        size="icon"
        className={cn(
          baseButtonClass,
          isEditing 
            ? "border-primary text-primary" 
            : "border-muted-foreground text-muted-foreground hover:text-foreground"
        )}
        aria-label={isEditing ? "Salvar" : "Editar"}
      >
        <Edit className="w-5 h-5" />
      </Button>

      <Button
        onClick={onReset}
        variant="ghost"
        size="icon"
        className={cn(baseButtonClass, "border-destructive text-destructive hover:bg-destructive/10")}
        aria-label="Resetar"
      >
        <Square className="w-5 h-5 fill-current" />
      </Button>

      <Button
        onClick={onPlayPause}
        variant="ghost"
        size="icon"
        className={cn(baseButtonClass, "border-green-600 text-green-600 hover:bg-green-600/10")}
        aria-label={isRunning ? "Pausar" : "Iniciar"}
      >
        {isRunning ? (
          <Pause className="w-5 h-5 fill-current" />
        ) : (
          <Play className="w-5 h-5 fill-current" />
        )}
      </Button>
    </div>
  )
}
