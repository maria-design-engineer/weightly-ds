import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { Field } from '../Field/Field'
import { DatePicker } from './DatePicker'

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  args: {
    value: '',
    size: 'm',
    onValueChange: () => undefined,
    today: '2026-11-28',
    calendarLabel: 'Выбрать дату',
    previousMonthLabel: 'Предыдущий месяц',
    nextMonthLabel: 'Следующий месяц',
    placeholder: 'ДД.ММ.ГГГГ',
  },
} satisfies Meta<typeof DatePicker>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: function Example(args) {
    const [value, setValue] = useState(args.value)
    return <Field label="Дата"><DatePicker {...args} value={value} onValueChange={setValue} /></Field>
  },
}

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'grid', gap: 8 }}>
      {(['s', 'm', 'l', 'xl'] as const).map((size) => (
        <Field key={size} label={size.toUpperCase()}>
          <DatePicker {...args} size={size} />
        </Field>
      ))}
    </div>
  ),
}
