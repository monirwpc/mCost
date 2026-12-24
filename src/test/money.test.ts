import { describe, expect, it } from 'vitest'
import { parseAmountToCents } from '../lib/money'

describe('parseAmountToCents', () => {
  it('parses decimal amounts', () => {
    expect(parseAmountToCents('12.50')).toBe(1250)
    expect(parseAmountToCents('12')).toBe(1200)
    expect(parseAmountToCents('0.5')).toBe(50)
  })

  it('accepts comma decimals', () => {
    expect(parseAmountToCents('12,50')).toBe(1250)
  })

  it('strips currency symbols', () => {
    expect(parseAmountToCents('৳1,250')).toBe(125000)
    expect(parseAmountToCents('$9.99')).toBe(999)
  })

  it('handles thousands separators', () => {
    expect(parseAmountToCents('1,250.75')).toBe(125075)
    expect(parseAmountToCents('1.250,75')).toBe(125075)
  })

  it('rejects garbage', () => {
    expect(parseAmountToCents('abc')).toBeNull()
    expect(parseAmountToCents('')).toBeNull()
    expect(parseAmountToCents('-5')).toBeNull()
  })

  it('treats trailing 3-digit groups as thousands', () => {
    expect(parseAmountToCents('1,250')).toBe(125000)
    expect(parseAmountToCents('0.999')).toBe(99900)
  })
})
