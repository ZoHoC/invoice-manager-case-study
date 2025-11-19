import { render, screen } from '@testing-library/react'
import Badge, { BadgeColor } from './index'

describe('Badge component', () => {
  it('renders the text correctly', () => {
    render(<Badge text='New' />)
    expect(screen.getByText('New')).toBeInTheDocument()
  })

  it('applies the correct color class when color is provided', () => {
    render(<Badge text='Success' color={BadgeColor.SUCCESS} />)
    const badge = screen.getByText('Success')
    expect(badge).toHaveClass('badge')
    expect(badge).toHaveClass(`badge_${BadgeColor.SUCCESS}`)
  })
})
