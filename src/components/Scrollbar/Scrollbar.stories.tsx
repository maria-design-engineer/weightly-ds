import type { Meta, StoryObj } from '@storybook/react-vite'
import { Scrollbar } from './Scrollbar'

const meta = { title: 'Components/Scrollbar', component: Scrollbar } satisfies Meta<typeof Scrollbar>
export default meta
type Story = StoryObj<typeof meta>

export const Vertical: Story = {
  render: () => (
    <Scrollbar style={{ width: 280, height: 140 }} viewportProps={{ 'aria-label': 'Упражнения' }}>
      {Array.from({ length: 24 }, (_, index) => <p key={index}>Упражнение {index + 1}</p>)}
    </Scrollbar>
  ),
}

export const Horizontal: Story = {
  render: () => (
    <Scrollbar axis="horizontal" style={{ width: 280 }} viewportProps={{ 'aria-label': 'Дни плана' }}>
      <div style={{ display: 'flex', width: 'max-content', gap: 16 }}>
        {Array.from({ length: 10 }, (_, index) => <p key={index}>День {index + 1}</p>)}
      </div>
    </Scrollbar>
  ),
}
