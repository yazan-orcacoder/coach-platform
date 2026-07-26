import { Coach } from "./coach.model";

export interface Category {
  categoryID: number;
  name: string;
  icon?: string;
  createdAt: Date;
  deletedAt?: Date;
  coaches?: Coach[];
}
