type URLInputProps = {
  value: string
  onChange: (value: string) => void
  disabled?: boolean
  placeholder?: string
}

export default function URLInput({ value, onChange, disabled = false, placeholder }: URLInputProps) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      placeholder={placeholder}
      className={`w-full px-4 py-3 rounded-lg border-2 bg-slate-700 text-white placeholder-slate-400 resize-vertical min-h-32 transition-all duration-300 focus:outline-none ${
        disabled
          ? 'border-slate-600 cursor-not-allowed opacity-70'
          : 'border-slate-600 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 hover:border-slate-500'
      }`}
    />
  )
}
