import React, { FC } from 'react'
import {
  Controller,
  SubmitHandler,
  useFieldArray,
  useForm,
} from 'react-hook-form'
import * as yup from 'yup'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faSave, faTrash } from '@fortawesome/free-solid-svg-icons'
import { yupResolver } from '@hookform/resolvers/yup'
import './InvoiceForm.scss'
import CustomerAutocomplete from '../../molecules/CustomerAutocomplete'
import {
  Customer,
  Invoice,
  InvoiceCreatePayload,
  InvoiceUpdatePayload,
  Product,
} from '../../../../types'
import ProductAutocomplete from '../../molecules/ProductAutocomplete'
import { useApi } from '../../../../api'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  INVOICE_QUERY_KEY,
  INVOICES_QUERY_KEY,
} from '../../../../api/invoiceApi'
import CustomerCard from '../../atoms/CustomerCard'
import ProductCard from '../../atoms/ProductCard'
import Badge, { BadgeColor } from '../../atoms/Badge'
import Button, { ButtonColor, ButtonType } from '../../atoms/Button'
import classNames from 'classnames'
import InvoiceLineSummary from '../../atoms/InvoiceLineSummary'
import { calculateTotal } from '../../../../utils/functions/calculate.function'
import { formatCurrency } from '../../../../utils/functions/format-currency.function'
import InfoCard, { InfoCardColor } from '../../atoms/InfoCard'
import { showToast } from '../../../../utils/functions/show-toast.function'

type InvoiceLineForm = {
  product: Product | null
  quantity: number
}

type InvoiceFormValues = {
  invoice: {
    customer: Customer | null
    finalized: boolean
    paid: boolean
    date: Date | null
    deadline: Date | null
    invoice_lines_attributes: InvoiceLineForm[]
  }
}

const invoiceSchema = yup.object({
  invoice: yup.object({
    customer: yup
      .object({
        id: yup.number(),
        first_name: yup.string(),
        last_name: yup.string(),
        address: yup.string(),
        zip_code: yup.string(),
        city: yup.string(),
        country: yup.string(),
        country_code: yup.string(),
      })
      .required('Customer is required'),
    date: yup.date().required('Invoice date is required'),
    deadline: yup
      .date()
      .min(yup.ref('date'), 'Deadline cannot be before invoice date')
      .required('Deadline is required'),
    finalized: yup.boolean().required(),
    paid: yup.boolean().required(),
    invoice_lines_attributes: yup
      .array()
      .of(
        yup.object({
          product: yup
            .object({
              id: yup.number(),
              label: yup.string(),
              vat_rate: yup.mixed(),
              unit: yup.mixed(),
              unit_price: yup.string(),
              unit_price_without_tax: yup.string(),
              unit_tax: yup.string(),
            })
            .required('Product is required'),
          quantity: yup
            .number()
            .typeError('Quantity must be at least 1')
            .min(1, 'Quantity must be at least 1')
            .required('Quantity is required'),
        })
      )
      .min(1, 'At least one invoice line is required')
      .required(),
  }),
})

type InvoiceFormProps = {
  data?: Invoice
}

const InvoiceForm: FC<InvoiceFormProps> = ({ data }) => {
  const api = useApi()
  const queryClient = useQueryClient()

  const editInvoiceMutation = useMutation({
    mutationFn: async (payload: InvoiceUpdatePayload) => {
      return api.putInvoice({ id: payload?.invoice?.id! }, payload)
    },
    onSuccess: (_, data) => {
      queryClient.invalidateQueries({ queryKey: [INVOICES_QUERY_KEY] })
      queryClient.invalidateQueries({
        queryKey: [INVOICE_QUERY_KEY, String(data?.invoice?.id)],
      })
      reset({}, { keepValues: true })

      showToast('Invoice updated successfully!', 'success')
    },
    onError: () => {
      showToast('Failed to update invoice', 'error')
    },
  })

  const createInvoiceMutation = useMutation({
    mutationFn: async (payload: InvoiceCreatePayload) => {
      return api.postInvoices({}, payload)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [INVOICES_QUERY_KEY] })
      showToast('Invoice created successfully!', 'success')
      reset()
    },
    onError: () => {
      showToast('Failed to create invoice', 'error')
    },
  })

  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isDirty },
    watch,
    reset,
  } = useForm<InvoiceFormValues>({
    defaultValues: {
      invoice: {
        customer: data?.customer ?? null,
        finalized: data?.finalized ?? false,
        paid: data?.paid ?? false,
        date: data?.date ? new Date(data?.date) : new Date(),
        deadline: data?.deadline ? new Date(data?.deadline) : null,
        invoice_lines_attributes: data?.invoice_lines ?? [
          { product: null, quantity: 1 },
        ],
      },
    },
    resolver: yupResolver(invoiceSchema),
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'invoice.invoice_lines_attributes',
  })

  const watchedValues = watch()

  const onSubmit: SubmitHandler<InvoiceFormValues> = (values) => {
    if (data?.id) {
      const payload: InvoiceUpdatePayload = {
        invoice: {
          id: data.id,
          customer_id: values.invoice.customer!.id,
          finalized: values.invoice.finalized,
          paid: values.invoice.paid,
          date: values.invoice.date?.toISOString().split('T')[0] ?? null,
          deadline:
            values.invoice.deadline?.toISOString().split('T')[0] ?? null,
          invoice_lines_attributes: [
            // Update existing lines
            ...values.invoice.invoice_lines_attributes.map((line) => {
              const originalLine = data.invoice_lines.find(
                (original) => original.product.id === line.product?.id
              )

              if (originalLine) {
                return {
                  id: originalLine.id,
                  product_id: line.product?.id,
                  quantity: line.quantity,
                  _destroy: false,
                }
              } else {
                // Add new line
                return {
                  product_id: line.product?.id,
                  quantity: line.quantity,
                }
              }
            }),
            // Remove deleted lines
            ...data.invoice_lines
              .filter(
                (originalLine) =>
                  !values.invoice.invoice_lines_attributes.some(
                    (line) => line.product?.id === originalLine.product.id
                  )
              )
              .map((removedLine) => ({
                id: removedLine.id,
                _destroy: true,
              })),
          ],
        },
      }

      editInvoiceMutation.mutate(payload)
      return
    }

    const payload: InvoiceCreatePayload = {
      invoice: {
        customer_id: values.invoice.customer!.id,
        finalized: values.invoice.finalized,
        paid: values.invoice.paid,
        date: values.invoice.date?.toISOString().split('T')[0] ?? null,
        deadline: values.invoice.deadline?.toISOString().split('T')[0] ?? null,
        invoice_lines_attributes: values.invoice.invoice_lines_attributes.map(
          (line) => ({
            product_id: line.product!.id,
            quantity: line.quantity,
          })
        ),
      },
    }

    createInvoiceMutation.mutate(payload)
  }

  const invoiceLines = watchedValues.invoice.invoice_lines_attributes

  const totalWithoutTax = invoiceLines.reduce((acc, line) => {
    const unitPrice = parseFloat(line.product?.unit_price_without_tax ?? '0')
    const quantity = line.quantity ?? 0
    return acc + unitPrice * quantity
  }, 0)

  const totalTax = invoiceLines.reduce((acc, line) => {
    const unitTax = parseFloat(line.product?.unit_tax ?? '0')
    const quantity = line.quantity ?? 0
    return acc + unitTax * quantity
  }, 0)

  const totalWithTax = totalWithoutTax + totalTax

  const { finalized, paid } = watchedValues.invoice

  const renderInfoText = () => {
    if (data) {
      if (data.finalized) {
        if (paid)
          return 'This invoice has been finalized and fully paid. No further action is needed.'
        return 'This invoice has been finalized. You can only update its payment status.'
      }

      if (finalized) {
        return 'Once this invoice is finalized, you won’t be able to change its content except for payment status.'
      }

      return 'This invoice is still a draft. Once finalized, you won’t be able to change its content except for payment status.'
    }

    if (finalized) {
      return 'Once this invoice is finalized, you won’t be able to change its content except for payment status.'
    }

    return 'This invoice is a draft. Once finalized, you won’t be able to change its content except for payment status.'
  }

  const renderColor = () => {
    if (data) {
      if (data.finalized && paid) return InfoCardColor.SUCCESS
      if (data.finalized && !paid) return InfoCardColor.DANGER
      if (!data.finalized && finalized) return InfoCardColor.DANGER
      return InfoCardColor.WARNING
    }

    if (finalized) return InfoCardColor.DANGER
    return InfoCardColor.DEFAULT
  }

  return (
    <div className={'invoice-form'}>
      <form className='invoice-form__form' onSubmit={handleSubmit(onSubmit)}>
        <div className='invoice-form__header'>
          <div className='invoice-form__status'>
            <Badge
              text={watchedValues.invoice.finalized ? 'Finalized' : 'Draft'}
              color={
                watchedValues.invoice.finalized
                  ? BadgeColor.SUCCESS
                  : BadgeColor.WARNING
              }
            />
            <Badge
              text={watchedValues.invoice.paid ? 'Paid' : 'Unpaid'}
              color={
                watchedValues.invoice.paid
                  ? BadgeColor.SUCCESS
                  : BadgeColor.DANGER
              }
            />
          </div>
          <div className='invoice-form__wrapper'>
            <div className='invoice-form__dates'>
              <div className='invoice-form__date-group'>
                <label
                  className='invoice-form__date-label'
                  htmlFor='invoice_date'
                >
                  Invoice date:
                </label>
                <Controller
                  name='invoice.date'
                  control={control}
                  render={({ field }) => (
                    <DatePicker
                      className='invoice-form__date-input'
                      selected={field.value}
                      onChange={(date) => field.onChange(date)}
                      id='invoice_date'
                      autoComplete={'off'}
                      disabled={data?.finalized}
                    />
                  )}
                />
                {errors.invoice?.date && (
                  <p className='invoice-form__error'>
                    {errors.invoice.date.message}
                  </p>
                )}
              </div>

              <div className='invoice-form__date-group'>
                <label
                  className='invoice-form__date-label'
                  htmlFor='deadline_date'
                >
                  Invoice deadline:
                </label>
                <Controller
                  name='invoice.deadline'
                  control={control}
                  render={({ field }) => (
                    <DatePicker
                      className='invoice-form__date-input'
                      selected={field.value}
                      onChange={(date) => field.onChange(date)}
                      id='deadline_date'
                      autoComplete={'off'}
                      disabled={data?.finalized}
                    />
                  )}
                />
                {errors.invoice?.deadline && (
                  <p className='invoice-form__error'>
                    {errors.invoice.deadline.message}
                  </p>
                )}
              </div>
            </div>

            <div className='invoice-form__checkboxes'>
              <label className='invoice-form__checkbox'>
                <input
                  type='checkbox'
                  {...register('invoice.finalized')}
                  disabled={data?.finalized}
                />
                <span className='invoice-form__checkbox-label'>Finalized</span>
              </label>
              <label className='invoice-form__checkbox'>
                <input type='checkbox' {...register('invoice.paid')} />
                <span className='invoice-form__checkbox-label'>Paid</span>
              </label>
            </div>
          </div>
        </div>

        <div className='invoice-form__section'>
          <h2 className='invoice-form__section-title'>Select a Customer</h2>
          <div className='invoice-form__customer'>
            <div className='invoice-form__customer-input'>
              <Controller
                name='invoice.customer'
                control={control}
                render={({ field }) => (
                  <CustomerAutocomplete
                    value={field.value}
                    onChange={(customer) => field.onChange(customer ?? null)}
                    isDisabled={data?.finalized}
                  />
                )}
              />
              {errors.invoice?.customer && (
                <p className='invoice-form__error'>
                  {errors.invoice.customer.message}
                </p>
              )}
            </div>

            <h2 className='invoice-form__section-title'>
              Customer Information
            </h2>
            <CustomerCard customer={watchedValues.invoice.customer} />
          </div>
        </div>

        <div className='invoice-form__section'>
          <div className='invoice-form__section-header'>
            <h2 className='invoice-form__section-title'>
              Choose Products & Specify Quantities
            </h2>
            <Button
              icon={<FontAwesomeIcon icon={faPlus} />}
              onClick={() => append({ product: null, quantity: 1 })}
              isDisabled={data?.finalized}
            >
              Add Product
            </Button>
          </div>

          <div className={classNames('invoice-form__lines')}>
            {fields.map((item, index) => (
              <div key={item.id} className='invoice-form__line'>
                <div className='invoice-form__line-product'>
                  <label
                    htmlFor={`product-${index}`}
                    className='invoice-form__label'
                  >
                    Product
                  </label>
                  <div>
                    <Controller
                      name={
                        `invoice.invoice_lines_attributes.${index}.product` as const
                      }
                      control={control}
                      render={({ field }) => (
                        <ProductAutocomplete
                          value={field.value ?? null}
                          onChange={(product) =>
                            field.onChange(product ?? null)
                          }
                          isDisabled={data?.finalized}
                        />
                      )}
                    />
                    {errors.invoice?.invoice_lines_attributes?.[index]
                      ?.product && (
                      <p className='invoice-form__error'>
                        {
                          errors.invoice.invoice_lines_attributes[index]
                            ?.product?.message
                        }
                      </p>
                    )}
                  </div>

                  <ProductCard
                    product={
                      watchedValues.invoice.invoice_lines_attributes[index]
                        .product
                    }
                  />
                </div>

                <div className='invoice-form__line-product'>
                  <label
                    htmlFor={`quantity-${index}`}
                    className='invoice-form__label'
                  >
                    Quantity:
                  </label>
                  <div className={'invoice-form__input-delete'}>
                    <div>
                      <input
                        type='number'
                        min='1'
                        id={`quantity-${index}`}
                        className='invoice-form__line-input'
                        {...register(
                          `invoice.invoice_lines_attributes.${index}.quantity` as const,
                          {
                            valueAsNumber: true,
                          }
                        )}
                        disabled={data?.finalized}
                      />
                      {errors.invoice?.invoice_lines_attributes?.[index]
                        ?.quantity && (
                        <p className='invoice-form__error'>
                          {
                            errors.invoice.invoice_lines_attributes[index]
                              ?.quantity?.message
                          }
                        </p>
                      )}
                    </div>
                    <Button
                      icon={<FontAwesomeIcon icon={faTrash} />}
                      color={ButtonColor.DANGER}
                      onClick={() => remove(index)}
                      isDisabled={fields.length === 1 || data?.finalized}
                    />
                  </div>
                  <div className='invoice-form__product-card'>
                    <InvoiceLineSummary
                      invoiceSummary={{
                        quantity:
                          watchedValues.invoice.invoice_lines_attributes?.[
                            index
                          ]?.quantity ?? 0,
                        unit: watchedValues.invoice.invoice_lines_attributes?.[
                          index
                        ]?.product?.unit,
                        price: `$${calculateTotal(
                          watchedValues.invoice.invoice_lines_attributes?.[
                            index
                          ]?.product?.unit_price,
                          watchedValues.invoice.invoice_lines_attributes?.[
                            index
                          ]?.quantity
                        )}`,
                        vat_rate:
                          watchedValues.invoice.invoice_lines_attributes?.[
                            index
                          ]?.product?.vat_rate,
                        tax: `$${calculateTotal(
                          watchedValues.invoice.invoice_lines_attributes?.[
                            index
                          ]?.product?.unit_tax,
                          watchedValues.invoice.invoice_lines_attributes?.[
                            index
                          ]?.quantity
                        )}`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className='invoice-form__section invoice-form__section--footer'>
          <div className='invoice-form__totals'>
            <div className='invoice-form__total'>
              <span className='invoice-form__total-label'>Tax:</span>
              <span className='invoice-form__total-value'>
                ${formatCurrency(totalTax)}
              </span>
            </div>
            <div className='invoice-form__total'>
              <span className='invoice-form__total-label'>W/O Tax:</span>
              <span className='invoice-form__total-value'>
                ${formatCurrency(totalWithoutTax)}
              </span>
            </div>
            <div className='invoice-form__total'>
              <span className='invoice-form__total-label'>Total:</span>
              <span className='invoice-form__total-value'>
                ${formatCurrency(totalWithTax)}
              </span>
            </div>
          </div>
          <Button
            icon={<FontAwesomeIcon icon={faSave} />}
            type={ButtonType.SUBMIT}
          >
            Save Invoice
          </Button>
        </div>
      </form>
      <div className='invoice-form__info'>
        <InfoCard title={'Additional Information'} color={renderColor()}>
          {renderInfoText()}
        </InfoCard>

        <InfoCard
          title='Notice'
          color={isDirty ? InfoCardColor.DANGER : InfoCardColor.DEFAULT}
        >
          {isDirty
            ? 'There has been a change. Don’t forget to save the invoice.'
            : 'No changes have been made.'}
        </InfoCard>
      </div>
    </div>
  )
}

export default InvoiceForm
