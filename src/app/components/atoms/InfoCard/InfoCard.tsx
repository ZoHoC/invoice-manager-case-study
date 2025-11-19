import { FC, ReactNode } from 'react'
import './InfoCard.scss'
import { InfoCardColor } from './info-card.enum'
import classNames from 'classnames'

type InfoCardProps = {
  title: string
  children?: ReactNode
  color?: InfoCardColor
}

const InfoCard: FC<InfoCardProps> = ({
  title,
  children,
  color = InfoCardColor.DEFAULT,
}) => {
  return (
    <div className={classNames('info-card', `info-card_${color}`)}>
      <h2 className='info-card__title'>{title}</h2>
      <div className='info-card__content'>
        {children || <p className='info-card__text'>No extra information</p>}
      </div>
    </div>
  )
}

export default InfoCard
