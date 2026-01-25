export type Todo = {
  id: number;
  title: string;
  description: string;
  completed: boolean;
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
