import { MuscleName } from "./enums/muscle-name.enum";

export interface Exercise {
  exerciseID: number;
  name: string;
  description?: string;
  video?: string;
  muscle: MuscleName;
  createdAt: Date;
  deletedAt?: Date;
}
