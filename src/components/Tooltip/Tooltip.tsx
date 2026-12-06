import { useId, type ReactElement, type ReactNode } from 'react'
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'

import './Tooltip.css'

export type TooltipProps = {
  children: ReactElement
  content: ReactNode
  placement?: 'top' | 'bottom' | 'left' | 'right'
  openDelay?: number
}

export function Tooltip({ children, content, placement = 'top', openDelay }: TooltipProps) {
  const id = useId()

  return (
    <BaseTooltip.Root>
      <BaseTooltip.Trigger render={children} delay={openDelay} aria-describedby={id} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner className="w-tooltip-positioner" side={placement} sideOffset={8}>
          <BaseTooltip.Popup id={id} role="tooltip" className="w-tooltip">{content}</BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  )
}
