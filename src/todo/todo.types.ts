export const TodoStatus = {
  todo: "Todo",
  ongoing: "Ongoing",
  cancelled: "Cancelled",
  pause: "Pause",
  done: "Done",
} as const;

export type TodoStatusType = keyof typeof TodoStatus;

export const TodoPriority = {
  major: "Major",
  minor: "Minor",
  medium: "Medium",
} as const;

export type TaskPriorityType = keyof typeof TodoPriority;

export const TodoCategory = {
  health: "health",
  work: "work",
  other: "other",
} as const;

export type TodoCategoryType = keyof typeof TodoCategory;

export interface ITodo {
  id: string;
  title: string;
  category?: TodoCategoryType;
  priority?: TaskPriorityType;
  subtitle?: string;
  status?: TodoStatusType;
  dueDate?: Date;
  createdBy?: string;
  updatedBy?: string;
  deletedBy?: string;
}
export class ITodoResponse {
  rows: any[];
  count: number;
  constructor(rows: any[], count: number) {
    this.rows = rows;
    this.count = count;
  }
}

export interface ITodoFilterTypes {
  category?: string;
  status?: string;
  priority?: string;
  sortBy?: string;
  order?: string;
}
