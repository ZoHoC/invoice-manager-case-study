import { ReactElement } from 'react'
import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import CustomerAutocomplete from './CustomerAutocomplete'
import { useApi } from 'api'
import { Customer } from '../../../../types'

jest.mock('api')
jest.mock('../../../../api/customerApi', () => ({
  getCustomersSearchQuery: jest.fn(() => ({
    queryKey: ['customers'],
    queryFn: jest.fn(),
  })),
}))

jest.mock('react-select-async-paginate', () => ({
  AsyncPaginate: ({ placeholder, value, isDisabled }: any) => (
    <div data-testid='async-paginate'>
      <input
        placeholder={placeholder}
        value={value ? `${value.first_name} ${value.last_name}` : ''}
        disabled={isDisabled}
        readOnly
      />
    </div>
  ),
}))

const mockCustomer: Customer = {
  id: 2,
  first_name: 'Dannielle',
  last_name: 'Zemlak',
  address: '956 Brunilda Road',
  zip_code: '75676-4605',
  city: 'Tylermouth',
  country: 'Vanuatu',
  country_code: 'VU',
}

const createQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })

const renderWithProvider = (component: ReactElement) => {
  const queryClient = createQueryClient()
  return render(
    <QueryClientProvider client={queryClient}>{component}</QueryClientProvider>
  )
}

describe('CustomerAutocomplete', () => {
  const mockOnChange = jest.fn()
  const mockApi = {}

  beforeEach(() => {
    ;(useApi as jest.Mock).mockReturnValue(mockApi)
    jest.clearAllMocks()
  })

  it('renders with placeholder text', () => {
    renderWithProvider(
      <CustomerAutocomplete value={null} onChange={mockOnChange} />
    )

    expect(screen.getByPlaceholderText('Search a customer')).toBeInTheDocument()
  })

  it('displays selected customer name', () => {
    renderWithProvider(
      <CustomerAutocomplete value={mockCustomer} onChange={mockOnChange} />
    )

    expect(screen.getByDisplayValue('Dannielle Zemlak')).toBeInTheDocument()
  })

  it('disables input when isDisabled is true', () => {
    renderWithProvider(
      <CustomerAutocomplete
        value={null}
        onChange={mockOnChange}
        isDisabled={true}
      />
    )

    expect(screen.getByPlaceholderText('Search a customer')).toBeDisabled()
  })

  it('renders AsyncPaginate component', () => {
    renderWithProvider(
      <CustomerAutocomplete value={null} onChange={mockOnChange} />
    )

    expect(screen.getByTestId('async-paginate')).toBeInTheDocument()
  })
})
