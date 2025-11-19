import PageTemplate from '../../templates/PageTemplate'
import { Params, useNavigate } from 'react-router-dom'
import { QueryClient, useQuery } from '@tanstack/react-query'
import { useApi } from '../../../../api'
import { Client } from '../../../../api/gen/client'
import { getInvoiceQuery } from '../../../../api/invoiceApi'
import InvoiceForm from '../../organisms/InvoiceForm'
import { useParams } from 'react-router'
import Button, { ButtonVariant } from '../../atoms/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'

export const invoiceEditLoader =
  (queryClient: QueryClient, apiClient: Client) =>
  async ({ params }: { params: Params<'id'> }) => {
    const query = getInvoiceQuery(apiClient, params.id!)

    return (
      queryClient.getQueryData(query.queryKey) ??
      (await queryClient.fetchQuery(query))
    )
  }

const InvoiceEditPage = () => {
  const navigate = useNavigate()
  const api = useApi()
  const { id } = useParams<{ id: string }>()

  const { data } = useQuery({
    ...getInvoiceQuery(api, id!),
  })

  return (
    <PageTemplate
      title={`Edit Invoice #${id}`}
      subtitle='Make changes to your invoice details'
      component={
        <Button
          onClick={() => navigate('/')}
          variant={ButtonVariant.OUTLINE_BORDERLESS}
          icon={<FontAwesomeIcon icon={faArrowLeft} />}
        >
          Back to invoices
        </Button>
      }
    >
      <div className='invoice-edit-page'>
        <InvoiceForm data={data} />
      </div>
    </PageTemplate>
  )
}

export default InvoiceEditPage
