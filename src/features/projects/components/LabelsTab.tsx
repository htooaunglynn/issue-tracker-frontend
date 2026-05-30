'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Label } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { createLabelSchema, CreateLabelFormData } from '../schemas';
import { useProjectLabels, useCreateLabel, useDeleteLabel } from '../hooks';

interface LabelsTabProps {
  projectId: string;
}

export function LabelsTab({ projectId }: LabelsTabProps) {
  const [showForm, setShowForm] = useState(false);
  const { data: labels = [], isLoading } = useProjectLabels(projectId);
  const createMutation = useCreateLabel(projectId);
  const deleteMutation = useDeleteLabel(projectId);

  const form = useForm<CreateLabelFormData>({
    resolver: zodResolver(createLabelSchema),
    defaultValues: {
      name: '',
      color: '#6B7280' as const,
    },
  });

  function onSubmit(data: CreateLabelFormData) {
    createMutation.mutate(data, {
      onSuccess: () => {
        form.reset();
        setShowForm(false);
      },
    });
  }

  const handleDeleteLabel = (labelId: string) => {
    if (confirm('Are you sure you want to delete this label?')) {
      deleteMutation.mutate(labelId);
    }
  };

  if (isLoading) {
    return <div className="text-center py-8 text-gray-500">Loading labels...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Create Label'}
        </Button>
      </div>

      {showForm && (
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
              <div className="grid grid-cols-[1fr_100px] gap-3">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Label Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Bug, Feature, Documentation" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="color"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs">Color</FormLabel>
                      <FormControl>
                        <div className="flex gap-2">
                          <input
                            type="color"
                            className="w-full h-10 rounded cursor-pointer border border-gray-300 dark:border-gray-600"
                            {...field}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="flex gap-2 justify-end">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    form.reset();
                    setShowForm(false);
                  }}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm" disabled={createMutation.isPending}>
                  {createMutation.isPending ? 'Creating...' : 'Create'}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      )}

      {labels.length === 0 ? (
        <div className="text-center py-8 text-gray-500">No labels yet</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {labels.map((label: Label) => (
            <div
              key={label.id}
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <div
                className="w-4 h-4 rounded-full flex-shrink-0"
                style={{ backgroundColor: label.color }}
              />
              <span className="flex-1 font-medium text-gray-900 dark:text-white">
                {label.name}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleDeleteLabel(label.id)}
                disabled={deleteMutation.isPending}
                className="h-auto p-1 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                ✕
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
