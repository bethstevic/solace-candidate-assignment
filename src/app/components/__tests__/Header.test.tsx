import React from 'react'
import { render, screen } from '@testing-library/react'
import Header from '../Header'

describe('Header Component', () => {
  it('renders the header with correct title', () => {
    render(<Header />)

    const title = screen.getByText('Solace Advocates')
    expect(title).toBeInTheDocument()
    expect(title).toHaveClass('text-2xl', 'font-bold', 'tracking-tight')
  })

  it('renders the subtitle text', () => {
    render(<Header />)

    const subtitle = screen.getByText('Find the right advocate for your needs')
    expect(subtitle).toBeInTheDocument()
    expect(subtitle).toHaveClass('text-sm', 'text-green-100')
  })

  it('has the correct background color', () => {
    render(<Header />)

    const header = screen.getByRole('banner')
    expect(header).toHaveClass('bg-[#265b4e]')
  })

  it('has proper semantic HTML structure', () => {
    render(<Header />)

    const header = screen.getByRole('banner')
    expect(header).toBeInTheDocument()

    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toBeInTheDocument()
    expect(heading).toHaveTextContent('Solace Advocates')
  })

  it('has responsive container classes', () => {
    render(<Header />)

    const container = screen.getByRole('banner').querySelector('div')
    expect(container).toHaveClass('max-w-7xl', 'mx-auto', 'px-4', 'sm:px-6', 'lg:px-8')
  })

  it('has proper flex layout', () => {
    render(<Header />)

    const flexContainer = screen.getByRole('banner').querySelector('div > div')
    expect(flexContainer).toHaveClass('flex', 'items-center', 'justify-between', 'h-16')
  })
})
