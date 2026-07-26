import { HttpClient } from '@angular/common/http';
import { Injectable, OnDestroy } from '@angular/core';
import { CometChat } from '@cometchat-pro/cordova-ionic-chat';
import { ModalController } from '@ionic/angular';
import { GlobalService } from '@services/global.service';
import { CallComponent } from 'src/app/call/call.component';

@Injectable({
  providedIn: 'root',
})
export class ChatService implements OnDestroy {
  private chatAuthKey = 'a80a6dcb82316f03139176d748dc0d7a8aacc512';

  constructor(
    private http: HttpClient,
    private globalService: GlobalService,
    private modalController: ModalController
  ) {}
  ngOnDestroy(): void {
    if (!this.listenerId) return;
    CometChat.removeMessageListener(this.listenerId);
  }

  async createChatUser(profile: any): Promise<any> {
    // TODO move to backend?
    let UID: string = '' + profile.account.accountID,
      name: string = profile.firstName + ' ' + profile.lastName;
    var user = new CometChat.User(UID);
    user.setName(name);
    return CometChat.createUser(user, this.chatAuthKey);
  }

  firstLogin = true;

  async loginChatUser(): Promise<CometChat.User> {
    if (this.firstLogin) {
      try{
      await this.logout();
      }catch{} this.firstLogin = false;
    }
    let user = await CometChat.getLoggedinUser();
    if (user) return user;
    let UID = '' + this.globalService.profile.account.accountID;
    return CometChat.login(UID, this.chatAuthKey);
  }
  async logout() {
    return CometChat.logout();
  }

  rejectCallAuto(call: any) {
    CometChat.rejectCall(call.sessionId, CometChat.CALL_STATUS.BUSY)
      .then((call) => {
        console.log('Call rejected successfully:', call);
      })
      .catch((error) => {
        console.log('Call rejection failed with error:', error);
      });
  }

  async getCallModal() {
    return await this.modalController.create({
      component: CallComponent,
    });
  }

  endCall(call: any) {
    CometChat.endCall(call.sessionId)
      .then((cancelledCall) => {
        this.closeCallAndModal(cancelledCall);
      })
      .catch((error) => {
        console.log('Call ending failed with error:', error);
      });
  }

  cancelCall(call: any) {
    CometChat.rejectCall(call.sessionId, CometChat.CALL_STATUS.CANCELLED)
      .then((cancelledCall) => {
        this.closeCallAndModal(cancelledCall);
      })
      .catch((error) => {
        console.log('Call cancelling failed with error:', error);
      });
  }

  rejectCall(call: any) {
    CometChat.rejectCall(call.sessionId, CometChat.CALL_STATUS.REJECTED)
      .then((cancelledCall) => {
        this.closeCallAndModal(cancelledCall);
      })
      .catch((error) => {
        console.log('Call cancelling failed with error:', error);
      });
  }

  startCall(call: any) {
    try {
      var callSettings = new CometChat.CallSettingsBuilder()
        .setSessionID(call.sessionId)
        .enableDefaultLayout(true)
        .setIsAudioOnlyCall(call.type == 'audio')
        .setCallEventListener(
          new CometChat.OngoingCallListener({
            onCallEnded: (c: any) => {
              this.updateCall(c);
            },
          })
        )
        .build();

      CometChat.startCall(callSettings);

      console.log('Call started');
    } catch (e) {
      console.log('Start called with error', e);
    }
    //@ts-ignore
  }

  acceptCall(call: any) {
    console.log('Accepting');
    CometChat.acceptCall(call.sessionId)
      .then((c) => {
        console.log('@Accepted', c);
        this.startCall(c);
        this.updateCall(c);
      })
      .catch((e) => {
        console.log('Error accepting the call', e);
      });
  }
  listenerId = '';
  callModal: HTMLIonModalElement | null = null;

  currentCall: any;
  closeCallAndModal(call: any) {
    if (this.currentCall?.sessionId == call.sessionId && this.callModal) {
      this.callModal.dismiss().then();
      this.inCall = false;
    }
  }
  async openCallAndModal(call: any) {
    if (this.inCall) return;
    this.inCall = true;
    this.currentCall = call;
    this.callModal = await this.getCallModal();
    await this.callModal.present();
  }

  updateCall(call: any) {
    if (this.currentCall?.sessionId == call.sessionId) {
      this.currentCall = call;
    }
  }

  async listenCalls() {
    let user = await this.loginChatUser();
    this.listenerId =
      'CALL_LISTENER_ID' + new Date().getTime() + '' + user.getUid();

    CometChat.addCallListener(
      this.listenerId,
      new CometChat.CallListener({
        onIncomingCallReceived: (call: any) => {
          if (this.inCall) {
            this.rejectCallAuto(call);
            return;
          }
          this.openCallAndModal(call);
        },
        onOutgoingCallAccepted: (call: any) => {
          console.log('Outgoing call accepted:', call);
          this.startCall(call);
          this.updateCall(call);

          // Call was accepted. Show your call screen if needed.
        },
        onOutgoingCallRejected: (call: any) => {
          console.log('Outgoing call rejected:', call);
          this.updateCall(call);
        },
        onIncomingCallCancelled: (call: any) => {
          this.closeCallAndModal(call);
        },
      })
    );
    console.log('Call listener initiated');
  }
  inCall = false;

  forceClose() {
    this.inCall = false;
    this.callModal?.dismiss().then();
  }
  initCall(receiverID: string, callType: any) {
    if (this.inCall) return;
    let receiverType = CometChat.RECEIVER_TYPE.USER;
    let call = new CometChat.Call(receiverID, callType, receiverType);
    CometChat.initiateCall(call)
      .then((outGoingCall) => {
        this.openCallAndModal(outGoingCall);
      })
      .catch((error) => {
        console.log('Call initiation failed with error:', error);
        this.forceClose();
      });
  }
  initVideoCall(receiverID: string) {
    this.initCall(receiverID, CometChat.CALL_TYPE.VIDEO);
  }
  initAudioCall(receiverID: string) {
    this.initCall(receiverID, CometChat.CALL_TYPE.AUDIO);
  }
}
