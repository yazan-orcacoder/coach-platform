import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { GlobalService } from './global.service';
import { LocalStorageService } from './local-storage.service';
import { UIService } from './ui.service';

@Injectable({
  providedIn: 'root',
})
export class MainService {
  constructor(
    private readonly apiService: ApiService,
    private readonly globalService: GlobalService,
    private readonly localStorageService: LocalStorageService,
    private readonly uiService: UIService,
  ) {}

  get ApiService(): ApiService {
    return this.apiService;
  }

  get GlobalService(): GlobalService {
    return this.globalService;
  }

  get LocalStorageService(): LocalStorageService {
    return this.localStorageService;
  }

  get UIService(): UIService {
    return this.uiService;
  }
}
