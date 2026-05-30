'use client';

import Link from 'next/link';
import { Project } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const statusColors = {
    active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    archived: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
  };

  return (
    <Link href={`/projects/${project.id}`}>
      <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <CardTitle className="line-clamp-1">{project.name}</CardTitle>
              <CardDescription className="mt-1">
                <span className="inline-block px-2 py-1 rounded font-mono text-xs font-semibold bg-gray-100 dark:bg-gray-800">
                  {project.key}
                </span>
              </CardDescription>
            </div>
            <span
              className={cn(
                'inline-block px-2 py-1 rounded text-xs font-semibold whitespace-nowrap',
                statusColors[project.status],
              )}
            >
              {project.status}
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
            {project.description || 'No description'}
          </p>
          <div className="mt-4 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>Owner: {project.owner.name}</span>
            <span>{new Date(project.createdAt).toLocaleDateString()}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
