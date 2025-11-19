import toast from 'react-hot-toast'
import { calculateProfit, calculateTotal } from './calculate.function'
import { formatCurrency } from './format-currency.function'
import { showToast } from './show-toast.function'
import { Filter } from '../../app/components/molecules/Filters/Filters'
import { convertFiltersToApiFormat } from './convert-filters-to-api-format.function'

jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: {
    custom: jest.fn(),
  },
}))

describe('Utility functions', () => {
  describe('calculateTotal', () => {
    it('should calculate total correctly for numbers', () => {
      expect(calculateTotal(10, 3)).toBe('30.00')
    })

    it('should handle string numbers', () => {
      expect(calculateTotal('12.5', 2)).toBe('25.00')
    })

    it('should round to 2 decimal places', () => {
      expect(calculateTotal(10.1234, 2)).toBe('20.25')
    })

    it('should return 0.00 if unitPrice or quantity is null/undefined', () => {
      expect(calculateTotal(null, 2)).toBe('0.00')
      expect(calculateTotal(10, undefined)).toBe('0.00')
    })

    it('should return 0.00 if unitPrice is not a number', () => {
      expect(calculateTotal('abc' as any, 2)).toBe('0.00')
    })
  })

  describe('calculateProfit', () => {
    it('should calculate profit correctly', () => {
      expect(calculateProfit('100', '30')).toBe('70')
    })

    it('should handle null values', () => {
      expect(calculateProfit(null, '20')).toBe('-20')
      expect(calculateProfit('50', null)).toBe('50')
      expect(calculateProfit(null, null)).toBe('0')
    })

    it('should handle formatted numbers', () => {
      expect(calculateProfit('1,000', '250')).toBe('750')
    })
  })

  describe('formatCurrency', () => {
    it('should format numbers correctly', () => {
      expect(formatCurrency(1234.5)).toBe('1,234.50')
    })

    it('should format numeric strings correctly', () => {
      expect(formatCurrency('5678.9')).toBe('5,678.90')
    })

    it('should return 0.00 for null or 0', () => {
      expect(formatCurrency(null)).toBe('0.00')
      expect(formatCurrency(0)).toBe('0.00')
    })
  })

  describe('showToast', () => {
    it('should call toast.custom with correct arguments', () => {
      showToast('Hello world', 'success')
      expect(toast.custom).toHaveBeenCalledTimes(1)
      expect(toast.custom).toHaveBeenCalledWith(expect.any(Function), {
        duration: 3000,
      })
    })
  })

  describe('convertFiltersToApiFormat', () => {
    it('returns empty string for empty array', () => {
      expect(convertFiltersToApiFormat([])).toBe('')
    })

    it('returns empty string when all filters are incomplete', () => {
      const incompleteFilters: Filter[] = [
        { field: '', operator: '', value: '' },
        { field: 'id', operator: '', value: '' },
        { field: '', operator: 'eq', value: '123' },
      ]

      expect(convertFiltersToApiFormat(incompleteFilters)).toBe('')
    })

    it('converts complete filters to JSON string', () => {
      const filters: Filter[] = [
        { field: 'id', operator: 'eq', value: '123' },
        { field: 'total', operator: 'gt', value: '100' },
      ]

      const result = convertFiltersToApiFormat(filters)
      const expected = JSON.stringify([
        { field: 'id', operator: 'eq', value: '123' },
        { field: 'total', operator: 'gt', value: '100' },
      ])

      expect(result).toBe(expected)
    })

    it('filters out incomplete filters and keeps complete ones', () => {
      const filters: Filter[] = [
        { field: 'id', operator: 'eq', value: '123' },
        { field: '', operator: 'gt', value: '100' },
        { field: 'total', operator: 'lt', value: '500' },
        { field: 'name', operator: '', value: 'test' },
      ]

      const result = convertFiltersToApiFormat(filters)
      const expected = JSON.stringify([
        { field: 'id', operator: 'eq', value: '123' },
        { field: 'total', operator: 'lt', value: '500' },
      ])

      expect(result).toBe(expected)
    })

    it('handles single complete filter', () => {
      const filters: Filter[] = [
        { field: 'customer.first_name', operator: 'like', value: 'John' },
      ]

      const result = convertFiltersToApiFormat(filters)
      const expected = JSON.stringify([
        { field: 'customer.first_name', operator: 'like', value: 'John' },
      ])

      expect(result).toBe(expected)
    })
  })
})
