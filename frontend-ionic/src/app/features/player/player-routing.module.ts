import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { CoachesComponent } from './pages/coaches/coaches.component';
import { PlayerComponent } from './pages/player/player.component';
import { MembershipsComponent } from './pages/memberships/memberships.component';
import { MyProfileComponent } from './pages/my-profile/my-profile.component';
import { TrainingComponent } from './pages/training/training.component';
import { ProgramComponent } from './pages/program/program.component';
import { DietComponent } from './pages/diet/diet.component';
import { HomeComponent } from './pages/home/home.component';

const routes: Routes = [
  {
    path: 'player',
    component: PlayerComponent,
    children: [
      {
        path: '',
        component: HomeComponent,
      },
      {
        path: 'coaches',
        component: CoachesComponent,
      },
      {
        path: 'memberships',
        component: MembershipsComponent,
      },
      {
        path: 'my-profile',
        component: MyProfileComponent,
      },

      { path: 'trainings', component: TrainingComponent },
      {
        path: 'program/:id',
        component: ProgramComponent,
      },
      {
        path: 'diet/:id',
        component: DietComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PlayerRoutingModule {}
