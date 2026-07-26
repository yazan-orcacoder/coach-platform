import { Coach } from './coach.model';
import { Diet } from './diet.model';
import { Status } from './enums/status.enum';
import { Player } from './player.model';
import { Program } from './program.model';
import { Rating } from './rating.model';

export interface Training {
  trainingID: number;
  playerID: number;
  coachID: number;
  createdAt: Date;
  status: Status;
  startDate: Date;
  deletedAt?: Date;
  player?: Player;
  coach?: Coach;
  programs?: Program[];
  diets?: Diet[];
  ratings?: Rating[];
}
