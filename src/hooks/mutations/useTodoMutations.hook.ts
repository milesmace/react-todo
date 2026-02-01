import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { todoService } from '@/api/services';
import type {
  ApiErrorResponse,
  CreateTodoRequest,
  Todo,
  UpdateTodoRequest,
} from '@/types';

export const useCreateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation<Todo, AxiosError<ApiErrorResponse>, CreateTodoRequest>({
    mutationFn: todoService.createTodo,
    onSuccess: () => {
      // Invalidate and refetch todos list
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};

export const useUpdateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation<
    Todo,
    AxiosError<ApiErrorResponse>,
    { id: number; data: UpdateTodoRequest }
  >({
    mutationFn: ({ id, data }) => todoService.updateTodo(id, data),
    onSuccess: (data) => {
      // Invalidate todos list
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      // Update specific todo cache
      queryClient.setQueryData(['todos', data.id], data);
    },
  });
};

export const useDeleteTodo = () => {
  const queryClient = useQueryClient();

  return useMutation<void, AxiosError<ApiErrorResponse>, number>({
    mutationFn: todoService.deleteTodo,
    onSuccess: (_, id) => {
      // Invalidate todos list
      queryClient.invalidateQueries({ queryKey: ['todos'] });
      // Remove specific todo from cache
      queryClient.removeQueries({ queryKey: ['todos', id] });
    },
  });
};
