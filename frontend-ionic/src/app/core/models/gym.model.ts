import { Account } from './account.model';
import { Category } from './category.model';
import { Coach } from './coach.model';
import { Enrollment } from './enrollment.model';
import { WeeklyTime } from './interfaces/weekly-time.interface';
import { Membership } from './membership.model';
import { Player } from './player.model';

export interface Gym {
  gymID: number;
  name: string;
  logo?: string;
  address: string;
  phoneNumber: string;
  price: number;
  latitude: number;
  longitude: number;
  categories: Category[];
  openingTimes: WeeklyTime[];
  gallery: string[];
  createdAt: Date;
  deletedAt?: Date;
  account: Account;
  players?: Player[];
  coaches?: Coach[];
  memberships?: Membership[];
  enrollments?: Enrollment[];
}
