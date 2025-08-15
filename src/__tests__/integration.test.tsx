import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Home from '../app/page'

// Mock fetch globally
global.fetch = jest.fn()

const mockAdvocates = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Doe',
    city: 'New York',
    degree: 'MD',
    specialties: ['Bipolar', 'LGBTQ'],
    yearsOfExperience: 10,
    phoneNumber: '5551234567',
  },
  {
    id: '2',
    firstName: 'Jane',
    lastName: 'Smith',
    city: 'Los Angeles',
    degree: 'PhD',
    specialties: ['Trauma & PTSD', 'Anxiety'],
    yearsOfExperience: 8,
    phoneNumber: '5559876543',
  },
]

describe('Application Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (global.fetch as jest.Mock).mockClear()
  })

  it('renders complete application structure', () => {
    render(<Home />)

    expect(screen.getByTestId('header')).toBeInTheDocument()
    expect(screen.getByLabelText('Search Advocates')).toBeInTheDocument()
    expect(screen.getByText('Start typing to search for advocates')).toBeInTheDocument()
  })

  it('performs end-to-end search functionality', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({ data: mockAdvocates }),
    })

    render(<Home />)

    const searchInput = screen.getByLabelText('Search Advocates')
    await user.type(searchInput, 'John')

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/advocates?search=John')
    })

    await waitFor(() => {
      expect(screen.getByText('Advocates (2 found)')).toBeInTheDocument()
    })
  })

  it('handles search with no results', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({ data: [] }),
    })

    render(<Home />)

    const searchInput = screen.getByLabelText('Search Advocates')
    await user.type(searchInput, 'nonexistent')

    await waitFor(() => {
      expect(screen.getByText('No advocates found matching "nonexistent"')).toBeInTheDocument()
    })
  })

  it('handles API errors gracefully', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('API Error'))

    render(<Home />)

    const searchInput = screen.getByLabelText('Search Advocates')
    await user.type(searchInput, 'test')

    await waitFor(() => {
      expect(screen.getByText('No advocates found matching "test"')).toBeInTheDocument()
    })
  })

  it('resets search functionality', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({ data: mockAdvocates }),
    })

    render(<Home />)

    const searchInput = screen.getByLabelText('Search Advocates')
    const resetButton = screen.getByRole('button', { name: 'Reset' })

    await user.type(searchInput, 'John')
    await user.click(resetButton)

    expect(searchInput).toHaveValue('')
    expect(screen.getByText('Start typing to search for advocates')).toBeInTheDocument()
  })

  it('debounces search requests', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValue({
      json: async () => ({ data: mockAdvocates }),
    })

    render(<Home />)

    const searchInput = screen.getByLabelText('Search Advocates')

    // Type rapidly
    await user.type(searchInput, 'J')
    await user.type(searchInput, 'o')
    await user.type(searchInput, 'h')
    await user.type(searchInput, 'n')

    // Wait for debounce
    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/advocates?search=John')
    })

    // Should only be called once due to debouncing
    expect(global.fetch).toHaveBeenCalledTimes(1)
  })

  it('formats phone numbers correctly in results', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({ data: mockAdvocates }),
    })

    render(<Home />)

    const searchInput = screen.getByLabelText('Search Advocates')
    await user.type(searchInput, 'John')

    await waitFor(() => {
      expect(screen.getByText('(555) 123-4567')).toBeInTheDocument()
      expect(screen.getByText('(555) 987-6543')).toBeInTheDocument()
    })
  })

  it('displays specialties as tags', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({ data: mockAdvocates }),
    })

    render(<Home />)

    const searchInput = screen.getByLabelText('Search Advocates')
    await user.type(searchInput, 'John')

    await waitFor(() => {
      expect(screen.getByText('Bipolar')).toBeInTheDocument()
      expect(screen.getByText('LGBTQ')).toBeInTheDocument()
      expect(screen.getByText('Trauma & PTSD')).toBeInTheDocument()
      expect(screen.getByText('Anxiety')).toBeInTheDocument()
    })
  })

  it('handles empty search term', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({ data: mockAdvocates }),
    })

    render(<Home />)

    const searchInput = screen.getByLabelText('Search Advocates')
    await user.type(searchInput, 'John')
    await user.clear(searchInput)

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/advocates')
    })
  })
})
