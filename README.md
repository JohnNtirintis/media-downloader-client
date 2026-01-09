# Media Downloader Client

A modern, user-friendly React application for downloading media content from various platforms. Built with React, TypeScript, and Vite, featuring a clean interface powered by Tailwind CSS.

## Features

- Download videos in MP4 format
- Download audio in MP3 format
- Input multiple URLs (comma or newline separated)

## Tech Stack

- **Framework:** React 19
- **Language:** TypeScript
- **Build Tool:** Vite 7
- **Styling:** Tailwind CSS 3
- **HTTP Client:** Axios
- **Linting:** ESLint 9 with TypeScript support

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- Backend API server running (default: http://localhost:8000)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd media-downloader-client
```

2. Install dependencies:
```bash
npm install
```

3. Create environment variables (optional):
```bash
cp .env.example .env
```

Edit `.env` to configure:
```env
VITE_API_BASE_URL=http://localhost:8000
VITE_API_TIMEOUT=600000
```

## Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── MediaDownloader.tsx    # Main downloader component
│   ├── DownloadButton.tsx     # Download action button
│   ├── FormatSelector.tsx     # Format selection (MP3/MP4)
│   ├── StatusMessage.tsx      # Status and error messages
│   └── URLInput.tsx           # URL input field
├── services/
│   └── api.ts                 # API client and endpoints
├── assets/                    # Static assets
├── App.tsx                    # Root component
├── main.tsx                   # Application entry point
└── index.css                  # Global styles
```

## Usage

1. Enter one or more video URLs (one per line or comma-separated)
2. Select the desired format (MP4 for video, MP3 for audio only)
3. Click "Download" button
4. The file will be downloaded to your browser's default download location

## API Integration

The client expects a backend API with the following endpoint:

**GET** `/download-videos`

Query Parameters:
- `urls` (string): Comma-separated or newline-separated URLs
- `file_format` (string): Either 'mp3' or 'mp4'
- `download_folder` (string, optional): Server-side download folder

Response:
- Returns a blob with appropriate Content-Disposition header

## Environment Variables

- `VITE_API_BASE_URL`: Backend API base URL (default: http://localhost:8000)
- `VITE_API_TIMEOUT`: API request timeout in milliseconds (default: 600000)

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production