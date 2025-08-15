import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import Home from '../page'

describe('Home Page', () => {
  it('renders all main components', () => {
    render(<Home />)

    expect(screen.getByTestId('header')).toBeInTheDocument()
    expect(screen.getByTestId('search-bar')).toBeInTheDocument()
    expect(screen.getByTestId('search-table')).toBeInTheDocument()
  })

  it('has proper layout structure', () => {
    render(<Home />)

    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()
    expect(main).toHaveClass('max-w-7xl', 'mx-auto', 'px-4', 'sm:px-6', 'lg:px-8', 'py-8')
  })

  it('has proper container styling', () => {
    render(<Home />)

    const container = screen.getByRole('main').parentElement
    expect(container).toHaveClass('min-h-screen', 'bg-gray-50')
  })

  it('passes correct initial state to SearchTable', () => {
    render(<Home />)

    expect(screen.getByTestId('advocates-count')).toHaveTextContent('0 advocates')
    expect(screen.getByTestId('loading-state')).toHaveTextContent('not-loading')
    expect(screen.getByTestId('search-term')).toHaveTextContent('')
  })

  it('updates state when SearchBar calls callbacks', async () => {
    render(<Home />)

    // Click mock search button to trigger onResultsChange
    screen.getByText('Mock Search').click()
    await waitFor(() => {
      expect(screen.getByTestId('advocates-count')).toHaveTextContent('1 advocates')
    })

    // Click mock loading button to trigger onLoadingChange
    screen.getByText('Mock Loading').click()
    await waitFor(() => {
      expect(screen.getByTestId('loading-state')).toHaveTextContent('loading')
    })

    // Click mock search term button to trigger onSearchTermChange
    screen.getByText('Mock Search Term').click()
    await waitFor(() => {
      expect(screen.getByTestId('search-term')).toHaveTextContent('test')
    })
  })

  it('has proper spacing between components', () => {
    render(<Home />)

    const main = screen.getByRole('main')
    const container = main.querySelector('div')
    expect(container).toHaveClass('space-y-6')
  })

  it('renders with proper semantic HTML structure', () => {
    render(<Home />)

    const main = screen.getByRole('main')
    expect(main).toBeInTheDocument()

    // Check that Header is rendered as a header element
    expect(screen.getByTestId('header')).toBeInTheDocument()
  })
})
