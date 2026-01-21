export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'PENDING' | 'COMPLETED';
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  status: string;
  token?: string;
  data?: {
    user: User;
  };
}

export interface TaskResponse {
  status: string;
  data: {
    tasks: Task[];
    meta: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
    };
  };
}
