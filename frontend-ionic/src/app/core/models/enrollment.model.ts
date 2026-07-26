import { Coach } from './coach.model';
import { Status } from './enums/status.enum';
import { Gym } from './gym.model';
import { WeeklyTime } from './interfaces/weekly-time.interface';

export interface Enrollment {
  enrollmentID: number;
  coachID: number;
  gymID: number;
  createdAt: Date;
  shiftTimes?: WeeklyTime[];
  status: Status;
  salary: number;
  deletedAt?: Date;
  coach?: Coach;
  gym?: Gym;
}
