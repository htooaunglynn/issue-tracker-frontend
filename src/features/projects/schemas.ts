import { z } from 'zod';

export const createProjectSchema = z.object({
  name: z.string().min(2, 'Project name must be at least 2 characters'),
  key: z
    .string()
    .min(2, 'Key must be at least 2 characters')
    .max(10, 'Key must be at most 10 characters')
    .regex(/^[A-Z0-9]+$/, 'Key must contain only uppercase letters and numbers'),
  description: z.string().min(0).max(1000, 'Description must be at most 1000 characters'),
  status: z.enum(['active', 'archived']),
});

export const updateProjectSchema = createProjectSchema.partial();

export const addMemberSchema = z.object({
  userId: z.string().uuid('Invalid user ID'),
  role: z.enum(['admin', 'manager', 'developer', 'reporter'] as const),
});

export const updateMemberSchema = z.object({
  role: z.enum(['admin', 'manager', 'developer', 'reporter'] as const),
});

export const createLabelSchema = z.object({
  name: z.string().min(1, 'Label name is required').max(50, 'Label name must be at most 50 characters'),
  color: z
    .string()
    .regex(/^#[0-9A-F]{6}$/i, 'Invalid color format'),
});

export const updateLabelSchema = createLabelSchema.partial();

export type CreateProjectFormData = z.infer<typeof createProjectSchema>;
export type UpdateProjectFormData = z.infer<typeof updateProjectSchema>;
export type AddMemberFormData = z.infer<typeof addMemberSchema>;
export type UpdateMemberFormData = z.infer<typeof updateMemberSchema>;
export type CreateLabelFormData = z.infer<typeof createLabelSchema>;
export type UpdateLabelFormData = z.infer<typeof updateLabelSchema>;
