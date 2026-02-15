import axios, { type AxiosInstance } from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:7085'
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

export interface DownloadResult {
  url: string
  success: boolean
  error?: string
}

export interface DownloadResponse {
  results: DownloadResult[]
}

export const downloadMedia = async (
  request: DownloadRequest
): Promise<DownloadResponse> => {
    const response = await apiClient.post<DownloadResponse>('/download-videos', 
      {
        urls: request.urls,
        file_format: request.file_format
      }
    )
    
    return response.data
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
