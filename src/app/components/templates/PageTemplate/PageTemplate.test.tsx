import { render, screen } from '@testing-library/react'
import PageTemplate from './PageTemplate'

describe('PageTemplate', () => {
  test('renders title and subtitle', () => {
    render(<PageTemplate title='Test Title' subtitle='Test Subtitle' />)

    expect(
      screen.getByRole('heading', { name: 'Test Title' })
    ).toBeInTheDocument()
    expect(screen.getByText('Test Subtitle')).toBeInTheDocument()
  })

  test('renders optional component', () => {
    render(
      <PageTemplate
        title='Has Component'
        subtitle='Subtitle'
        component={<button>Click Me</button>}
      />
    )

    expect(screen.getByRole('button', { name: 'Click Me' })).toBeInTheDocument()
  })

  test('renders children content', () => {
    render(
      <PageTemplate title='With Children' subtitle='Subtitle'>
        <p>Child content here</p>
      </PageTemplate>
    )

    expect(screen.getByText('Child content here')).toBeInTheDocument()
  })
})
