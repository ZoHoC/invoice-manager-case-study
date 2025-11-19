import React from 'react'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import InvoiceForm from './InvoiceForm'
import { Invoice, Product } from '../../../../types'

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

const mockApi = {
  postInvoices: jest.fn(),
  putInvoice: jest.fn(),
}

jest.mock('../../../../api', () => ({
  useApi: () => mockApi,
}))

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

describe('InvoiceForm Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders form with all sections', () => {
    render(<InvoiceForm />, { wrapper: createWrapper() })

    expect(screen.getByText('Select a Customer')).toBeInTheDocument()
    expect(screen.getByText('Customer Information')).toBeInTheDocument()
    expect(
      screen.getByText('Choose Products & Specify Quantities')
    ).toBeInTheDocument()
    expect(screen.getByText('Save Invoice')).toBeInTheDocument()
  })

  it('displays draft and unpaid badges initially', () => {
    render(<InvoiceForm />, { wrapper: createWrapper() })

    const statusSection = document.querySelector(
      '.invoice-form__status'
    ) as HTMLElement
    expect(within(statusSection).getByText('Draft')).toBeInTheDocument()
    expect(within(statusSection).getByText('Unpaid')).toBeInTheDocument()
  })

  it('shows validation error when submitting empty form', async () => {
    render(<InvoiceForm />, { wrapper: createWrapper() })

    await userEvent.click(screen.getByText('Save Invoice'))

    await waitFor(() => {
      expect(screen.getByText('Customer is required')).toBeInTheDocument()
    })
  })

  it('allows adding multiple invoice lines', async () => {
    render(<InvoiceForm />, { wrapper: createWrapper() })

    const addButton = screen.getByText('Add Product')
    await userEvent.click(addButton)

    await waitFor(() => {
      const productLabels = screen.getAllByText('Product')
      expect(productLabels.length).toBeGreaterThan(1)
    })
  })

  it('displays totals section', () => {
    render(<InvoiceForm />, { wrapper: createWrapper() })

    expect(screen.getByText('Tax:')).toBeInTheDocument()
    expect(screen.getByText('W/O Tax:')).toBeInTheDocument()
    expect(screen.getByText('Total:')).toBeInTheDocument()
  })

  it('shows info cards', () => {
    render(<InvoiceForm />, { wrapper: createWrapper() })

    expect(screen.getByText('Additional Information')).toBeInTheDocument()
    expect(screen.getByText('Notice')).toBeInTheDocument()
    expect(screen.getByText('No changes have been made.')).toBeInTheDocument()
  })

  it('renders with existing invoice data', () => {
    render(<InvoiceForm data={mockInvoice} />, { wrapper: createWrapper() })

    expect(screen.getAllByText('Renaldo Ebert').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Dodge Charger').length).toBeGreaterThan(0)
  })

  it('disables fields when invoice is finalized', () => {
    const finalizedInvoice = { ...mockInvoice, finalized: true }
    render(<InvoiceForm data={finalizedInvoice} />, {
      wrapper: createWrapper(),
    })

    const statusSection = document.querySelector(
      '.invoice-form__status'
    ) as HTMLElement
    expect(within(statusSection).getByText('Finalized')).toBeInTheDocument()
    expect(screen.getByLabelText('Finalized')).toBeDisabled()
  })

  it('allows changing paid status even when finalized', () => {
    const finalizedInvoice = { ...mockInvoice, finalized: true }
    render(<InvoiceForm data={finalizedInvoice} />, {
      wrapper: createWrapper(),
    })

    const paidCheckbox = screen.getByLabelText('Paid')
    expect(paidCheckbox).not.toBeDisabled()
  })

  it('updates badge when finalized checkbox is checked', async () => {
    render(<InvoiceForm />, { wrapper: createWrapper() })

    const finalizedCheckbox = screen.getByLabelText('Finalized')
    await userEvent.click(finalizedCheckbox)

    const statusSection = document.querySelector(
      '.invoice-form__status'
    ) as HTMLElement
    expect(within(statusSection).getByText('Finalized')).toBeInTheDocument()
  })

  it('updates badge when paid checkbox is checked', async () => {
    render(<InvoiceForm />, { wrapper: createWrapper() })

    const paidCheckbox = screen.getByLabelText('Paid')
    await userEvent.click(paidCheckbox)

    const statusSection = document.querySelector(
      '.invoice-form__status'
    ) as HTMLElement
    expect(within(statusSection).getByText('Paid')).toBeInTheDocument()
  })

  it('shows warning when form is dirty', async () => {
    render(<InvoiceForm />, { wrapper: createWrapper() })

    const finalizedCheckbox = screen.getByLabelText('Finalized')
    await userEvent.click(finalizedCheckbox)

    await waitFor(() => {
      expect(screen.getByText(/There has been a change/)).toBeInTheDocument()
    })
  })

  it('displays quantity input for each invoice line', () => {
    render(<InvoiceForm />, { wrapper: createWrapper() })

    expect(screen.getByLabelText('Quantity:')).toBeInTheDocument()
  })

  it('shows delete button for invoice lines', () => {
    render(<InvoiceForm />, { wrapper: createWrapper() })

    const deleteButtons = screen
      .getAllByRole('button')
      .filter((btn) => btn.querySelector('svg[data-icon="trash"]'))
    expect(deleteButtons.length).toBeGreaterThan(0)
  })

  it('prevents deleting last invoice line', async () => {
    render(<InvoiceForm />, { wrapper: createWrapper() })

    const deleteButton = screen
      .getAllByRole('button')
      .find((btn) => btn.querySelector('svg[data-icon="trash"]'))

    expect(deleteButton).toBeDisabled()
  })
})
