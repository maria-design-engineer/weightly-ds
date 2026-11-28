import { useRef, useState } from 'react'
import { Popover } from '@base-ui/react/popover'
import { Calendar as CalendarIcon } from '@gravity-ui/icons'

import { Calendar } from '../Calendar/Calendar'
import { Icon } from '../Icon/Icon'
import { TextInput, type TextInputProps } from '../TextInput/TextInput'
import { datePickerIso, formatDate } from './format'
import './DatePicker.css'

export type DatePickerProps = Pick<TextInputProps, 'size' | 'view' | 'disabled' | 'errorMessage' | 'errorPlacement' | 'ariaLabel' | 'placeholder'> & {
  value: string
  onValueChange: (value: string) => void
  today: string
  calendarLabel: string
  previousMonthLabel: string
  nextMonthLabel: string
}

export function DatePicker({ value, onValueChange, today, calendarLabel, previousMonthLabel, nextMonthLabel, size = 'm', ...inputProps }: DatePickerProps) {
  const [open, setOpen] = useState(false)
  const field = useRef<HTMLDivElement>(null)
  return (
    <Popover.Root open={open && !inputProps.disabled} onOpenChange={setOpen}>
      <div ref={field}>
        <TextInput
          {...inputProps}
          size={size}
          value={value}
          inputMode="numeric"
          onValueChange={(next) => onValueChange(formatDate(next))}
          icon2={
            <Popover.Trigger className="w-date-picker__trigger" aria-label={calendarLabel} disabled={inputProps.disabled}>
              <Icon data={CalendarIcon} size={size === 's' || size === 'm' ? 12 : 16} />
            </Popover.Trigger>
          }
        />
      </div>
      <Popover.Portal>
        <Popover.Positioner className="w-date-picker__positioner" side="bottom" align="start" sideOffset={4}
          anchor={() => field.current?.querySelector('.w-text-input__box') ?? null}>
          <Popover.Popup aria-label={calendarLabel}>
            <Calendar value={datePickerIso(value)} today={today}
              previousMonthLabel={previousMonthLabel} nextMonthLabel={nextMonthLabel}
              onSelect={(date) => { onValueChange(formatDate(date)); setOpen(false) }} />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
