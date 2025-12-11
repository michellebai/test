import {
  FigmaFile,
  FigmaComment,
  FigmaVersion,
  FigmaProjectFiles,
  FigmaTeamProject,
  FigmaImage,
} from '@/types/figma';

const FIGMA_API_BASE = 'https://api.figma.com/v1';

class FigmaService {
  private accessToken: string;

  constructor(accessToken: string) {
    this.accessToken = accessToken;
  }

  private async request<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${FIGMA_API_BASE}${endpoint}`, {
      headers: {
        'X-Figma-Token': this.accessToken,
      },
    });

    if (!response.ok) {
      throw new Error(`Figma API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  // 獲取 Figma 檔案資訊
  async getFile(fileKey: string): Promise<FigmaFile> {
    return this.request<FigmaFile>(`/files/${fileKey}`);
  }

  // 獲取檔案的特定節點
  async getFileNodes(fileKey: string, nodeIds: string[]): Promise<FigmaFile> {
    const ids = nodeIds.join(',');
    return this.request<FigmaFile>(`/files/${fileKey}/nodes?ids=${ids}`);
  }

  // 獲取檔案圖片
  async getImages(fileKey: string, nodeIds: string[], format: 'jpg' | 'png' | 'svg' | 'pdf' = 'png', scale: number = 1): Promise<FigmaImage> {
    const ids = nodeIds.join(',');
    return this.request<FigmaImage>(`/images/${fileKey}?ids=${ids}&format=${format}&scale=${scale}`);
  }

  // 獲取檔案評論
  async getComments(fileKey: string): Promise<{ comments: FigmaComment[] }> {
    return this.request<{ comments: FigmaComment[] }>(`/files/${fileKey}/comments`);
  }

  // 獲取檔案版本歷史
  async getVersions(fileKey: string): Promise<{ versions: FigmaVersion[] }> {
    return this.request<{ versions: FigmaVersion[] }>(`/files/${fileKey}/versions`);
  }

  // 獲取團隊專案列表
  async getTeamProjects(teamId: string): Promise<{ projects: FigmaTeamProject[] }> {
    return this.request<{ projects: FigmaTeamProject[] }>(`/teams/${teamId}/projects`);
  }

  // 獲取專案檔案列表
  async getProjectFiles(projectId: string): Promise<FigmaProjectFiles> {
    return this.request<FigmaProjectFiles>(`/projects/${projectId}/files`);
  }

  // 獲取使用者資訊
  async getMe(): Promise<{ id: string; email: string; handle: string; img_url: string }> {
    return this.request('/me');
  }
}

// 創建 Figma 服務實例
export function createFigmaService(accessToken?: string): FigmaService {
  const token = accessToken || process.env.FIGMA_ACCESS_TOKEN;
  if (!token) {
    throw new Error('Figma access token is required');
  }
  return new FigmaService(token);
}

export default FigmaService;
