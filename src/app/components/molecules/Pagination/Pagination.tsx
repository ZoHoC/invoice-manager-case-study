import classNames from 'classnames'
import { FC } from 'react'
import {
  DEFAULT_PAGE_INDEX,
  DEFAULT_PAGE_SIZE,
} from '../../../../utils/constants/pagination.constant'
import './Pagination.scss'

export type PaginationProps = {
  pageSize?: number
  currentPageIndex?: number
  recordsCount?: number
  onQueryParamsChange: (pageIndex: number) => void
}

const Pagination: FC<PaginationProps> = ({
  pageSize = DEFAULT_PAGE_SIZE,
  currentPageIndex = DEFAULT_PAGE_INDEX,
  recordsCount = 0,
  onQueryParamsChange,
}: PaginationProps) => {
  const shownPaginationButtonsCount = 5
  const totalPages = Math.ceil(recordsCount / pageSize)

  const getPaginationButtons = () => {
    if (totalPages <= 2) {
      return []
    }

    if (totalPages <= 5)
      return Array.from({ length: totalPages - 2 }, (_, i) => i + 1)

    if (currentPageIndex < shownPaginationButtonsCount / 2) {
      return Array.from(
        { length: Math.min(shownPaginationButtonsCount, totalPages - 2) },
        (_, i) => i + 1
      )
    }

    if (
      currentPageIndex >=
      totalPages - Math.ceil(shownPaginationButtonsCount / 2)
    ) {
      return Array.from(
        { length: Math.min(shownPaginationButtonsCount, totalPages - 2) },
        (_, i) =>
          totalPages -
          Math.min(shownPaginationButtonsCount, totalPages - 2) +
          i -
          1
      )
    }

    const startPage = Math.max(
      1,
      currentPageIndex - Math.floor(shownPaginationButtonsCount / 2)
    )
    return Array.from(
      { length: Math.min(shownPaginationButtonsCount, totalPages - 2) },
      (_, i) => startPage + i
    )
  }

  const renderPaginationItem = (buttonIndex: number) => {
    return (
      <button
        key={buttonIndex}
        className={classNames('pagination__item', {
          'pagination__item_is-active': currentPageIndex === buttonIndex,
        })}
        onClick={() => onQueryParamsChange(buttonIndex)}
      >
        {buttonIndex + 1}
      </button>
    )
  }

  if (totalPages <= 1) {
    return null
  }

  return (
    <div className='pagination'>
      <button
        className={classNames('pagination__item')}
        onClick={() => onQueryParamsChange(currentPageIndex - 1)}
        disabled={currentPageIndex <= 0}
      >
        Previous
      </button>

      {renderPaginationItem(0)}

      {currentPageIndex > Math.ceil(shownPaginationButtonsCount / 2) &&
        totalPages > 5 && <span className='pagination__ellipsis'>...</span>}

      {getPaginationButtons().map((buttonIndex) =>
        renderPaginationItem(buttonIndex)
      )}

      {currentPageIndex <
        totalPages - Math.ceil(shownPaginationButtonsCount / 2) - 1 &&
        totalPages > 5 && <span className='pagination__ellipsis'>...</span>}

      {totalPages > 1 && renderPaginationItem(totalPages - 1)}

      <button
        className={classNames('pagination__item')}
        onClick={() => onQueryParamsChange(currentPageIndex + 1)}
        disabled={currentPageIndex >= totalPages - 1}
      >
        Next
      </button>
    </div>
  )
}

export default Pagination
