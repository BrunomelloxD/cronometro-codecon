import { useState, useEffect, useRef } from 'react'

interface TimerValues {
  hours: number
  minutes: number
  seconds: number
}

export function useTimer(defaultTime: number = 30) {
  const [time, setTime] = useState(defaultTime)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isRunning && time > 0) {
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => {
          if (prevTime <= 1) {
            setIsRunning(false)
            return 0
          }
          return prevTime - 1
        })
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, time])

  const getTimerValues = (): TimerValues => ({
    hours: Math.floor(time / 3600),
    minutes: Math.floor((time % 3600) / 60),
    seconds: time % 60,
  })

  const setTimerFromValues = (values: TimerValues) => {
    const newTime = values.hours * 3600 + values.minutes * 60 + values.seconds
    setTime(newTime)
  }

  const toggleRunning = () => {
    if (time > 0) {
      setIsRunning(!isRunning)
    }
  }

  const reset = () => {
    setTime(defaultTime)
    setIsRunning(false)
  }

  const stop = () => {
    setIsRunning(false)
  }

  return {
    time,
    isRunning,
    timerValues: getTimerValues(),
    setTimerFromValues,
    toggleRunning,
    reset,
    stop,
    setTime,
  }
}
