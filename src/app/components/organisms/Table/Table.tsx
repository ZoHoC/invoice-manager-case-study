import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import classNames from 'classnames'
import { FC, Fragment } from 'react'
import './Table.scss'
import { DEFAULT_PAGE_SIZE_OPTIONS } from '../../../../utils/constants/pagination.constant'
import Pagination from '../../molecules/Pagination'
import Select from 'react-select'

export type TableProps<T = any> = {
  data: T[]
  columns: ColumnDef<T, any>[]
  recordsCount: number
  currentPageIndex: number
  pageSize: number
  onPageChange: (pageIndex: number) => void
  onPageSizeChange: (pageSize: number) => void
}

const Table: FC<TableProps> = ({
  data,
  recordsCount,
  columns,
  currentPageIndex,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) => {
  const tableInstance = useReactTable({
    data,
    columns,
    autoResetPageIndex: false,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    pageCount: Math.ceil(recordsCount / pageSize),
  })

  const renderHeaderContent = () => {
    return (
      <>
        {tableInstance.getHeaderGroups().map((headerGroup) => (
          <tr key={headerGroup.id} className={'table__row table__row_header'}>
            {headerGroup.headers.map((header) => (
              <th
                key={header.id}
                colSpan={header.colSpan}
                className={classNames('table__cell', 'table__cell_header')}
                onClick={
                  header.column.columnDef?.enableSorting
                    ? header.column.getToggleSortingHandler()
                    : undefined
                }
              >
                <div className='table__cell_header-content'>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </div>
              </th>
            ))}
          </tr>
        ))}
      </>
    )
  }

  return (
    <>
      <div className={'table'}>
        <div className='table__search-wrapper'>
          <div className='table__page-size-select'>
            Show:
            <Select
              className={'table__select'}
              options={DEFAULT_PAGE_SIZE_OPTIONS}
              value={DEFAULT_PAGE_SIZE_OPTIONS.find(
                (opt) => opt.value === pageSize
              )}
              onChange={(selected) => {
                if (selected) {
                  onPageSizeChange((selected as any).value)
                }
              }}
              isSearchable={false}
            />
            results
          </div>
        </div>

        <>
          <table className={classNames('table__table')}>
            <thead>{renderHeaderContent()}</thead>
            <tbody>
              {tableInstance.getRowModel().rows.map((row) => (
                <Fragment key={row.id}>
                  <tr className='table__row'>
                    {row.getAllCells().map((cell) => (
                      <td key={cell.id} className='table__cell'>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                </Fragment>
              ))}
            </tbody>
          </table>

          {recordsCount === 0 && (
            <div className='table__no-records-message'>
              There are no records found.
            </div>
          )}

          <div className='table__pagination'>
            {recordsCount > 0 && (
              <div className='table__records-count'>
                <p className='table__pagination-text'>
                  Showing {currentPageIndex * pageSize + 1} to{' '}
                  {recordsCount > currentPageIndex * pageSize + pageSize
                    ? currentPageIndex * pageSize + pageSize
                    : recordsCount}{' '}
                  of {recordsCount} Invoices
                </p>
              </div>
            )}

            <div className='table__pagination-wrapper'>
              <Pagination
                recordsCount={recordsCount}
                pageSize={pageSize}
                currentPageIndex={currentPageIndex}
                onQueryParamsChange={onPageChange}
              />
            </div>
          </div>
        </>
      </div>
    </>
  )
}

export default Table
