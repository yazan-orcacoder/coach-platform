import { Status } from './enums/status.enum';
import { Gym } from './gym.model';
import { Player } from './player.model';

export interface Membership {
  membershipID: number;
  playerID: number;
  gymID: number;
  createdAt: Date;
  paid: number;
  fee: number;
  status: Status;
  startDate: Date;
  endDate: Date;
  deletedAt?: Date;
  player?: Player;
  gym?: Gym;
}
