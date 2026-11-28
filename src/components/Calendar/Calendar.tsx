import { useState } from 'react'
import { ChevronLeft, ChevronRight } from '@gravity-ui/icons'

import { Button } from '../Button/Button'
import { Icon } from '../Icon/Icon'
import './Calendar.css'

export type CalendarProps = {
  value?: string
  today: string
  onSelect: (date: string) => void
  previousMonthLabel: string
  nextMonthLabel: string
}

const monthLabel = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const dayLabel = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long', timeZone: 'UTC' })
const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

function dateOf(iso: string) {
  return new Date(iso + 'T00:00:00Z')
}

function moveMonth(date: Date, delta: number) {
  const next = new Date(date)
  next.setUTCDate(1)
  next.setUTCMonth(next.getUTCMonth() + delta)
  return next
}

export function Calendar({ value, today, onSelect, previousMonthLabel, nextMonthLabel }: CalendarProps) {
  const [month, setMonth] = useState(() => moveMonth(dateOf(value || today), 0))
  const nextMonth = moveMonth(month, 1)
  const firstWeekday = (month.getUTCDay() + 6) % 7
  const days = Array.from({ length: 42 }, (_, index) => {
    const day = new Date(month)
    day.setUTCDate(1 - firstWeekday + index)
    return day
  })
  const title = monthLabel.format(month).replace(/\s*г\.$/, '')
  return (
    <div className="w-calendar">
      <div className="w-calendar__header">
        <div aria-live="polite">{title[0].toUpperCase() + title.slice(1)}</div>
        <Button size="m" view="flat-secondary" ariaLabel={previousMonthLabel}
          disabled={month.getUTCFullYear() === 1 && month.getUTCMonth() === 0}
          startIcon={<Icon data={ChevronLeft} size={16} />} onClick={() => setMonth(moveMonth(month, -1))} />
        <Button size="m" view="flat-secondary" ariaLabel={nextMonthLabel}
          disabled={month.getUTCFullYear() === 9999 && month.getUTCMonth() === 11}
          startIcon={<Icon data={ChevronRight} size={16} />} onClick={() => setMonth(nextMonth)} />
      </div>
      <div className="w-calendar__days">
        {weekdays.map((day) => <span key={day} className="w-calendar__weekday">{day}</span>)}
        {days.map((day) => {
          const iso = day.toISOString().split('T')[0]
          return (
            <button key={iso} type="button" className="w-calendar__day"
              aria-label={dayLabel.format(day)} aria-pressed={iso === value}
              aria-current={iso === today ? 'date' : undefined}
              data-outside={day.getUTCMonth() !== month.getUTCMonth() || undefined}
              disabled={day.getUTCFullYear() < 1 || day.getUTCFullYear() > 9999}
              onClick={() => onSelect(iso)}>
              {day.getUTCDate()}
            </button>
          )
        })}
      </div>
    </div>
  )
}
