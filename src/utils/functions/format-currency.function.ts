import numeral from 'numeral'

export const formatCurrency = (amount: string | number | null) => {
  if (!amount) return '0.00'
  return numeral(amount).format('0,0.00')
}
