import { MealItem } from './interfaces/meal-item.interface';
import { Training } from './training.model';

export interface Diet {
  dietID: number;
  name?: string;
  description?: string;
  days: { day: string; meals: MealItem[] }[];
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  deletedAt?: Date;
  training?: Training;
}
