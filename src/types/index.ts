// User Types
export type GlobalRole = 'admin' | 'manager' | 'developer' | 'reporter';
export type ProjectRole = 'admin' | 'manager' | 'developer' | 'reporter';

export interface User {
  id: string;
  name: string;
  email: string;
  globalRole: GlobalRole;
  avatarUrl?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// Project Types
export type ProjectStatus = 'active' | 'archived';

export interface Project {
  id: string;
  key: string;
  name: string;
  description: string;
  status: ProjectStatus;
  ownerId: string;
  owner: User;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectMember {
  id: string;
  projectId: string;
  userId: string;
  user: User;
  role: ProjectRole;
  createdAt: string;
}

// Issue Types
export type IssueType = 'bug' | 'feature' | 'task' | 'improvement';
export type IssuePriority = 'low' | 'medium' | 'high' | 'critical';
export type IssueStatus = 'open' | 'in_progress' | 'resolved' | 'closed' | 'reopened';

export interface Issue {
  id: string;
  projectId: string;
  number: number;
  title: string;
  description: string;
  type: IssueType;
  priority: IssuePriority;
  status: IssueStatus;
  reporterId: string;
  reporter: User;
  assigneeId?: string;
  assignee?: User;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

// Label Types
export interface Label {
  id: string;
  projectId: string;
  name: string;
  color: string;
  createdAt: string;
}

// Comment Types
export interface Comment {
  id: string;
  issueId: string;
  authorId: string;
  author: User;
  body: string;
  createdAt: string;
  updatedAt: string;
}

// Notification Types
export type NotificationType = 'assignment' | 'comment' | 'status_change' | 'mention';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  entityType: string;
  entityId: string;
  isRead: boolean;
  createdAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  message: string;
  error: {
    code: string;
    message: string;
    details?: Array<{ field?: string; message: string }>;
  } | null;
  meta?: {
    page?: number;
    page_size?: number;
    total?: number;
  };
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}
