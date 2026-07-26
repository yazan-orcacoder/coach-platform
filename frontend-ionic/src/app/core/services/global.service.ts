import { Injectable } from '@angular/core';
import { LocalStorageService } from './local-storage.service';

@Injectable({
  providedIn: 'root',
})
export class GlobalService {
  constructor(private localStorageService: LocalStorageService) {}

  register(profile: any) {
    this.localStorageService.setItem('profile', profile);
  }

  updateAccount(account: any) {
    let profile = this.localStorageService.getItem('profile');
    profile.account = account;
    this.register(profile);
  }

  logout() {
    this.localStorageService.removeItem('profile');
  }

  get profile() {
    return this.localStorageService.getItem('profile');
  }

  get isLoggedIn(): boolean {
    return this.localStorageService.getItem('profile') !== null;
  }

  get isCoach(): boolean {
    return this.profile?.account?.role === 'coach';
  }

  get isPlayer(): boolean {
    return this.profile?.account?.role === 'player';
  }
}
