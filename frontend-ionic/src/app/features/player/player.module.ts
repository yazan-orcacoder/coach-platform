import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { CoachesComponent } from './pages/coaches/coaches.component';
import { PlayerComponent } from './pages/player/player.component';
import { PlayerRoutingModule } from './player-routing.module';
import { MembershipsComponent } from './pages/memberships/memberships.component';
import { MyProfileComponent } from './pages/my-profile/my-profile.component';
import { TrainingComponent } from './pages/training/training.component';
import { ProgramComponent } from './pages/program/program.component';
import { DietComponent } from './pages/diet/diet.component';
import { HomeComponent } from './pages/home/home.component';
import { RateFormComponent } from './pages/rate-form/rate-form.component';

@NgModule({
  declarations: [
    PlayerComponent,
    CoachesComponent,
    MembershipsComponent,
    MyProfileComponent,
    TrainingComponent,
    ProgramComponent,
    DietComponent,
    HomeComponent,
    RateFormComponent,
  ],
  imports: [SharedModule, PlayerRoutingModule],
})
export class PlayerModule {}
