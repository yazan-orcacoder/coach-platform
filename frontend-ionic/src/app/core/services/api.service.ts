import { Injectable } from '@angular/core';
import { MediaService } from './api/media.service';
import { CategoryService } from './api/category.service';
import { ChatService } from './api/chat.service';
import { CoachService } from './api/coach.service';
import { GymService } from './api/gym.service';
import { PlayerService } from './api/player.service';
import { TrainingService } from './api/training.service';
import { AccountService } from './api/account.service';
import { ExerciseService } from './api/exercise.service';
import { ProgramService } from './api/program.service';
import { DietService } from './api/diet.service';
import { environment } from 'src/environments/environment';

export const MEDIA_URL = environment.mediaUrl;
export const API_URL = environment.apiUrl;


@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(
    private mediaService: MediaService,
    private categoryService: CategoryService,
    private chatService: ChatService,
    private coachService: CoachService,
    private gymService: GymService,
    private accountService: AccountService,
    private playerService: PlayerService,
    private trainingService: TrainingService,
    private exerciseService: ExerciseService,
    private programService: ProgramService,
    private dietService: DietService
  ) {}

  get MediaService(): MediaService {
    return this.mediaService;
  }

  get CategoryService(): CategoryService {
    return this.categoryService;
  }

  get ChatService(): ChatService {
    return this.chatService;
  }

  get CoachService(): CoachService {
    return this.coachService;
  }

  get GymService(): GymService {
    return this.gymService;
  }

  get AccountService(): AccountService {
    return this.accountService;
  }

  get PlayerService(): PlayerService {
    return this.playerService;
  }

  get TrainingService(): TrainingService {
    return this.trainingService;
  }

  get ExerciseService(): ExerciseService {
    return this.exerciseService;
  }
  get DietService(): DietService {
    return this.dietService;
  }
  get ProgramService(): ProgramService {
    return this.programService;
  }
}
