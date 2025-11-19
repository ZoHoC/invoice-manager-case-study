import React from 'react'
import { render, screen } from '@testing-library/react'
import InvoiceLineSummary, {
  InvoiceLineSummaryType,
} from './InvoiceLineSummary'

const mockSummary: InvoiceLineSummaryType = {
  quantity: 5,
  unit: 'piece',
  price: '100',
  vat_rate: '20',
  tax: '20',
}

describe('InvoiceLineSummary', () => {
  it('shows empty state when invoiceSummary is null', () => {
    render(<InvoiceLineSummary invoiceSummary={null} />)

    expect(screen.getByText('No product data available')).toBeInTheDocument()
    expect(screen.getByText('Select a product')).toBeInTheDocument()
  })

  it('renders summary data when provided', () => {
    render(<InvoiceLineSummary invoiceSummary={mockSummary} />)

    expect(screen.getByText('Quantity:')).toBeInTheDocument()
    expect(screen.getByText('5 piece')).toBeInTheDocument()
    expect(screen.getByText('Total Price:')).toBeInTheDocument()
    expect(screen.getByText('100')).toBeInTheDocument()
    expect(screen.getByText('VAT Rate:')).toBeInTheDocument()
    expect(screen.getByText('20%')).toBeInTheDocument()
    expect(screen.getByText('Total Tax:')).toBeInTheDocument()
    expect(screen.getByText('20')).toBeInTheDocument()
  })

  it('handles missing values with N/A fallbacks', () => {
    render(<InvoiceLineSummary invoiceSummary={{}} />)

    expect(screen.getAllByText('N/A')).toHaveLength(3)
    expect(screen.getByText('N/A%')).toBeInTheDocument()
  })

  it('renders partial data correctly', () => {
    const partialSummary = { quantity: 3, price: '50' }
    render(<InvoiceLineSummary invoiceSummary={partialSummary} />)

    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('50')).toBeInTheDocument()
  })
})
