import React from 'react'
import {
  render, screen, waitFor,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SearchBar from '../SearchBar'
import { Advocate } from '../../../types/advocate'

// Mock the debounce function from lodash
jest.mock('lodash', () => ({
  debounce: (fn: any) => fn,
}))

const mockAdvocates: Advocate[] = [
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
]

describe('SearchBar Component', () => {
  const mockOnResultsChange = jest.fn()
  const mockOnLoadingChange = jest.fn()
  const mockOnSearchTermChange = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks();
    (global.fetch as jest.Mock).mockClear()
  })

  it('renders search input and reset button', () => {
    render(
      <SearchBar
        onResultsChange={mockOnResultsChange}
        onLoadingChange={mockOnLoadingChange}
        onSearchTermChange={mockOnSearchTermChange}
      />,
    )

    expect(screen.getByLabelText('Search Advocates')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Search by name, city, degree, specialties...')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Reset' })).toBeInTheDocument()
  })

  it('displays search term when user types', async () => {
    const user = userEvent.setup()
    render(
      <SearchBar
        onResultsChange={mockOnResultsChange}
        onLoadingChange={mockOnLoadingChange}
        onSearchTermChange={mockOnSearchTermChange}
      />,
    )

    const searchInput = screen.getByLabelText('Search Advocates')
    await user.type(searchInput, 'John')

    expect(screen.getByText(/Searching for:/)).toBeInTheDocument()
    expect(screen.getByText('John')).toBeInTheDocument()
  })

  it('calls API when user types search term', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({ data: mockAdvocates }),
    })

    render(
      <SearchBar
        onResultsChange={mockOnResultsChange}
        onLoadingChange={mockOnLoadingChange}
        onSearchTermChange={mockOnSearchTermChange}
      />,
    )

    const searchInput = screen.getByLabelText('Search Advocates')
    await user.type(searchInput, 'John')

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/advocates?search=John')
    })
  })

  it('calls API without search parameter when input is empty', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      json: async () => ({ data: mockAdvocates }),
    })

    render(
      <SearchBar
        onResultsChange={mockOnResultsChange}
        onLoadingChange={mockOnLoadingChange}
        onSearchTermChange={mockOnSearchTermChange}
      />,
    )

    const searchInput = screen.getByLabelText('Search Advocates')
    await user.type(searchInput, 'John')
    await user.clear(searchInput)

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('/api/advocates')
    })
  })

  it('handles API errors gracefully', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('API Error'))

    render(
      <SearchBar
        onResultsChange={mockOnResultsChange}
        onLoadingChange={mockOnLoadingChange}
        onSearchTermChange={mockOnSearchTermChange}
      />,
    )

    const searchInput = screen.getByLabelText('Search Advocates')
    await user.type(searchInput, 'John')

    await waitFor(() => {
      expect(mockOnResultsChange).toHaveBeenCalledWith([])
    })
  })

  it('resets search when reset button is clicked', async () => {
    const user = userEvent.setup()
    render(
      <SearchBar
        onResultsChange={mockOnResultsChange}
        onLoadingChange={mockOnLoadingChange}
        onSearchTermChange={mockOnSearchTermChange}
      />,
    )

    const searchInput = screen.getByLabelText('Search Advocates')
    const resetButton = screen.getByRole('button', { name: 'Reset' })

    await user.type(searchInput, 'John')
    await user.click(resetButton)

    expect(searchInput).toHaveValue('')
    expect(mockOnSearchTermChange).toHaveBeenCalledWith('')
    expect(mockOnResultsChange).toHaveBeenCalledWith([])
  })

  it('updates loading state during API calls', async () => {
    const user = userEvent.setup();
    (global.fetch as jest.Mock).mockImplementationOnce(
      () => new Promise((resolve) => setTimeout(() => resolve({ json: async () => ({ data: mockAdvocates }) }), 100)),
    )

    render(
      <SearchBar
        onResultsChange={mockOnResultsChange}
        onLoadingChange={mockOnLoadingChange}
        onSearchTermChange={mockOnSearchTermChange}
      />,
    )

    const searchInput = screen.getByLabelText('Search Advocates')
    await user.type(searchInput, 'John')

    expect(mockOnLoadingChange).toHaveBeenCalledWith(true)

    await waitFor(() => {
      expect(mockOnLoadingChange).toHaveBeenCalledWith(false)
    })
  })

  it('has proper accessibility attributes', () => {
    render(
      <SearchBar
        onResultsChange={mockOnResultsChange}
        onLoadingChange={mockOnLoadingChange}
        onSearchTermChange={mockOnSearchTermChange}
      />,
    )

    const searchInput = screen.getByLabelText('Search Advocates')
    expect(searchInput).toHaveAttribute('id', 'search-input')
    expect(searchInput).toHaveAttribute('type', 'text')
  })

  it('has proper styling classes', () => {
    render(
      <SearchBar
        onResultsChange={mockOnResultsChange}
        onLoadingChange={mockOnLoadingChange}
        onSearchTermChange={mockOnSearchTermChange}
      />,
    )

    const container = screen.getByLabelText('Search Advocates').closest('div').parentElement
    expect(container).toHaveClass('flex', 'flex-col', 'gap-4', 'p-6', 'bg-white', 'rounded-lg', 'shadow-md')
  })
})
