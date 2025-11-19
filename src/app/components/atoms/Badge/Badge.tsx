import { FC } from 'react'
import classNames from 'classnames'
import './Badge.scss'
import { BadgeColor } from './badge.enum'

type BadgeProps = {
  text: string
  color?: BadgeColor
}

const Badge: FC<BadgeProps> = ({ text, color = BadgeColor.PRIMARY }) => {
  return <div className={classNames('badge', `badge_${color}`)}>{text}</div>
}

export default Badge
