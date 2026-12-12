import { ScrollArea } from '@base-ui/react/scroll-area'
import type { ComponentProps } from 'react'

import './Scrollbar.css'

export type ScrollbarProps = ComponentProps<typeof ScrollArea.Root> & {
  axis?: 'horizontal' | 'vertical' | 'both'
  viewportProps?: Omit<ComponentProps<typeof ScrollArea.Viewport>, 'children'>
}

export function Scrollbar({ axis = 'vertical', viewportProps, className, children, ...rootProps }: ScrollbarProps) {
  const horizontal = axis !== 'vertical'
  const vertical = axis !== 'horizontal'

  return (
    <ScrollArea.Root
      {...rootProps}
      className={(state) => ['w-scrollbar', typeof className === 'function' ? className(state) : className].filter(Boolean).join(' ')}
    >
      <ScrollArea.Viewport
        {...viewportProps}
        style={(state) => ({
          overflowX: horizontal ? 'auto' : 'hidden',
          overflowY: vertical ? 'auto' : 'hidden',
          ...(typeof viewportProps?.style === 'function' ? viewportProps.style(state) : viewportProps?.style),
        })}
      >
        <ScrollArea.Content>{children}</ScrollArea.Content>
      </ScrollArea.Viewport>
      {vertical && (
        <ScrollArea.Scrollbar className="w-scrollbar__track w-scrollbar__track_vertical" orientation="vertical">
          <ScrollArea.Thumb className="w-scrollbar__thumb" />
        </ScrollArea.Scrollbar>
      )}
      {horizontal && (
        <ScrollArea.Scrollbar className="w-scrollbar__track w-scrollbar__track_horizontal" orientation="horizontal">
          <ScrollArea.Thumb className="w-scrollbar__thumb" />
        </ScrollArea.Scrollbar>
      )}
    </ScrollArea.Root>
  )
}
