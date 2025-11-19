import { render, screen } from '@testing-library/react'
import ProductCard from './ProductCard'
import { Product } from '../../../../types'

const mockProduct: Product = {
  id: 1,
  label: 'Example Product',
  vat_rate: '10',
  unit: 'piece',
  unit_price: '10.00',
  unit_price_without_tax: '8.33',
  unit_tax: '1.67',
}

describe('ProductCard', () => {
  describe('when product is null', () => {
    it('renders empty state message', () => {
      render(<ProductCard product={null} />)

      expect(screen.getByText(/No product data available/i)).toBeInTheDocument()
      expect(screen.getByText(/Select a product/i)).toBeInTheDocument()

      expect(screen.queryByText(/Unit Price:/)).not.toBeInTheDocument()
      expect(screen.queryByText(/Tax:/)).not.toBeInTheDocument()
    })
  })

  describe('when product is provided', () => {
    beforeEach(() => {
      render(<ProductCard product={mockProduct} />)
    })

    it('renders product name', () => {
      expect(screen.getByRole('heading')).toHaveTextContent(mockProduct.label)
    })

    it('renders unit price information', () => {
      expect(screen.getByText('Unit Price:')).toBeInTheDocument()
      expect(
        screen.getByText(`${mockProduct.unit_price} $ ${mockProduct.unit}`)
      ).toBeInTheDocument()
    })

    it('renders tax information', () => {
      expect(screen.getByText('Tax:')).toBeInTheDocument()
      expect(screen.getByText(`${mockProduct.unit_tax} $`)).toBeInTheDocument()
      expect(screen.getByText(`(${mockProduct.vat_rate}%)`)).toBeInTheDocument()
    })

    it('renders price without tax', () => {
      expect(screen.getByText('Price w/o Tax:')).toBeInTheDocument()
      expect(
        screen.getByText(`${mockProduct.unit_price_without_tax} $`)
      ).toBeInTheDocument()
    })
  })
})
