import { Training } from './training.model';

export interface Rating {
  ratingID: number;
  value: number;
  createdAt: Date;
  deletedAt?: Date;
  training?: Training;
}
