import { render, screen } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import ProductAutocomplete from './ProductAutocomplete'
import { useApi } from 'api'
import { ReactElement } from 'react'
import { Product } from '../../../../types'

jest.mock('api')
jest.mock('../../../../api/productApi', () => ({
  getProductsSearchQuery: jest.fn(() => ({
    queryKey: ['products'],
    queryFn: jest.fn(),
  })),
}))

jest.mock('react-select-async-paginate', () => ({
  AsyncPaginate: ({ placeholder, value, isDisabled }: any) => (
    <div data-testid='async-paginate'>
      <input
        placeholder={placeholder}
        value={value ? value.label : ''}
        disabled={isDisabled}
        readOnly
      />
    </div>
  ),
}))

const mockProduct: Product = {
  id: 2,
  label: 'Buick LaCrosse',
  vat_rate: '10',
  unit: 'piece',
  unit_price: '19490.0',
  unit_price_without_tax: '17718.18',
  unit_tax: '1771.82',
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

describe('ProductAutocomplete', () => {
  const mockOnChange = jest.fn()
  const mockApi = {}

  beforeEach(() => {
    ;(useApi as jest.Mock).mockReturnValue(mockApi)
    jest.clearAllMocks()
  })

  it('renders with placeholder text', () => {
    renderWithProvider(
      <ProductAutocomplete value={null} onChange={mockOnChange} />
    )

    expect(screen.getByPlaceholderText('Search a product')).toBeInTheDocument()
  })

  it('displays selected product label', () => {
    renderWithProvider(
      <ProductAutocomplete value={mockProduct} onChange={mockOnChange} />
    )

    expect(screen.getByDisplayValue('Buick LaCrosse')).toBeInTheDocument()
  })

  it('disables input when isDisabled is true', () => {
    renderWithProvider(
      <ProductAutocomplete
        value={null}
        onChange={mockOnChange}
        isDisabled={true}
      />
    )

    expect(screen.getByPlaceholderText('Search a product')).toBeDisabled()
  })

  it('renders AsyncPaginate component', () => {
    renderWithProvider(
      <ProductAutocomplete value={null} onChange={mockOnChange} />
    )

    expect(screen.getByTestId('async-paginate')).toBeInTheDocument()
  })
})
