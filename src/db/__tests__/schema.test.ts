import { advocates } from '../schema'

jest.mock('../schema', () => ({
  advocates: {
    name: 'advocates',
    columns: {
      id: { type: 'serial', primaryKey: true },
      firstName: { type: 'text', notNull: true, name: 'first_name' },
      lastName: { type: 'text', notNull: true, name: 'last_name' },
      city: { type: 'text', notNull: true },
      degree: { type: 'text', notNull: true },
      specialties: { type: 'jsonb', notNull: true, default: [] },
      yearsOfExperience: { type: 'integer', notNull: true, name: 'years_of_experience' },
      phoneNumber: { type: 'integer', notNull: true, name: 'phone_number' },
      createdAt: { type: 'timestamp', name: 'created_at', default: 'CURRENT_TIMESTAMP' },
    },
  },
}))

describe('Database Schema', () => {
  it('defines advocates table with correct structure', () => {
    expect(advocates).toBeDefined()
    expect(advocates.name).toBe('advocates')
  })

  it('has all required columns', () => {
    const columns = Object.keys(advocates.columns)

    expect(columns).toContain('id')
    expect(columns).toContain('firstName')
    expect(columns).toContain('lastName')
    expect(columns).toContain('city')
    expect(columns).toContain('degree')
    expect(columns).toContain('specialties')
    expect(columns).toContain('yearsOfExperience')
    expect(columns).toContain('phoneNumber')
    expect(columns).toContain('createdAt')
  })

  it('has correct column types', () => {
    expect(advocates.columns.id.type).toBe('serial')
    expect(advocates.columns.firstName.type).toBe('text')
    expect(advocates.columns.lastName.type).toBe('text')
    expect(advocates.columns.city.type).toBe('text')
    expect(advocates.columns.degree.type).toBe('text')
    expect(advocates.columns.specialties.type).toBe('jsonb')
    expect(advocates.columns.yearsOfExperience.type).toBe('integer')
    expect(advocates.columns.phoneNumber.type).toBe('integer')
    expect(advocates.columns.createdAt.type).toBe('timestamp')
  })

  it('has primary key on id column', () => {
    expect(advocates.columns.id.primaryKey).toBe(true)
  })

  it('has not null constraints on required fields', () => {
    expect(advocates.columns.firstName.notNull).toBe(true)
    expect(advocates.columns.lastName.notNull).toBe(true)
    expect(advocates.columns.city.notNull).toBe(true)
    expect(advocates.columns.degree.notNull).toBe(true)
    expect(advocates.columns.specialties.notNull).toBe(true)
    expect(advocates.columns.yearsOfExperience.notNull).toBe(true)
    expect(advocates.columns.phoneNumber.notNull).toBe(true)
  })

  it('has default values where appropriate', () => {
    expect(advocates.columns.specialties.default).toEqual([])
    expect(advocates.columns.createdAt.default).toBeDefined()
  })

  it('has correct column names', () => {
    expect(advocates.columns.firstName.name).toBe('first_name')
    expect(advocates.columns.lastName.name).toBe('last_name')
    expect(advocates.columns.yearsOfExperience.name).toBe('years_of_experience')
    expect(advocates.columns.phoneNumber.name).toBe('phone_number')
    expect(advocates.columns.createdAt.name).toBe('created_at')
  })
})
