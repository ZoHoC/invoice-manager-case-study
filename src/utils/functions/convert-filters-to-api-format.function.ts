import { Filter } from '../../app/components/molecules/Filters/Filters'

export const convertFiltersToApiFormat = (filters: Filter[]): string => {
  if (filters.length === 0) return ''

  const completeFilters = filters.filter(
    (f) => f.field && f.operator && f.value
  )

  if (completeFilters.length === 0) return ''

  const validFilters = completeFilters.map((f) => ({
    field: f.field,
    operator: f.operator,
    value: f.value,
  }))

  return JSON.stringify(validFilters)
}
