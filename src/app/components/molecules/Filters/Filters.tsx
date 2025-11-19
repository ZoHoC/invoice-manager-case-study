import React, { FC } from 'react'
import Select from 'react-select'
import './Filters.scss'
import Button, { ButtonColor, ButtonVariant } from '../../atoms/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFilter, faPlus, faTrash } from '@fortawesome/free-solid-svg-icons'
import {
  fieldOperators,
  Operator,
  operators,
} from '../../../../utils/constants/filter-operators.constant'
import DatePicker from 'react-datepicker'

export type Filter = {
  field: string
  operator: string
  value: string
}

type SelectOption = {
  label: string
  value: string
}

const fields = [
  { label: 'Invoice ID', value: 'id', type: 'number' },
  { label: 'Customer ID', value: 'customer_id', type: 'number' },
  { label: 'Customer Name', value: 'customer.first_name', type: 'text' },
  { label: 'Customer Surname', value: 'customer.last_name', type: 'text' },
  {
    label: 'Finalized',
    value: 'finalized',
    type: 'select',
    options: [
      { label: 'Yes', value: 'true' },
      { label: 'No', value: 'false' },
    ],
  },
  {
    label: 'Paid',
    value: 'paid',
    type: 'select',
    options: [
      { label: 'Yes', value: 'true' },
      { label: 'No', value: 'false' },
    ],
  },
  { label: 'Date', value: 'date', type: 'date' },
  { label: 'Deadline', value: 'deadline', type: 'date' },
  { label: 'Total', value: 'total', type: 'number' },
  { label: 'Tax', value: 'tax', type: 'number' },
]

const fieldOptions: SelectOption[] = fields.map((field) => ({
  label: field.label,
  value: field.value,
}))

type FiltersProps = {
  filters: Filter[]
  onFiltersChange: (filters: Filter[]) => void
}

const Filters: FC<FiltersProps> = ({ filters, onFiltersChange }) => {
  const updateFilter = (index: number, key: keyof Filter, newValue: string) => {
    const updated = [...filters]
    updated[index][key] = newValue as any

    if (key === 'field') {
      updated[index].operator = ''
      updated[index].value = ''
    }

    onFiltersChange(updated)
  }

  const addFilter = () => {
    const newFilters = [...filters, { field: '', operator: '', value: '' }]
    onFiltersChange(newFilters)
  }

  const clearAllFilters = () => {
    onFiltersChange([])
  }

  const removeFilter = (index: number) => {
    const newFilters = filters.filter((_, i) => i !== index)
    onFiltersChange(newFilters)
  }

  const getFieldMeta = (fieldValue: string) =>
    fields.find((f) => f.value === fieldValue)

  return (
    <div className='filters'>
      <div className='filters__header'>
        <div className={'filters__header-wrapper'}>
          <FontAwesomeIcon icon={faFilter} />
          <h2 className='filters__title'>Filters</h2>
        </div>
        <div className={'filters__header-wrapper'}>
          <Button icon={<FontAwesomeIcon icon={faPlus} />} onClick={addFilter}>
            Add Filter
          </Button>
          <Button
            variant={ButtonVariant.OUTLINE}
            color={ButtonColor.DANGER}
            onClick={clearAllFilters}
            isDisabled={filters.length === 0}
          >
            Clear All
          </Button>
        </div>
      </div>

      {filters.length === 0 ? (
        <div className='filters__empty'>
          <p className='filters__empty-text'>
            No filters applied. Click "Add Filter" to start filtering your
            invoices.
          </p>
        </div>
      ) : (
        <div className='filters__list'>
          {filters.map((filter, i) => {
            const fieldMeta = getFieldMeta(filter.field)
            const isValueDisabled = !filter.field || !filter.operator
            const allowedOperators: Operator[] = fieldMeta
              ? fieldOperators[fieldMeta.type]
              : (Object.keys(operators) as Operator[])

            const operatorOptions: SelectOption[] = allowedOperators.map(
              (op) => ({
                label: operators[op],
                value: op,
              })
            )

            return (
              <div key={i} className='filters__item'>
                <div className='filters__controls'>
                  <div className='filters__control'>
                    <label className='filters__label'>Field</label>
                    <Select
                      value={
                        fieldOptions.find(
                          (option) => option.value === filter.field
                        ) || null
                      }
                      onChange={(selectedOption) =>
                        updateFilter(i, 'field', selectedOption?.value || '')
                      }
                      options={fieldOptions}
                      placeholder='Choose a field...'
                      className='filters__select'
                      isClearable
                    />
                  </div>

                  <div className='filters__control'>
                    <label className='filters__label'>Operator</label>
                    <Select
                      value={
                        operatorOptions.find(
                          (option) => option.value === filter.operator
                        ) || null
                      }
                      onChange={(selectedOption) =>
                        updateFilter(i, 'operator', selectedOption?.value || '')
                      }
                      options={operatorOptions}
                      placeholder='Choose operator...'
                      className='filters__select'
                      isDisabled={!filter.field}
                      isClearable
                    />
                  </div>

                  <div className='filters__control filters__control--value'>
                    <label className='filters__label'>Value</label>

                    {fieldMeta?.type === 'number' && (
                      <input
                        type='number'
                        placeholder='Enter number'
                        value={filter.value}
                        disabled={isValueDisabled}
                        onChange={(e) =>
                          updateFilter(i, 'value', e.target.value)
                        }
                        className='filters__input'
                      />
                    )}

                    {fieldMeta?.type === 'date' && (
                      <DatePicker
                        selected={filter.value ? new Date(filter.value) : null}
                        onChange={(date: Date | null) =>
                          updateFilter(
                            i,
                            'value',
                            date ? date.toISOString().split('T')[0] : ''
                          )
                        }
                        disabled={isValueDisabled}
                        placeholderText='Select date'
                        className='filters__input'
                        dateFormat='yyyy-MM-dd'
                      />
                    )}

                    {fieldMeta?.type === 'select' && fieldMeta.options && (
                      <Select
                        value={
                          fieldMeta.options.find(
                            (option) => option.value === filter.value
                          ) || null
                        }
                        onChange={(selectedOption) =>
                          updateFilter(i, 'value', selectedOption?.value || '')
                        }
                        options={fieldMeta.options}
                        placeholder='Choose...'
                        className='filters__select'
                        isDisabled={isValueDisabled}
                        isClearable
                      />
                    )}

                    {(!fieldMeta || fieldMeta.type === 'text') && (
                      <input
                        type='text'
                        placeholder='Enter value'
                        value={filter.value}
                        disabled={isValueDisabled}
                        onChange={(e) =>
                          updateFilter(i, 'value', e.target.value)
                        }
                        className='filters__input'
                      />
                    )}
                  </div>

                  <Button
                    color={ButtonColor.DANGER}
                    onClick={() => removeFilter(i)}
                    icon={<FontAwesomeIcon icon={faTrash} />}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default Filters
