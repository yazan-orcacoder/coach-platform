import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { GymRoutingModule } from './gym-routing.module';
import { GymListComponent } from './pages/gym-list/gym-list.component';
import { GymMapComponent } from './pages/gym-map/gym-map.component';
import { GymProfileComponent } from './pages/gym-profile/gym-profile.component';
import { GymComponent } from './pages/gym-home/gym.component';

@NgModule({
  declarations: [
    GymComponent,
    GymListComponent,
    GymMapComponent,
    GymProfileComponent,
  ],
  imports: [SharedModule, GymRoutingModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class GymModule {}
