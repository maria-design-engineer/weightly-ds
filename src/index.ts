'use client'

// Библиотека объявляет себя браузерной, и это её граница, а не граница экрана.
// Причина: пакет собирается одним файлом, и семь компонентов из сорока шести
// стоят на Base UI, который держит состояние через React-контекст. Контекста
// на сервере нет, и серверный компонент падает на любом импорте отсюда — хоть
// на разметочном Label.
//
// Веса это не меняет: в браузер уезжает ровно то же самое, что и при пометке
// на стороне продукта. Меняется место, где сказано «дальше браузер»: здесь
// один раз, а не на каждом экране заново — решение пользователя 10.09.2026.
//
// Данные при этом остаются на сервере: страница читает их серверным
// компонентом и отдаёт сюда пропсами. Ставить рядом с ними запросы к базе
// или секреты нельзя — всё помеченное уезжает к человеку целиком.

// Слой значений: токены и стили кита. Едет в пакет отдельным файлом dist/ds.css.
import './tokens/index.css'

export { Button } from './components/Button/Button'
export type { ButtonProps } from './components/Button/Button'
export { BUTTON_SIZES, BUTTON_VIEWS } from './components/Button/constants'
export type { ButtonSize, ButtonView } from './components/Button/constants'

export { TextInput } from './components/TextInput/TextInput'
export type { TextInputProps } from './components/TextInput/TextInput'
export { TEXT_INPUT_SIZES, TEXT_INPUT_VIEWS } from './components/TextInput/constants'
export type { TextInputSize, TextInputView } from './components/TextInput/constants'

export { Calendar } from './components/Calendar/Calendar'
export type { CalendarProps } from './components/Calendar/Calendar'
export { DatePicker } from './components/DatePicker/DatePicker'
export { datePickerIso } from './components/DatePicker/format'
export type { DatePickerProps } from './components/DatePicker/DatePicker'

export { Avatar } from './components/Avatar/Avatar'
export type { AvatarProps } from './components/Avatar/Avatar'
export {
  AVATAR_BORDER_COLORS,
  AVATAR_SIZES,
  AVATAR_THEMES,
  AVATAR_VIEWS,
} from './components/Avatar/constants'
export type {
  AvatarBorderColor,
  AvatarSize,
  AvatarTheme,
  AvatarView,
} from './components/Avatar/constants'

export { Select } from './components/Select/Select'
export type { SelectProps } from './components/Select/Select'
export { SELECT_SIZES, SELECT_VIEWS } from './components/Select/constants'
export type { SelectItem, SelectSize, SelectView } from './components/Select/constants'
export { Combobox } from './components/Combobox/Combobox'
export type { ComboboxProps } from './components/Combobox/Combobox'

export { Label } from './components/Label/Label'
export type { LabelProps } from './components/Label/Label'
export { LABEL_SIZES, LABEL_THEMES, LABEL_VIEWS } from './components/Label/constants'
export type { LabelSize, LabelTheme, LabelView } from './components/Label/constants'

export { TextArea } from './components/TextArea/TextArea'
export type { TextAreaProps } from './components/TextArea/TextArea'
export { TEXT_AREA_SIZES, TEXT_AREA_VIEWS } from './components/TextArea/constants'
export type { TextAreaSize, TextAreaView } from './components/TextArea/constants'

export { Alert } from './components/Alert/Alert'
export type { AlertProps } from './components/Alert/Alert'
export {
  ALERT_CORNERS,
  ALERT_LAYOUTS,
  ALERT_THEMES,
  ALERT_VIEWS,
} from './components/Alert/constants'
export type {
  AlertCorners,
  AlertLayout,
  AlertTheme,
  AlertView,
} from './components/Alert/constants'
export { Loader } from './components/Loader/Loader'
export type { LoaderProps } from './components/Loader/Loader'
export { LOADER_SIZES } from './components/Loader/constants'
export type { LoaderSize } from './components/Loader/constants'

export { Skeleton } from './components/Skeleton/Skeleton'
export type { SkeletonProps } from './components/Skeleton/Skeleton'

export { Spin } from './components/Spin/Spin'
export type { SpinProps } from './components/Spin/Spin'
export { SPIN_SIZES } from './components/Spin/constants'
export type { SpinSize } from './components/Spin/constants'

// Атомы — 12 своих компонентов, этап 10.
export { Divider } from './components/Divider/Divider'

export { TableCell } from './components/TableCell/TableCell'
export type { TableCellProps } from './components/TableCell/TableCell'
export { TABLE_CELL_TONES } from './components/TableCell/constants'
export type { TableCellTone } from './components/TableCell/constants'

export { IntensityChip } from './components/IntensityChip/IntensityChip'
export type { IntensityChipProps } from './components/IntensityChip/IntensityChip'
export { INTENSITY_CHIP_BANDS, INTENSITY_CHIP_SIZES, INTENSITY_CHIP_STATES } from './components/IntensityChip/constants'
export type { IntensityChipBand, IntensityChipSize, IntensityChipState } from './components/IntensityChip/constants'

export { IntensityChipXs } from './components/IntensityChipXs/IntensityChipXs'
export type { IntensityChipXsProps } from './components/IntensityChipXs/IntensityChipXs'
export { INTENSITY_CHIP_XS_BANDS, INTENSITY_CHIP_XS_SIZES } from './components/IntensityChipXs/constants'
export type { IntensityChipXsBand, IntensityChipXsSize } from './components/IntensityChipXs/constants'

export { LiftMark } from './components/LiftMark/LiftMark'
export type { LiftMarkProps } from './components/LiftMark/LiftMark'
export { LIFT_MARK_STATES } from './components/LiftMark/constants'
export type { LiftMarkState } from './components/LiftMark/constants'

export { SetMarker } from './components/SetMarker/SetMarker'
export type { SetMarkerProps } from './components/SetMarker/SetMarker'
export { SET_MARKER_STATES } from './components/SetMarker/constants'
export type { SetMarkerState } from './components/SetMarker/constants'

export { WeightWheelItem } from './components/WeightWheelItem/WeightWheelItem'
export type { WeightWheelItemProps } from './components/WeightWheelItem/WeightWheelItem'
export { WEIGHT_WHEEL_ITEM_STATES } from './components/WeightWheelItem/constants'
export type { WeightWheelItemState } from './components/WeightWheelItem/constants'

export { WeightWheel } from './components/WeightWheel/WeightWheel'
export type { WeightWheelProps, WeightWheelValue } from './components/WeightWheel/WeightWheel'
export { WEIGHT_WHEEL_DIRECTIONS } from './components/WeightWheel/constants'
export type { WeightWheelDirection } from './components/WeightWheel/constants'

export { ExerciseRow } from './components/ExerciseRow/ExerciseRow'
export type { ExerciseRowProps } from './components/ExerciseRow/ExerciseRow'

export { StatTile } from './components/StatTile/StatTile'
export type { StatTileProps } from './components/StatTile/StatTile'
export { STAT_TILE_TONES } from './components/StatTile/constants'
export type { StatTileTone } from './components/StatTile/constants'

// Молекулы — этап 11. Барабан и лента веса пока не собираются: колёса под вопросом.
export { BottomBarItem } from './components/BottomBarItem/BottomBarItem'
export type { BottomBarItemProps } from './components/BottomBarItem/BottomBarItem'
export { BOTTOM_BAR_ITEM_DEVISES, BOTTOM_BAR_ITEM_STATES } from './components/BottomBarItem/constants'
export type { BottomBarItemDevise, BottomBarItemState } from './components/BottomBarItem/constants'

export { BlockTab } from './components/BlockTab/BlockTab'
export type { BlockTabProps } from './components/BlockTab/BlockTab'
export { BLOCK_TAB_STATES } from './components/BlockTab/constants'
export type { BlockTabState } from './components/BlockTab/constants'

export { ScreenHeader } from './components/ScreenHeader/ScreenHeader'
export type { ScreenHeaderProps } from './components/ScreenHeader/ScreenHeader'

export { Field } from './components/Field/Field'
export type { FieldProps } from './components/Field/Field'

export { HistoryRow } from './components/HistoryRow/HistoryRow'
export type { HistoryRowProps } from './components/HistoryRow/HistoryRow'

export { SettingsRow } from './components/SettingsRow/SettingsRow'
export type { SettingsRowProps } from './components/SettingsRow/SettingsRow'
export { SETTINGS_ROW_CARDS } from './components/SettingsRow/constants'
export type { SettingsRowCard } from './components/SettingsRow/constants'

export { CorrespondenceRow } from './components/CorrespondenceRow/CorrespondenceRow'
export type { CorrespondenceRowProps } from './components/CorrespondenceRow/CorrespondenceRow'

export { LiftsCell } from './components/LiftsCell/LiftsCell'
export type { LiftsCellProps } from './components/LiftsCell/LiftsCell'

export { BlockCard } from './components/BlockCard/BlockCard'
export type { BlockCardProps } from './components/BlockCard/BlockCard'
export { BLOCK_CARD_FILLS } from './components/BlockCard/constants'
export type { BlockCardFill } from './components/BlockCard/constants'

export { WorkoutCard } from './components/WorkoutCard/WorkoutCard'
export type { WorkoutCardProps } from './components/WorkoutCard/WorkoutCard'

export { CoachComment } from './components/CoachComment/CoachComment'
export type { CoachCommentProps } from './components/CoachComment/CoachComment'
export { COACH_COMMENT_BANDS, COACH_COMMENT_STATES } from './components/CoachComment/constants'
export type { CoachCommentBand, CoachCommentState } from './components/CoachComment/constants'

export { StepCell } from './components/StepCell/StepCell'
export type { StepCellProps } from './components/StepCell/StepCell'

export { CardActions } from './components/CardActions/CardActions'
export type { CardActionsProps } from './components/CardActions/CardActions'

export { InlineRename } from './components/InlineRename/InlineRename'
export type { InlineRenameProps } from './components/InlineRename/InlineRename'

export { ExerciseCard } from './components/ExerciseCard/ExerciseCard'
export type { ExerciseCardProps } from './components/ExerciseCard/ExerciseCard'
export { EXERCISE_CARD_STATES, EXERCISE_CARD_TYPES, EXERCISE_CARD_VIEWS } from './components/ExerciseCard/constants'
export type { ExerciseCardState, ExerciseCardType, ExerciseCardView } from './components/ExerciseCard/constants'

export { Icon } from './components/Icon/Icon'
export { Archive, ArrowRotateLeft } from '@gravity-ui/icons'

export { Placeholder } from './components/Placeholder/Placeholder'
export type { PlaceholderProps } from './components/Placeholder/Placeholder'
export { PLACEHOLDER_SIZES } from './components/Placeholder/constants'
export type { PlaceholderSize } from './components/Placeholder/constants'
export { Picture } from './components/Picture/Picture'
export type { PictureIcon, PictureProps } from './components/Picture/Picture'
export { PICTURE_TYPES } from './components/Picture/constants'
export type { PictureType } from './components/Picture/constants'

export { ExerciseBullets } from './components/ExerciseBullets/ExerciseBullets'
export type { ExerciseBulletsProps } from './components/ExerciseBullets/ExerciseBullets'
export { EXERCISE_BULLETS_VIEWS } from './components/ExerciseBullets/constants'
export type { ExerciseBulletsView } from './components/ExerciseBullets/constants'

export { MoodScale } from './components/MoodScale/MoodScale'
export type { MoodScaleProps } from './components/MoodScale/MoodScale'
export { MOOD_SCALE_STATES, MOOD_TRACK_MARKS } from './components/MoodScale/constants'
export type { MoodScaleState } from './components/MoodScale/constants'

export { LiftCounter } from './components/LiftCounter/LiftCounter'
export type { LiftCounterProps } from './components/LiftCounter/LiftCounter'
export { LIFT_COUNTER_VIEWS } from './components/LiftCounter/constants'
export type { LiftCounterView } from './components/LiftCounter/constants'

export { LiftCounters } from './components/LiftCounters/LiftCounters'
export type { LiftCountersProps } from './components/LiftCounters/LiftCounters'

export { WeightField } from './components/WeightField/WeightField'
export type { WeightFieldProps } from './components/WeightField/WeightField'
export { WEIGHT_FIELD_STATES } from './components/WeightField/constants'
export type { WeightFieldState } from './components/WeightField/constants'

export { SetPanel } from './components/SetPanel/SetPanel'
export type { SetPanelProps } from './components/SetPanel/SetPanel'
export { SET_PANEL_VIEWS } from './components/SetPanel/constants'
export type { SetPanelView } from './components/SetPanel/constants'

// Организмы — 5 своих компонентов, этап 12.
export { BottomBar } from './components/BottomBar/BottomBar'
export { BOTTOM_BAR_TABS } from './components/BottomBar/defaults'
export type { BottomBarProps, BottomBarTab } from './components/BottomBar/BottomBar'
export { BOTTOM_BAR_SECTIONS } from './components/BottomBar/constants'
export type { BottomBarSection } from './components/BottomBar/constants'

export { StickyBar } from './components/StickyBar/StickyBar'
export type { StickyBarProps } from './components/StickyBar/StickyBar'

export { StickyBarWorkout } from './components/StickyBarWorkout/StickyBarWorkout'
export { STICKY_BAR_WORKOUT_ACTIONS } from './components/StickyBarWorkout/defaults'
export type {
  StickyBarWorkoutAction,
  StickyBarWorkoutProps,
} from './components/StickyBarWorkout/StickyBarWorkout'

export { Drawer } from './components/Drawer/Drawer'
export type { DrawerProps } from './components/Drawer/Drawer'
export { DRAWER_ACTIONS } from './components/Drawer/constants'
export type { DrawerActions } from './components/Drawer/constants'

export { Paranja } from './components/Paranja/Paranja'
export type { ParanjaProps } from './components/Paranja/Paranja'
export { PARANJA_TYPES } from './components/Paranja/constants'
export type { ParanjaType } from './components/Paranja/constants'

export { Modal } from './components/Modal/Modal'
export type { ModalProps } from './components/Modal/Modal'

export { BlockTabs } from './components/BlockTabs/BlockTabs'
export type { BlockTabsProps } from './components/BlockTabs/BlockTabs'

// Релиз 3, срез 4: меню у кнопки «⋮», чипы формы и зона удаления.
export { DropdownMenu } from './components/DropdownMenu/DropdownMenu'
export type { DropdownMenuProps } from './components/DropdownMenu/DropdownMenu'
export { DROPDOWN_MENU_SIZES } from './components/DropdownMenu/constants'
export type { DropdownMenuItem, DropdownMenuSize } from './components/DropdownMenu/constants'

export { ChipSelect } from './components/ChipSelect/ChipSelect'
export type { ChipSelectProps } from './components/ChipSelect/ChipSelect'
export { CHIP_SELECT_SIZES, CHIP_SELECT_STATES } from './components/ChipSelect/constants'
export type { ChipSelectSize, ChipSelectState } from './components/ChipSelect/constants'

export { DeleteZone } from './components/DeleteZone/DeleteZone'
export type { DeleteZoneProps } from './components/DeleteZone/DeleteZone'
export { DELETE_ZONE_STATES } from './components/DeleteZone/constants'
export type { DeleteZoneState } from './components/DeleteZone/constants'

export { Checkbox } from './components/Checkbox/Checkbox'
export type { CheckboxProps } from './components/Checkbox/Checkbox'
export { CHECKBOX_SIZES } from './components/Checkbox/constants'
export type { CheckboxSize } from './components/Checkbox/constants'

export { Switch } from './components/Switch/Switch'
export type { SwitchProps } from './components/Switch/Switch'
export { SWITCH_SIZES } from './components/Switch/constants'
export type { SwitchSize } from './components/Switch/constants'

export { SegmentedSwitch } from './components/SegmentedSwitch/SegmentedSwitch'
export type { SegmentedSwitchProps } from './components/SegmentedSwitch/SegmentedSwitch'
export { SEGMENTED_SWITCH_SIZES } from './components/SegmentedSwitch/constants'
export type { SegmentedSwitchItem, SegmentedSwitchSize } from './components/SegmentedSwitch/constants'

// Срез 6, личный кабинет: шапка профиля.
export { ProfileHeader } from './components/ProfileHeader/ProfileHeader'
export type { ProfileHeaderProps } from './components/ProfileHeader/ProfileHeader'

// Релиз 0.5.0, кабинет тренера: меню, полотно, строка над заголовком, путь, шапка раздела.
export { Breadcrumbs } from './components/Breadcrumbs/Breadcrumbs'
export type { BreadcrumbsItem, BreadcrumbsProps } from './components/Breadcrumbs/Breadcrumbs'

export { CardHeader } from './components/CardHeader/CardHeader'
export type { CardHeaderAction, CardHeaderProps } from './components/CardHeader/CardHeader'
export { CARD_HEADER_SIZES } from './components/CardHeader/constants'
export type { CardHeaderSize } from './components/CardHeader/constants'

export { CoachSideBar } from './components/CoachSideBar/CoachSideBar'
export type { CoachSideBarItem, CoachSideBarProps } from './components/CoachSideBar/CoachSideBar'
export { COACH_SIDE_BAR_ITEMS } from './components/CoachSideBar/defaults'
export { COACH_SIDE_BAR_SECTIONS } from './components/CoachSideBar/constants'
export type { CoachSideBarSection } from './components/CoachSideBar/constants'

export { Grid } from './components/Grid/Grid'
export type { GridProps } from './components/Grid/Grid'

export { PageTop } from './components/PageTop/PageTop'
export type { PageTopProps } from './components/PageTop/PageTop'

export { Tooltip } from './components/Tooltip/Tooltip'
export type { TooltipProps } from './components/Tooltip/Tooltip'

export { Scrollbar } from './components/Scrollbar/Scrollbar'
export type { ScrollbarProps } from './components/Scrollbar/Scrollbar'
