import type { Meta, StoryObj } from '@storybook/react-vite'
import { File } from '@gravity-ui/icons'

import { Button } from '../Button/Button'
import { Icon } from '../Icon/Icon'
import { Tooltip } from './Tooltip'

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: { layout: 'centered' },
  args: {
    content: 'Добавление в шаблон',
    children: <Button ariaLabel="Сохранить в шаблон" startIcon={<Icon data={File} size={12} />} />,
  },
} satisfies Meta<typeof Tooltip>

export default meta
export const Playground: StoryObj<typeof meta> = {}
