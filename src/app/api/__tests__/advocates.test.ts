import { GET } from '../advocates/route'

// Mock the database and seed data
jest.mock('../../../db', () => ({
  __esModule: true,
  default: {
    select: jest.fn(),
  },
}))

jest.mock('../../../db/schema', () => ({
  advocates: {},
}))

jest.mock('../../../db/seed/advocates', () => ({
  advocateData: [
    {
      firstName: 'John',
      lastName: 'Doe',
      city: 'New York',
      degree: 'MD',
      specialties: ['Bipolar', 'LGBTQ'],
      yearsOfExperience: 10,
      phoneNumber: 5551234567,
    },
    {
      firstName: 'Jane',
      lastName: 'Smith',
      city: 'Los Angeles',
      degree: 'PhD',
      specialties: ['Trauma & PTSD', 'Anxiety'],
      yearsOfExperience: 8,
      phoneNumber: 5559876543,
    },
    {
      firstName: 'Alice',
      lastName: 'Johnson',
      city: 'Chicago',
      degree: 'MSW',
      specialties: ['Depression', 'Substance use/abuse'],
      yearsOfExperience: 5,
      phoneNumber: 5554567890,
    },
  ],
}))

describe('Advocates API Route', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('returns all advocates when no search term is provided', async () => {
    const request = new Request('http://localhost:3000/api/advocates')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.data).toHaveLength(3)
    expect(data.data[0]).toHaveProperty('id', '1')
    expect(data.data[0]).toHaveProperty('firstName', 'John')
    expect(data.data[0]).toHaveProperty('phoneNumber', '5551234567')
  })

  it('filters advocates by first name', async () => {
    const request = new Request('http://localhost:3000/api/advocates?search=john')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.data).toHaveLength(2) // "john" matches both "John Doe" and "Alice Johnson"
    expect(data.data.some((advocate) => advocate.firstName === 'John')).toBe(true)
  })

  it('filters advocates by last name', async () => {
    const request = new Request('http://localhost:3000/api/advocates?search=smith')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.data).toHaveLength(1)
    expect(data.data[0].lastName).toBe('Smith')
  })

  it('filters advocates by city', async () => {
    const request = new Request('http://localhost:3000/api/advocates?search=new york')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.data).toHaveLength(1)
    expect(data.data[0].city).toBe('New York')
  })

  it('filters advocates by degree', async () => {
    const request = new Request('http://localhost:3000/api/advocates?search=md')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.data).toHaveLength(1)
    expect(data.data[0].degree).toBe('MD')
  })

  it('filters advocates by years of experience', async () => {
    const request = new Request('http://localhost:3000/api/advocates?search=10')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.data).toHaveLength(1)
    expect(data.data[0].yearsOfExperience).toBe(10)
  })

  it('filters advocates by specialties', async () => {
    const request = new Request('http://localhost:3000/api/advocates?search=bipolar')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.data).toHaveLength(1)
    expect(data.data[0].specialties).toContain('Bipolar')
  })

  it('performs case-insensitive search', async () => {
    const request = new Request('http://localhost:3000/api/advocates?search=JOHN')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.data).toHaveLength(2) // "JOHN" matches both "John Doe" and "Alice Johnson"
    expect(data.data.some((advocate) => advocate.firstName === 'John')).toBe(true)
  })

  it('returns empty array when no matches found', async () => {
    const request = new Request('http://localhost:3000/api/advocates?search=nonexistent')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.data).toHaveLength(0)
  })

  it('handles partial matches', async () => {
    const request = new Request('http://localhost:3000/api/advocates?search=trauma')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.data).toHaveLength(1)
    expect(data.data[0].specialties).toContain('Trauma & PTSD')
  })

  it('handles special characters in search term', async () => {
    const request = new Request('http://localhost:3000/api/advocates?search=substance%20use')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.data).toHaveLength(1)
    expect(data.data[0].specialties).toContain('Substance use/abuse')
  })

  it('transforms data correctly with IDs and string phone numbers', async () => {
    const request = new Request('http://localhost:3000/api/advocates')
    const response = await GET(request)
    const data = await response.json()

    expect(data.data[0]).toMatchObject({
      id: '1',
      firstName: 'John',
      lastName: 'Doe',
      city: 'New York',
      degree: 'MD',
      specialties: ['Bipolar', 'LGBTQ'],
      yearsOfExperience: 10,
      phoneNumber: '5551234567',
    })
  })

  it('handles empty search parameter', async () => {
    const request = new Request('http://localhost:3000/api/advocates?search=')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.data).toHaveLength(3)
  })

  it('handles malformed URL gracefully', async () => {
    const request = new Request('http://localhost:3000/api/advocates?invalid=param')
    const response = await GET(request)
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.data).toHaveLength(3)
  })
})
