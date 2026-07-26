import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { ModalController } from '@ionic/angular';
import { ChatService } from '@services/api/chat.service';
import { MainService } from '@services/main.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-call',
  templateUrl: './call.component.html',
  styleUrls: ['./call.component.scss'],
})
export class CallComponent implements OnInit {
  get call() {
    return this.mainService.ApiService.ChatService.currentCall;
  }

  user: any;
  otherAccount: any;
  constructor(
    private mainService: MainService,
    private chatService: ChatService,
    private modalController: ModalController,
    public cdRef: ChangeDetectorRef
  ) {}

  d(t: any) {
    console.log('@t', t);
  }
  get status() {
    if (this.call.status == 'initiated') return 'ringing';
    return this.call.status;
  }
  get other() {
    if (!this.call || !this.user) return null;
    if (this.call.receiver.uid == this.user.uid) {
      return this.call.sender;
    }
    return this.call.receiver;
  }
  get otherID() {
    return this.other.uid;
  }

  get getOtherPhoto() {
    let id = this.otherID;
    if (!id) return;
    return this.mainService.ApiService.MediaService.getMedia(
      this.otherAccount.profileImage
    );
  }

  async ngOnInit() {
    this.user = await this.chatService.loginChatUser();
    this.otherAccount = await firstValueFrom(
      this.mainService.ApiService.AccountService.getAccount(this.otherID)
    );
    setInterval(() => this.cdRef.detectChanges(), 500);
  }

  processing = false;
  endCall() {
    this.chatService.endCall(this.call);
  }
  cancelCall() {
    this.chatService.cancelCall(this.call);
  }
  rejectCall() {
    this.chatService.rejectCall(this.call);
  }
  acceptCall() {
    this.chatService.acceptCall(this.call);
  }
  close() {
    this.chatService.closeCallAndModal(this.call);
  }
}
