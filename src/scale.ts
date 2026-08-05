/** Scale leading quantities in an ingredient line (e.g. "1 1/2 cups" → "3 cups" at 2×). */

function parseFraction(token: string): number | null {
  if (token.includes('/')) {
    const [a, b] = token.split('/')
    const n = Number(a)
    const d = Number(b)
    if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) return null
    return n / d
  }
  const n = Number(token)
  return Number.isFinite(n) ? n : null
}

function formatQuantity(value: number): string {
  const rounded = Math.round(value * 1000) / 1000
  if (Number.isInteger(rounded)) return String(rounded)

  const whole = Math.floor(rounded)
  const frac = rounded - whole
  const denominators = [2, 3, 4, 8]
  let best = { den: 0, num: 0, err: Infinity }

  for (const den of denominators) {
    const num = Math.round(frac * den)
    const err = Math.abs(frac - num / den)
    if (err < best.err && num > 0 && num < den) {
      best = { den, num, err }
    }
  }

  if (best.err < 0.03) {
    const fraction = `${best.num}/${best.den}`
    return whole > 0 ? `${whole} ${fraction}` : fraction
  }

  return String(rounded)
}

export function scaleIngredient(line: string, multiplier: number): string {
  if (multiplier === 1) return line

  const match = line.match(
    /^(\s*)(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:\.\d+)?)(.*)$/,
  )
  if (!match) return line

  const [, lead, qty, rest] = match
  const mixed = qty.match(/^(\d+)\s+(\d+\/\d+)$/)
  let amount: number | null

  if (mixed) {
    const whole = Number(mixed[1])
    const frac = parseFraction(mixed[2])
    amount = frac == null ? null : whole + frac
  } else {
    amount = parseFraction(qty)
  }

  if (amount == null) return line
  return `${lead}${formatQuantity(amount * multiplier)}${rest}`
}
