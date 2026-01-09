type FormatSelectorProps = {
  selectedFormat: 'mp3' | 'mp4'
  onFormatChange: (format: 'mp3' | 'mp4') => void
  disabled?: boolean
}

export default function FormatSelector({ selectedFormat, onFormatChange, disabled = false }: FormatSelectorProps) {
  const formats = [
    {
      id: 'mp3',
      name: 'MP3',
      description: 'Audio only',
      icon: '🎵',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'mp4',
      name: 'MP4',
      description: 'Video + Audio',
      icon: '🎬',
      color: 'from-blue-500 to-cyan-500'
    }
  ]

  return (
    <div className="grid grid-cols-2 gap-4">
      {formats.map((format) => (
        <button
          key={format.id}
          onClick={() => onFormatChange(format.id as 'mp3' | 'mp4')}
          disabled={disabled}
          className={`relative p-1 rounded-xl border-2 transition-all duration-300 ${
            selectedFormat === format.id
              ? 'border-sky-500 bg-slate-700/50 shadow-lg shadow-sky-500/20'
              : 'border-slate-600 bg-slate-700/30 hover:border-slate-500'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        >
          <div className="text-4xl mb-3">{format.icon}</div>
          <h3 className="text-white font-bold text-lg">{format.name}</h3>
          <p className="text-slate-400 text-sm mt-1">{format.description}</p>
          {selectedFormat === format.id && (
            <div className="absolute top-3 right-3 w-5 h-5 bg-sky-500 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          )}
        </button>
      ))}
    </div>
  )
}
