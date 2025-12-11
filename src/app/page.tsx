'use client';

import { useState } from 'react';
import { FileInfo, UserProfile, Comments, Versions } from '@/components/dashboard';

export default function Home() {
  const [fileKey, setFileKey] = useState('');
  const [activeFileKey, setActiveFileKey] = useState<string | undefined>(undefined);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveFileKey(fileKey || undefined);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <svg
                className="h-8 w-8 text-purple-600"
                viewBox="0 0 38 57"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z"
                />
              </svg>
              <h1 className="ml-3 text-2xl font-bold text-gray-900">
                Figma Dashboard
              </h1>
            </div>
            <UserProfile />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* File Key Input */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <form onSubmit={handleSubmit} className="flex gap-4">
            <div className="flex-1">
              <label htmlFor="fileKey" className="block text-sm font-medium text-gray-700 mb-1">
                Figma File Key
              </label>
              <input
                type="text"
                id="fileKey"
                value={fileKey}
                onChange={(e) => setFileKey(e.target.value)}
                placeholder="Enter Figma file key or leave empty to use default"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <p className="mt-1 text-xs text-gray-500">
                File key can be found in the Figma URL: figma.com/file/[FILE_KEY]/...
              </p>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition"
              >
                Load File
              </button>
            </div>
          </form>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* File Info */}
          <div className="lg:col-span-2">
            <FileInfo fileKey={activeFileKey} />
          </div>

          {/* Comments */}
          <Comments fileKey={activeFileKey} />

          {/* Versions */}
          <Versions fileKey={activeFileKey} />
        </div>

        {/* Help Section */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-medium text-blue-900 mb-2">Getting Started</h3>
          <ol className="list-decimal list-inside text-sm text-blue-800 space-y-2">
            <li>
              Get your Figma Personal Access Token from{' '}
              <a
                href="https://www.figma.com/developers/api#access-tokens"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-blue-600"
              >
                Figma Settings
              </a>
            </li>
            <li>
              Add your token to the <code className="bg-blue-100 px-1 rounded">.env.local</code> file as{' '}
              <code className="bg-blue-100 px-1 rounded">FIGMA_ACCESS_TOKEN</code>
            </li>
            <li>
              Optionally, add a default file key as{' '}
              <code className="bg-blue-100 px-1 rounded">FIGMA_FILE_ID</code>
            </li>
            <li>Enter a Figma file key above or use the default to view file details</li>
          </ol>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            Built with Next.js and Figma API
          </p>
        </div>
      </footer>
    </div>
  );
}
