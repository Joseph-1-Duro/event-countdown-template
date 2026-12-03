import type { CountdownParts } from '../countdown'
import type { CountdownEvent } from '../events'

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

const listFormatter = new Intl.ListFormat(undefined, {
  style: 'long',
  type: 'conjunction',
})

function pluralize(value: number, unit: string) {
  return `${value} ${unit}${value === 1 ? '' : 's'}`
}

function formatRemaining(countdown: CountdownParts) {
  return listFormatter.format([
    pluralize(countdown.days, 'day'),
    pluralize(countdown.hours, 'hour'),
    pluralize(countdown.minutes, 'minute'),
    pluralize(countdown.seconds, 'second'),
  ])
}

type ShareMessageInput = {
  event: CountdownEvent
  countdown: CountdownParts
  url: string
}

/**
 * Build the message people receive when the countdown is shared. It always
 * includes the event, the local date and time, the place, and the link.
 */
export function buildShareMessage({
  event,
  countdown,
  url,
}: ShareMessageInput): string {
  const startsAt = new Date(event.startsAt)
  const when = `${dateFormatter.format(startsAt)} at ${timeFormatter.format(startsAt)}`

  const update = countdown.isComplete
    ? `${event.occasion} is here — ${when} in ${event.location}.`
    : `I'm counting down to ${event.occasion} on ${when} in ${event.location}. ${formatRemaining(countdown)} to go!`

  return `${update}\n\nCheck the countdown: ${url}`
}
