import { OperationMethods } from 'api/gen/client'
import { Awaited } from './helpers'

export type Invoice = Awaited<
  ReturnType<OperationMethods['getInvoices']>
>['data']['invoices'][0]

export type InvoiceLine = Awaited<
  ReturnType<OperationMethods['getInvoices']>
>['data']['invoices'][0]['invoice_lines'][0]

export type Product = Awaited<
  ReturnType<OperationMethods['getSearchProducts']>
>['data']['products'][0]

export type Customer = Awaited<
  ReturnType<OperationMethods['getSearchCustomers']>
>['data']['customers'][0]

export type InvoiceUpdatePayload = Parameters<OperationMethods['putInvoice']>[1]

export type InvoiceCreatePayload = Parameters<
  OperationMethods['postInvoices']
>['1']

export type GetInvoicesQueryParams = Extract<
  Parameters<OperationMethods['getInvoices']>[0],
  object
>

export type GetCustomerQueryParams = Extract<
  Parameters<OperationMethods['getSearchCustomers']>[0],
  object
>

export type GetProductQueryParams = Extract<
  Parameters<OperationMethods['getSearchProducts']>[0],
  object
>
