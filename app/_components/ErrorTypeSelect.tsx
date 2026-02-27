import { ERROR_TYPES } from '@/lib/errorTypes'

interface Props {
  value: string
  onChange: (value: string) => void
  id?: string
  required?: boolean
  className?: string
}

export default function ErrorTypeSelect({
  value,
  onChange,
  id = 'error_type',
  required = false,
  className = '',
}: Props) {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      className={`w-full bg-surface-card border border-surface-border text-gray-100 rounded-md
                  px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500
                  focus:border-transparent ${className}`}
    >
      <option value="">Select error type…</option>
      {ERROR_TYPES.map((t) => (
        <option key={t} value={t}>
          {t}
        </option>
      ))}
    </select>
  )
}
