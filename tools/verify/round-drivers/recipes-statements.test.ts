import { describe, expect, it } from 'vitest'
import { eurFooterPattern } from './recipes-statements'

describe('EUR statement footer', () => {
  it.each(['Bitcoin-to- EUR', 'Bitcoin- to- EUR', 'Bitcoin-to-EUR'])('accepts %s', (pair) => {
    expect(`EUR values are approximate, using saved ${pair} rates`).toMatch(eurFooterPattern)
  })

  it('requires the saved Bitcoin-to-EUR rate disclosure', () => {
    expect('EUR values are approximate, using saved Bitcoin-to- USD rates').not.toMatch(eurFooterPattern)
  })
})
