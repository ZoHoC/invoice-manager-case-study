import { FC } from 'react'
import classNames from 'classnames'
import { Toast } from 'react-hot-toast'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck, faTimes } from '@fortawesome/free-solid-svg-icons'
import './ToastCard.scss'

type ToastCardProps = {
  t: Toast
  title: string
  type: 'success' | 'error'
}

const ToastCard: FC<ToastCardProps> = ({ t, title, type }) => {
  const icon = () => {
    return type === 'success' ? faCircleCheck : faTimes
  }

  const animationStyle = () => {
    if (!t) return 'unknown'
    return t.visible ? 'enter' : 'leave'
  }

  return (
    <div
      className={classNames(
        'toast-card',
        `toast-card_${type}`,
        `toast-card_${animationStyle()}`
      )}
    >
      <FontAwesomeIcon icon={icon()} className={'toast-card__icon'} />
      <p className={'toast-card__title'}>{title}</p>
    </div>
  )
}

export default ToastCard
