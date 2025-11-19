import { useCallback } from 'react'
import { AsyncPaginate, LoadOptions } from 'react-select-async-paginate'

import { Product } from 'types'
import { useApi } from 'api'
import { GroupBase } from 'react-select'
import { getProductsSearchQuery } from '../../../../api/productApi'
import { useQueryClient } from '@tanstack/react-query'
import { DEFAULT_PAGE_NUMBER } from '../../../../utils/constants/pagination.constant'

interface Props {
  value: Product | null
  onChange: (product: Product | null) => void
  isDisabled?: boolean
}

const getProductsLabel = (product: Product) => {
  return product.label
}

const getProductsValue = (product: Product) => String(product.id)

const ProductAutocomplete = ({ value, onChange, isDisabled }: Props) => {
  const api = useApi()
  const queryClient = useQueryClient()

  const loadOptions: LoadOptions<
    Product,
    GroupBase<Product>,
    { page: number }
  > = useCallback(
    async (search, loadedOptions, additional) => {
      const page = additional?.page ?? 1
      const queryParams = {
        query: search,
        per_page: 10,
        page,
      }

      const data = await queryClient.fetchQuery({
        ...getProductsSearchQuery(api, queryParams),
      })

      return {
        options: data.products,
        hasMore: data.pagination.page < data.pagination.total_pages,
        additional: {
          page: page + 1,
        },
      }
    },
    [api, queryClient]
  )

  return (
    <AsyncPaginate
      placeholder='Search a product'
      additional={{ page: DEFAULT_PAGE_NUMBER }}
      value={value}
      onChange={onChange}
      loadOptions={loadOptions}
      isDisabled={isDisabled}
      getOptionLabel={getProductsLabel}
      getOptionValue={getProductsValue}
      debounceTimeout={300}
    />
  )
}

export default ProductAutocomplete
