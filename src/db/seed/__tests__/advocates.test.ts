import { advocateData } from '../advocates'

describe('Seed Data', () => {
  it('contains advocate data', () => {
    expect(advocateData).toBeDefined()
    expect(Array.isArray(advocateData)).toBe(true)
    expect(advocateData.length).toBeGreaterThan(0)
  })

  it('has correct data structure for each advocate', () => {
    advocateData.forEach((advocate, _index) => {
      expect(advocate).toHaveProperty('firstName')
      expect(advocate).toHaveProperty('lastName')
      expect(advocate).toHaveProperty('city')
      expect(advocate).toHaveProperty('degree')
      expect(advocate).toHaveProperty('specialties')
      expect(advocate).toHaveProperty('yearsOfExperience')
      expect(advocate).toHaveProperty('phoneNumber')

      expect(typeof advocate.firstName).toBe('string')
      expect(typeof advocate.lastName).toBe('string')
      expect(typeof advocate.city).toBe('string')
      expect(typeof advocate.degree).toBe('string')
      expect(Array.isArray(advocate.specialties)).toBe(true)
      expect(typeof advocate.yearsOfExperience).toBe('number')
      expect(typeof advocate.phoneNumber).toBe('number')
    })
  })

  it('has valid phone numbers', () => {
    advocateData.forEach((advocate) => {
      expect(advocate.phoneNumber).toBeGreaterThan(0)
      expect(advocate.phoneNumber.toString()).toMatch(/^\d{10}$/)
    })
  })

  it('has valid years of experience', () => {
    advocateData.forEach((advocate) => {
      expect(advocate.yearsOfExperience).toBeGreaterThan(0)
      expect(advocate.yearsOfExperience).toBeLessThanOrEqual(50)
    })
  })

  it('has valid specialties', () => {
    advocateData.forEach((advocate) => {
      expect(advocate.specialties.length).toBeGreaterThan(0)
      advocate.specialties.forEach((specialty) => {
        expect(typeof specialty).toBe('string')
        expect(specialty.length).toBeGreaterThan(0)
      })
    })
  })

  it('has valid degrees', () => {
    const validDegrees = ['MD', 'PhD', 'MSW']
    advocateData.forEach((advocate) => {
      expect(validDegrees).toContain(advocate.degree)
    })
  })

  it('has unique phone numbers', () => {
    const phoneNumbers = advocateData.map((advocate) => advocate.phoneNumber)
    const uniquePhoneNumbers = new Set(phoneNumbers)
    expect(uniquePhoneNumbers.size).toBe(phoneNumbers.length)
  })

  it('has realistic data distribution', () => {
    const degrees = advocateData.map((advocate) => advocate.degree)
    const cities = advocateData.map((advocate) => advocate.city)

    // Check that we have variety in degrees
    expect(new Set(degrees).size).toBeGreaterThan(1)

    // Check that we have variety in cities
    expect(new Set(cities).size).toBeGreaterThan(1)
  })

  it('has no duplicate advocates', () => {
    const advocateKeys = advocateData.map((advocate) => `${advocate.firstName}-${advocate.lastName}-${advocate.phoneNumber}`)
    const uniqueKeys = new Set(advocateKeys)
    expect(uniqueKeys.size).toBe(advocateKeys.length)
  })

  it('has valid city names', () => {
    advocateData.forEach((advocate) => {
      expect(advocate.city).toMatch(/^[A-Za-z\s]+$/)
      expect(advocate.city.length).toBeGreaterThan(0)
    })
  })

  it('has valid names', () => {
    advocateData.forEach((advocate) => {
      expect(advocate.firstName).toMatch(/^[A-Za-z]+$/)
      expect(advocate.lastName).toMatch(/^[A-Za-z]+$/)
      expect(advocate.firstName.length).toBeGreaterThan(0)
      expect(advocate.lastName.length).toBeGreaterThan(0)
    })
  })
})
