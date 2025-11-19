import React, { useMemo, useState } from 'react'
import PageTemplate from '../../templates/PageTemplate'
import { useNavigate } from 'react-router-dom'
import {
  QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { useApi } from '../../../../api'
import {
  getInvoicesQuery,
  INVOICE_QUERY_KEY,
  INVOICES_QUERY_KEY,
} from '../../../../api/invoiceApi'
import Table from '../../organisms/Table'
import { ColumnDef, createColumnHelper } from '@tanstack/react-table'
import { Invoice } from '../../../../types'
import numeral from 'numeral'
import Filters, { Filter } from '../../molecules/Filters/Filters'
import { Client } from '../../../../api/gen/client'
import Button from '../../atoms/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faEdit,
  faEye,
  faPlus,
  faTrash,
} from '@fortawesome/free-solid-svg-icons'
import {
  DEFAULT_PAGE_SIZE,
  DEFAULT_QUERY_PARAMS,
} from '../../../../utils/constants/pagination.constant'
import './OverviewPage.scss'
import InfoCard from '../../atoms/InfoCard'
import { showToast } from '../../../../utils/functions/show-toast.function'
import { convertFiltersToApiFormat } from '../../../../utils/functions/convert-filters-to-api-format.function'

export const overviewLoader =
  (queryClient: QueryClient, apiClient: Client) => async () => {
    const query = getInvoicesQuery(apiClient)
    return (
      queryClient.getQueryData(query.queryKey) ??
      (await queryClient.fetchQuery(query))
    )
  }

const OverviewPage = () => {
  const navigate = useNavigate()
  const api = useApi()
  const queryClient = useQueryClient()

  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [filters, setFilters] = useState<Filter[]>([])

  const queryParams = useMemo(
    () => ({
      ...DEFAULT_QUERY_PARAMS,
      page: currentPage,
      per_page: pageSize,
      filter: convertFiltersToApiFormat(filters),
    }),
    [currentPage, pageSize, filters]
  )

  const { data } = useQuery({
    ...getInvoicesQuery(api, queryParams),
    keepPreviousData: true,
  })

  const deleteInvoiceMutation = useMutation({
    mutationFn: async (id: string | number) => api.deleteInvoice(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: [INVOICES_QUERY_KEY] })
      queryClient.removeQueries({
        queryKey: [INVOICE_QUERY_KEY, String(id)],
        exact: true,
      })
      showToast('Invoice deleted successfully!', 'success')
    },
  })

  const handleFiltersChange = (newFilters: Filter[]) => {
    setFilters(newFilters)
    setCurrentPage(1)
  }

  const handlePageChange = (pageIndex: number) => {
    setCurrentPage(pageIndex + 1)
  }

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize)
    setCurrentPage(1)
  }

  const invoiceColumns = useMemo<ColumnDef<Invoice, any>[]>(() => {
    const columnHelper = createColumnHelper<Invoice>()
    return [
      columnHelper.accessor('id', { header: 'Notice ID' }),
      columnHelper.accessor('customer_id', { header: 'Customer ID' }),
      columnHelper.accessor('customer', {
        header: 'Customer',
        cell: (info) => {
          const customer = info.getValue()
          return customer
            ? `${customer.first_name} ${customer.last_name}`
            : 'N/A'
        },
      }),
      columnHelper.accessor('finalized', {
        header: 'Finalized',
        cell: (info) => (info.getValue() ? 'Yes' : 'No'),
      }),
      columnHelper.accessor('paid', {
        header: 'Paid',
        cell: (info) => (info.getValue() ? 'Yes' : 'No'),
      }),
      columnHelper.accessor('date', {
        header: 'Date',
        cell: (info) => info.getValue() ?? '-',
      }),
      columnHelper.accessor('deadline', {
        header: 'Deadline',
        cell: (info) => info.getValue() ?? '-',
      }),
      columnHelper.accessor('total', {
        header: 'Total',
        cell: (info) =>
          info.getValue() ? numeral(info.getValue()).format('$0,0.00') : '-',
      }),
      columnHelper.accessor('tax', {
        header: 'Tax',
        cell: (info) =>
          info.getValue() ? numeral(info.getValue()).format('$0,0.00') : '-',
      }),
      {
        id: 'actions',
        header: 'Actions',
        cell: (info) => (
          <div className={'overview-page__icons'}>
            <FontAwesomeIcon
              icon={faEdit}
              className={'overview-page__icon'}
              onClick={() => navigate(`/invoice/${info.row.original.id}/edit`)}
            />
            <FontAwesomeIcon
              icon={faEye}
              className={'overview-page__icon'}
              onClick={() => navigate(`/invoice/${info.row.original.id}`)}
            />
            {!info.row.original.finalized && (
              <FontAwesomeIcon
                icon={faTrash}
                className={'overview-page__icon'}
                onClick={() =>
                  deleteInvoiceMutation.mutate(info.row.original.id)
                }
              />
            )}
          </div>
        ),
      },
    ]
  }, [deleteInvoiceMutation, navigate])

  return (
    <PageTemplate
      title='Invoice Manager'
      subtitle='Manage all your invoices in one place'
      component={
        <Button
          icon={<FontAwesomeIcon icon={faPlus} />}
          onClick={() => navigate('/invoice/create')}
        >
          New invoice
        </Button>
      }
    >
      <div className={'overview-page'}>
        <div className={'overview-page__inner'}>
          <Filters filters={filters} onFiltersChange={handleFiltersChange} />
          <div className={'overview-page__table'}>
            <h3 className={'overview-page__title'}>Invoice table</h3>
            <Table
              data={data?.invoices || []}
              columns={invoiceColumns}
              recordsCount={data?.pagination.total_entries || 0}
              currentPageIndex={currentPage - 1} // Convert 1-based to 0-based for component
              pageSize={pageSize}
              onPageChange={handlePageChange}
              onPageSizeChange={handlePageSizeChange}
            />
          </div>
        </div>
        <InfoCard title={'Legend'}>
          <div className={'overview-page__legend'}>
            <FontAwesomeIcon icon={faEdit} className={'overview-page__icon'} />-
            Edit Invoice
          </div>
          <div className={'overview-page__legend'}>
            <FontAwesomeIcon icon={faEye} className={'overview-page__icon'} />-
            View Invoice
          </div>
          <div className={'overview-page__legend'}>
            <FontAwesomeIcon icon={faTrash} className={'overview-page__icon'} />
            - Delete Invoice
          </div>
        </InfoCard>
      </div>
    </PageTemplate>
  )
}

export default OverviewPage
