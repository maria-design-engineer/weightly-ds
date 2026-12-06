import type { ComponentPropsWithRef, MouseEventHandler, ReactNode } from 'react'

import { Button as BaseButton } from '@base-ui/react/button'

import type { ButtonSize, ButtonView } from './constants'
import '../focus.css'
import './Button.css'

export type ButtonProps = Omit<ComponentPropsWithRef<'button'>, 'color' | 'content' | 'size'> & {
  /** Figma View — 21 значение. Продукт берёт primary, primary-brand, secondary. */
  view?: ButtonView
  /** Figma Size */
  size?: ButtonSize
  /** Figma Content — подпись кнопки. Icon only = иконка без подписи. */
  content?: ReactNode
  /** Figma Start icon */
  startIcon?: ReactNode
  /** Figma End icon */
  endIcon?: ReactNode
  /** Figma State=Disabled */
  disabled?: boolean
  /** Figma State=Loading */
  loading?: boolean
  /**
   * Figma State=Selected — это вид, а не режим «нажата/отжата»:
   * заливка Base/Selection и текст Text/Brand Heavy. Роли переключателя
   * компонент не берёт, `aria-pressed` не выставляется.
   */
  selected?: boolean
  /**
   * Кнопка-переключатель: нажата или нет, читается с экрана как `aria-pressed`.
   * Осью кита не является — нужна `SegmentedSwitch`, где вид выбранной кнопки
   * задаёт `view`, а не `selected`.
   */
  pressed?: boolean
  onClick?: MouseEventHandler<HTMLButtonElement>
  /** Подпись для чтения с экрана, когда кнопка несёт только иконку. */
  ariaLabel?: string
  /**
   * Тип кнопки в форме. Осью кита не является: по умолчанию браузер считает
   * кнопку внутри формы отправляющей, и кнопке «назад» рядом с формой
   * нужно сказать `button`, иначе она форму отправит.
   */
  type?: 'button' | 'submit' | 'reset'
}

/**
 * Кнопка. Вид собран по киту на токенах, из Base UI приходит поведение:
 * отключённое состояние, нажатие с клавиатуры, доступность.
 */
export function Button({
  view = 'secondary',
  size = 'm',
  content,
  startIcon,
  endIcon,
  disabled,
  loading,
  selected,
  pressed,
  onClick,
  ariaLabel,
  type,
  className: providedClassName,
  ...buttonProps
}: ButtonProps) {
  /*
   * Содержимого нет — это и `undefined`, и `null`, и `false`, и пустая строка:
   * `content={условие && 'текст'}` давало `false`, и кнопка получала отступы
   * под текст вместо квадрата. Находка 3 ревью этапа 14.
   */
  const hasContent = content !== undefined && content !== null && content !== false && content !== ''
  const iconOnly = !hasContent && (Boolean(startIcon) || Boolean(endIcon))

  const className = [
    'w-button',
    providedClassName,
    `w-button_view_${view}`,
    `w-button_size_${size}`,
    iconOnly ? 'w-button_icon-only' : '',
    selected ? 'w-button_selected' : '',
    loading ? 'w-button_loading' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <BaseButton
      {...buttonProps}
      className={className}
      type={type}
      // Загрузка не принимает второе нажатие: своё решение, в ките такого правила нет.
      disabled={disabled || loading}
      onClick={onClick}
      aria-label={ariaLabel ?? buttonProps['aria-label']}
      aria-busy={loading || undefined}
      aria-pressed={pressed}
    >
      {startIcon}
      {content}
      {endIcon}
    </BaseButton>
  )
}
