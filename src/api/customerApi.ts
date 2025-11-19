import { useApi } from './index'
import { GetCustomerQueryParams } from '../types'

const CUSTOMERS_SEARCH_QUERY_KEY = 'customers-search'

export const getCustomersSearchQuery = (
  api: ReturnType<typeof useApi>,
  params?: GetCustomerQueryParams
) => {
  return {
    queryKey: [CUSTOMERS_SEARCH_QUERY_KEY, params],
    queryFn: async () => {
      const { data } = await api.getSearchCustomers(params)
      return data
    },
  }
}
