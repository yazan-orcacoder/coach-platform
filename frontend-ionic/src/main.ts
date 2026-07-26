import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';
import { CometChat } from '@cometchat-pro/cordova-ionic-chat';

if (environment.production) {
  enableProdMode();
}

let appID: string = '243272b149592cfe',
  region: string = 'EU',
  appSetting: CometChat.AppSettings = new CometChat.AppSettingsBuilder()
    .subscribePresenceForAllUsers()
    .setRegion(region)
    .autoEstablishSocketConnection(true)
    .build();

CometChat.init(appID, appSetting)
  .then(
    (initialized: boolean) => {
      console.log(
        'CometChat Initialization completed successfully',
        initialized
      );
    },
    (error: CometChat.CometChatException) => {
      console.log('CometChat Initialization failed with error:', error);
    }
  )
  .finally(() => {
    platformBrowserDynamic()
      .bootstrapModule(AppModule)
      .catch((err) => console.log(err));
  });
