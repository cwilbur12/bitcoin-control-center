import { expect, it } from 'vitest'
import { manifest } from '../startos/index'

// Changing either one strands every installed copy: StartOS treats a new ID as a new app and a new
// volume as empty data. Change them only with a migration plan.
it('keeps the StartOS package ID and data volume', () => {
  expect(manifest.id).toBe('hoseki-sentinel')
  expect(manifest.volumes).toEqual(['main'])
})

it('targets StartOS 0.4.3 with English fallback and private storage', () => {
  expect(manifest.osVersion).toBe('0.4.3')
  expect(manifest.defaultLocale).toBe('en_US')
  expect(manifest.sharedVolumes).toBe(false)
})
