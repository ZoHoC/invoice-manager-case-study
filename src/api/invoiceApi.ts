import { useApi } from './index'
import { GetInvoicesQueryParams } from '../types'

export const INVOICE_QUERY_KEY = 'invoice'
export const INVOICES_QUERY_KEY = 'invoices'

export const getInvoicesQuery = (
  api: ReturnType<typeof useApi>,
  params?: GetInvoicesQueryParams
) => {
  return {
    queryKey: [INVOICES_QUERY_KEY, params],
    queryFn: async () => {
      const { data } = await api.getInvoices(params)
      return data
    },
  }
}

export const getInvoiceQuery = (api: ReturnType<typeof useApi>, id: string) => {
  return {
    queryKey: [INVOICE_QUERY_KEY, id],
    queryFn: async () => {
      const { data } = await api.getInvoice(id)
      return data
    },
  }
}
