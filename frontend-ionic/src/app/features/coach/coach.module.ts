import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { CoachRoutingModule } from './coach-routing.module';
import { CoachComponent } from './pages/coach/coach.component';
import { EnrollmentsComponent } from './pages/enrollments/enrollments.component';
import { NewTrainingComponent } from './pages/new-training/new-training.component';
import { ProgramComponent } from './pages/program/program.component';
import { TrainingComponent } from './pages/training/training.component';
import { MyProfileComponent } from './pages/my-profile/my-profile.component';
import { AddExerciseComponent } from './pages/add-exercise/add-exercise.component';
import { DietComponent } from './pages/diet/diet.component';
import { HomeComponent } from './pages/home/home.component';

@NgModule({
  declarations: [
    CoachComponent,
    EnrollmentsComponent,
    AddExerciseComponent,
    TrainingComponent,
    MyProfileComponent,
    NewTrainingComponent,
    ProgramComponent,
    TrainingComponent,
    DietComponent,
    HomeComponent,
  ],
  imports: [SharedModule, CoachRoutingModule],
})
export class CoachModule {}
