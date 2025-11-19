import './ProductCard.scss'
import { FC } from 'react'
import { Product } from '../../../../types'

type ProductCardProps = {
  product: Product | null
}

const ProductCard: FC<ProductCardProps> = ({ product }) => {
  if (!product) {
    return (
      <div className='product-card product-card__no-records'>
        <p className='product-card__text'>No product data available</p>
        <p className='product-card__text'>Select a product</p>
      </div>
    )
  }

  return (
    <div className='product-card'>
      <h2 className='product-card__name'>{product.label}</h2>

      <div className='product-card__info'>
        <span className='product-card__label'>Unit Price:</span>
        <span className='product-card__value'>
          {product.unit_price} $ {product.unit}
        </span>
      </div>

      <div className='product-card__info'>
        <span className='product-card__label'>Tax:</span>
        <span className='product-card__value'>
          {product.unit_tax} ${' '}
          <span className='product-card__label_danger'>
            ({product.vat_rate}%)
          </span>
        </span>
      </div>

      <div className='product-card__info'>
        <span className='product-card__label'>Price w/o Tax:</span>
        <span className='product-card__value'>
          {product.unit_price_without_tax} $
        </span>
      </div>
    </div>
  )
}

export default ProductCard
