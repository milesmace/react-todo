import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { todoService } from '@/api/services';
import type { ApiErrorResponse, Todo } from '@/types';

export const useTodos = () =>
  useQuery<Todo[], AxiosError<ApiErrorResponse>>({
    queryKey: ['todos'],
    queryFn: todoService.listTodos,
  });

export const useTodo = (id: number) =>
  useQuery<Todo, AxiosError<ApiErrorResponse>>({
    queryKey: ['todos', id],
    queryFn: () => todoService.getTodo(id),
    enabled: !!id,
  });
