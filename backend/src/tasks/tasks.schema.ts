import { z } from 'zod';

export const createTaskSchema = z.object({
  body: z.object({
    title: z.string().min(1, { message: 'Title is required' }),
    description: z.string().optional(),
    status: z.enum(['PENDING', 'COMPLETED']).optional(),
  }),
});

export const updateTaskSchema = z.object({
  body: z.object({
    title: z.string().min(1).optional(),
    description: z.string().optional(),
    status: z.enum(['PENDING', 'COMPLETED']).optional(),
  }),
});

export const toggleTaskStatusSchema = z.object({
  // No body required, just toggles
});
