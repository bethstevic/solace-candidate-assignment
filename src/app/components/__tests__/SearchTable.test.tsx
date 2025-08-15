import React from 'react'
import { render, screen } from '@testing-library/react'
import SearchTable from '../SearchTable'
import { Advocate } from '../../../types/advocate'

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

describe('SearchTable Component', () => {
  it('renders loading state correctly', () => {
    render(<SearchTable advocates={[]} isLoading searchTerm="" />)

    expect(screen.getByText('Loading advocates...')).toBeInTheDocument()
  })

  it('renders empty state when no search term and no results', () => {
    render(<SearchTable advocates={[]} isLoading={false} searchTerm="" />)

    expect(screen.getByText('Start typing to search for advocates')).toBeInTheDocument()
  })

  it('renders no results message when search term provided but no results', () => {
    render(<SearchTable advocates={[]} isLoading={false} searchTerm="nonexistent" />)

    expect(screen.getByText('No advocates found matching "nonexistent"')).toBeInTheDocument()
  })

  it('renders table with advocates data', () => {
    render(<SearchTable advocates={mockAdvocates} isLoading={false} searchTerm="John" />)

    expect(screen.getByText('Advocates (2 found)')).toBeInTheDocument()
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Jane Smith')).toBeInTheDocument()
    expect(screen.getByText('New York')).toBeInTheDocument()
    expect(screen.getByText('Los Angeles')).toBeInTheDocument()
    expect(screen.getByText('MD')).toBeInTheDocument()
    expect(screen.getByText('PhD')).toBeInTheDocument()
  })

  it('renders table headers correctly', () => {
    render(<SearchTable advocates={mockAdvocates} isLoading={false} searchTerm="John" />)

    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('City')).toBeInTheDocument()
    expect(screen.getByText('Degree')).toBeInTheDocument()
    expect(screen.getByText('Specialties')).toBeInTheDocument()
    expect(screen.getByText('Experience')).toBeInTheDocument()
    expect(screen.getByText('Phone')).toBeInTheDocument()
  })

  it('renders specialties as tags', () => {
    render(<SearchTable advocates={mockAdvocates} isLoading={false} searchTerm="John" />)

    expect(screen.getByText('Bipolar')).toBeInTheDocument()
    expect(screen.getByText('LGBTQ')).toBeInTheDocument()
    expect(screen.getByText('Trauma & PTSD')).toBeInTheDocument()
    expect(screen.getByText('Anxiety')).toBeInTheDocument()
  })

  it('formats phone numbers correctly', () => {
    render(<SearchTable advocates={mockAdvocates} isLoading={false} searchTerm="John" />)

    expect(screen.getByText('(555) 123-4567')).toBeInTheDocument()
    expect(screen.getByText('(555) 987-6543')).toBeInTheDocument()
  })

  it('displays years of experience with "years" suffix', () => {
    render(<SearchTable advocates={mockAdvocates} isLoading={false} searchTerm="John" />)

    expect(screen.getByText('10 years')).toBeInTheDocument()
    expect(screen.getByText('8 years')).toBeInTheDocument()
  })

  it('has proper table structure', () => {
    render(<SearchTable advocates={mockAdvocates} isLoading={false} searchTerm="John" />)

    const table = screen.getByRole('table')
    expect(table).toBeInTheDocument()

    const rows = screen.getAllByRole('row')
    expect(rows).toHaveLength(3) // Header + 2 data rows
  })

  it('has proper accessibility attributes', () => {
    render(<SearchTable advocates={mockAdvocates} isLoading={false} searchTerm="John" />)

    const table = screen.getByRole('table')
    expect(table).toHaveClass('min-w-full', 'divide-y', 'divide-gray-200')

    const headers = screen.getAllByRole('columnheader')
    expect(headers).toHaveLength(6)
  })

  it('has proper styling classes', () => {
    render(<SearchTable advocates={mockAdvocates} isLoading={false} searchTerm="John" />)

    const container = screen.getByText('Advocates (2 found)').closest('div').parentElement
    expect(container).toHaveClass('bg-white', 'rounded-lg', 'shadow-md', 'overflow-hidden')
  })

  it('renders specialty tags with correct styling', () => {
    render(<SearchTable advocates={mockAdvocates} isLoading={false} searchTerm="John" />)

    const specialtyTags = screen.getAllByText(/Bipolar|LGBTQ|Trauma & PTSD|Anxiety/)
    specialtyTags.forEach((tag) => {
      expect(tag).toHaveClass('inline-flex', 'items-center', 'px-2.5', 'py-0.5', 'rounded-full', 'text-xs', 'font-medium', 'bg-blue-100', 'text-blue-800')
    })
  })

  it('handles empty specialties array', () => {
    const advocateWithNoSpecialties: Advocate = {
      ...mockAdvocates[0],
      specialties: [],
    }

    render(<SearchTable advocates={[advocateWithNoSpecialties]} isLoading={false} searchTerm="John" />)

    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Advocates (1 found)')).toBeInTheDocument()
  })

  it('handles special characters in search term', () => {
    render(<SearchTable advocates={[]} isLoading={false} searchTerm="John & Jane" />)

    expect(screen.getByText('No advocates found matching "John & Jane"')).toBeInTheDocument()
  })
})
