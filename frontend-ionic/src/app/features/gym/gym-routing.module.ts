import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { GymListComponent } from './pages/gym-list/gym-list.component';
import { GymMapComponent } from './pages/gym-map/gym-map.component';
import { GymProfileComponent } from './pages/gym-profile/gym-profile.component';
import { GymComponent } from './pages/gym-home/gym.component';

const routes: Routes = [
  {
    path: 'search',
    component: GymComponent,
    children: [
      {
        path: 'gyms',
        component: GymListComponent,
      },
      {
        path: 'gyms-map',
        component: GymMapComponent,
      },
      {
        path: 'gym/:id',
        component: GymProfileComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GymRoutingModule {}
