import { EnrollmentsComponent } from './pages/enrollments/enrollments.component';
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CoachComponent } from './pages/coach/coach.component';
import { MyProfileComponent } from './pages/my-profile/my-profile.component';
import { NewTrainingComponent } from './pages/new-training/new-training.component';
import { ProgramComponent } from './pages/program/program.component';
import { TrainingComponent } from './pages/training/training.component';
import { DietComponent } from './pages/diet/diet.component';
import { HomeComponent } from './pages/home/home.component';
import { AddExerciseComponent } from './pages/add-exercise/add-exercise.component';

const routes: Routes = [
  {
    path: 'coach',
    component: CoachComponent,
    children: [
      {
        path: '',
        component: HomeComponent,
      },
      {
        path: 'trainings',
        component: TrainingComponent,
      },
      {
        path: 'new-trainings',
        component: NewTrainingComponent,
      },
      {
        path: 'enrollments',
        component: EnrollmentsComponent,
      },
      {
        path: 'program/:id',
        component: ProgramComponent,
      },
      {
        path: 'diet/:id',
        component: DietComponent,
      },
      {
        path: 'my-profile',
        component: MyProfileComponent,
      },
      {
        path: 'add-exercise',
        component: AddExerciseComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CoachRoutingModule {}
