import numeral from 'numeral'

export const calculateTotal = (
  unitPrice: number | string | undefined | null,
  quantity: number | undefined | null
): string => {
  if (unitPrice == null || quantity == null) return '0.00'

  const price = Number(unitPrice)
  if (isNaN(price)) return '0.00'

  const total = Math.round(price * quantity * 100) / 100

  return numeral(total).format('0,0.00')
}

export const calculateProfit = (
  total: string | null,
  tax: string | null
): string => {
  const totalNum = numeral(total || '0').value() || 0
  const taxNum = numeral(tax || '0').value() || 0

  const profit = totalNum - taxNum
  return profit.toString()
}
