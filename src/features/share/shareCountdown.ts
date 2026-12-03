export type ShareOutcome = 'shared' | 'copied' | 'cancelled' | 'failed'

type SharePayload = {
  title: string
  text: string
}

function isAbortError(error: unknown) {
  return (
    typeof error === 'object' &&
    error !== null &&
    'name' in error &&
    error.name === 'AbortError'
  )
}

async function copyText(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return
    }
  } catch {
    // Clipboard API can be blocked; fall through to the legacy copy path.
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()

  const copied = document.execCommand('copy')
  document.body.removeChild(textarea)

  if (!copied) {
    throw new Error('Copy failed')
  }
}

/**
 * Use the native share sheet when available, otherwise copy the complete
 * message to the clipboard. Cancelling the native sheet is not treated as a
 * failure and does not fall back to copying.
 */
export async function shareCountdown({
  title,
  text,
}: SharePayload): Promise<ShareOutcome> {
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text })
      return 'shared'
    } catch (error) {
      if (isAbortError(error)) {
        return 'cancelled'
      }
    }
  }

  try {
    await copyText(text)
    return 'copied'
  } catch {
    return 'failed'
  }
}

export function getShareUrl(): string {
  if (typeof window === 'undefined') {
    return ''
  }

  return window.location.href
}
