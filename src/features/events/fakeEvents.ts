import type { CountdownEvent } from './types'

/**
 * Temporary stand-in until events come from a calendar.
 * The date is local time so the countdown works in every timezone.
 */
export const FAKE_EVENT: CountdownEvent = {
  id: 'fake-event-2026-12-27',
  occasion: 'The Big Day',
  location: 'Lagos Island',
  startsAt: '2026-12-27T18:00:00',
}
