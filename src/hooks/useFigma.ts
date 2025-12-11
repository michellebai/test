'use client';

import { useState, useEffect, useCallback } from 'react';
import { FigmaFile, FigmaComment, FigmaVersion } from '@/types/figma';

interface UseFigmaFileResult {
  file: FigmaFile | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

interface UseFigmaUserResult {
  user: { id: string; email: string; handle: string; img_url: string } | null;
  loading: boolean;
  error: string | null;
}

interface UseFigmaCommentsResult {
  comments: FigmaComment[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

interface UseFigmaVersionsResult {
  versions: FigmaVersion[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useFigmaFile(fileKey?: string): UseFigmaFileResult {
  const [file, setFile] = useState<FigmaFile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchFile = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const url = fileKey ? `/api/figma/file?fileKey=${fileKey}` : '/api/figma/file';
      const response = await fetch(url);
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to fetch file');
      }
      const data = await response.json();
      setFile(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [fileKey]);

  useEffect(() => {
    fetchFile();
  }, [fetchFile]);

  return { file, loading, error, refetch: fetchFile };
}

export function useFigmaUser(): UseFigmaUserResult {
  const [user, setUser] = useState<{ id: string; email: string; handle: string; img_url: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch('/api/figma/user');
        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || 'Failed to fetch user');
        }
        const data = await response.json();
        setUser(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, []);

  return { user, loading, error };
}

export function useFigmaComments(fileKey?: string): UseFigmaCommentsResult {
  const [comments, setComments] = useState<FigmaComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchComments = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const url = fileKey ? `/api/figma/comments?fileKey=${fileKey}` : '/api/figma/comments';
      const response = await fetch(url);
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to fetch comments');
      }
      const data = await response.json();
      setComments(data.comments || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [fileKey]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  return { comments, loading, error, refetch: fetchComments };
}

export function useFigmaVersions(fileKey?: string): UseFigmaVersionsResult {
  const [versions, setVersions] = useState<FigmaVersion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVersions = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const url = fileKey ? `/api/figma/versions?fileKey=${fileKey}` : '/api/figma/versions';
      const response = await fetch(url);
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to fetch versions');
      }
      const data = await response.json();
      setVersions(data.versions || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [fileKey]);

  useEffect(() => {
    fetchVersions();
  }, [fetchVersions]);

  return { versions, loading, error, refetch: fetchVersions };
}
