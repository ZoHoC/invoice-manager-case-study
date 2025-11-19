import React from 'react'
import { render, screen } from '@testing-library/react'
import InvoiceCard from './InvoiceCard'
import { Invoice } from '../../../../types'

const mockInvoice: Invoice = {
  id: 57408,
  customer_id: 6,
  finalized: false,
  paid: false,
  date: '2025-09-28',
  deadline: '2025-09-30',
  total: '25675.0',
  tax: '1338.51',
  customer: {
    id: 6,
    first_name: 'Renaldo',
    last_name: 'Ebert',
    address: '54791 Colby Overpass',
    zip_code: '54582-7432',
    city: 'South Lavonna',
    country: 'Northern Mariana Islands',
    country_code: 'MP',
  },
  invoice_lines: [
    {
      id: 88850,
      invoice_id: 57408,
      product_id: 10,
      quantity: 1,
      unit: 'piece',
      label: 'Dodge Charger',
      vat_rate: '5.5',
      price: '25675.0',
      tax: '1338.51',
      product: {
        id: 10,
        label: 'Dodge Charger',
        vat_rate: '5.5',
        unit: 'piece',
        unit_price: '25675.0',
        unit_price_without_tax: '24336.49',
        unit_tax: '1338.51',
      },
    },
  ],
}

describe('InvoiceCard (integration)', () => {
  it('returns null when invoice is not provided', () => {
    const { container } = render(<InvoiceCard invoice={null as any} />)
    expect(container.firstChild).toBeNull()
  })

  it('renders invoice header with ID and status badges', () => {
    render(<InvoiceCard invoice={mockInvoice} />)

    expect(screen.getByText('Invoice #57408')).toBeInTheDocument()
    expect(screen.getByText('Draft')).toBeInTheDocument()
    expect(screen.getByText('Unpaid')).toBeInTheDocument()
  })

  it('renders invoice dates', () => {
    render(<InvoiceCard invoice={mockInvoice} />)

    expect(screen.getByText('Date:')).toBeInTheDocument()
    expect(screen.getByText('2025-09-28')).toBeInTheDocument()
    expect(screen.getByText('Deadline:')).toBeInTheDocument()
    expect(screen.getByText('2025-09-30')).toBeInTheDocument()
  })

  it('renders customer information section with customer name', () => {
    render(<InvoiceCard invoice={mockInvoice} />)

    expect(screen.getByText('Customer information')).toBeInTheDocument()
    expect(screen.getByText('Renaldo Ebert')).toBeInTheDocument()
    expect(screen.getByText('54791 Colby Overpass')).toBeInTheDocument()
  })

  it('renders product details section when invoice lines exist', () => {
    render(<InvoiceCard invoice={mockInvoice} />)

    expect(screen.getByText('Product / Service Details')).toBeInTheDocument()
    expect(screen.getByText('Dodge Charger')).toBeInTheDocument()
  })

  it('does not render product section when no invoice lines', () => {
    const invoiceWithoutLines = { ...mockInvoice, invoice_lines: [] }
    render(<InvoiceCard invoice={invoiceWithoutLines} />)

    expect(
      screen.queryByText('Product / Service Details')
    ).not.toBeInTheDocument()
  })

  it('renders totals section', () => {
    render(<InvoiceCard invoice={mockInvoice} />)

    expect(screen.getAllByText('Tax:').length).toBeGreaterThan(0)
    expect(screen.getAllByText('W/O Tax:').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Total:').length).toBeGreaterThan(0)

    expect(screen.getAllByText('$1,338.51').length).toBeGreaterThan(0)
    expect(screen.getAllByText('$24,336.49').length).toBeGreaterThan(0)
    expect(screen.getAllByText('$25,675.00').length).toBeGreaterThan(0)
  })

  it('renders correct badges for finalized and paid invoice', () => {
    const finalizedPaidInvoice = { ...mockInvoice, finalized: true, paid: true }
    render(<InvoiceCard invoice={finalizedPaidInvoice} />)

    expect(screen.getByText('Finalized')).toBeInTheDocument()
    expect(screen.getByText('Paid')).toBeInTheDocument()
  })
})
