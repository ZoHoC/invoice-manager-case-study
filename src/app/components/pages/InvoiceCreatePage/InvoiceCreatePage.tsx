import PageTemplate from '../../templates/PageTemplate'
import InvoiceForm from '../../organisms/InvoiceForm'
import { useNavigate } from 'react-router-dom'
import Button, { ButtonVariant } from '../../atoms/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'

const InvoiceCreatePage = () => {
  const navigate = useNavigate()

  return (
    <PageTemplate
      title='Create New Invoice'
      subtitle='Fill in the details to create your invoice'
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
      <InvoiceForm />
    </PageTemplate>
  )
}

export default InvoiceCreatePage
