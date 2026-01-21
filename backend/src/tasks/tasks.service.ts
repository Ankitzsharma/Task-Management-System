import prisma from '../prisma/index';
import { AppError } from '../utils/AppError';

export const getTasks = async (
  userId: string,
  query: { page?: number; limit?: number; status?: string; search?: string }
) => {
  const page = query.page || 1;
  const limit = query.limit || 10;
  const skip = (page - 1) * limit;

  const where: any = { userId };

  if (query.status) {
    where.status = query.status;
  }

  if (query.search) {
    where.title = { contains: query.search }; // SQLite/Postgres 'contains'
  }

  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.task.count({ where }),
  ]);

  return {
    tasks,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const createTask = async (userId: string, data: any) => {
  return prisma.task.create({
    data: {
      ...data,
      userId,
    },
  });
};

export const getTask = async (userId: string, taskId: string) => {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
  });

  if (!task || task.userId !== userId) {
    throw new AppError('Task not found', 404);
  }

  return task;
};

export const updateTask = async (userId: string, taskId: string, data: any) => {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
  });

  if (!task || task.userId !== userId) {
    throw new AppError('Task not found', 404);
  }

  return prisma.task.update({
    where: { id: taskId },
    data,
  });
};

export const deleteTask = async (userId: string, taskId: string) => {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
  });

  if (!task || task.userId !== userId) {
    throw new AppError('Task not found', 404);
  }

  await prisma.task.delete({ where: { id: taskId } });
};

export const toggleTaskStatus = async (userId: string, taskId: string) => {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
  });

  if (!task || task.userId !== userId) {
    throw new AppError('Task not found', 404);
  }

  const newStatus = task.status === 'PENDING' ? 'COMPLETED' : 'PENDING';

  return prisma.task.update({
    where: { id: taskId },
    data: { status: newStatus },
  });
};
