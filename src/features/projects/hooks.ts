'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Project, ProjectMember, Label, ProjectRole } from '@/types';
import * as projectApi from './api';
import { CreateProjectFormData, UpdateProjectFormData, AddMemberFormData, CreateLabelFormData } from './schemas';

// Query keys
const projectKeys = {
  all: ['projects'] as const,
  lists: () => [...projectKeys.all, 'list'] as const,
  detail: (id: string) => [...projectKeys.all, 'detail', id] as const,
  members: (projectId: string) => [...projectKeys.all, projectId, 'members'] as const,
  labels: (projectId: string) => [...projectKeys.all, projectId, 'labels'] as const,
};

// Projects queries
export const useProjects = () => {
  return useQuery({
    queryKey: projectKeys.lists(),
    queryFn: projectApi.getProjects,
  });
};

export const useProject = (id: string) => {
  return useQuery({
    queryKey: projectKeys.detail(id),
    queryFn: () => projectApi.getProject(id),
    enabled: !!id,
  });
};

// Projects mutations
export const useCreateProject = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectApi.createProject,
    onSuccess: (data: Project) => {
      toast.success('Project created successfully');
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      router.push(`/projects/${data.id}`);
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to create project');
    },
  });
};

export const useUpdateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateProjectFormData> }) =>
      projectApi.updateProject(id, data),
    onSuccess: (data: Project) => {
      toast.success('Project updated successfully');
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(data.id) });
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to update project');
    },
  });
};

export const useDeleteProject = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectApi.deleteProject,
    onSuccess: () => {
      toast.success('Project deleted successfully');
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      router.push('/projects');
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to delete project');
    },
  });
};

export const useArchiveProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectApi.archiveProject,
    onSuccess: (data: Project) => {
      toast.success('Project archived successfully');
      queryClient.invalidateQueries({ queryKey: projectKeys.detail(data.id) });
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to archive project');
    },
  });
};

// Project Members queries
export const useProjectMembers = (projectId: string) => {
  return useQuery({
    queryKey: projectKeys.members(projectId),
    queryFn: () => projectApi.getProjectMembers(projectId),
    enabled: !!projectId,
  });
};

// Project Members mutations
export const useAddMember = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AddMemberFormData) => projectApi.addProjectMember(projectId, data),
    onSuccess: () => {
      toast.success('Member added successfully');
      queryClient.invalidateQueries({ queryKey: projectKeys.members(projectId) });
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to add member');
    },
  });
};

export const useUpdateMember = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: ProjectRole }) =>
      projectApi.updateProjectMember(projectId, userId, role),
    onSuccess: () => {
      toast.success('Member role updated successfully');
      queryClient.invalidateQueries({ queryKey: projectKeys.members(projectId) });
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to update member');
    },
  });
};

export const useRemoveMember = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (userId: string) => projectApi.removeProjectMember(projectId, userId),
    onSuccess: () => {
      toast.success('Member removed successfully');
      queryClient.invalidateQueries({ queryKey: projectKeys.members(projectId) });
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to remove member');
    },
  });
};

// Project Labels queries
export const useProjectLabels = (projectId: string) => {
  return useQuery({
    queryKey: projectKeys.labels(projectId),
    queryFn: () => projectApi.getProjectLabels(projectId),
    enabled: !!projectId,
  });
};

// Project Labels mutations
export const useCreateLabel = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateLabelFormData) => projectApi.createLabel(projectId, data),
    onSuccess: () => {
      toast.success('Label created successfully');
      queryClient.invalidateQueries({ queryKey: projectKeys.labels(projectId) });
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to create label');
    },
  });
};

export const useUpdateLabel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ labelId, data }: { labelId: string; data: Partial<CreateLabelFormData> }) =>
      projectApi.updateLabel(labelId, data),
    onSuccess: () => {
      toast.success('Label updated successfully');
      // Invalidate all labels queries since we don't know which project
      queryClient.invalidateQueries({ queryKey: projectKeys.all });
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to update label');
    },
  });
};

export const useDeleteLabel = (projectId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectApi.deleteLabel,
    onSuccess: () => {
      toast.success('Label deleted successfully');
      queryClient.invalidateQueries({ queryKey: projectKeys.labels(projectId) });
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to delete label');
    },
  });
};
