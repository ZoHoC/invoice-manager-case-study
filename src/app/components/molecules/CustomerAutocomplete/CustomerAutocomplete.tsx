import { FC, useCallback } from 'react'
import { AsyncPaginate, LoadOptions } from 'react-select-async-paginate'

import { Customer } from 'types'
import { useApi } from 'api'
import { GroupBase } from 'react-select'
import { getCustomersSearchQuery } from '../../../../api/customerApi'
import { useQueryClient } from '@tanstack/react-query'
import { DEFAULT_PAGE_NUMBER } from '../../../../utils/constants/pagination.constant'

interface Props {
  value: Customer | null
  onChange: (customer: Customer | null) => void
  isDisabled?: boolean
}

const getCustomerLabel = (customer: Customer) => {
  return `${customer.first_name} ${customer.last_name}`
}

const getCustomerValue = (customer: Customer) => String(customer.id)

const CustomerAutocomplete: FC<Props> = ({ value, onChange, isDisabled }) => {
  const api = useApi()
  const queryClient = useQueryClient()

  const loadOptions: LoadOptions<
    Customer,
    GroupBase<Customer>,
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
        ...getCustomersSearchQuery(api, queryParams),
      })

      return {
        options: data.customers,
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
      placeholder='Search a customer'
      getOptionLabel={getCustomerLabel}
      getOptionValue={getCustomerValue}
      additional={{ page: DEFAULT_PAGE_NUMBER }}
      value={value}
      onChange={onChange}
      loadOptions={loadOptions}
      isDisabled={isDisabled}
      debounceTimeout={300}
    />
  )
}

export default CustomerAutocomplete
