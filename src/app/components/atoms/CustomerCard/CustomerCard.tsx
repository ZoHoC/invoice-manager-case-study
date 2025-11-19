import './CustomerCard.scss'
import { Customer } from '../../../../types'
import { FC } from 'react'

interface CustomerCardProps {
  customer: Customer | null
}

const CustomerCard: FC<CustomerCardProps> = ({ customer }) => {
  if (!customer) {
    return (
      <div className='customer-card customer-card__no-records'>
        <p className='customer-card__text'>No customer data available</p>
        <p className='customer-card__text'>Select a customer</p>
      </div>
    )
  }

  return (
    <div className='customer-card'>
      <h2 className='customer-card__name'>
        {customer.first_name} {customer.last_name}
      </h2>

      <div className='customer-card__info'>
        <span className='customer-card__label'>Address:</span>
        <span className='customer-card__value'>{customer.address}</span>
      </div>

      <div className='customer-card__info'>
        <span className='customer-card__label'>ZIP / City:</span>
        <span className='customer-card__value'>
          {customer.zip_code} {customer.city}
        </span>
      </div>

      <div className='customer-card__info'>
        <span className='customer-card__label'>Country:</span>
        <span className='customer-card__value'>
          {customer.country} ({customer.country_code})
        </span>
      </div>
    </div>
  )
}

export default CustomerCard
