import { useEffect, useState } from 'react'
import { getCountdown, type CountdownParts } from './countdown'

/**
 * Live countdown to a target date. Re-renders on the next second boundary so
 * the display stays in step with the wall clock instead of drifting.
 */
export function useCountdown(target: string | number | Date): CountdownParts {
  const targetTime = new Date(target).getTime()
  const [parts, setParts] = useState(() => getCountdown(targetTime))

  useEffect(() => {
    let timeoutId: number

    const tick = () => {
      setParts(getCountdown(targetTime))
      timeoutId = window.setTimeout(tick, 1000 - (Date.now() % 1000))
    }

    tick()

    return () => window.clearTimeout(timeoutId)
  }, [targetTime])

  return parts
}
