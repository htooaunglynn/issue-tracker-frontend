import { Project, ProjectMember, Label, User, ProjectRole } from '@/types';

const MOCK_USERS: Record<string, User> = {
  '1': {
    id: '1',
    name: 'Admin User',
    email: 'admin@example.com',
    globalRole: 'admin',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  '2': {
    id: '2',
    name: 'Test User',
    email: 'user@example.com',
    globalRole: 'developer',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
    isActive: true,
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-02T00:00:00Z',
  },
  '3': {
    id: '3',
    name: 'Jane Manager',
    email: 'manager@example.com',
    globalRole: 'manager',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=manager',
    isActive: true,
    createdAt: '2024-01-03T00:00:00Z',
    updatedAt: '2024-01-03T00:00:00Z',
  },
};

const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    key: 'PROJ',
    name: 'Main Website',
    description: 'The main company website and marketing portal',
    status: 'active',
    ownerId: '1',
    owner: MOCK_USERS['1'],
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'proj-2',
    key: 'MOBILE',
    name: 'Mobile App',
    description: 'iOS and Android mobile application',
    status: 'active',
    ownerId: '1',
    owner: MOCK_USERS['1'],
    createdAt: '2024-01-12T00:00:00Z',
    updatedAt: '2024-01-20T00:00:00Z',
  },
  {
    id: 'proj-3',
    key: 'API',
    name: 'Backend API',
    description: 'REST API service for all platforms',
    status: 'active',
    ownerId: '3',
    owner: MOCK_USERS['3'],
    createdAt: '2024-01-14T00:00:00Z',
    updatedAt: '2024-01-18T00:00:00Z',
  },
  {
    id: 'proj-4',
    key: 'OPS',
    name: 'DevOps & Infrastructure',
    description: 'Infrastructure, CI/CD, and deployment management',
    status: 'archived',
    ownerId: '1',
    owner: MOCK_USERS['1'],
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-25T00:00:00Z',
  },
];

const MOCK_MEMBERS: ProjectMember[] = [
  {
    id: 'mem-1',
    projectId: 'proj-1',
    userId: '1',
    user: MOCK_USERS['1'],
    role: 'admin',
    createdAt: '2024-01-10T00:00:00Z',
  },
  {
    id: 'mem-2',
    projectId: 'proj-1',
    userId: '2',
    user: MOCK_USERS['2'],
    role: 'developer',
    createdAt: '2024-01-11T00:00:00Z',
  },
  {
    id: 'mem-3',
    projectId: 'proj-1',
    userId: '3',
    user: MOCK_USERS['3'],
    role: 'manager',
    createdAt: '2024-01-12T00:00:00Z',
  },
  {
    id: 'mem-4',
    projectId: 'proj-2',
    userId: '1',
    user: MOCK_USERS['1'],
    role: 'admin',
    createdAt: '2024-01-12T00:00:00Z',
  },
  {
    id: 'mem-5',
    projectId: 'proj-2',
    userId: '2',
    user: MOCK_USERS['2'],
    role: 'developer',
    createdAt: '2024-01-13T00:00:00Z',
  },
  {
    id: 'mem-6',
    projectId: 'proj-3',
    userId: '3',
    user: MOCK_USERS['3'],
    role: 'admin',
    createdAt: '2024-01-14T00:00:00Z',
  },
  {
    id: 'mem-7',
    projectId: 'proj-3',
    userId: '1',
    user: MOCK_USERS['1'],
    role: 'manager',
    createdAt: '2024-01-15T00:00:00Z',
  },
];

const MOCK_LABELS: Record<string, Label[]> = {
  'proj-1': [
    {
      id: 'label-1',
      projectId: 'proj-1',
      name: 'Bug',
      color: '#EF4444',
      createdAt: '2024-01-10T00:00:00Z',
    },
    {
      id: 'label-2',
      projectId: 'proj-1',
      name: 'Feature',
      color: '#3B82F6',
      createdAt: '2024-01-10T00:00:00Z',
    },
    {
      id: 'label-3',
      projectId: 'proj-1',
      name: 'Documentation',
      color: '#8B5CF6',
      createdAt: '2024-01-11T00:00:00Z',
    },
    {
      id: 'label-4',
      projectId: 'proj-1',
      name: 'Performance',
      color: '#F59E0B',
      createdAt: '2024-01-12T00:00:00Z',
    },
  ],
  'proj-2': [
    {
      id: 'label-5',
      projectId: 'proj-2',
      name: 'iOS',
      color: '#34D399',
      createdAt: '2024-01-12T00:00:00Z',
    },
    {
      id: 'label-6',
      projectId: 'proj-2',
      name: 'Android',
      color: '#10B981',
      createdAt: '2024-01-12T00:00:00Z',
    },
    {
      id: 'label-7',
      projectId: 'proj-2',
      name: 'Critical',
      color: '#DC2626',
      createdAt: '2024-01-13T00:00:00Z',
    },
  ],
  'proj-3': [
    {
      id: 'label-8',
      projectId: 'proj-3',
      name: 'Backend',
      color: '#6366F1',
      createdAt: '2024-01-14T00:00:00Z',
    },
    {
      id: 'label-9',
      projectId: 'proj-3',
      name: 'Database',
      color: '#EC4899',
      createdAt: '2024-01-14T00:00:00Z',
    },
  ],
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockGetProjects = async (): Promise<Project[]> => {
  await delay(500);
  return MOCK_PROJECTS;
};

export const mockGetProject = async (id: string): Promise<Project> => {
  await delay(300);
  const project = MOCK_PROJECTS.find((p) => p.id === id);
  if (!project) {
    throw new Error('Project not found');
  }
  return project;
};

interface CreateProjectInput {
  name: string;
  key: string;
  description: string;
  status?: 'active' | 'archived';
}

export const mockCreateProject = async (
  data: CreateProjectInput,
): Promise<Project> => {
  await delay(500);
  if (MOCK_PROJECTS.some((p) => p.key === data.key)) {
    throw new Error('Project key already exists');
  }

  const now = new Date().toISOString();
  const newProject: Project = {
    id: `proj-${Math.random().toString(36).substr(2, 9)}`,
    key: data.key,
    name: data.name,
    description: data.description,
    status: data.status || 'active',
    ownerId: '1',
    owner: MOCK_USERS['1'],
    createdAt: now,
    updatedAt: now,
  };

  MOCK_PROJECTS.push(newProject);
  return newProject;
};

export const mockUpdateProject = async (
  id: string,
  data: Partial<CreateProjectInput>,
): Promise<Project> => {
  await delay(500);
  const project = MOCK_PROJECTS.find((p) => p.id === id);
  if (!project) {
    throw new Error('Project not found');
  }

  if (data.key && data.key !== project.key) {
    if (MOCK_PROJECTS.some((p) => p.key === data.key)) {
      throw new Error('Project key already exists');
    }
    project.key = data.key;
  }

  if (data.name) project.name = data.name;
  if (data.description) project.description = data.description;
  if (data.status) project.status = data.status;
  project.updatedAt = new Date().toISOString();

  return project;
};

export const mockDeleteProject = async (id: string): Promise<void> => {
  await delay(500);
  const index = MOCK_PROJECTS.findIndex((p) => p.id === id);
  if (index === -1) {
    throw new Error('Project not found');
  }
  MOCK_PROJECTS.splice(index, 1);
};

export const mockArchiveProject = async (id: string): Promise<Project> => {
  await delay(500);
  return mockUpdateProject(id, { status: 'archived' });
};

export const mockGetMembers = async (projectId: string): Promise<ProjectMember[]> => {
  await delay(300);
  return MOCK_MEMBERS.filter((m) => m.projectId === projectId);
};

interface AddMemberInput {
  userId: string;
  role: ProjectRole;
}

export const mockAddMember = async (
  projectId: string,
  data: AddMemberInput,
): Promise<ProjectMember> => {
  await delay(500);
  const project = MOCK_PROJECTS.find((p) => p.id === projectId);
  if (!project) {
    throw new Error('Project not found');
  }

  const user = MOCK_USERS[data.userId];
  if (!user) {
    throw new Error('User not found');
  }

  if (MOCK_MEMBERS.some((m) => m.projectId === projectId && m.userId === data.userId)) {
    throw new Error('User is already a member of this project');
  }

  const now = new Date().toISOString();
  const newMember: ProjectMember = {
    id: `mem-${Math.random().toString(36).substr(2, 9)}`,
    projectId,
    userId: data.userId,
    user,
    role: data.role,
    createdAt: now,
  };

  MOCK_MEMBERS.push(newMember);
  return newMember;
};

export const mockUpdateMember = async (
  projectId: string,
  userId: string,
  role: ProjectRole,
): Promise<ProjectMember> => {
  await delay(500);
  const member = MOCK_MEMBERS.find((m) => m.projectId === projectId && m.userId === userId);
  if (!member) {
    throw new Error('Member not found');
  }

  member.role = role;
  return member;
};

export const mockRemoveMember = async (
  projectId: string,
  userId: string,
): Promise<void> => {
  await delay(500);
  const index = MOCK_MEMBERS.findIndex(
    (m) => m.projectId === projectId && m.userId === userId,
  );
  if (index === -1) {
    throw new Error('Member not found');
  }
  MOCK_MEMBERS.splice(index, 1);
};

export const mockGetLabels = async (projectId: string): Promise<Label[]> => {
  await delay(300);
  return MOCK_LABELS[projectId] || [];
};

interface CreateLabelInput {
  name: string;
  color?: string;
}

export const mockCreateLabel = async (
  projectId: string,
  data: CreateLabelInput,
): Promise<Label> => {
  await delay(500);
  const project = MOCK_PROJECTS.find((p) => p.id === projectId);
  if (!project) {
    throw new Error('Project not found');
  }

  const labels = MOCK_LABELS[projectId] || [];
  if (labels.some((l) => l.name === data.name)) {
    throw new Error('Label with this name already exists');
  }

  const now = new Date().toISOString();
  const newLabel: Label = {
    id: `label-${Math.random().toString(36).substr(2, 9)}`,
    projectId,
    name: data.name,
    color: data.color || '#6B7280',
    createdAt: now,
  };

  if (!MOCK_LABELS[projectId]) {
    MOCK_LABELS[projectId] = [];
  }
  MOCK_LABELS[projectId].push(newLabel);
  return newLabel;
};

export const mockUpdateLabel = async (
  labelId: string,
  data: Partial<CreateLabelInput>,
): Promise<Label> => {
  await delay(500);
  for (const projectId in MOCK_LABELS) {
    const label = MOCK_LABELS[projectId].find((l) => l.id === labelId);
    if (label) {
      if (data.name) label.name = data.name;
      if (data.color) label.color = data.color;
      return label;
    }
  }
  throw new Error('Label not found');
};

export const mockDeleteLabel = async (labelId: string): Promise<void> => {
  await delay(500);
  for (const projectId in MOCK_LABELS) {
    const index = MOCK_LABELS[projectId].findIndex((l) => l.id === labelId);
    if (index !== -1) {
      MOCK_LABELS[projectId].splice(index, 1);
      return;
    }
  }
  throw new Error('Label not found');
};
