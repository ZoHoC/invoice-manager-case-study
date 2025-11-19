export const DEFAULT_PAGE_SIZE = 10
export const DEFAULT_PAGE_NUMBER = 1
export const DEFAULT_PAGE_INDEX = DEFAULT_PAGE_NUMBER - 1

export const DEFAULT_QUERY_PARAMS: Record<string, string | number> = {
  page: DEFAULT_PAGE_NUMBER,
  per_page: DEFAULT_PAGE_SIZE,
  filter: '',
}

export const DEFAULT_PAGE_SIZE_OPTIONS = [
  {
    label: '5',
    value: 5,
  },
  {
    label: '10',
    value: 10,
  },
  {
    label: '20',
    value: 20,
  },
  {
    label: '40',
    value: 40,
  },
  {
    label: '60',
    value: 60,
  },
]
