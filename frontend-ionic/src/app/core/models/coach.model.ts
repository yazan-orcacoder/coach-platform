import { Account } from './account.model';
import { Category } from './category.model';
import { Enrollment } from './enrollment.model';
import { Gender } from './enums/gender.enum';
import { Gym } from './gym.model';
import { Player } from './player.model';
import { Training } from './training.model';

export interface Coach {
  coachID: number;
  firstName: string;
  lastName: string;
  age: number;
  gender: Gender;
  yearsOfExperience: number;
  certificatePath?: string;
  about?: string;
  createdAt: Date;
  deletedAt?: Date;
  price: number;
  account: Account;
  category: Category;
  gyms?: Gym[];
  enrollments?: Enrollment[];
  players?: Player[];
  trainings?: Training[];
}
