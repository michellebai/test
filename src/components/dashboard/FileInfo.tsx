'use client';

import { useFigmaFile } from '@/hooks/useFigma';

interface FileInfoProps {
  fileKey?: string;
}

export default function FileInfo({ fileKey }: FileInfoProps) {
  const { file, loading, error, refetch } = useFigmaFile(fileKey);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-red-800 font-medium mb-2">Error Loading File</h3>
        <p className="text-red-600 text-sm mb-4">{error}</p>
        <button
          onClick={refetch}
          className="bg-red-100 text-red-800 px-4 py-2 rounded hover:bg-red-200 transition"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!file) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <p className="text-yellow-800">No file data available</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">{file.name}</h2>
          <p className="text-sm text-gray-500">
            Last modified: {new Date(file.lastModified).toLocaleString()}
          </p>
        </div>
        <button
          onClick={refetch}
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          Refresh
        </button>
      </div>

      {file.thumbnailUrl && (
        <div className="mb-4">
          <img
            src={file.thumbnailUrl}
            alt={file.name}
            className="w-full h-48 object-cover rounded-lg"
          />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-gray-500">Version:</span>
          <span className="ml-2 text-gray-900">{file.version}</span>
        </div>
        <div>
          <span className="text-gray-500">Document Type:</span>
          <span className="ml-2 text-gray-900">{file.document?.type}</span>
        </div>
      </div>
    </div>
  );
}
