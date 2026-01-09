import axios, { type AxiosInstance } from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
const API_TIMEOUT = import.meta.env.VITE_API_TIMEOUT || 600000

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add response interceptor for better error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 404) {
      console.error('Endpoint not found:', error.config?.url)
    } else if (error.code === 'ECONNREFUSED') {
      console.error('Server connection refused. Is the server running?')
    }
    return Promise.reject(error)
  }
)

export interface DownloadRequest {
  urls: string
  file_format: 'mp3' | 'mp4'
  download_folder?: string
}

export interface DownloadResponse {
  status: number
  message: string
}

export const downloadMedia = async (
  request: DownloadRequest
): Promise<{ blob: Blob; filename: string }> => {
    const response = await apiClient.get('/download-videos', {
      params: {
        urls: request.urls,
        file_format: request.file_format,
        download_folder: request.download_folder || './downloads',
      },
      responseType: 'blob',
    })
    
    // Extract filename from Content-Disposition header
    let filename = `download_${new Date().getTime()}.${request.file_format}`
    const contentDisposition = response.headers['content-disposition']
    
    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="?([^"]+)"?/)
      if (filenameMatch) {
        filename = filenameMatch[1]
      }
    }
    
    return { blob: response.data, filename }
}

export const healthCheck = async (): Promise<boolean> => {
  try {
    await apiClient.get('/')
    return true
  } catch {
    return false
  }
}

export default apiClient
