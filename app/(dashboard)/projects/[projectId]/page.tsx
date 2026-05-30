'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useProject, useDeleteProject, useArchiveProject } from '@/features/projects/hooks';
import { CreateEditProjectModal } from '@/features/projects/components/CreateEditProjectModal';
import { MembersTab } from '@/features/projects/components/MembersTab';
import { LabelsTab } from '@/features/projects/components/LabelsTab';
import { cn } from '@/lib/utils';

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.projectId as string;

  const [showEditModal, setShowEditModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'members' | 'labels'>('members');

  const { data: project, isLoading } = useProject(projectId);
  const deleteMutation = useDeleteProject();
  const archiveMutation = useArchiveProject();

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      deleteMutation.mutate(projectId);
    }
  };

  const handleArchive = () => {
    if (confirm('Are you sure you want to archive this project?')) {
      archiveMutation.mutate(projectId);
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500">Loading project...</div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Project not found
        </h1>
        <Link href="/projects">
          <Button>Back to Projects</Button>
        </Link>
      </div>
    );
  }

  const statusColors = {
    active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    archived: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {project.name}
              </h1>
              <span className="inline-block px-3 py-1 rounded font-mono text-sm font-semibold bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white">
                {project.key}
              </span>
              <span
                className={cn(
                  'inline-block px-3 py-1 rounded text-xs font-semibold',
                  statusColors[project.status],
                )}
              >
                {project.status}
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mt-2">{project.description}</p>
            <div className="flex gap-6 mt-4 text-sm text-gray-600 dark:text-gray-400">
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">Owner</span>
                <p>{project.owner.name}</p>
              </div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">Created</span>
                <p>{new Date(project.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setShowEditModal(true)}>
              Edit
            </Button>
            {project.status === 'active' ? (
              <Button
                variant="outline"
                onClick={handleArchive}
                disabled={archiveMutation.isPending}
              >
                Archive
              </Button>
            ) : null}
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
            >
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200 dark:border-gray-700 flex">
          <button
            onClick={() => setActiveTab('members')}
            className={cn(
              'px-6 py-4 font-medium text-sm border-b-2 transition-colors',
              activeTab === 'members'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300',
            )}
          >
            Members
          </button>
          <button
            onClick={() => setActiveTab('labels')}
            className={cn(
              'px-6 py-4 font-medium text-sm border-b-2 transition-colors',
              activeTab === 'labels'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300',
            )}
          >
            Labels
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'members' && <MembersTab projectId={projectId} />}
          {activeTab === 'labels' && <LabelsTab projectId={projectId} />}
        </div>
      </div>

      {showEditModal && (
        <CreateEditProjectModal
          project={project}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </div>
  );
}
