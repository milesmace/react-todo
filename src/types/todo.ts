export type Todo = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  due_date: string;
  created_at: string;
  updated_at: string;
  group: number;
};

export type TodoGroup = {
  id: number;
  name: string;
  description: string;
  created_at: string;
  updated_at: string;
};

export type CreateTodoRequest = {
  title: string;
  description?: string;
  due_date?: string;
  group: number;
};

export type UpdateTodoRequest = {
  title?: string;
  description?: string;
  completed?: boolean;
  due_date?: string;
  group?: number;
};
