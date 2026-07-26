import { Account } from './account.model';
import { Coach } from './coach.model';
import { Gender } from './enums/gender.enum';
import { Gym } from './gym.model';
import { Membership } from './membership.model';
import { Training } from './training.model';

export interface Player {
  playerID: number;
  firstName: string;
  lastName: string;
  age: number;
  gender: Gender;
  weight: number;
  height: number;
  yearsOfPlaying?: number;
  about?: string;
  createdAt: Date;
  deletedAt?: Date;
  account: Account;
  gyms?: Gym[];
  coaches?: Coach[];
  memberships?: Membership[];
  trainings?: Training[];
}
