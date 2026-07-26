import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './pages/login/login.component';
import { SignupComponent } from './pages/signup/signup.component';
import { LogoutComponent } from './pages/logout/logout.component';
import { HomeRouteComponent } from './pages/home-route/home-route.component';
import { AuthRoutingModule } from './auth-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { IonicModule } from '@ionic/angular';
import { AccountComponent } from './pages/account/account.component';

@NgModule({
  declarations: [
    HomeRouteComponent,
    LoginComponent,
    SignupComponent,
    LogoutComponent,
    AccountComponent,
  ],
  imports: [SharedModule, AuthRoutingModule],
})
export class AuthModule {}
