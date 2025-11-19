import PageTemplate from '../../templates/PageTemplate'
import { Params, useNavigate } from 'react-router-dom'
import {
  QueryClient,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { useApi } from '../../../../api'
import { Client } from '../../../../api/gen/client'
import {
  getInvoiceQuery,
  INVOICE_QUERY_KEY,
  INVOICES_QUERY_KEY,
} from '../../../../api/invoiceApi'
import { useParams } from 'react-router'
import Button, { ButtonColor, ButtonVariant } from '../../atoms/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faArrowLeft,
  faCircleCheck,
  faEdit,
  faTrash,
} from '@fortawesome/free-solid-svg-icons'
import './InvoiceReadPage.scss'
import InvoiceCard from '../../molecules/InvoiceCard'
import InfoCard, { InfoCardColor } from '../../atoms/InfoCard'
import { showToast } from '../../../../utils/functions/show-toast.function'

export const invoiceReadLoader =
  (queryClient: QueryClient, apiClient: Client) =>
  async ({ params }: { params: Params<'id'> }) => {
    const query = getInvoiceQuery(apiClient, params.id!)

    return (
      queryClient.getQueryData(query.queryKey) ??
      (await queryClient.fetchQuery(query))
    )
  }

const InvoiceReadPage = () => {
  const navigate = useNavigate()
  const api = useApi()
  const queryClient = useQueryClient()
  const { id } = useParams<{ id: string }>()

  const { data, isLoading } = useQuery({
    ...getInvoiceQuery(api, id!),
  })

  const quickPayInvoiceMutation = useMutation({
    mutationFn: async (payload: { id: number }) => {
      return api.putInvoice(
        { id: payload.id },
        { invoice: { id: payload.id, paid: true } }
      )
    },
    onSuccess: (_, payload) => {
      queryClient.invalidateQueries({ queryKey: [INVOICES_QUERY_KEY] })
      queryClient.invalidateQueries({
        queryKey: [INVOICE_QUERY_KEY, String(payload.id)],
      })
    },
  })

  const quickFinalizeInvoiceMutation = useMutation({
    mutationFn: async (payload: { id: number }) => {
      return api.putInvoice(
        { id: payload.id },
        { invoice: { id: payload.id, finalized: true } }
      )
    },
    onSuccess: (_, payload) => {
      queryClient.invalidateQueries({ queryKey: [INVOICES_QUERY_KEY] })
      queryClient.invalidateQueries({
        queryKey: [INVOICE_QUERY_KEY, String(payload.id)],
      })
    },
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
      navigate('/')
    },
  })

  const renderInfoText = () => {
    if (data?.finalized && data?.paid) {
      return 'This invoice has been finalized and fully paid. No further action is needed.'
    }

    if (data?.finalized && !data?.paid) {
      return 'This invoice has been finalized. You can only update its payment status.'
    }

    if (!data?.finalized) {
      return 'This invoice is still a draft. You can edit all details before finalizing.'
    }

    return null
  }

  const renderColor = () => {
    if (data?.finalized && data?.paid) {
      return InfoCardColor.SUCCESS
    }

    if (data?.finalized && !data?.paid) {
      return InfoCardColor.DANGER
    }

    if (!data?.finalized) {
      return InfoCardColor.WARNING
    }

    return InfoCardColor.DEFAULT
  }

  const renderContent = () => {
    if (!data) {
      return (
        <div className='invoice-read-page__no-records'>
          No invoice found for this ID.
        </div>
      )
    }

    if (isLoading) {
      return (
        <div className='invoice-read-page__loading'>
          Currently loading data...
        </div>
      )
    }

    return (
      <>
        <InvoiceCard invoice={data} />
        <div className='invoice-read-page__info'>
          <InfoCard title={'Quick Actions'}>
            {!data.paid && (
              <Button
                onClick={() => quickPayInvoiceMutation.mutate({ id: data.id })}
                variant={ButtonVariant.OUTLINE}
                icon={<FontAwesomeIcon icon={faCircleCheck} />}
              >
                Mark as Paid
              </Button>
            )}
            {!data.finalized && (
              <Button
                onClick={() =>
                  quickFinalizeInvoiceMutation.mutate({ id: data.id })
                }
                variant={ButtonVariant.OUTLINE}
                icon={<FontAwesomeIcon icon={faCircleCheck} />}
              >
                Finalize invoice
              </Button>
            )}
            {data.finalized && data.paid && 'There are no quick actions'}
          </InfoCard>
          <InfoCard title={'Additional Information'} color={renderColor()}>
            {renderInfoText()}
          </InfoCard>
        </div>
      </>
    )
  }

  return (
    <PageTemplate
      title='Invoice Overview'
      subtitle='View and manage invoice details'
      component={
        <>
          <Button
            onClick={() => navigate('/')}
            variant={ButtonVariant.OUTLINE_BORDERLESS}
            icon={<FontAwesomeIcon icon={faArrowLeft} />}
          >
            Back to invoices
          </Button>
          <Button
            onClick={() => navigate(`/invoice/${id}/edit`)}
            variant={ButtonVariant.OUTLINE}
            icon={<FontAwesomeIcon icon={faEdit} />}
          >
            Edit
          </Button>
          <Button
            onClick={() => id && deleteInvoiceMutation.mutate(id)}
            variant={ButtonVariant.OUTLINE}
            color={ButtonColor.DANGER}
            icon={<FontAwesomeIcon icon={faTrash} />}
            isDisabled={data?.finalized}
          >
            Delete
          </Button>
        </>
      }
    >
      <div className='invoice-read-page'>{renderContent()}</div>
    </PageTemplate>
  )
}

export default InvoiceReadPage
