'use client'

import { useState, useEffect } from 'react'
import { useTimer } from '@/hooks/use-timer'
import { TimerDisplay, TimerEdit, TimerControls } from '@/components/timer'
import { ThemeToggle } from '@/components/theme-toggle'

const DEFAULT_TIME = 30

export default function TimerPage() {
  const {
    isRunning,
    timerValues,
    setTimerFromValues,
    toggleRunning,
    reset,
    stop,
  } = useTimer(DEFAULT_TIME)

  const [isEditing, setIsEditing] = useState(false)
  const [editValues, setEditValues] = useState(timerValues)

  useEffect(() => {
    if (!isEditing) {
      setEditValues(timerValues)
    }
  }, [timerValues, isEditing])

  const handleFullscreen = () => {
    setIsEditing(false)
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }

  const handleEdit = () => {
    if (isEditing) {
      setTimerFromValues(editValues)
      stop()
    } else {
      stop()
    }
    setIsEditing(!isEditing)
  }

  const handleReset = () => {
    reset()
    setIsEditing(false)
  }

  const handlePlayPause = () => {
    setIsEditing(false)
    toggleRunning()
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <ThemeToggle />
      <div className="flex flex-col items-center gap-12">
        {isEditing ? (
          <TimerEdit
            hours={editValues.hours}
            minutes={editValues.minutes}
            seconds={editValues.seconds}
            onHoursChange={(hours) => setEditValues((prev) => ({ ...prev, hours }))}
            onMinutesChange={(minutes) => setEditValues((prev) => ({ ...prev, minutes }))}
            onSecondsChange={(seconds) => setEditValues((prev) => ({ ...prev, seconds }))}
          />
        ) : (
          <TimerDisplay
            hours={timerValues.hours}
            minutes={timerValues.minutes}
            seconds={timerValues.seconds}
          />
        )}

        <TimerControls
          isRunning={isRunning}
          isEditing={isEditing}
          onFullscreen={handleFullscreen}
          onEdit={handleEdit}
          onReset={handleReset}
          onPlayPause={handlePlayPause}
        />
      </div>
    </div>
  )
}
