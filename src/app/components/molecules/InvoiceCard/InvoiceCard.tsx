import { FC } from 'react'
import CustomerCard from '../../atoms/CustomerCard'
import ProductCard from '../../atoms/ProductCard'
import { Invoice } from '../../../../types'
import { formatCurrency } from '../../../../utils/functions/format-currency.function'
import './InvoiceCard.scss'
import Badge, { BadgeColor } from '../../atoms/Badge'
import { calculateProfit } from '../../../../utils/functions/calculate.function'
import InvoiceLineSummary from '../../atoms/InvoiceLineSummary'

type InvoiceCardProps = {
  invoice: Invoice
}

const InvoiceCard: FC<InvoiceCardProps> = ({ invoice }) => {
  if (!invoice) return null

  return (
    <div className='invoice-card'>
      <div className='invoice-card__header'>
        <div className='invoice-card__header-main'>
          <h2 className='invoice-card__title'>Invoice #{invoice.id}</h2>
          <div className='invoice-card__status'>
            <Badge
              text={invoice.finalized ? 'Finalized' : 'Draft'}
              color={
                invoice.finalized ? BadgeColor.SUCCESS : BadgeColor.WARNING
              }
            />
            <Badge
              text={invoice.paid ? 'Paid' : 'Unpaid'}
              color={invoice.paid ? BadgeColor.SUCCESS : BadgeColor.DANGER}
            />
          </div>
        </div>

        <div className='invoice-card__dates'>
          <div className='invoice-card__date'>
            <span className='invoice-card__date-label'>Date:</span>
            <span className='invoice-card__date-value'>{invoice.date}</span>
          </div>
          <div className='invoice-card__date'>
            <span className='invoice-card__date-label'>Deadline:</span>
            <span className='invoice-card__date-value'>{invoice.deadline}</span>
          </div>
        </div>
      </div>

      <div className='invoice-card__section'>
        <h3 className='invoice-card__section-title'>Customer information</h3>
        {invoice.customer && <CustomerCard customer={invoice.customer} />}
      </div>

      {invoice.invoice_lines && invoice.invoice_lines.length > 0 && (
        <div className='invoice-card__section'>
          <h3 className='invoice-card__section-title'>
            Product / Service Details
          </h3>
          <div className='invoice-card__lines'>
            {invoice.invoice_lines.map((line) => (
              <div key={line.id} className='invoice-card__line'>
                <ProductCard product={line.product} />

                <InvoiceLineSummary
                  invoiceSummary={{
                    quantity: line.quantity,
                    unit: line.unit,
                    price: `$${formatCurrency(line.price)}`,
                    vat_rate: line.vat_rate,
                    tax: `$${formatCurrency(line.tax)}`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className='invoice-card__section invoice-card__section--footer'>
        <div className='invoice-card__totals'>
          <div className='invoice-card__total'>
            <span className='invoice-card__total-label'>Tax:</span>
            <span className='invoice-card__total-value'>
              ${formatCurrency(invoice.tax)}
            </span>
          </div>
          <div className='invoice-card__total'>
            <span className='invoice-card__total-label'>W/O Tax:</span>
            <span className='invoice-card__total-value'>
              ${formatCurrency(calculateProfit(invoice.total, invoice.tax))}
            </span>
          </div>
          <div className='invoice-card__total'>
            <span className='invoice-card__total-label'>Total:</span>
            <span className='invoice-card__total-value'>
              ${formatCurrency(invoice.total)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InvoiceCard
