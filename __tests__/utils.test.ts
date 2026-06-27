import { isValidEmail } from '@/lib/utils'

describe('isValidEmail', () => {
  it('accepts standard email', () => {
    expect(isValidEmail('user@example.com')).toBe(true)
  })

  it('accepts email with plus tag', () => {
    expect(isValidEmail('user+tag@domain.co')).toBe(true)
  })

  it('rejects empty string', () => {
    expect(isValidEmail('')).toBe(false)
  })

  it('rejects string without @', () => {
    expect(isValidEmail('notanemail')).toBe(false)
  })

  it('rejects missing domain after @', () => {
    expect(isValidEmail('user@')).toBe(false)
  })

  it('rejects missing local part before @', () => {
    expect(isValidEmail('@domain.com')).toBe(false)
  })
})
