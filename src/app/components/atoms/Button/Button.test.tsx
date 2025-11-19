import { fireEvent, render, screen } from '@testing-library/react'
import Button, { ButtonColor, ButtonType, ButtonVariant } from './index'

describe('Button component', () => {
  it('renders children correctly', () => {
    render(<Button>Click Me</Button>)
    expect(screen.getByText('Click Me')).toBeInTheDocument()
  })

  it('applies the correct color and variant classes', () => {
    render(
      <Button color={ButtonColor.PRIMARY} variant={ButtonVariant.OUTLINE}>
        Test
      </Button>
    )
    const button = screen.getByRole('button')
    expect(button).toHaveClass('button')
    expect(button).toHaveClass(`button_version_${ButtonColor.PRIMARY}`)
    expect(button).toHaveClass(`button_type_${ButtonVariant.OUTLINE}`)
  })

  it('handles onClick correctly', () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click</Button>)
    const button = screen.getByRole('button')
    fireEvent.click(button)
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('renders icon when provided', () => {
    const TestIcon = <span data-testid='icon'>Icon</span>
    render(<Button icon={TestIcon}>With Icon</Button>)
    expect(screen.getByTestId('icon')).toBeInTheDocument()
    expect(screen.getByText('With Icon')).toBeInTheDocument()
  })

  it('disables button when isDisabled is true', () => {
    render(<Button isDisabled>Disabled</Button>)
    const button = screen.getByRole('button') as HTMLButtonElement
    expect(button.disabled).toBe(true)
  })

  it('sets correct button type', () => {
    render(<Button type={ButtonType.SUBMIT}>Submit</Button>)
    const button = screen.getByRole('button') as HTMLButtonElement
    expect(button.type).toBe('submit')
  })
})
