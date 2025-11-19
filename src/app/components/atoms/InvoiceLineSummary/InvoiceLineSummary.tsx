import { InvoiceLine } from '../../../../types'
import './InvoiceLineSummary.scss'
import { FC } from 'react'

export type InvoiceLineSummaryType = Partial<
  Pick<InvoiceLine, 'quantity' | 'unit' | 'vat_rate' | 'price' | 'tax'>
>

type InvoiceLineSummaryProps = {
  invoiceSummary: InvoiceLineSummaryType | null
}

const InvoiceLineSummary: FC<InvoiceLineSummaryProps> = ({
  invoiceSummary,
}) => {
  if (!invoiceSummary) {
    return (
      <div className='invoice-line-summary invoice-line-summary__no-records'>
        <p className='invoice-line-summary__text'>No product data available</p>
        <p className='invoice-line-summary__text'>Select a product</p>
      </div>
    )
  }

  const { quantity, unit, price, vat_rate, tax } = invoiceSummary

  return (
    <div className='invoice-line-summary'>
      <div className='invoice-line-summary__info'>
        <span className='invoice-line-summary__label'>Quantity:</span>
        <span className='invoice-line-summary__value'>
          {quantity ?? 'N/A'} {unit ?? ''}
        </span>
      </div>
      <div className='invoice-line-summary__info'>
        <span className='invoice-line-summary__label'>Total Price:</span>
        <span className='invoice-line-summary__value'>{price ?? 'N/A'}</span>
      </div>
      <div className='invoice-line-summary__info'>
        <span className='invoice-line-summary__label'>VAT Rate:</span>
        <span className='invoice-line-summary__value'>
          {vat_rate ?? 'N/A'}%
        </span>
      </div>
      <div className='invoice-line-summary__info'>
        <span className='invoice-line-summary__label'>Total Tax:</span>
        <span className='invoice-line-summary__value'>{tax ?? 'N/A'}</span>
      </div>
    </div>
  )
}

export default InvoiceLineSummary
