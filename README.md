# Figma Dashboard

A Next.js frontend application for connecting to and displaying Figma file information.

## Features

- View Figma file details (name, thumbnail, version)
- Display file comments
- View version history
- User profile display
- Export images from Figma files

## Getting Started

### Prerequisites

- Node.js 18+
- A Figma account with API access

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:

Copy the `.env.local` file and update with your credentials:

```env
FIGMA_ACCESS_TOKEN=your_figma_access_token_here
FIGMA_FILE_ID=your_default_figma_file_id_here
```

### Getting Your Figma Access Token

1. Go to [Figma Account Settings](https://www.figma.com/settings)
2. Scroll to "Personal Access Tokens"
3. Click "Generate new token"
4. Copy and save your token

### Finding Your Figma File Key

The file key can be found in your Figma file URL:
```
https://www.figma.com/file/[FILE_KEY]/...
```

### Running the Application

Development mode:
```bash
npm run dev
```

Production build:
```bash
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

## Project Structure

```
src/
├── app/
│   ├── api/figma/          # API routes for Figma
│   │   ├── comments/
│   │   ├── file/
│   │   ├── images/
│   │   ├── user/
│   │   └── versions/
│   ├── layout.tsx
│   └── page.tsx            # Main dashboard page
├── components/
│   └── dashboard/          # Dashboard components
│       ├── Comments.tsx
│       ├── FileInfo.tsx
│       ├── UserProfile.tsx
│       └── Versions.tsx
├── hooks/
│   └── useFigma.ts         # Custom hooks for Figma API
├── lib/
│   └── figma.ts            # Figma API service
└── types/
    └── figma.ts            # TypeScript type definitions
```

## API Endpoints

- `GET /api/figma/file` - Get Figma file information
- `GET /api/figma/user` - Get current user info
- `GET /api/figma/comments` - Get file comments
- `GET /api/figma/versions` - Get version history
- `GET /api/figma/images` - Export images from nodes

## Technologies

- [Next.js 16](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Figma REST API](https://www.figma.com/developers/api) - Figma integration
