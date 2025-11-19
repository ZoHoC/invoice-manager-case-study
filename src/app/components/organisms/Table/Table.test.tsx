import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Table from './Table'
import { ColumnDef } from '@tanstack/react-table'

interface TestData {
  id: number
  name: string
  email: string
}

const mockData: TestData[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
]

const mockColumns: ColumnDef<TestData>[] = [
  { accessorKey: 'id', header: 'ID' },
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'email', header: 'Email' },
]

describe('Table Integration Tests', () => {
  const defaultProps = {
    data: mockData,
    columns: mockColumns,
    recordsCount: 50,
    currentPageIndex: 0,
    pageSize: 10,
    onPageChange: jest.fn(),
    onPageSizeChange: jest.fn(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders table with headers and data', () => {
    render(<Table {...defaultProps} />)

    expect(screen.getByText('ID')).toBeInTheDocument()
    expect(screen.getByText('Name')).toBeInTheDocument()
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('jane@example.com')).toBeInTheDocument()
  })

  it('shows no records message when data is empty', () => {
    render(<Table {...defaultProps} data={[]} recordsCount={0} />)

    expect(screen.getByText('There are no records found.')).toBeInTheDocument()
  })

  it('displays correct pagination information', () => {
    render(<Table {...defaultProps} />)

    expect(
      screen.getByText('Showing 1 to 10 of 50 Invoices')
    ).toBeInTheDocument()
  })

  it('calculates pagination info correctly for last page', () => {
    render(<Table {...defaultProps} currentPageIndex={4} recordsCount={45} />)

    expect(
      screen.getByText('Showing 41 to 45 of 45 Invoices')
    ).toBeInTheDocument()
  })

  it('calls onPageSizeChange when page size selector changes', async () => {
    render(<Table {...defaultProps} />)

    const selectInput = screen.getByRole('combobox')

    await userEvent.click(selectInput)
    await userEvent.keyboard('{ArrowDown}{Enter}')

    expect(defaultProps.onPageSizeChange).toHaveBeenCalled()
  })

  it('renders pagination component when records exist', () => {
    render(<Table {...defaultProps} />)

    expect(screen.getByText('Previous')).toBeInTheDocument()
    expect(screen.getByText('Next')).toBeInTheDocument()
  })

  it('does not render pagination when only one page exists', () => {
    render(<Table {...defaultProps} recordsCount={5} pageSize={10} />)

    expect(screen.queryByText('Previous')).not.toBeInTheDocument()
  })

  it('handles empty data state correctly', () => {
    render(<Table {...defaultProps} data={[]} recordsCount={0} />)

    expect(screen.queryByText(/Showing/)).not.toBeInTheDocument()
    expect(screen.getByText('There are no records found.')).toBeInTheDocument()
  })

  it('renders all data rows', () => {
    render(<Table {...defaultProps} />)

    mockData.forEach((item) => {
      expect(screen.getByText(item.name)).toBeInTheDocument()
      expect(screen.getByText(item.email)).toBeInTheDocument()
    })

    const tableCells = screen.getAllByRole('cell')
    expect(
      tableCells.find((cell) => cell.textContent === '1')
    ).toBeInTheDocument()
    expect(
      tableCells.find((cell) => cell.textContent === '2')
    ).toBeInTheDocument()
  })
})
