// Figma API 類型定義

export interface FigmaFile {
  name: string;
  lastModified: string;
  thumbnailUrl: string;
  version: string;
  document: FigmaDocument;
}

export interface FigmaDocument {
  id: string;
  name: string;
  type: string;
  children: FigmaNode[];
}

export interface FigmaNode {
  id: string;
  name: string;
  type: string;
  children?: FigmaNode[];
  absoluteBoundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface FigmaProject {
  id: string;
  name: string;
}

export interface FigmaProjectFiles {
  name: string;
  files: FigmaProjectFile[];
}

export interface FigmaProjectFile {
  key: string;
  name: string;
  thumbnail_url: string;
  last_modified: string;
}

export interface FigmaComment {
  id: string;
  message: string;
  created_at: string;
  user: {
    handle: string;
    img_url: string;
  };
  order_id: string;
}

export interface FigmaVersion {
  id: string;
  created_at: string;
  label: string;
  description: string;
  user: {
    handle: string;
    img_url: string;
  };
}

export interface FigmaTeamProject {
  id: string;
  name: string;
}

export interface FigmaImage {
  err: string | null;
  images: Record<string, string>;
}
