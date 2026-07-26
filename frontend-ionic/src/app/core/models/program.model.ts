import { ExerciseItem } from './interfaces/exercise-item.interface';
import { Training } from './training.model';

export interface Program {
  programID: number;
  name?: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  days: { day: string; exercises: ExerciseItem[] }[];
  createdAt: Date;
  deletedAt?: Date;
  training?: Training;
}
