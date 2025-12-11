'use client';

import { useFigmaComments } from '@/hooks/useFigma';

interface CommentsProps {
  fileKey?: string;
}

export default function Comments({ fileKey }: CommentsProps) {
  const { comments, loading, error, refetch } = useFigmaComments(fileKey);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Comments</h3>
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-start">
              <div className="rounded-full bg-gray-200 h-8 w-8"></div>
              <div className="ml-3 flex-1">
                <div className="h-3 bg-gray-200 rounded w-1/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-red-800 font-medium mb-2">Error Loading Comments</h3>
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
          Comments ({comments.length})
        </h3>
        <button
          onClick={refetch}
          className="text-blue-600 hover:text-blue-800 text-sm"
        >
          Refresh
        </button>
      </div>

      {comments.length === 0 ? (
        <p className="text-gray-500 text-sm">No comments yet</p>
      ) : (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {comments.map((comment) => (
            <div key={comment.id} className="flex items-start border-b border-gray-100 pb-4 last:border-0">
              {comment.user.img_url && (
                <img
                  src={comment.user.img_url}
                  alt={comment.user.handle}
                  className="h-8 w-8 rounded-full"
                />
              )}
              <div className="ml-3 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">
                    {comment.user.handle}
                  </span>
                  <span className="text-xs text-gray-500">
                    {new Date(comment.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{comment.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
