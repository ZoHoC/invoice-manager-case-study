import { FC, ReactNode } from 'react'
import './PageTemplate.scss'

type PageTemplateProps = {
  title: string
  subtitle: string
  component?: ReactNode
  children?: ReactNode
}

const PageTemplate: FC<PageTemplateProps> = ({
  title,
  subtitle,
  component,
  children,
}) => {
  return (
    <div className='page-template'>
      <header className='page-template__header'>
        <div className='page-template__wrapper'>
          <h1 className='page-template__title'>{title}</h1>
          <p className='page-template__subtitle'>{subtitle}</p>
        </div>
        <div className='page-template__component-wrapper'>{component}</div>
      </header>
      {children}
    </div>
  )
}

export default PageTemplate
