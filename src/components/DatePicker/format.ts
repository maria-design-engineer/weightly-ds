export function datePickerIso(value: string): string {
  const parts = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(value.trim())
  if (!parts || parts[3] === '0000') return ''
  const iso = `${parts[3]}-${parts[2]}-${parts[1]}`
  const date = new Date(iso + 'T00:00:00Z')
  return Number.isFinite(date.getTime()) && date.toISOString().startsWith(iso + 'T') ? iso : ''
}

export function formatDate(value: string): string {
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim())
  if (iso) return `${iso[3]}.${iso[2]}.${iso[1]}`
  const digits = value.replace(/\D/g, '').slice(0, 8)
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join('.')
}
