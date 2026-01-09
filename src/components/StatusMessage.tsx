type StatusMessageProps = {
  status: 'loading' | 'success' | 'error'
  message: string
}

export default function StatusMessage({ status, message }: StatusMessageProps) {
  const statusConfig = {
    loading: {
      bgColor: 'bg-blue-900/30',
      borderColor: 'border-blue-500',
      textColor: 'text-blue-200',
      icon: '⏳'
    },
    success: {
      bgColor: 'bg-green-900/30',
      borderColor: 'border-green-500',
      textColor: 'text-green-200',
      icon: '✅'
    },
    error: {
      bgColor: 'bg-red-900/30',
      borderColor: 'border-red-500',
      textColor: 'text-red-200',
      icon: '❌'
    }
  }

  const config = statusConfig[status]

  return (
    <div className={`flex gap-3 p-4 rounded-lg border-2 ${config.bgColor} ${config.borderColor}`}>
      <span className="text-xl flex-shrink-0">{config.icon}</span>
      <p className={`${config.textColor} text-sm md:text-base whitespace-pre-wrap`}>{message}</p>
    </div>
  )
}
