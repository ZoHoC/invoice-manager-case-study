import { FC, ReactNode } from 'react'
import classNames from 'classnames'
import './Button.scss'
import { ButtonColor, ButtonType, ButtonVariant } from './button.enum'

export type ButtonProps = {
  children?: ReactNode
  icon?: ReactNode
  color?: ButtonColor
  variant?: ButtonVariant
  type?: ButtonType
  isDisabled?: boolean
  onClick?: () => void
}

const Button: FC<ButtonProps> = ({
  children,
  icon,
  color = ButtonColor.PRIMARY,
  variant = ButtonVariant.FILLED,
  type = ButtonType.BUTTON,
  isDisabled,
  onClick,
}: ButtonProps) => {
  return (
    <button
      className={classNames(
        'button',
        `button_version_${color}`,
        `button_type_${variant}`
      )}
      onClick={onClick}
      disabled={isDisabled}
      type={type}
    >
      {icon && (
        <div
          className={classNames(
            'button__icon-container',
            `button__icon-container_${variant}`
          )}
        >
          {icon}
        </div>
      )}
      {children}
    </button>
  )
}

export default Button
