import { useState } from 'react'
import axios from 'axios'
import FormatSelector from './FormatSelector'
import URLInput from './URLInput'
import DownloadButton from './DownloadButton'
import StatusMessage from './StatusMessage'

type Format = 'mp3' | 'mp4'
type Status = 'idle' | 'loading' | 'success' | 'error'

export default function MediaDownloader() {
  const [format, setFormat] = useState<Format>('mp4')
  const [urls, setUrls] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const API_BASE_URL = 'http://localhost:8000'

  const validateUrls = (urlString: string): boolean => {
    if (!urlString.trim()) {
      setMessage('Please enter at least one URL')
      setStatus('error')
      return false
    }
    return true
  }

  const handleDownload = async () => {
    if (!validateUrls(urls)) return

    setIsLoading(true)
    setStatus('loading')
    setMessage('Starting download...')

    try {
      // Prepare the request with responseType as blob to trigger save dialog
      const urlParams = new URLSearchParams({
        urls: urls.trim(),
        file_format: format,
      })

      const response = await axios.get(`${API_BASE_URL}/download-videos?${urlParams}`, {
        responseType: 'blob',
        timeout: 600000,
      })

      console.log('Download response:', response)

      // Get filename from response headers or use default
      const contentDisposition = response.headers['content-disposition']
      let filename = contentDisposition.match(/filename="?([^"]+)"?/) + format

      console.log('*************************')
      console.log('filename : ', filename)
      console.log('*************************')
      
      if (contentDisposition) {
        const filenameMatch = contentDisposition.match(/filename="?([^"]+)"?/)
        if (filenameMatch) {
          filename = filenameMatch[1]
        }
      }

      // Create blob and trigger browser's save dialog
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', filename)
      document.body.appendChild(link)
      link.click()
      link.parentNode?.removeChild(link)
      window.URL.revokeObjectURL(url)

      setStatus('success')
      setMessage(`Download started!\n\nSave the file to your desired location when the dialog appears.`)
      setUrls('') // Clear the input on success
      setTimeout(() => {
        setStatus('idle')
      }, 8000)
    } catch (error) {
      setStatus('error')
      if (axios.isAxiosError(error)) {
        if (error.code === 'ECONNREFUSED') {
          setMessage('Cannot connect to server. Make sure the server is running on http://localhost:8000')
        } else if (error.response?.status === 404) {
          setMessage('Server endpoint not found. Check server configuration.')
        } else {
          setMessage(`Error: ${error.response?.data?.detail || error.message}`)
        }
      } else {
        setMessage('An unexpected error occurred. Please try again.')
      }
      console.error('Download error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-dark flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="mb-6 inline-block">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-blue-600 rounded-lg blur opacity-75 animate-pulse"></div>
              <div className="relative bg-slate-900 rounded-lg px-6 py-3">
                <svg className="w-8 h-8 text-sky-400 mx-auto mb-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.615 15.472c-1.112-.469-1.695-.903-1.695-1.53 0-.665.593-1.299 1.695-1.768V10.23c-2.164.71-3.699 1.995-3.699 3.512 0 1.518 1.535 2.802 3.699 3.512v-2.282zm-9.615 3.528c4.418 0 8-1.79 8-4v2c0 2.21-3.582 4-8 4s-8-1.79-8-4v-2c0 2.21 3.582 4 8 4zm0-7c4.418 0 8-1.79 8-4s-3.582-4-8-4-8 1.79-8 4 3.582 4 8 4z" />
                </svg>
              </div>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Media Downloader
          </h1>
          <p className="text-slate-400 text-lg">Download videos from YouTube in MP3 or MP4 format</p>
        </div>

        {/* Main Form Container */}
        <div className="bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden">
          <div className="p-8 md:p-10">
            {/* Format Selection */}
            <div className="mb-8">
              <h2 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider text-slate-300">
                Select Format
              </h2>
              <FormatSelector
                selectedFormat={format}
                onFormatChange={setFormat}
                disabled={isLoading}
              />
            </div>

            {/* URL Input */}
            <div className="mb-8">
              <h2 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider text-slate-300">
                YouTube URL(s)
              </h2>
              <URLInput
                value={urls}
                onChange={setUrls}
                disabled={isLoading}
                placeholder="Paste one or more YouTube URLs (separated by commas)"
              />
              <p className="text-slate-400 text-sm mt-2">
                💡 Tip: You can paste multiple URLs separated by commas
              </p>
            </div>

            {/* Status Message */}
            {status !== 'idle' && (
              <div className="mb-8">
                <StatusMessage status={status} message={message} />
              </div>
            )}

            {/* Download Button */}
            <div>
              <DownloadButton
                onClick={handleDownload}
                isLoading={isLoading}
                disabled={!urls.trim() || isLoading}
              />
            </div>

            {/* Footer Info */}
            <div className="mt-8 pt-8 border-t border-slate-700">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-sky-400 text-2xl font-bold">2</p>
                  <p className="text-slate-400 text-sm">Formats</p>
                </div>
                <div>
                  <p className="text-sky-400 text-2xl font-bold">∞</p>
                  <p className="text-slate-400 text-sm">URLs per batch</p>
                </div>
                <div>
                  <p className="text-sky-400 text-2xl font-bold">Ad Free</p>
                  <p className="text-slate-400 text-sm">Service</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
