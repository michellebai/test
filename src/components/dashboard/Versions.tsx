'use client';

import { useFigmaVersions } from '@/hooks/useFigma';

interface VersionsProps {
  fileKey?: string;
}

export default function Versions({ fileKey }: VersionsProps) {
  const { versions, loading, error, refetch } = useFigmaVersions(fileKey);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Version History</h3>
        <div className="animate-pulse space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 bg-gray-200 rounded"></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-red-800 font-medium mb-2">Error Loading Versions</h3>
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

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900">
          Version History ({versions.length})
        </h3>
        <button
          onClick={refetch}
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          Refresh
        </button>
      </div>

      {versions.length === 0 ? (
        <p className="text-gray-500 text-sm">No versions available</p>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {versions.map((version) => (
            <div
              key={version.id}
              className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">
                    {version.label || 'Untitled version'}
                  </h4>
                  {version.description && (
                    <p className="text-xs text-gray-500 mt-1">{version.description}</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">
                    {new Date(version.created_at).toLocaleDateString()}
                  </p>
                  <p className="text-xs text-gray-400">{version.user.handle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
