'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useProjects } from '@/features/projects/hooks';
import { ProjectCard } from '@/features/projects/components/ProjectCard';
import { CreateEditProjectModal } from '@/features/projects/components/CreateEditProjectModal';

export default function ProjectsPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const { data: projects = [], isLoading } = useProjects();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Projects</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your projects and collaborate with your team
          </p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>Create Project</Button>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="text-gray-500">Loading projects...</div>
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-12 bg-white dark:bg-gray-900 rounded-lg p-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No projects yet
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Get started by creating your first project
          </p>
          <Button onClick={() => setShowCreateModal(true)}>Create First Project</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}

      {showCreateModal && (
        <CreateEditProjectModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  );
}
