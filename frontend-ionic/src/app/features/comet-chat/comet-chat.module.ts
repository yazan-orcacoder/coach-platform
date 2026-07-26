import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { ChatRoutingModule } from './comet-chat-routing.module';
import { ChatComponent } from './pages/chat/chat.component';
import { FolderPage } from './pages/folder/folder.page';

@NgModule({
  declarations: [ChatComponent, FolderPage],
  imports: [SharedModule, ChatRoutingModule],
})
export class ChatModule {}
