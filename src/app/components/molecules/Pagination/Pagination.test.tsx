import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Pagination from '../Pagination'

const mockOnQueryParamsChange = jest.fn()

const defaultProps = {
  onQueryParamsChange: mockOnQueryParamsChange,
  recordsCount: 50,
  pageSize: 10,
  currentPageIndex: 0,
}

describe('Pagination', () => {
  beforeEach(() => {
    mockOnQueryParamsChange.mockClear()
  })

  it('does not render when there is only one page', () => {
    const { container } = render(
      <Pagination {...defaultProps} recordsCount={5} />
    )
    expect(container.firstChild).toBeNull()
  })

  it('does not render when recordsCount is 0', () => {
    const { container } = render(
      <Pagination {...defaultProps} recordsCount={0} />
    )
    expect(container.firstChild).toBeNull()
  })

  it('renders pagination controls', () => {
    render(<Pagination {...defaultProps} />)

    expect(screen.getByText('Previous')).toBeInTheDocument()
    expect(screen.getByText('Next')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()
  })

  it('disables Previous button on first page', () => {
    render(<Pagination {...defaultProps} currentPageIndex={0} />)
    expect(screen.getByText('Previous')).toBeDisabled()
  })

  it('disables Next button on last page', () => {
    render(<Pagination {...defaultProps} currentPageIndex={4} />)
    expect(screen.getByText('Next')).toBeDisabled()
  })

  it('highlights current page', () => {
    render(<Pagination {...defaultProps} currentPageIndex={2} />)
    expect(screen.getByText('3')).toHaveClass('pagination__item_is-active')
  })

  it('calls onQueryParamsChange when page number is clicked', async () => {
    render(<Pagination {...defaultProps} currentPageIndex={0} />)

    await userEvent.click(screen.getByText('2'))
    expect(mockOnQueryParamsChange).toHaveBeenCalledWith(1)
  })

  it('calls onQueryParamsChange when Next is clicked', async () => {
    render(<Pagination {...defaultProps} currentPageIndex={0} />)

    await userEvent.click(screen.getByText('Next'))
    expect(mockOnQueryParamsChange).toHaveBeenCalledWith(1)
  })

  it('calls onQueryParamsChange when Previous is clicked', async () => {
    render(<Pagination {...defaultProps} currentPageIndex={2} />)

    await userEvent.click(screen.getByText('Previous'))
    expect(mockOnQueryParamsChange).toHaveBeenCalledWith(1)
  })

  it('shows ellipsis for many pages', () => {
    render(<Pagination {...defaultProps} recordsCount={100} />)
    expect(screen.getByText('...')).toBeInTheDocument()
  })

  it('updates display when currentPageIndex prop changes', () => {
    const { rerender } = render(
      <Pagination {...defaultProps} currentPageIndex={0} />
    )
    expect(screen.getByText('1')).toHaveClass('pagination__item_is-active')

    rerender(<Pagination {...defaultProps} currentPageIndex={2} />)
    expect(screen.getByText('3')).toHaveClass('pagination__item_is-active')
  })

  it('handles edge case with 2 pages', () => {
    render(<Pagination {...defaultProps} recordsCount={15} />)

    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.queryByText('3')).not.toBeInTheDocument()
    expect(screen.queryByText('...')).not.toBeInTheDocument()
  })

  it('handles page navigation correctly', async () => {
    render(<Pagination {...defaultProps} currentPageIndex={1} />)

    expect(screen.getByText('Previous')).not.toBeDisabled()
    expect(screen.getByText('Next')).not.toBeDisabled()

    expect(screen.getByText('2')).toHaveClass('pagination__item_is-active')
  })

  it('calls onQueryParamsChange with correct index when first page is clicked', async () => {
    render(<Pagination {...defaultProps} currentPageIndex={2} />)

    await userEvent.click(screen.getByText('1'))
    expect(mockOnQueryParamsChange).toHaveBeenCalledWith(0)
  })

  it('calls onQueryParamsChange with correct index when last page is clicked', async () => {
    render(<Pagination {...defaultProps} currentPageIndex={0} />)

    await userEvent.click(screen.getByText('5'))
    expect(mockOnQueryParamsChange).toHaveBeenCalledWith(4)
  })
})
