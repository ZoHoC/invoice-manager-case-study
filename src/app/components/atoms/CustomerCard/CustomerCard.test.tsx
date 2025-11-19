import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import CustomerCard from './CustomerCard'
import { Customer } from '../../../../types'

describe('CustomerCard', () => {
  const mockCustomer: Customer = {
    id: 1,
    first_name: 'John',
    last_name: 'Doe',
    address: '123 Main St',
    zip_code: '10001',
    city: 'New York',
    country: 'USA',
    country_code: 'US',
  }

  test('renders customer data correctly', () => {
    render(<CustomerCard customer={mockCustomer} />)

    expect(screen.getByText(/John Doe/i)).toBeInTheDocument()
    expect(screen.getByText(/Address:/i)).toBeInTheDocument()
    expect(screen.getByText(/123 Main St/i)).toBeInTheDocument()
    expect(screen.getByText(/ZIP \/ City:/i)).toBeInTheDocument()
    expect(screen.getByText(/10001 New York/i)).toBeInTheDocument()
    expect(screen.getByText(/Country:/i)).toBeInTheDocument()
    expect(screen.getByText(/USA \(US\)/i)).toBeInTheDocument()
  })

  test('renders placeholder when customer is null', () => {
    render(<CustomerCard customer={null} />)

    expect(screen.getByText(/No customer data available/i)).toBeInTheDocument()
    expect(screen.getByText(/Select a customer/i)).toBeInTheDocument()
  })
})
