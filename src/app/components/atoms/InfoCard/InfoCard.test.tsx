import React from 'react'
import { render, screen } from '@testing-library/react'
import InfoCard from './InfoCard'
import { InfoCardColor } from './info-card.enum'

describe('InfoCard', () => {
  it('renders title correctly', () => {
    render(<InfoCard title='Test Title' />)

    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Test Title'
    )
  })

  it('shows fallback message when no children provided', () => {
    render(<InfoCard title='Test' />)

    expect(screen.getByText('No extra information')).toBeInTheDocument()
  })

  it('renders children when provided', () => {
    render(
      <InfoCard title='Test'>
        <p>Custom content</p>
      </InfoCard>
    )

    expect(screen.getByText('Custom content')).toBeInTheDocument()
    expect(screen.queryByText('No extra information')).not.toBeInTheDocument()
  })

  it('applies correct CSS classes', () => {
    const { container } = render(
      <InfoCard title='Test' color={InfoCardColor.DANGER} />
    )

    const infoCard = container.firstChild
    expect(infoCard).toHaveClass('info-card', 'info-card_danger')
  })
})
