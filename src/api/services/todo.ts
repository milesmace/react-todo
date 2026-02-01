import { apiClient } from '@/api';
import { API_ROUTES } from '@/constants';
import type { Todo, CreateTodoRequest, UpdateTodoRequest } from '@/types';

export const todoService = {
  listTodos: async (): Promise<Todo[]> => {
    const response = await apiClient.get<Todo[]>(API_ROUTES.LIST_TODOS);
    return response.data;
  },

  getTodo: async (id: number): Promise<Todo> => {
    const response = await apiClient.get<Todo>(API_ROUTES.TODO(id));
    return response.data;
  },

  createTodo: async (data: CreateTodoRequest): Promise<Todo> => {
    const response = await apiClient.post<Todo>(API_ROUTES.LIST_TODOS, data);
    return response.data;
  },

  updateTodo: async (id: number, data: UpdateTodoRequest): Promise<Todo> => {
    const response = await apiClient.patch<Todo>(API_ROUTES.TODO(id), data);
    return response.data;
  },

  deleteTodo: async (id: number): Promise<void> => {
    await apiClient.delete(API_ROUTES.TODO(id));
  },
};
