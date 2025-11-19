export type Operator =
  | 'eq'
  | 'not_eq'
  | 'lt'
  | 'lteq'
  | 'gt'
  | 'gteq'
  | 'in'
  | 'not_in'
  | 'search'

export const operators: Record<Operator, string> = {
  eq: 'is equal to',
  not_eq: 'is not equal to',
  lt: 'is less than',
  lteq: 'is less than or equal to',
  gt: 'is greater than',
  gteq: 'is greater than or equal to',
  in: 'is in list',
  not_in: 'is not in list',
  search: 'starts with',
}

export const fieldOperators: Record<string, Operator[]> = {
  text: ['search', 'eq'],
  number: ['eq', 'lteq', 'gteq'],
  date: ['eq', 'lteq', 'gteq'],
  select: ['eq'],
}
