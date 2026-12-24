/** All money is integer cents end-to-end. Never float math. */

/**
 * Parse a user-typed amount into integer cents.
 * Conventions (deterministic):
 * - currency symbols and whitespace are ignored
 * - the last separator is the decimal separator when 1-2 digits follow it
 * - a trailing 3-digit group is a thousands group ("1,250" -> 125000, "0.999" -> 99900)
 * - 3+ decimal digits are not accepted
 */
export function parseAmountToCents(input: string): number | null {
  const trimmed = input.trim().replace(/\s+/g, '')
  if (trimmed === '') return null
  const cleaned = trimmed.replace(/[৳₹$€£¥]/g, '')
  if (!/^[\d.,]+$/.test(cleaned)) return null

  const lastSep = Math.max(cleaned.lastIndexOf('.'), cleaned.lastIndexOf(','))

  let wholePart = cleaned
  let frac = ''
  if (lastSep !== -1) {
    const after = cleaned.slice(lastSep + 1)
    if (after.length > 2) {
      // trailing 3+ digit group: thousands separator, no decimals
      wholePart = cleaned
      frac = ''
    } else if (after.length === 0) {
      return null
    } else {
      wholePart = cleaned.slice(0, lastSep)
      frac = after
    }
  }

  const digits = wholePart.replace(/[.,]/g, '')
  if (!/^\d+$/.test(digits)) return null
  const cents = Number(digits) * 100 + Number(frac.padEnd(2, '0'))
  if (!Number.isFinite(cents) || cents < 0) return null
  return cents
}

export function centsToNumber(cents: number): number {
  return cents / 100
}

export function formatCents(cents: number): string {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'BDT',
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(centsToNumber(cents))
}

export function formatCentsPlain(cents: number): string {
  return new Intl.NumberFormat(undefined, {
    style: 'currency',
    currency: 'BDT',
    currencyDisplay: 'narrowSymbol',
  }).format(centsToNumber(cents))
}
