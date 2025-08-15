import db from '../index'

// Mock postgres
jest.mock('postgres', () => jest.fn(() => ({
  query: jest.fn(),
})))

// Mock drizzle
jest.mock('drizzle-orm/postgres-js', () => ({
  drizzle: jest.fn(() => ({
    select: jest.fn(),
    insert: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  })),
}))

describe('Database Connection', () => {
  const originalEnv = process.env

  beforeEach(() => {
    jest.clearAllMocks()
    process.env = { ...originalEnv }
  })

  afterEach(() => {
    process.env = originalEnv
  })

  it('creates database connection when DATABASE_URL is set', () => {
    process.env.DATABASE_URL = 'postgresql://user:pass@localhost:5432/db'

    const dbInstance = db

    expect(dbInstance).toBeDefined()
    expect(dbInstance.select).toBeDefined()
    expect(dbInstance.insert).toBeDefined()
  })

  it('returns fallback object when DATABASE_URL is not set', () => {
    delete process.env.DATABASE_URL

    const dbInstance = db

    expect(dbInstance).toBeDefined()
    expect(dbInstance.select).toBeDefined()
    expect(dbInstance.insert).toBeDefined()
  })

  it('fallback select method returns empty array', () => {
    delete process.env.DATABASE_URL

    const dbInstance = db
    const result = dbInstance.select().from()

    expect(result).toEqual([])
  })

  it('fallback insert method returns proper structure', () => {
    delete process.env.DATABASE_URL

    const dbInstance = db
    const result = dbInstance.insert().values().returning()

    expect(result).resolves.toEqual([])
  })

  it('handles empty DATABASE_URL', () => {
    process.env.DATABASE_URL = ''

    const dbInstance = db

    expect(dbInstance).toBeDefined()
  })

  it('handles undefined DATABASE_URL', () => {
    process.env.DATABASE_URL = undefined

    const dbInstance = db

    expect(dbInstance).toBeDefined()
  })
})
