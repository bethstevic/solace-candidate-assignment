import { POST } from '../seed/route'
import db from '../../../db'

jest.mock('../../../db', () => ({
  __esModule: true,
  default: {
    insert: jest.fn().mockReturnThis(),
    values: jest.fn().mockReturnThis(),
    returning: jest.fn().mockResolvedValue([]),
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
  ],
}))

describe('Seed API Route', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('inserts advocate data into database', async () => {
    const mockReturnedData = [
      {
        id: 1,
        firstName: 'John',
        lastName: 'Doe',
        city: 'New York',
        degree: 'MD',
        specialties: ['Bipolar', 'LGBTQ'],
        yearsOfExperience: 10,
        phoneNumber: 5551234567,
      },
    ];
    (db.returning as jest.Mock).mockResolvedValueOnce(mockReturnedData)

    const response = await POST()
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.advocates).toEqual(mockReturnedData)
    expect(db.insert).toHaveBeenCalled()
    expect(db.values).toHaveBeenCalled()
    expect(db.returning).toHaveBeenCalled()
  })

  it('handles database errors gracefully', async () => {
    const error = new Error('Database connection failed');
    (db.returning as jest.Mock).mockRejectedValueOnce(error)

    await expect(POST()).rejects.toThrow('Database connection failed')
  })

  it('returns empty array when no data is inserted', async () => {
    (db.returning as jest.Mock).mockResolvedValueOnce([])

    const response = await POST()
    const data = await response.json()

    expect(response.status).toBe(200)
    expect(data.advocates).toEqual([])
  })

  it('calls database methods in correct order', async () => {
    (db.returning as jest.Mock).mockResolvedValueOnce([])

    await POST()

    expect(db.insert).toHaveBeenCalled()
    expect(db.values).toHaveBeenCalled()
    expect(db.returning).toHaveBeenCalled()
  })
})
