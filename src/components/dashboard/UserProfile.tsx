'use client';

import { useFigmaUser } from '@/hooks/useFigma';

export default function UserProfile() {
  const { user, loading, error } = useFigmaUser();

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="animate-pulse flex items-center">
          <div className="rounded-full bg-gray-200 h-12 w-12"></div>
          <div className="ml-4">
            <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-32"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <p className="text-red-600 text-sm">{error}</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center">
        {user.img_url && (
          <img
            src={user.img_url}
            alt={user.handle}
            className="h-12 w-12 rounded-full"
          />
        )}
        <div className="ml-4">
          <h3 className="text-lg font-medium text-gray-900">{user.handle}</h3>
          <p className="text-sm text-gray-500">{user.email}</p>
        </div>
      </div>
    </div>
  );
}
