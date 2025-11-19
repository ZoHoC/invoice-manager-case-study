import { useApi } from './index'
import { GetProductQueryParams } from '../types'

const PRODUCTS_SEARCH_QUERY_KEY = 'products-search'

export const getProductsSearchQuery = (
  api: ReturnType<typeof useApi>,
  params?: GetProductQueryParams
) => {
  return {
    queryKey: [PRODUCTS_SEARCH_QUERY_KEY, params],
    queryFn: async () => {
      const { data } = await api.getSearchProducts(params)
      return data
    },
  }
}
