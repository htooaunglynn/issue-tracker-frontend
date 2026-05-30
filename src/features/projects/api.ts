import { Project, ProjectMember, Label, ProjectRole } from '@/types';
import {
  mockGetProjects,
  mockGetProject,
  mockCreateProject,
  mockUpdateProject,
  mockDeleteProject,
  mockArchiveProject,
  mockGetMembers,
  mockAddMember,
  mockUpdateMember,
  mockRemoveMember,
  mockGetLabels,
  mockCreateLabel,
  mockUpdateLabel,
  mockDeleteLabel,
} from '@/lib/mock/projects';

// TODO: Replace mock imports with real axios calls once backend is ready
// import { apiClient } from '@/lib/api/client';

export const getProjects = async (): Promise<Project[]> => {
  return mockGetProjects();
};

export const getProject = async (id: string): Promise<Project> => {
  return mockGetProject(id);
};

interface CreateProjectInput {
  name: string;
  key: string;
  description: string;
  status?: 'active' | 'archived';
}

export const createProject = async (data: CreateProjectInput): Promise<Project> => {
  return mockCreateProject(data);
};

export const updateProject = async (
  id: string,
  data: Partial<CreateProjectInput>,
): Promise<Project> => {
  return mockUpdateProject(id, data);
};

export const deleteProject = async (id: string): Promise<void> => {
  return mockDeleteProject(id);
};

export const archiveProject = async (id: string): Promise<Project> => {
  return mockArchiveProject(id);
};

export const getProjectMembers = async (projectId: string): Promise<ProjectMember[]> => {
  return mockGetMembers(projectId);
};

interface AddMemberInput {
  userId: string;
  role: ProjectRole;
}

export const addProjectMember = async (
  projectId: string,
  data: AddMemberInput,
): Promise<ProjectMember> => {
  return mockAddMember(projectId, data);
};

export const updateProjectMember = async (
  projectId: string,
  userId: string,
  role: ProjectRole,
): Promise<ProjectMember> => {
  return mockUpdateMember(projectId, userId, role);
};

export const removeProjectMember = async (
  projectId: string,
  userId: string,
): Promise<void> => {
  return mockRemoveMember(projectId, userId);
};

export const getProjectLabels = async (projectId: string): Promise<Label[]> => {
  return mockGetLabels(projectId);
};

interface CreateLabelInput {
  name: string;
  color?: string;
}

export const createLabel = async (
  projectId: string,
  data: CreateLabelInput,
): Promise<Label> => {
  return mockCreateLabel(projectId, data);
};

export const updateLabel = async (
  labelId: string,
  data: Partial<CreateLabelInput>,
): Promise<Label> => {
  return mockUpdateLabel(labelId, data);
};

export const deleteLabel = async (labelId: string): Promise<void> => {
  return mockDeleteLabel(labelId);
};
