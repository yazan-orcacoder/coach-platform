import { SharedModule } from 'src/app/shared/shared.module';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { ImageModalComponent } from './image-modal/image-modal.component';
import { AuthModule } from './features/auth/auth.module';
import { ChatModule } from './features/comet-chat/comet-chat.module';
import { PlayerModule } from './features/player/player.module';
import { CoachModule } from './features/coach/coach.module';
import { GymModule } from './features/gym/gym.module';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { TokenInterceptorService } from './core/interceptors/token-interceptor.service';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CallComponent } from './call/call.component';
import { PaymentFormComponent } from './payment-form/payment-form.component';

@NgModule({
  declarations: [
    AppComponent,
    ImageModalComponent,
    CallComponent,
    PaymentFormComponent,
  ],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    AuthModule,
    ChatModule,
    PlayerModule,
    CoachModule,
    GymModule,
    SharedModule
  ],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: TokenInterceptorService,
      multi: true,
    },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
