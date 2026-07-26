import { Coach } from "./coach.model";
import { AccountRole } from "./enums/account-role.enum";
import { Status } from "./enums/status.enum";
import { Gym } from "./gym.model";
import { Player } from "./player.model";

export interface Account {
  accountID: number;
  email: string;
  role: AccountRole;
  active: Status;
  createdAt: Date;
  deletedAt?: Date;
  phoneNumber?: string;
  profileImage?: string;
  coins: number;
  player?: Player;
  coach?: Coach;
  gym?: Gym;
}
