import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Filters, { Filter } from './Filters'

jest.mock('react-select', () => {
  return ({ value, onChange, options, placeholder, isDisabled }: any) => (
    <select
      data-testid='react-select'
      value={value?.value || ''}
      onChange={(e) => {
        const selectedOption = options?.find(
          (opt: any) => opt.value === e.target.value
        )
        onChange(selectedOption || null)
      }}
      disabled={isDisabled}
    >
      <option value=''>{placeholder}</option>
      {options?.map((option: any) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
})

describe('Filters', () => {
  const mockOnFiltersChange = jest.fn()
  const defaultProps = {
    filters: [] as Filter[],
    onFiltersChange: mockOnFiltersChange,
  }

  beforeEach(() => {
    mockOnFiltersChange.mockClear()
  })

  it('renders empty state', () => {
    render(<Filters {...defaultProps} />)

    expect(
      screen.getByText(
        'No filters applied. Click "Add Filter" to start filtering your invoices.'
      )
    ).toBeInTheDocument()
    expect(screen.getByText('Clear All')).toBeDisabled()
  })

  it('renders filters when provided', () => {
    const filters: Filter[] = [{ field: 'id', operator: 'eq', value: '123' }]

    render(<Filters {...defaultProps} filters={filters} />)

    expect(screen.getByText('Field')).toBeInTheDocument()
    expect(
      screen.queryByText(
        'No filters applied. Click "Add Filter" to start filtering your invoices.'
      )
    ).not.toBeInTheDocument()
  })

  it('adds filter', async () => {
    render(<Filters {...defaultProps} />)

    await userEvent.click(screen.getByText('Add Filter'))

    expect(mockOnFiltersChange).toHaveBeenCalledWith([
      { field: '', operator: '', value: '' },
    ])
  })

  it('clears all filters', async () => {
    const filters: Filter[] = [{ field: 'id', operator: 'eq', value: '123' }]

    render(<Filters {...defaultProps} filters={filters} />)

    await userEvent.click(screen.getByText('Clear All'))

    expect(mockOnFiltersChange).toHaveBeenCalledWith([])
  })

  it('removes filter', async () => {
    const filters: Filter[] = [
      { field: 'id', operator: 'eq', value: '123' },
      { field: 'total', operator: 'gt', value: '100' },
    ]

    render(<Filters {...defaultProps} filters={filters} />)

    const deleteButton = screen
      .getAllByRole('button')
      .find((btn) => btn.querySelector('svg[data-icon="trash"]'))
    await userEvent.click(deleteButton!)

    expect(mockOnFiltersChange).toHaveBeenCalledWith([
      { field: 'total', operator: 'gt', value: '100' },
    ])
  })

  it('updates filter field', async () => {
    const filters: Filter[] = [{ field: '', operator: '', value: '' }]

    render(<Filters {...defaultProps} filters={filters} />)

    const fieldSelect = screen.getAllByTestId('react-select')[0]
    await userEvent.selectOptions(fieldSelect, 'id')

    expect(mockOnFiltersChange).toHaveBeenCalledWith([
      { field: 'id', operator: '', value: '' },
    ])
  })

  it('updates filter value', async () => {
    const filters: Filter[] = [{ field: 'id', operator: 'eq', value: '' }]

    render(<Filters {...defaultProps} filters={filters} />)

    const valueInput = screen.getByPlaceholderText('Enter number')
    await userEvent.type(valueInput, '123')

    expect(mockOnFiltersChange).toHaveBeenLastCalledWith([
      { field: 'id', operator: 'eq', value: '123' },
    ])
  })
})
