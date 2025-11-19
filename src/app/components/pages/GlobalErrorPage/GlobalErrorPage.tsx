import { useNavigate, useRouteError } from 'react-router-dom'
import './GlobalErrorPage.scss'
import Button from '../../atoms/Button'

const GlobalErrorPage = () => {
  const error = useRouteError()
  const navigate = useNavigate()

  const handleGoBack = () => {
    navigate(-1)
  }

  return (
    <div className='global-error-page'>
      <h1 className='global-error-page__title'>Oops! Something went wrong.</h1>
      <p className='global-error-page__message'>
        {(error as Error).message || 'Unknown error occurred.'}
      </p>
      <Button onClick={handleGoBack}>Go Back</Button>
    </div>
  )
}

export default GlobalErrorPage
