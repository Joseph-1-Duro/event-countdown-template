import NumberFlow, { NumberFlowGroup } from '@number-flow/react'
import { CalendarDays, MapPin } from 'lucide-react'
import { useCountdown } from '../../features/countdown'
import type { CountdownEvent } from '../../features/events'
import { ShareButton } from '../ShareButton/ShareButton'
import './Countdown.css'

const UNITS = [
  { key: 'days', label: 'days' },
  { key: 'hours', label: 'hours' },
  { key: 'minutes', label: 'minutes' },
  { key: 'seconds', label: 'seconds' },
] as const

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
})

const timeFormatter = new Intl.DateTimeFormat(undefined, {
  hour: 'numeric',
  minute: '2-digit',
})

function pluralize(value: number, unit: string) {
  return `${value} ${unit}${value === 1 ? '' : 's'}`
}

type CountdownProps = {
  event: CountdownEvent
}

export function Countdown({ event }: CountdownProps) {
  const countdown = useCountdown(event.startsAt)
  const startsAt = new Date(event.startsAt)

  const label = countdown.isComplete
    ? `${event.occasion} has arrived`
    : [
        pluralize(countdown.days, 'day'),
        pluralize(countdown.hours, 'hour'),
        pluralize(countdown.minutes, 'minute'),
        pluralize(countdown.seconds, 'second'),
      ].join(', ') + ` until ${event.occasion}`

  return (
    <section className="countdown">
      <header className="countdown__header">
        <p className="countdown__eyebrow">Counting down to</p>
        <h1 className="countdown__occasion">{event.occasion}</h1>
        <p className="countdown__meta">
          <span className="countdown__meta-item">
            <CalendarDays
              className="countdown__meta-icon"
              size={16}
              aria-hidden="true"
            />
            <time dateTime={event.startsAt}>
              {dateFormatter.format(startsAt)} at{' '}
              {timeFormatter.format(startsAt)}
            </time>
          </span>
          <span className="countdown__meta-item">
            <MapPin
              className="countdown__meta-icon"
              size={16}
              aria-hidden="true"
            />
            <span>{event.location}</span>
          </span>
        </p>
      </header>

      <div className="countdown__units" role="timer" aria-label={label}>
        <NumberFlowGroup>
          {UNITS.map((unit) => (
            <div className="countdown__unit" key={unit.key}>
              <span className="countdown__number" aria-hidden="true">
                <NumberFlow
                  value={countdown[unit.key]}
                  format={{ minimumIntegerDigits: 2 }}
                />
              </span>
              <span className="countdown__label" aria-hidden="true">
                {unit.label}
              </span>
            </div>
          ))}
        </NumberFlowGroup>
      </div>

      <ShareButton event={event} countdown={countdown} />

      <p className="countdown__sr-only">{label}</p>
    </section>
  )
}
